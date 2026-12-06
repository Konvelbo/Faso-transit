import Matter from 'matter-js'
import { useEffect, useRef, useState } from 'react'
import { PlayaFooterCircleArrowSvg } from './PlayaMasks'

const PHYSICS_TAGS = [
  'Fret Aérien Europe → Ouaga',
  'Port de Lomé · 48–72h route',
  'Groupage Diaspora Burkina',
  'Port d’Abidjan · Bobo-Dioulasso',
  'Dédouanement & Transit TRIE',
  'Retrait Secteur 5 · Samadin',
  'Ports de Tema & Cotonou',
] as const

export function FooterPhysics() {
  const containerRef = useRef<HTMLDivElement>(null)
  const itemRefs = useRef<(HTMLDivElement | null)[]>([])
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    let cleanupPhysics: (() => void) | null = null
    let hasActivated = false
    let activeWidth = 0
    let activeHeight = 0
    let resizeTimer = 0
    let isDisposed = false

    const startPhysics = () => {
      if (isDisposed) return
      const width = container.clientWidth
      const height = container.clientHeight
      if (width < 60 || height < 120) return

      cleanupPhysics?.()
      cleanupPhysics = null

      activeWidth = width
      activeHeight = height
      const isMobile = width <= 520 || window.innerWidth <= 768

      const engine = Matter.Engine.create({
        gravity: { x: 0, y: isMobile ? 1.75 : 1.45, scale: 0.001 },
        positionIterations: 10,
        velocityIterations: 8,
      })
      const world = engine.world

      // Thick static walls inset cleanly inside rounded corners
      const wallThickness = 140
      const bottomPad = isMobile ? 10 : 16
      const sidePad = isMobile ? 8 : 14

      const floor = Matter.Bodies.rectangle(
        width / 2,
        height - bottomPad + wallThickness / 2,
        width + wallThickness * 2,
        wallThickness,
        { isStatic: true, restitution: 0.36, friction: 0.42 },
      )
      const leftWall = Matter.Bodies.rectangle(
        sidePad - wallThickness / 2,
        height / 2,
        wallThickness,
        height * 5,
        { isStatic: true, restitution: 0.35, friction: 0.3 },
      )
      const rightWall = Matter.Bodies.rectangle(
        width - sidePad + wallThickness / 2,
        height / 2,
        wallThickness,
        height * 5,
        { isStatic: true, restitution: 0.35, friction: 0.3 },
      )
      Matter.Composite.add(world, [floor, leftWall, rightWall])

      const bodies: {
        body: Matter.Body
        el: HTMLDivElement
        w: number
        h: number
        isCircle: boolean
      }[] = []

      // Compact multi-lane spawn right at the top of the box so ALL pills & circles
      // visibly cascade, collide, tilt, and stack within ~1.0s on mobile & desktop
      const rowStep = isMobile ? 46 : 62

      itemRefs.current.forEach((el, idx) => {
        if (!el) return
        const w = Math.max(44, el.offsetWidth)
        const h = Math.max(32, el.offsetHeight)
        const isCircle = idx >= PHYSICS_TAGS.length

        const minX = sidePad + w / 2 + 4
        const maxX = Math.max(minX, width - sidePad - w / 2 - 4)

        let laneRatio: number
        let startY: number
        if (isCircle) {
          const cIdx = idx - PHYSICS_TAGS.length
          laneRatio = cIdx === 0 ? 0.72 : 0.28
          startY = isMobile ? 38 - cIdx * 76 : 48 - cIdx * 96
        } else {
          const row = Math.floor(idx / 2)
          const col = idx % 2
          laneRatio = col === 0 ? 0.26 + (row % 2) * 0.14 : 0.74 - (row % 2) * 0.14
          startY = (isMobile ? 22 : 34) - row * rowStep - col * 18
        }

        const startX = Math.max(minX, Math.min(maxX, width * laneRatio))
        const initialAngle = isCircle
          ? (idx % 2 === 0 ? 0.25 : -0.25)
          : (idx % 2 === 0 ? -1 : 1) * (0.08 + (idx % 3) * 0.08)

        const body = isCircle
          ? Matter.Bodies.circle(startX, startY, w / 2, {
              restitution: 0.42,
              friction: 0.28,
              frictionAir: 0.008,
              density: 0.0014,
              angle: initialAngle,
            })
          : Matter.Bodies.rectangle(startX, startY, w, h, {
              chamfer: { radius: Math.min(12, h / 2 - 2) },
              restitution: 0.32,
              friction: 0.36,
              frictionAir: 0.009,
              density: 0.0011,
              angle: initialAngle,
            })

        // Give every body an immediate lively drop velocity so motion starts instantly
        Matter.Body.setVelocity(body, {
          x: (idx % 2 === 0 ? 0.8 : -0.8),
          y: isMobile ? 3.8 : 3.2,
        })

        el.style.transform = `translate3d(${(startX - w / 2).toFixed(1)}px, ${(startY - h / 2).toFixed(1)}px, 0) rotate(${initialAngle.toFixed(4)}rad)`
        bodies.push({ body, el, w, h, isCircle })
      })

      Matter.Composite.add(
        world,
        bodies.map((b) => b.body),
      )

      // Unified Pointer Events drag/throw & playful bounce on BOTH Mobile Touch and Desktop Mouse
      // Swiping empty grey area preserves native page scroll (touch-action: pan-y)
      let activeDragConstraint: Matter.Constraint | null = null
      let activePointerId: number | null = null
      let pointerDownPos = { x: 0, y: 0 }
      let pointerMoved = false

      const getLocalPoint = (e: PointerEvent) => {
        const rect = container.getBoundingClientRect()
        return {
          x: e.clientX - rect.left,
          y: e.clientY - rect.top,
        }
      }

      const releaseDrag = () => {
        if (activeDragConstraint) {
          Matter.Composite.remove(world, activeDragConstraint)
          activeDragConstraint = null
        }
        activePointerId = null
      }

      const onPointerDown = (e: PointerEvent) => {
        const pt = getLocalPoint(e)
        pointerDownPos = pt
        pointerMoved = false

        const hit = Matter.Query.point(
          bodies.map((b) => b.body),
          pt,
        ).at(0)
        if (!hit) return

        activePointerId = e.pointerId
        try {
          container.setPointerCapture(e.pointerId)
        } catch {
          // Ignore synthetic events without active pointer capture
        }
        activeDragConstraint = Matter.Constraint.create({
          pointA: { x: pt.x, y: pt.y },
          bodyB: hit,
          pointB: {
            x: pt.x - hit.position.x,
            y: pt.y - hit.position.y,
          },
          stiffness: 0.22,
          damping: 0.12,
        })
        Matter.Composite.add(world, activeDragConstraint)
      }

      const onPointerMove = (e: PointerEvent) => {
        if (!activeDragConstraint || e.pointerId !== activePointerId) return
        const pt = getLocalPoint(e)
        const dx = pt.x - pointerDownPos.x
        const dy = pt.y - pointerDownPos.y
        if (dx * dx + dy * dy > 36) {
          pointerMoved = true
        }
        activeDragConstraint.pointA = {
          x: Math.max(sidePad, Math.min(width - sidePad, pt.x)),
          y: Math.max(12, Math.min(height - bottomPad, pt.y)),
        }
      }

      const onPointerUp = (e: PointerEvent) => {
        if (e.pointerId === activePointerId) {
          releaseDrag()
        }
        // Quick tap anywhere in the box pops the pills playfully upward
        if (!pointerMoved) {
          for (const item of bodies) {
            Matter.Body.setVelocity(item.body, {
              x: (Math.random() - 0.5) * 4.5,
              y: -(5.5 + Math.random() * 4.5),
            })
            Matter.Body.setAngularVelocity(
              item.body,
              (Math.random() - 0.5) * 0.12,
            )
          }
        }
      }

      container.addEventListener('pointerdown', onPointerDown)
      container.addEventListener('pointermove', onPointerMove)
      container.addEventListener('pointerup', onPointerUp)
      container.addEventListener('pointercancel', releaseDrag)

      setMounted(true)

      let ceilingAdded = false
      let rafId = 0
      let lastTime = performance.now()
      let accumulator = 0
      const FIXED_STEP = 1000 / 60

      const tick = (now: number) => {
        // Real-time accurate stepping up to 120ms/7 substeps so mobile 30fps or throttled frames
        // still drop at exact full lively speed (~1s cascade)
        const elapsed = Math.min(120, Math.max(0, now - lastTime))
        lastTime = now
        accumulator += elapsed

        let substeps = 0
        while (accumulator >= FIXED_STEP && substeps < 7) {
          Matter.Engine.update(engine, FIXED_STEP)
          accumulator -= FIXED_STEP
          substeps++

          for (const item of bodies) {
            // Allow playful diagonal lean (±48deg) like theplaya.solutions while blocking 180deg flips
            if (!item.isCircle) {
              const maxTilt = 0.84
              if (item.body.angle > maxTilt || item.body.angle < -maxTilt) {
                Matter.Body.setAngle(
                  item.body,
                  Math.max(-maxTilt, Math.min(maxTilt, item.body.angle)),
                )
                Matter.Body.setAngularVelocity(
                  item.body,
                  item.body.angularVelocity * 0.25,
                )
              }
            }

            // Safety bounds guard so no body ever escapes the container
            const minBodyX = sidePad + item.w * 0.22
            const maxBodyX = width - sidePad - item.w * 0.22
            const maxBodyY = height - bottomPad - item.h * 0.35
            if (
              item.body.position.y > maxBodyY + 14 ||
              item.body.position.x < minBodyX - 20 ||
              item.body.position.x > maxBodyX + 20
            ) {
              Matter.Body.setPosition(item.body, {
                x: Math.max(minBodyX, Math.min(maxBodyX, item.body.position.x)),
                y: Math.min(maxBodyY, item.body.position.y),
              })
              Matter.Body.setVelocity(item.body, {
                x: item.body.velocity.x * 0.35,
                y: Math.min(0, item.body.velocity.y),
              })
            }
          }
        }

        // Add top ceiling once all items have entered the visible container
        if (!ceilingAdded) {
          const allInside = bodies.every(
            (item) => item.body.position.y - item.h / 2 >= 6,
          )
          if (allInside) {
            ceilingAdded = true
            const ceiling = Matter.Bodies.rectangle(
              width / 2,
              -wallThickness / 2 + 4,
              width + wallThickness * 2,
              wallThickness,
              { isStatic: true, restitution: 0.3 },
            )
            Matter.Composite.add(world, ceiling)
          }
        }

        for (const item of bodies) {
          const { x, y } = item.body.position
          const angle = item.body.angle
          item.el.style.transform = `translate3d(${(x - item.w / 2).toFixed(1)}px, ${(y - item.h / 2).toFixed(1)}px, 0) rotate(${angle.toFixed(4)}rad)`
        }

        rafId = window.requestAnimationFrame(tick)
      }
      rafId = window.requestAnimationFrame(tick)

      cleanupPhysics = () => {
        window.cancelAnimationFrame(rafId)
        releaseDrag()
        container.removeEventListener('pointerdown', onPointerDown)
        container.removeEventListener('pointermove', onPointerMove)
        container.removeEventListener('pointerup', onPointerUp)
        container.removeEventListener('pointercancel', releaseDrag)
        Matter.World.clear(world, false)
        Matter.Engine.clear(engine)
      }
    }

    const activate = () => {
      if (hasActivated) return
      hasActivated = true
      if (typeof document !== 'undefined' && 'fonts' in document) {
        void document.fonts.ready.then(() => startPhysics())
      } else {
        startPhysics()
      }
    }

    // Trigger right as the box actually enters the viewport so the user watches the live cascade!
    const checkVisibilityAndStart = () => {
      const rect = container.getBoundingClientRect()
      if (rect.top < window.innerHeight - 40 && rect.bottom > 0) {
        activate()
        observer.disconnect()
        window.removeEventListener('scroll', checkVisibilityAndStart)
      }
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.at(0)?.isIntersecting) {
          activate()
          observer.disconnect()
          window.removeEventListener('scroll', checkVisibilityAndStart)
        }
      },
      { threshold: 0.12 },
    )
    observer.observe(container)
    window.addEventListener('scroll', checkVisibilityAndStart, { passive: true })
    checkVisibilityAndStart()

    // Rebuild Matter.js walls & replay drop whenever viewport switches between Desktop and Mobile
    const resizeObserver = new ResizeObserver((entries) => {
      const entry = entries.at(0)
      if (!entry || !hasActivated) return
      const nextW = Math.round(entry.contentRect.width)
      const nextH = Math.round(entry.contentRect.height)
      if (
        Math.abs(nextW - activeWidth) > 8 ||
        Math.abs(nextH - activeHeight) > 8
      ) {
        window.clearTimeout(resizeTimer)
        resizeTimer = window.setTimeout(() => {
          startPhysics()
        }, 120)
      }
    })
    resizeObserver.observe(container)

    return () => {
      isDisposed = true
      window.clearTimeout(resizeTimer)
      resizeObserver.disconnect()
      observer.disconnect()
      window.removeEventListener('scroll', checkVisibilityAndStart)
      cleanupPhysics?.()
    }
  }, [])

  return (
    <div
      ref={containerRef}
      className={`p-matter ${mounted ? 'is-mounted' : ''}`}
      aria-label="Animation interactive des axes FasoTransit"
    >
      {PHYSICS_TAGS.map((label, idx) => (
        <div
          key={label}
          ref={(el) => {
            itemRefs.current[idx] = el
          }}
          className="p-matter__tag"
        >
          {label}
        </div>
      ))}

      {[0, 1].map((circleIdx) => {
        const refIndex = PHYSICS_TAGS.length + circleIdx
        return (
          <div
            key={`circle-${circleIdx}`}
            ref={(el) => {
              itemRefs.current[refIndex] = el
            }}
            className="p-matter__circle"
            style={{
              color: circleIdx === 0 ? '#f6bef0' : '#66e9a9',
            }}
          >
            <PlayaFooterCircleArrowSvg className="w-full h-full block" />
          </div>
        )
      })}
    </div>
  )
}
