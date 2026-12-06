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
        gravity: { x: 0, y: 0.95, scale: 0.001 },
        positionIterations: 10,
        velocityIterations: 8,
      })
      const world = engine.world

      // Thick static walls inset cleanly inside rounded corners
      const wallThickness = 140
      const bottomPad = isMobile ? 12 : 16
      const sidePad = isMobile ? 10 : 14

      const floor = Matter.Bodies.rectangle(
        width / 2,
        height - bottomPad + wallThickness / 2,
        width + wallThickness * 2,
        wallThickness,
        { isStatic: true, restitution: 0.22, friction: 0.55 },
      )
      const leftWall = Matter.Bodies.rectangle(
        sidePad - wallThickness / 2,
        height / 2,
        wallThickness,
        height * 5,
        { isStatic: true, restitution: 0.22, friction: 0.4 },
      )
      const rightWall = Matter.Bodies.rectangle(
        width - sidePad + wallThickness / 2,
        height / 2,
        wallThickness,
        height * 5,
        { isStatic: true, restitution: 0.22, friction: 0.4 },
      )
      Matter.Composite.add(world, [floor, leftWall, rightWall])

      const bodies: {
        body: Matter.Body
        el: HTMLDivElement
        w: number
        h: number
        isCircle: boolean
      }[] = []

      // Measure unrotated DOM dimensions via offsetWidth/offsetHeight
      // and stagger vertical spawn non-overlapping so bodies never explode or flip 180deg
      let cursorY = isMobile ? 28 : 42

      itemRefs.current.forEach((el, idx) => {
        if (!el) return
        const w = Math.max(44, el.offsetWidth)
        const h = Math.max(32, el.offsetHeight)
        const isCircle = idx >= PHYSICS_TAGS.length

        const minX = sidePad + w / 2 + 4
        const maxX = Math.max(minX, width - sidePad - w / 2 - 4)
        const laneRatio = isCircle
          ? idx % 2 === 0
            ? 0.32
            : 0.72
          : (idx % 3) * 0.34 + 0.16
        const startX = Math.max(minX, Math.min(maxX, width * laneRatio))
        const startY = cursorY - h / 2
        cursorY -= h + (isMobile ? 18 : 26)

        const initialAngle =
          (idx % 2 === 0 ? -1 : 1) * (isCircle ? 0.12 : 0.04 + (idx % 3) * 0.03)

        const body = isCircle
          ? Matter.Bodies.circle(startX, startY, w / 2, {
              restitution: 0.28,
              friction: 0.35,
              frictionAir: 0.02,
              density: 0.0014,
              angle: initialAngle,
            })
          : Matter.Bodies.rectangle(startX, startY, w, h, {
              chamfer: { radius: Math.min(12, h / 2 - 2) },
              restitution: 0.2,
              friction: 0.48,
              frictionAir: 0.024,
              density: 0.0012,
              angle: initialAngle,
            })

        // Position DOM element immediately before showing to prevent flash at (0,0)
        el.style.transform = `translate3d(${(startX - w / 2).toFixed(1)}px, ${(startY - h / 2).toFixed(1)}px, 0) rotate(${initialAngle.toFixed(4)}rad)`
        bodies.push({ body, el, w, h, isCircle })
      })

      Matter.Composite.add(
        world,
        bodies.map((b) => b.body),
      )

      // Desktop drag & throw interaction matching theplaya.solutions
      let mouseConstraint: Matter.MouseConstraint | null = null
      if (!isMobile) {
        const mouse = Matter.Mouse.create(container)
        // Release wheel events so Lenis smooth scroll is never trapped
        const wheelHandler = (mouse as unknown as { mousewheel?: EventListener })
          .mousewheel
        if (wheelHandler) {
          mouse.element.removeEventListener('wheel', wheelHandler)
          mouse.element.removeEventListener('DOMMouseScroll', wheelHandler)
        }
        mouseConstraint = Matter.MouseConstraint.create(engine, {
          mouse,
          constraint: {
            stiffness: 0.18,
            render: { visible: false },
          },
        })
        Matter.Composite.add(world, mouseConstraint)
      }

      // Playful tap impulse on mobile without interfering with vertical scroll
      const onTap = () => {
        if (!isMobile) return
        for (const item of bodies) {
          Matter.Body.applyForce(item.body, item.body.position, {
            x: (Math.random() - 0.5) * 0.015,
            y: -(0.028 + Math.random() * 0.02),
          })
        }
      }
      container.addEventListener('click', onTap)

      setMounted(true)

      let ceilingAdded = false
      let rafId = 0
      let lastTime = performance.now()
      let accumulator = 0
      const FIXED_STEP = 1000 / 60

      const tick = (now: number) => {
        const elapsed = Math.min(50, Math.max(0, now - lastTime))
        lastTime = now
        accumulator += elapsed

        let substeps = 0
        while (accumulator >= FIXED_STEP && substeps < 3) {
          Matter.Engine.update(engine, FIXED_STEP)
          accumulator -= FIXED_STEP
          substeps++

          // Keep text pills readable (prevent wild 180deg upside-down spins)
          for (const item of bodies) {
            if (!item.isCircle) {
              const clampedAngle = Math.max(
                -0.55,
                Math.min(0.55, item.body.angle),
              )
              if (clampedAngle !== item.body.angle) {
                Matter.Body.setAngle(item.body, clampedAngle)
                Matter.Body.setAngularVelocity(item.body, item.body.angularVelocity * 0.3)
              }
            }
            // Safety bounds guard so no body ever leaks outside container
            const minBodyX = sidePad + item.w * 0.25
            const maxBodyX = width - sidePad - item.w * 0.25
            const maxBodyY = height - bottomPad - item.h * 0.35
            if (
              item.body.position.y > maxBodyY + 18 ||
              item.body.position.x < minBodyX - 24 ||
              item.body.position.x > maxBodyX + 24
            ) {
              Matter.Body.setPosition(item.body, {
                x: Math.max(minBodyX, Math.min(maxBodyX, item.body.position.x)),
                y: Math.min(maxBodyY, item.body.position.y),
              })
              Matter.Body.setVelocity(item.body, {
                x: item.body.velocity.x * 0.3,
                y: Math.min(0, item.body.velocity.y),
              })
            }
          }
        }

        // Once every body has entered the container, add a top ceiling so dragged items stay inside
        if (!ceilingAdded) {
          const allInside = bodies.every(
            (item) => item.body.position.y - item.h / 2 >= 8,
          )
          if (allInside) {
            ceilingAdded = true
            const ceiling = Matter.Bodies.rectangle(
              width / 2,
              -wallThickness / 2 + 4,
              width + wallThickness * 2,
              wallThickness,
              { isStatic: true, restitution: 0.25 },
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
        container.removeEventListener('click', onTap)
        if (mouseConstraint) {
          Matter.Composite.remove(world, mouseConstraint)
        }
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

    const checkVisibilityAndStart = () => {
      const rect = container.getBoundingClientRect()
      if (rect.top < window.innerHeight + 360) {
        activate()
        observer.disconnect()
        window.removeEventListener('scroll', checkVisibilityAndStart)
      }
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          activate()
          observer.disconnect()
          window.removeEventListener('scroll', checkVisibilityAndStart)
        }
      },
      { rootMargin: '360px' },
    )
    observer.observe(container)
    window.addEventListener('scroll', checkVisibilityAndStart, { passive: true })
    checkVisibilityAndStart()

    // Rebuild Matter.js walls & drop whenever viewport switches between Desktop and Mobile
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
