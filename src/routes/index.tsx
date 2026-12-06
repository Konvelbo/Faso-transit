import { createFileRoute, useNavigate } from '@tanstack/react-router'
import {
  Anchor,
  ArrowRight,
  Calendar,
  Clock,
  Info,
  MapPin,
  MessageCircle,
  Plane,
  Plus,
  Ship,
  Truck,
} from 'lucide-react'
import { useEffect, useMemo, useRef, useState } from 'react'
import type { CSSProperties } from 'react'
import { PlayaPillButton, SplitActionButton } from '@/components/PlayaBrand'
import {
  BOOKING_MASK_DESKTOP,
  BOOKING_MASK_MOBILE,
  COUNTDOWN_BOTTOM_DESKTOP,
  COUNTDOWN_BOTTOM_MOBILE,
  COUNTDOWN_TOP_DESKTOP,
  COUNTDOWN_TOP_MOBILE,
  ChartsNotchedBgSvg,
  CustomNotchedBgSvg,
  HERO_MASK_DESKTOP,
  HERO_MASK_MOBILE,
  PROCESS_MASKS_DESKTOP,
  PROCESS_MASKS_MOBILE,
  PlayaConnectorArrowDownSvg,
  PlayaConnectorArrowSvg,
  SolutionCardBgSvg,
} from '@/components/PlayaMasks'
import type { QuotePrefill } from '@/components/QuoteAndTrackingSection'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import {
  BURKINA_OFFICES,
  COMPANY_INFO,
  DEPARTURE_SCHEDULE,
  DIASPORA_DROPPOINTS,
  FAQ_ITEMS,
  HERO_TELEMETRY,
  LOGISTICS_SERVICES,
  PORT_CORRIDORS,
  TARIFF_ROWS,
  formatEur,
  formatFcfa,
  whatsappLink,
} from '@/data/transit'
import type { DepartureZone } from '@/data/transit'
import { getMotionTools, refreshScrollTriggers } from '@/lib/motion'

export const Route = createFileRoute('/')({
  component: FasoTransitHomePage,
})

const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Dépôt & Groupage',
    summary:
      'Dépôt à Paris, Lyon, Bruxelles, Montréal ou New York avec pesée transparente et inventaire photo.',
    image: '/images/fret-aerien.jpg',
    imageAlt: 'Chargement fret aérien vers Ouagadougou',
  },
  {
    step: '02',
    title: 'Douane & 4 Ports',
    summary:
      'Dédouanement complet, BESC et transit TRIE depuis Lomé, Abidjan, Tema et Cotonou.',
    image: '/images/port-cotonou.jpg',
    imageAlt: 'Terminal portuaire à conteneurs du Port de Cotonou',
  },
  {
    step: '03',
    title: 'Retrait au Faso',
    summary:
      'Acheminement routier sécurisé et retrait au Secteur 5 de Samadin (Ouaga) ou Bobo-Dioulasso.',
    image: '/images/place-nation-ouaga.jpg',
    imageAlt: 'Monument de la Place de la Nation à Ouagadougou, Burkina Faso',
  },
] as const

const DECK_HIGHLIGHTS = [
  {
    id: 'deck-paris',
    city: 'Paris · Aubervilliers',
    modeLabel: 'Fret Aérien Express',
    mode: 'aerien' as const,
    originQuery: 'Paris',
    dateLabel: 'Départ 12 Déc.',
    etaLabel: 'Arrivée Ouaga 15 Déc.',
    priceHint: 'Dès 4 600 FCFA / kg',
    accent: '#66e9a9',
    image: '/images/fret-aerien.jpg',
    imageAlt: 'Avion cargo fret aérien Paris Ouagadougou',
  },
  {
    id: 'deck-lome',
    city: 'Paris & Lyon · Le Havre',
    modeLabel: 'Groupage Maritime · Lomé',
    mode: 'maritime' as const,
    originQuery: 'Paris',
    dateLabel: 'Départ 19 Déc.',
    etaLabel: 'Corridor Lomé → Samadin',
    priceHint: 'Fût 220 L · 98 000 FCFA',
    accent: '#fad474',
    image: '/images/fret-maritime.jpg',
    imageAlt: 'Porte-conteneurs groupage maritime vers Lomé',
  },
  {
    id: 'deck-bruxelles',
    city: 'Bruxelles · Anvers',
    modeLabel: 'Maritime & Véhicules · Cotonou',
    mode: 'maritime' as const,
    originQuery: 'Bruxelles',
    dateLabel: 'Départ 24 Déc.',
    etaLabel: 'Corridor Cotonou → Ouaga',
    priceHint: '185 000 FCFA / m³',
    accent: '#f6bef0',
    image: '/images/port-cotonou.jpg',
    imageAlt: 'Port Autonome de Cotonou terminal conteneurs',
  },
  {
    id: 'deck-montreal',
    city: 'Montréal & Côte Est USA',
    modeLabel: 'Groupage Amérique · Tema',
    mode: 'maritime' as const,
    originQuery: 'Montréal',
    dateLabel: 'Départ 23 Déc.',
    etaLabel: 'Port de Tema → Ouaga & Bobo',
    priceHint: 'Carton · 45 000 FCFA',
    accent: '#ff9480',
    image: '/images/transport-routier.jpg',
    imageAlt: 'Transport routier conteneurs vers le Burkina Faso',
  },
] as const

const CORRIDOR_HOVER_COLORS = [
  '#fad474',
  '#66e9a9',
  '#f6bef0',
  '#ff9480',
] as const

const ONBOARDING_TIMELINE = [
  {
    step: '1',
    title: 'Dépôt Diaspora ou Port',
    points: [
      'Pesée devant vous ou calcul exact au m³ / carton / fût 220 L',
      'Bordereau nominatif FasoTransit & inventaire scellé',
      'Enlèvement à domicile possible sur Île-de-France, Bruxelles et Montréal',
    ],
    hasArrow: true,
  },
  {
    step: '2',
    title: 'Douane & Transit 4 Ports',
    points: [
      'Prise en charge BESC, connaissement et formalités douanières TRIE',
      'Dépotage sans surestaries à Lomé, Abidjan, Tema et Cotonou',
      'Point d’étape WhatsApp systématique par KONVELBO Samuel',
    ],
    hasArrow: true,
  },
  {
    step: '3',
    title: 'Retrait Samadin ou Bobo',
    points: [
      'Appel direct à votre destinataire dès l’arrivée des camions',
      'Récupération sécurisée au Secteur 5, Samadin (près du marché Paglawiri)',
      'Option livraison domicile sur Ouagadougou et antenne Bobo-Dioulasso',
    ],
    hasArrow: false,
  },
] as const

function StepCounterChain({
  activeStep,
  activeLabel,
}: {
  activeStep: 1 | 2 | 3
  activeLabel: string
}) {
  return (
    <div className="mb-10 flex justify-center">
      <div className="p-counter-chain" aria-label={`Étape ${activeStep} : ${activeLabel}`}>
        {activeStep === 1 ? (
          <span className="p-counter-pill">1 : {activeLabel}</span>
        ) : (
          <span className="p-counter-oval">1</span>
        )}
        <span className="p-counter-line" aria-hidden="true" />
        {activeStep === 2 ? (
          <span className="p-counter-pill">2 : {activeLabel}</span>
        ) : (
          <span className="p-counter-oval">2</span>
        )}
        <span className="p-counter-line" aria-hidden="true" />
        {activeStep === 3 ? (
          <span className="p-counter-pill">3 : {activeLabel}</span>
        ) : (
          <span className="p-counter-oval">3</span>
        )}
      </div>
    </div>
  )
}

function getNextDepartureCountdown(nowMs: number) {
  const cycleSeconds = 4 * 86400 + 9 * 3600 + 24 * 60 + 50
  const elapsed = Math.floor(nowMs / 1000) % cycleSeconds
  const remaining = Math.max(0, cycleSeconds - elapsed)
  const days = Math.floor(remaining / 86400)
  const hours = Math.floor((remaining % 86400) / 3600)
  const minutes = Math.floor((remaining % 3600) / 60)
  const seconds = remaining % 60
  return {
    days: String(days).padStart(2, '0'),
    hours: String(hours).padStart(2, '0'),
    minutes: String(minutes).padStart(2, '0'),
    seconds: String(seconds).padStart(2, '0'),
  }
}

function FasoTransitHomePage() {
  const pageRef = useRef<HTMLElement>(null)
  const navigate = useNavigate()
  const [countdown, setCountdown] = useState({
    days: '04',
    hours: '09',
    minutes: '24',
    seconds: '50',
  })
  const [telemetryIdx, setTelemetryIdx] = useState(0)
  const [deckIdx, setDeckIdx] = useState(0)
  const [zoneFilter, setZoneFilter] = useState<'all' | DepartureZone>('all')
  const [openFaqId, setOpenFaqId] = useState<string>(FAQ_ITEMS[0].id)
  const [hideStickyCta, setHideStickyCta] = useState(false)
  const bookingEndRef = useRef<HTMLElement>(null)

  // Hide mobile fixed bottom CTA when booking banner / footer enters view (works on scroll & resize)
  useEffect(() => {
    const updateStickyVisibility = () => {
      const sentinel = bookingEndRef.current
      if (!sentinel) return
      const rect = sentinel.getBoundingClientRect()
      setHideStickyCta(rect.top < window.innerHeight - 40)
    }
    updateStickyVisibility()
    window.addEventListener('scroll', updateStickyVisibility, { passive: true })
    window.addEventListener('resize', updateStickyVisibility)
    return () => {
      window.removeEventListener('scroll', updateStickyVisibility)
      window.removeEventListener('resize', updateStickyVisibility)
    }
  }, [])

  // Live rolling countdown timer
  useEffect(() => {
    setCountdown(getNextDepartureCountdown(Date.now()))
    const timer = window.setInterval(() => {
      setCountdown(getNextDepartureCountdown(Date.now()))
    }, 1000)
    return () => window.clearInterval(timer)
  }, [])

  // Rotating live parcel telemetry toast inside the Hero
  useEffect(() => {
    const timer = window.setInterval(() => {
      setTelemetryIdx((i) => (i + 1) % HERO_TELEMETRY.length)
    }, 4600)
    return () => window.clearInterval(timer)
  }, [])

  // Auto-cycling departures card deck (exact theplaya.solutions .block-cards-animated)
  useEffect(() => {
    const timer = window.setInterval(() => {
      setDeckIdx((i) => (i + 1) % DECK_HIGHLIGHTS.length)
    }, 3400)
    return () => window.clearInterval(timer)
  }, [])

  // Exact Playa GSAP entrance, reveal & scrubbed parallax choreography
  useEffect(() => {
    const root = pageRef.current
    if (!root) return

    const { gsap, ScrollTrigger } = getMotionTools()
    const isMobile = window.innerWidth <= 768

    const ctx = gsap.context(() => {
      // 1. Crisp hero stagger above the fold
      gsap.from('.js-hero-reveal', {
        y: isMobile ? 22 : 34,
        opacity: 0,
        duration: 0.72,
        stagger: 0.08,
        ease: 'playa-ease',
        clearProps: 'transform,opacity',
      })

      // 2. Playa-style upward scroll reveals (50px desktop / 30px mobile)
      gsap.utils.toArray<HTMLElement>('.js-playa-reveal').forEach((el) => {
        gsap.from(el, {
          y: isMobile ? 28 : 48,
          opacity: 0,
          duration: 0.78,
          ease: 'playa-ease',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: el,
            start: 'top 90%',
            once: true,
          },
        })
      })

      // 3. Solutions Cards Scroll Parallax & Alternating Tilt on BOTH Desktop & Mobile:
      //    Smoothly glides up & tilts into alternating -1.8deg / +1.8deg (desktop) and -1.5deg / +1.5deg (mobile)
      const mm = gsap.matchMedia()
      mm.add(
        {
          isDesktop: '(min-width: 769px)',
          isMobileView: '(max-width: 768px)',
        },
        (context) => {
          const { isDesktop } = context.conditions as {
            isDesktop: boolean
            isMobileView: boolean
          }

          const solutionCards =
            gsap.utils.toArray<HTMLElement>('.js-solution-card')
          solutionCards.forEach((card, idx) => {
            const targetRotate = isDesktop
              ? idx % 2 === 0
                ? -1.8
                : 1.8
              : idx % 2 === 0
                ? -1.5
                : 1.5
            const startY = isDesktop
              ? Math.min(144, Math.max(96, window.innerWidth * 0.1))
              : 52

            gsap.fromTo(
              card,
              { y: startY, rotate: 0 },
              {
                y: 0,
                rotate: targetRotate,
                ease: 'none',
                scrollTrigger: {
                  trigger: card,
                  start: isDesktop ? 'top bottom+=70' : 'top bottom+=30',
                  end: isDesktop ? 'center center+=60' : 'center center+=40',
                  scrub: 0.55,
                  invalidateOnRefresh: true,
                },
              },
            )
          })

          // 4. Scrubbed parallax & slight tilt on the two pink chart cards (desktop)
          if (isDesktop) {
            const pinkCards = gsap.utils.toArray<HTMLElement>('.js-pink-scrub')
            if (pinkCards[0]) {
              gsap.fromTo(
                pinkCards[0],
                { y: 24, rotate: 2.8 },
                {
                  y: -26,
                  rotate: 1.2,
                  ease: 'none',
                  scrollTrigger: {
                    trigger: '.p-charts-grid',
                    start: 'top bottom',
                    end: 'bottom top',
                    scrub: 0.8,
                  },
                },
              )
            }
            if (pinkCards[1]) {
              gsap.fromTo(
                pinkCards[1],
                { y: 42, rotate: -2.4 },
                {
                  y: -14,
                  rotate: -0.9,
                  ease: 'none',
                  scrollTrigger: {
                    trigger: '.p-charts-grid',
                    start: 'top bottom',
                    end: 'bottom top',
                    scrub: 0.8,
                  },
                },
              )
            }
          }
        },
      )
    }, root)

    const rafId = window.requestAnimationFrame(() => {
      ScrollTrigger.refresh()
    })

    return () => {
      window.cancelAnimationFrame(rafId)
      ctx.revert()
    }
  }, [])

  const filteredDepartures = useMemo(() => {
    if (zoneFilter === 'all') return DEPARTURE_SCHEDULE
    return DEPARTURE_SCHEDULE.filter((d) => d.zone === zoneFilter)
  }, [zoneFilter])

  const activeTelemetry = HERO_TELEMETRY[telemetryIdx]
  const activeFaq =
    FAQ_ITEMS.find((item) => item.id === openFaqId) ?? FAQ_ITEMS[0]

  // Navigate to dedicated /devis page with optional prefill query params
  const goToDevis = (prefill?: QuotePrefill) => {
    void navigate({
      to: '/devis',
      search: prefill
        ? {
            mode: prefill.mode,
            origin: prefill.origin,
            measure: prefill.measure,
            note: prefill.note,
          }
        : {},
    })
  }

  // Inline CSS custom properties for exact SVG masks
  const heroMaskStyle = {
    '--hero-mask-desktop': HERO_MASK_DESKTOP,
    '--hero-mask-mobile': HERO_MASK_MOBILE,
  } as CSSProperties

  const countdownTopStyle = {
    '--cd-top-desktop': COUNTDOWN_TOP_DESKTOP,
    '--cd-top-mobile': COUNTDOWN_TOP_MOBILE,
  } as CSSProperties

  const countdownBotStyle = {
    '--cd-bot-desktop': COUNTDOWN_BOTTOM_DESKTOP,
    '--cd-bot-mobile': COUNTDOWN_BOTTOM_MOBILE,
  } as CSSProperties

  const bookingMaskStyle = {
    '--booking-mask-desktop': BOOKING_MASK_DESKTOP,
    '--booking-mask-mobile': BOOKING_MASK_MOBILE,
  } as CSSProperties

  return (
    <main ref={pageRef} className="bg-white text-black">
      {/* =====================================================================
          SECTION 1 — HERO (Exact Playa 1360x570 SVG Mask + Interlocked Countdown)
          ===================================================================== */}
      <section className="p-hero">
        <div className="p-container">
          <div className="grid grid-cols-1 items-start gap-4 text-center md:gap-6 md:text-left lg:grid-cols-12 lg:gap-8">
            <div className="js-hero-reveal lg:col-span-7">
              <h1 className="p-title-hero">
                Votre fret et vos colis
                <br />
                Vers le Burkina Faso
                <br />
                Suivis par votre équipe
              </h1>
            </div>

            <div className="js-hero-reveal flex flex-col items-center gap-5 md:items-start lg:col-span-4 lg:col-start-9">
              <p className="p-body-1 max-w-[44ch] text-[#1e1e1e]">
                Fret aérien express, groupage maritime, dédouanement et transit
                routier depuis Lomé, Abidjan, Tema et Cotonou jusqu’à
                Ouagadougou &amp; Bobo-Dioulasso avec{' '}
                <strong className="font-medium text-black">
                  {COMPANY_INFO.founderName}
                </strong>
                .
              </p>

              <div className="hidden md:block">
                <PlayaPillButton
                  label="Demander une cotation"
                  size="lg"
                  onClick={() => goToDevis()}
                />
              </div>
            </div>
          </div>

          {/* Exact Playa 1360x570 (desktop) / 355x554 (mobile) Masked Hero Visual Stage */}
          <div className="p-hero-stage js-hero-reveal">
            <div className="p-hero-stage__masked" style={heroMaskStyle}>
              <img
                src="/images/monument-heros-ouaga.jpg"
                alt="Monument aux Héros Nationaux à Ouagadougou, Burkina Faso — hub FasoTransit"
                className="p-hero-stage__img"
                loading="eager"
                fetchPriority="high"
                decoding="async"
              />
              <div className="p-hero-stage__scrim" aria-hidden="true" />
            </div>

            {/* Top-Right Interlocked Frosted Intro Card (400x158 SVG mask) */}
            <div className="p-countdown-top" style={countdownTopStyle}>
              <p className="text-[17px] leading-[1.15] font-normal text-black sm:text-[20px] lg:text-[calc(1.55*var(--u))]">
                Prochain départ groupage
                <br />
                Europe &amp; Amérique → Ouaga
              </p>
              <p className="flex items-center gap-1.5 pr-12 text-xs font-normal text-black/80 sm:text-sm">
                <Clock size={14} className="shrink-0" aria-hidden="true" />
                <span>Clôture Paris &amp; Bruxelles imminente</span>
              </p>
            </div>

            {/* Interlocked Pink Rolling Countdown Card (400x102 SVG mask) */}
            <div
              className="p-countdown-bottom"
              style={countdownBotStyle}
              aria-label="Compte à rebours avant le prochain départ"
            >
              <div className="p-cd-cell">
                <div className="p-cd-reel">
                  <span key={`d-${countdown.days}`} className="p-cd-digit">
                    {countdown.days}
                  </span>
                </div>
                <span className="p-cd-label">Jours</span>
              </div>
              <span className="p-cd-colon" aria-hidden="true">
                :
              </span>
              <div className="p-cd-cell">
                <div className="p-cd-reel">
                  <span key={`h-${countdown.hours}`} className="p-cd-digit">
                    {countdown.hours}
                  </span>
                </div>
                <span className="p-cd-label">Heures</span>
              </div>
              <span className="p-cd-colon" aria-hidden="true">
                :
              </span>
              <div className="p-cd-cell">
                <div className="p-cd-reel">
                  <span key={`m-${countdown.minutes}`} className="p-cd-digit">
                    {countdown.minutes}
                  </span>
                </div>
                <span className="p-cd-label">Min</span>
              </div>
              <span className="p-cd-colon" aria-hidden="true">
                :
              </span>
              <div className="p-cd-cell">
                <div className="p-cd-reel">
                  <span key={`s-${countdown.seconds}`} className="p-cd-digit">
                    {countdown.seconds}
                  </span>
                </div>
                <span className="p-cd-label">Sec</span>
              </div>
            </div>

            {/* Bottom-Left Frosted Live Telemetry Notification Toast */}
            <div
              key={activeTelemetry.code}
              className="p-hero-toast"
              role="status"
              aria-live="polite"
            >
              <span
                className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-black text-white"
                aria-hidden="true"
              >
                <Info size={13} strokeWidth={2.2} />
              </span>
              <div className="min-w-0 space-y-0.5">
                <div className="flex items-center justify-between gap-2 text-xs text-black/65">
                  <span className="font-medium text-black">
                    {COMPANY_INFO.brandName} · {activeTelemetry.code}
                  </span>
                  <span>{activeTelemetry.timeLabel}</span>
                </div>
                <p className="text-sm leading-snug font-normal text-black lg:text-[calc(1.12*var(--u))]">
                  {activeTelemetry.status}
                </p>
                <p className="text-xs text-black/65">{activeTelemetry.route}</p>
              </div>
            </div>

            <span className="p-hero-landmark">
              Monument aux Héros Nationaux · Ouagadougou
            </span>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 2 — STATS CIRCLES (Exact Playa 270px Radial Glow Circles)
          ===================================================================== */}
      <section className="p-section">
        <div className="p-container">
          <div className="js-playa-reveal grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="space-y-4 text-center md:text-left lg:col-span-6">
              <h2 className="p-title-2">
                La diaspora mérite un transit fiable, transparent et sans
                mauvaise surprise
              </h2>
              <p className="p-body-1 mx-auto max-w-[54ch] text-[#4d4d4d] md:mx-0">
                Des ports côtiers jusqu’au Secteur 5 de Samadin à Ouagadougou,
                chaque carton, fût 220 L ou conteneur bénéficie d’un tarif clair
                au kilo ou au m³ et d’un suivi WhatsApp direct avec{' '}
                <strong className="font-medium text-black">
                  {COMPANY_INFO.founderName}
                </strong>{' '}
                au{' '}
                <a
                  href={whatsappLink(
                    'Bonjour KONVELBO Samuel, je souhaite des informations sur un envoi vers le Burkina Faso.',
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-black underline underline-offset-4 hover:opacity-70"
                >
                  {COMPANY_INFO.phoneDisplay}
                </a>
                .
              </p>
            </div>

            <div className="p-stats-circles lg:col-span-6">
              <div
                className="p-stat-circle"
                style={{ '--glow': '#fad474' } as CSSProperties}
              >
                <span className="p-stat-circle__num tabular-nums">72h</span>
                <span className="p-stat-circle__label">
                  Délai express fret aérien Europe → Ouagadougou
                </span>
              </div>

              <div
                className="p-stat-circle"
                style={{ '--glow': '#66e9a9' } as CSSProperties}
              >
                <span className="p-stat-circle__num tabular-nums">4 Ports</span>
                <span className="p-stat-circle__label">
                  Lomé, Abidjan, Tema et Cotonou maîtrisés
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 3 — 3-STEP PROCESS CARDS (Exact 380x408 Notched SVG Masks + Arrows)
          ===================================================================== */}
      <section className="p-section">
        <div className="p-container">
          <div className="js-playa-reveal mb-12 text-center">
            <h2 className="p-title-2 mx-auto max-w-[20ch]">
              De votre ville de départ jusqu’à Samadin en 3 étapes
            </h2>
          </div>

          <div className="p-process-row js-playa-reveal">
            {PROCESS_STEPS.map((item, idx) => {
              const maskStyle = {
                '--proc-mask-desktop': PROCESS_MASKS_DESKTOP[idx],
                '--proc-mask-mobile': PROCESS_MASKS_MOBILE[idx],
              } as CSSProperties

              return (
                <div key={item.step} className="p-process-item">
                  <div className="p-process-card" style={maskStyle}>
                    <img
                      src={item.image}
                      alt={item.imageAlt}
                      className="p-process-card__img"
                      loading="eager"
                      decoding="async"
                    />
                    <div className="p-process-card__scrim" aria-hidden="true" />
                    <div className="p-process-card__body">
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/75 text-sm font-medium tabular-nums text-white">
                        {item.step}
                      </span>

                      <div className="space-y-2.5">
                        <h3 className="p-title-4 text-white">{item.title}</h3>
                        <p className="mx-auto max-w-[26ch] text-sm leading-relaxed text-white/90">
                          {item.summary}
                        </p>
                      </div>
                    </div>
                  </div>

                  {idx < PROCESS_STEPS.length - 1 && (
                    <>
                      <PlayaConnectorArrowSvg className="p-process-arrow-desktop" />
                      <PlayaConnectorArrowDownSvg className="p-process-arrow-mobile" />
                    </>
                  )}
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 4 — STEP 1 CHAIN + NOTCHED CHARTS BLOCK (900x460 + 2 Pink Cards)
          ===================================================================== */}
      <section className="p-section">
        <div className="p-container">
          <StepCounterChain activeStep={1} activeLabel="Douane & Traçabilité" />

          <div className="js-playa-reveal mb-12 text-center">
            <h2 className="p-title-2 mx-auto max-w-[22ch]">
              Un pilotage complet de la chaîne portuaire et douanière
            </h2>
            <p className="p-body-1 mx-auto mt-4 max-w-[56ch] text-[#4d4d4d]">
              BESC, déclarations TRIE, dépotage rapide sans surestaries et
              alertes WhatsApp jusqu’au déchargement final au Burkina Faso.
            </p>
          </div>

          <div className="p-charts-grid js-playa-reveal">
            {/* Left 900x460 Notched Light-Grey Panel with Animated Freight Telemetry Rings */}
            <div className="p-charts-panel">
              <ChartsNotchedBgSvg />

              <div className="relative z-10 grid w-full grid-cols-1 items-center gap-8 md:grid-cols-2">
                {/* Ring Chart 1: Dédouanement & Fiabilité */}
                <div className="flex flex-col items-center text-center">
                  <svg
                    viewBox="0 0 220 220"
                    className="h-44 w-44 sm:h-52 sm:w-52 lg:h-[calc(15.5*var(--u))] lg:w-[calc(15.5*var(--u))]"
                    role="img"
                    aria-label="98 pour cent de dossiers dédouanés sans surestaries"
                  >
                    <circle
                      cx="110"
                      cy="110"
                      r="86"
                      fill="none"
                      stroke="#e2e2e2"
                      strokeWidth="16"
                    />
                    <circle
                      cx="110"
                      cy="110"
                      r="86"
                      fill="none"
                      stroke="#66e9a9"
                      strokeWidth="16"
                      strokeLinecap="round"
                      strokeDasharray="540"
                      strokeDashoffset="32"
                      transform="rotate(-90 110 110)"
                    />
                    <circle
                      cx="110"
                      cy="110"
                      r="60"
                      fill="none"
                      stroke="#fad474"
                      strokeWidth="12"
                      strokeLinecap="round"
                      strokeDasharray="377"
                      strokeDashoffset="76"
                      transform="rotate(-90 110 110)"
                    />
                    <text
                      x="110"
                      y="105"
                      textAnchor="middle"
                      fill="#000000"
                      fontSize="30"
                      fontWeight="500"
                    >
                      98%
                    </text>
                    <text
                      x="110"
                      y="128"
                      textAnchor="middle"
                      fill="#4d4d4d"
                      fontSize="12"
                    >
                      Sans surestaries
                    </text>
                  </svg>
                  <p className="mt-2 text-sm font-medium text-black">
                    Dépotage &amp; transit TRIE rapide
                  </p>
                </div>

                {/* Bar & Corridor Split Chart */}
                <div className="space-y-4 px-2">
                  <p className="text-sm font-medium text-black">
                    Répartition des arrivages vers Ouagadougou &amp; Bobo
                  </p>
                  {[
                    { label: 'Port de Lomé (Togo)', pct: '92%', color: '#66e9a9', note: '48–72h route' },
                    { label: 'Fret Aérien CDG / BRU', pct: '86%', color: '#fad474', note: '3–5 jours' },
                    { label: 'Port d’Abidjan (RCI)', pct: '78%', color: '#f6bef0', note: 'Axe Bobo' },
                    { label: 'Ports Tema & Cotonou', pct: '72%', color: '#ff9480', note: 'USA & Véhicules' },
                  ].map((bar) => (
                    <div key={bar.label} className="space-y-1.5">
                      <div className="flex items-center justify-between text-xs font-medium text-black">
                        <span>{bar.label}</span>
                        <span className="text-[#4d4d4d] tabular-nums">{bar.note}</span>
                      </div>
                      <div className="h-3 w-full overflow-hidden rounded-full bg-white">
                        <div
                          className="h-full rounded-full"
                          style={{
                            width: bar.pct,
                            backgroundColor: bar.color,
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Overlapping Scrubbed Pink Floating Cards (matching theplaya.solutions!) */}
            <div className="p-charts-pink-stack">
              <div
                className="p-pink-float-card js-pink-scrub"
                style={{ backgroundColor: '#f6bef0' }}
              >
                <span className="text-xs font-medium uppercase tracking-wide text-black/75">
                  Dédouanement clé en main
                </span>
                <p className="p-title-4 mt-3 text-black">
                  BESC, transit TRIE &amp; dépotage gérés de bout en bout
                </p>
                <p className="mt-3 text-sm text-black/80">
                  Vous déposez vos colis ou nous transmettez votre connaissement
                  : notre équipe au Burkina s’occupe des formalités portuaires.
                </p>
              </div>

              <div
                className="p-pink-float-card js-pink-scrub"
                style={{ backgroundColor: '#f1a2e8' }}
              >
                <span className="text-xs font-medium uppercase tracking-wide text-black/75">
                  Suivi humain 7j/7
                </span>
                <p className="p-title-4 mt-3 text-black">
                  Ligne WhatsApp directe {COMPANY_INFO.phoneDisplay}
                </p>
                <p className="mt-3 text-sm text-black/80">
                  Photos au chargement, avis d’arrivée portuaire et confirmation
                  de retrait à Samadin avec {COMPANY_INFO.founderName}.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 5 — STEP 2 CHAIN + 4 PORT CORRIDORS HOVER-REVEAL CARDS (326x400)
          ===================================================================== */}
      <section id="corridors" className="p-section">
        <div className="p-container">
          <StepCounterChain activeStep={2} activeLabel="4 Corridors Portuaires" />

          <div className="js-playa-reveal mb-12 text-center">
            <h2 className="p-title-2 mx-auto max-w-[22ch]">
              Transport routier depuis les 4 grands ports côtiers
            </h2>
            <p className="p-body-1 mx-auto mt-4 max-w-[56ch] text-[#4d4d4d]">
              Survolez un corridor portuaire pour découvrir ses délais routiers
              et lancer directement une cotation dédiée.
            </p>
          </div>

          <div className="p-icons-grid js-playa-reveal">
            {PORT_CORRIDORS.map((corridor, idx) => {
              const hoverColor = CORRIDOR_HOVER_COLORS[idx % CORRIDOR_HOVER_COLORS.length]
              const IconComp =
                idx === 0
                  ? Anchor
                  : idx === 1
                    ? Ship
                    : idx === 2
                      ? Truck
                      : Plane

              return (
                <article
                  key={corridor.id}
                  className="p-icon-card"
                  style={{ '--hover-color': hoverColor } as CSSProperties}
                  onClick={() =>
                    goToDevis({
                      mode: 'portuaire',
                      origin: corridor.port,
                      measure: '28',
                      note: `Transit & routage depuis ${corridor.port} (${corridor.country}) vers le Burkina Faso.`,
                    })
                  }
                >
                  <div className="p-icon-card__media">
                    <div className="p-icon-card__emblem">
                      <span className="flex h-16 w-16 items-center justify-center rounded-full bg-white text-black">
                        <IconComp size={28} strokeWidth={1.7} aria-hidden="true" />
                      </span>
                      <span className="rounded-full bg-white px-3.5 py-1 text-xs font-medium text-black tabular-nums">
                        {corridor.distanceOuaga} · {corridor.transitTime}
                      </span>
                    </div>
                  </div>

                  <div className="p-icon-card__body">
                    <h3 className="p-title-4 text-black">{corridor.port}</h3>
                    <p className="mt-1 text-sm font-medium text-black/70">
                      {corridor.country} · {corridor.specialty}
                    </p>

                    <div className="p-icon-card__desc-wrap">
                      <div className="p-icon-card__desc">
                        <p className="text-[13px] leading-snug text-black/85">
                          {corridor.description}
                        </p>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation()
                            goToDevis({
                              mode: 'portuaire',
                              origin: corridor.port,
                              measure: '28',
                              note: `Transit & routage depuis ${corridor.port} (${corridor.country}).`,
                            })
                          }}
                          className="mt-2.5 inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-black px-4 py-1.5 text-xs font-medium uppercase tracking-wide text-white"
                        >
                          <span>Coter cet axe</span>
                          <ArrowRight size={13} aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              )
            })}
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 6 — STEP 3 CHAIN + ANIMATED CYCLING DEPARTURES DECK
          ===================================================================== */}
      <section className="p-section">
        <div className="p-container">
          <StepCounterChain activeStep={3} activeLabel="Prochains Départs" />

          <div className="js-playa-reveal grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            {/* Left: Authentic Playa Auto-Cycling Card Deck (.block-cards-animated) */}
            <div className="lg:col-span-6">
              <div className="p-deck-stage" aria-label="Aperçu rotatif des prochains départs">
                {DECK_HIGHLIGHTS.map((card, idx) => {
                  const total = DECK_HIGHLIGHTS.length
                  const isCurrent = idx === deckIdx
                  const isNext = idx === (deckIdx + 1) % total
                  const isLeave = idx === (deckIdx - 1 + total) % total
                  const stateClass = isCurrent
                    ? 'is-current'
                    : isNext
                      ? 'is-next'
                      : isLeave
                        ? 'is-leave'
                        : ''

                  return (
                    <div
                      key={card.id}
                      className={`p-deck-card ${stateClass}`}
                      style={{
                        border: isCurrent ? '1px solid rgba(0,0,0,0.08)' : undefined,
                      }}
                    >
                      <div className="flex items-start justify-between gap-3">
                        <img
                          src={card.image}
                          alt={card.imageAlt}
                          className="h-16 w-16 rounded-full object-cover"
                          loading="eager"
                          decoding="async"
                        />
                        <span
                          className="rounded-full px-3.5 py-1.5 text-xs font-medium text-black"
                          style={{ backgroundColor: card.accent }}
                        >
                          {card.dateLabel}
                        </span>
                      </div>

                      <div className="space-y-1.5">
                        <p className="text-xs font-medium uppercase tracking-wide text-black/60">
                          {card.modeLabel}
                        </p>
                        <h3 className="p-title-4 text-black">{card.city}</h3>
                        <p className="text-sm text-[#4d4d4d]">{card.etaLabel}</p>
                        <p className="pt-1 text-base font-semibold text-black tabular-nums">
                          {card.priceHint}
                        </p>
                      </div>

                      <PlayaPillButton
                        label="Réserver sur ce départ"
                        size="sm"
                        onClick={() =>
                          goToDevis({
                            mode: card.mode,
                            origin: card.originQuery,
                            measure: card.mode === 'aerien' ? '15' : '1.5',
                            note: `Réservation sur le départ ${card.city} (${card.dateLabel}).`,
                          })
                        }
                      />
                    </div>
                  )
                })}
              </div>

              {/* Manual Deck Indicator Pills */}
              <div className="mt-4 flex items-center gap-2 pl-2">
                {DECK_HIGHLIGHTS.map((item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    aria-label={`Afficher le départ ${item.city}`}
                    onClick={() => setDeckIdx(idx)}
                    className={`h-2.5 cursor-pointer rounded-full transition-all duration-300 ${
                      idx === deckIdx
                        ? 'w-9 bg-black'
                        : 'w-2.5 bg-black/20 hover:bg-black/45'
                    }`}
                  />
                ))}
              </div>
            </div>

            {/* Right: Editorial Copy & Action */}
            <div className="space-y-5 text-center md:text-left lg:col-span-6">
              <h2 className="p-title-2">
                Des départs réguliers depuis l’Europe et l’Amérique vers le Faso
              </h2>
              <p className="p-body-1 mx-auto max-w-[52ch] text-[#4d4d4d] md:mx-0">
                Chaque semaine en fret aérien express et toutes les deux
                semaines en groupage maritime, nos conteneurs et vols cargo
                relient Paris, Lyon, Bruxelles, Montréal et New York à
                Ouagadougou et Bobo-Dioulasso.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-3 md:justify-start">
                <SplitActionButton
                  label="Voir le calendrier complet"
                  scrollTo="#tarifs"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 7 — EXACT PLAYA STAGGERED NOTCHED SOLUTIONS SHOWCASE
          670x536 cards · -60px overlap · 100px horizontal diagonal interlock
          Desktop scroll scrub: translateY(10vw -> 0) + rotate(0 -> -1.5deg / +1.5deg)
          ===================================================================== */}
      <section id="services" className="p-section">
        <div className="p-container">
          <div className="p-solutions-wrapper">
            <img
              src="/images/cathedrale-ouaga.jpg"
              alt="Cathédrale de l’Immaculée Conception de Ouagadougou au Burkina Faso"
              className="p-solutions-bg"
              loading="eager"
              decoding="async"
            />
            <div className="p-solutions-scrim" aria-hidden="true" />

            <div className="p-solutions-title">
              <h2 className="p-title-2 text-white">
                Nos 4 solutions logistiques sur-mesure,
                <br className="hidden sm:block" /> pensées pour le Burkina Faso
              </h2>
            </div>

            <div className="p-solutions-cards">
              {LOGISTICS_SERVICES.map((service, idx) => {
                const isEven = idx % 2 === 1
                const fillColor =
                  service.cardBg === 'grey' ? '#F6F6F6' : '#FFFFFF'
                const servicePrefill: QuotePrefill = {
                  mode: service.mode,
                  measure:
                    service.mode === 'aerien'
                      ? '15'
                      : service.mode === 'maritime'
                        ? '2'
                        : '28',
                  note: `Demande pour : ${service.title}.`,
                }

                return (
                  <div
                    key={service.id}
                    className={`p-solution-card js-solution-card ${
                      isEven
                        ? 'p-solution-card--even'
                        : 'p-solution-card--odd'
                    }`}
                    style={{ zIndex: idx + 1 }}
                  >
                    <article
                      className="p-solution-inner"
                      onClick={() => goToDevis(servicePrefill)}
                    >
                      <SolutionCardBgSvg fill={fillColor} />

                      {/* Exact Playa Top-Right Blurred KPI Halo Circle */}
                      <div
                        className="p-solution-kpi"
                        style={{ '--glow': service.glowColor } as CSSProperties}
                      >
                        <span className="whitespace-nowrap text-[17px] font-medium leading-none text-black tabular-nums lg:text-[calc(2.15*var(--u))]">
                          {service.kpiValue}
                        </span>
                        <span className="mt-1 max-w-[12ch] text-[11px] leading-tight text-black lg:text-[calc(0.92*var(--u))]">
                          {service.kpiLabel}
                        </span>
                      </div>

                      {/* Title */}
                      <h3 className="p-solution-title">{service.title}</h3>

                      {/* Crisp 2-line Description directly under title (left column only) */}
                      <p className="p-solution-desc">{service.description}</p>

                      {/* Bottom-aligned Keypoint Pills (flex-grow: 1) */}
                      <div className="p-solution-keypoints">
                        {service.tags.map((tag) => (
                          <span key={tag} className="p-solution-pill">
                            {tag}
                          </span>
                        ))}
                      </div>

                      {/* Split CTA Pill + Circle Arrow */}
                      <div
                        className="p-solution-action"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <SplitActionButton
                          label="Obtenir un tarif"
                          onClick={() => goToDevis(servicePrefill)}
                        />
                      </div>
                    </article>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 8 — CUSTOM SOLUTION NOTCHED CARD: POINTS DE DÉPÔT & RETRAIT
          ===================================================================== */}
      <section id="agences" className="p-section">
        <div className="p-container space-y-12">
          {/* Exact 1360x426 Notched Diaspora Partner Agencies Card + Tilted Pink Callout */}
          <div className="p-custom-card js-playa-reveal">
            <CustomNotchedBgSvg />

            <div className="relative z-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
              <div className="space-y-4 lg:col-span-6 lg:pb-24">
                <h2 className="p-title-2 text-black">
                  Points de dépôt Diaspora
                </h2>
                <p className="p-body-1 max-w-[46ch] text-[#4d4d4d]">
                  Déposez vos cartons, fûts bleus 220 L ou équipements dans l’un
                  de nos 5 relais partenaires en Europe et en Amérique du Nord.
                </p>
                <div className="pt-2">
                  <SplitActionButton
                    label="Planifier un dépôt WhatsApp"
                    variant="mint"
                    href={whatsappLink(
                      `Bonjour ${COMPANY_INFO.founderName}, je souhaite connaître l’adresse exacte et les horaires du point de dépôt le plus proche de chez moi.`,
                    )}
                    external
                  />
                </div>
              </div>

              <div className="divide-y divide-black/10 lg:col-span-5 lg:col-start-8 lg:pt-2">
                {DIASPORA_DROPPOINTS.map((point) => (
                  <div key={point.id} className="py-3.5 first:pt-0 last:pb-0">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="text-base font-medium text-black">
                        {point.city} · {point.country}
                      </h3>
                      <span className="text-xs font-medium text-black/65">
                        {point.hours}
                      </span>
                    </div>
                    <p className="mt-1 text-sm text-[#3a3a3a]">{point.address}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-custom-tilted-badge mt-6 lg:mt-0">
              Enlèvement à domicile disponible en Île-de-France, Bruxelles et
              Grand Montréal sur simple appel WhatsApp.
            </div>
          </div>

          {/* 2 Real 4K Burkinabe Monument Pickup Offices (Ouagadougou Samadin & Bobo-Dioulasso) */}
          <div className="js-playa-reveal pt-4">
            <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
              <div>
                <h3 className="p-title-3 text-black">
                  Bureaux de récupération au Burkina Faso
                </h3>
                <p className="p-body-1 mt-2 max-w-[54ch] text-[#4d4d4d]">
                  Vos proches récupèrent leurs colis en toute sécurité sur
                  présentation de la CNIB et du numéro de bordereau.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
              {BURKINA_OFFICES.map((office) => (
                <article
                  key={office.id}
                  className="overflow-hidden rounded-[32px] bg-[#f6f6f6]"
                >
                  {office.image && (
                    <div className="relative h-64 w-full overflow-hidden sm:h-72">
                      <img
                        src={office.image}
                        alt={office.imageAlt ?? office.city}
                        className="h-full w-full object-cover"
                        loading="eager"
                        decoding="async"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                      <span className="absolute bottom-4 left-5 rounded-full bg-black/75 px-3.5 py-1.5 text-xs font-medium text-white">
                        {office.monumentCaption}
                      </span>
                    </div>
                  )}

                  <div className="space-y-3 p-7 sm:p-8">
                    <h4 className="p-title-4 text-black">{office.city}</h4>
                    <p className="flex items-start gap-2 text-base font-medium text-black">
                      <MapPin
                        size={18}
                        className="mt-1 shrink-0"
                        aria-hidden="true"
                      />
                      <span>{office.address}</span>
                    </p>
                    <p className="text-sm text-[#4d4d4d]">
                      {office.role} · {office.hours}
                    </p>
                    <p className="text-sm font-medium text-black tabular-nums">
                      {office.contactNote}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 9 — 3-COLUMN FULL-WIDTH HAIRLINE ARROW TIMELINE (.block-arrows)
          ===================================================================== */}
      <section className="p-section">
        <div className="p-container">
          <div className="js-playa-reveal mb-10 max-w-3xl space-y-3 text-center md:mb-12 md:text-left">
            <h2 className="p-title-2">
              Un processus clair, sans frais cachés ni blocage douanier
            </h2>
          </div>

          <div className="p-arrows-row js-playa-reveal">
            {ONBOARDING_TIMELINE.map((col) => (
              <div key={col.step} className="p-arrow-item">
                <div className="p-arrow-head">
                  <span className="p-arrow-oval">{col.step}</span>
                  <span
                    className={`p-arrow-line ${col.hasArrow ? 'p-arrow-line--tip' : 'p-arrow-line--last'}`}
                    aria-hidden="true"
                  />
                </div>

                <div className="p-arrow-item__content space-y-3 md:space-y-4">
                  <h3 className="p-title-4 text-black">{col.title}</h3>

                  <ul className="space-y-2 text-sm leading-relaxed text-[#3a3a3a] lg:text-base">
                    {col.points.map((pt) => (
                      <li key={pt} className="flex items-start gap-2.5">
                        <span
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-black"
                          aria-hidden="true"
                        />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 10 — TARIFS (kg / m³) & CALENDRIER DES PROCHAINS DÉPARTS
          ===================================================================== */}
      <section id="tarifs" className="p-section">
        <div className="p-container">
          <div className="js-playa-reveal mb-10 flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-2xl space-y-3">
              <h2 className="p-title-1">
                Tarifs au kilo, au m³ &amp; prochains départs
              </h2>
              <p className="p-body-1 text-[#4d4d4d]">
                Cliquez sur une ligne tarifaire ou un départ pour ouvrir la page
                de devis rapide déjà pré-remplie.
              </p>
            </div>
            <SplitActionButton
              label="Ouvrir le devis rapide"
              onClick={() => goToDevis()}
            />
          </div>

          <Tabs
            defaultValue="tarifs"
            onValueChange={() => {
              window.setTimeout(() => refreshScrollTriggers(), 60)
            }}
            className="space-y-8"
          >
            <TabsList>
              <TabsTrigger value="tarifs">
                Grille tarifaire (kg &amp; m³)
              </TabsTrigger>
              <TabsTrigger value="calendrier">
                Calendrier des départs (Europe &amp; Amérique)
              </TabsTrigger>
            </TabsList>

            {/* Tab 1: Complete Tariffs Grid */}
            <TabsContent value="tarifs">
              <div className="divide-y divide-black/12 border-y border-black/12">
                {TARIFF_ROWS.map((row) => (
                  <div
                    key={row.id}
                    className="grid grid-cols-1 items-center gap-4 py-5 transition-colors hover:bg-[#f6f6f6]/70 sm:px-4 md:grid-cols-12"
                  >
                    <div className="space-y-1 md:col-span-5">
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          className="rounded-full px-3 py-0.5 text-xs font-medium text-black"
                          style={{
                            backgroundColor:
                              row.mode === 'aerien'
                                ? '#66e9a9'
                                : row.mode === 'maritime'
                                  ? '#fad474'
                                  : '#f6bef0',
                          }}
                        >
                          {row.mode === 'aerien'
                            ? 'Aérien'
                            : row.mode === 'maritime'
                              ? 'Maritime'
                              : 'Portuaire'}
                        </span>
                        <h3 className="text-base font-medium text-black">
                          {row.label}
                        </h3>
                      </div>
                      <p className="max-w-[54ch] text-sm text-[#4d4d4d]">
                        {row.details}
                      </p>
                    </div>

                    <div className="text-sm text-[#4d4d4d] md:col-span-2">
                      <span className="block text-xs text-black/55">
                        Délai estimé
                      </span>
                      <strong className="font-medium text-black">
                        {row.delay}
                      </strong>
                    </div>

                    <div className="tabular-nums md:col-span-3 md:text-right">
                      <strong className="block text-lg font-semibold text-black">
                        {formatFcfa(row.priceFcfa)}{' '}
                        <span className="text-sm font-normal text-[#4d4d4d]">
                          {row.unit}
                        </span>
                      </strong>
                      <span className="text-xs text-[#4d4d4d]">
                        {formatEur(row.priceFcfa)} {row.unit}
                      </span>
                    </div>

                    <div className="md:col-span-2 md:text-right">
                      <PlayaPillButton
                        label="Choisir"
                        size="sm"
                        onClick={() =>
                          goToDevis({
                            mode: row.mode,
                            measure: row.recommendedWeightOrVolume,
                            note: `Tarif sélectionné : ${row.label} (${formatFcfa(row.priceFcfa)} ${row.unit}).`,
                          })
                        }
                      />
                    </div>
                  </div>
                ))}
              </div>
            </TabsContent>

            {/* Tab 2: Europe & Americas Departure Calendar */}
            <TabsContent value="calendrier" className="space-y-6">
              <div className="flex flex-wrap items-center gap-2">
                {[
                  { id: 'all', label: 'Tous les départs' },
                  { id: 'europe', label: 'Europe (France · Belgique)' },
                  { id: 'amerique', label: 'Amérique du Nord (Canada · USA)' },
                ].map((flt) => (
                  <button
                    key={flt.id}
                    type="button"
                    onClick={() =>
                      setZoneFilter(flt.id as 'all' | DepartureZone)
                    }
                    className={`cursor-pointer rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
                      zoneFilter === flt.id
                        ? 'border-black bg-black text-white'
                        : 'border-black/15 bg-[#f6f6f6] text-black hover:border-black'
                    }`}
                  >
                    {flt.label}
                  </button>
                ))}
              </div>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                {filteredDepartures.map((dep) => (
                  <article
                    key={dep.id}
                    className="flex flex-col justify-between gap-5 rounded-[28px] bg-[#f6f6f6] p-6"
                  >
                    <div className="space-y-3">
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className="rounded-full px-3 py-1 text-xs font-medium text-black"
                          style={{
                            backgroundColor:
                              dep.mode === 'aerien' ? '#66e9a9' : '#fad474',
                          }}
                        >
                          {dep.mode === 'aerien'
                            ? 'Fret Aérien'
                            : 'Fret Maritime'}
                        </span>
                        <span className="rounded-full bg-white px-3 py-1 text-xs font-medium text-black">
                          {dep.status}
                        </span>
                      </div>

                      <h3 className="p-title-4 text-black">{dep.originCity}</h3>
                      <p className="text-sm text-[#4d4d4d]">{dep.corridor}</p>

                      <dl className="space-y-1.5 border-t border-black/10 pt-3 text-sm">
                        <div className="flex justify-between gap-2">
                          <dt className="text-[#4d4d4d]">Clôture dépôt</dt>
                          <dd className="font-medium text-black tabular-nums">
                            {dep.cutoffDate}
                          </dd>
                        </div>
                        <div className="flex justify-between gap-2">
                          <dt className="text-[#4d4d4d]">Départ prévu</dt>
                          <dd className="font-semibold text-black tabular-nums">
                            {dep.departureDate}
                          </dd>
                        </div>
                        <div className="flex justify-between gap-2">
                          <dt className="text-[#4d4d4d]">Arrivée estimée</dt>
                          <dd className="font-medium text-black tabular-nums">
                            {dep.estimatedArrival}
                          </dd>
                        </div>
                      </dl>
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        goToDevis({
                          mode: dep.mode,
                          origin: dep.originCity.split(' ')[0],
                          measure: dep.mode === 'aerien' ? '15' : '1.5',
                          note: `Réservation départ ${dep.originCity} (${dep.departureDate}) — ${dep.corridor}.`,
                        })
                      }
                      className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-[14px] bg-black px-4 py-3 text-sm font-medium uppercase tracking-wide text-white transition-[border-radius,background-color] duration-300 hover:rounded-[30px] hover:bg-[#1e1e1e]"
                    >
                      <Calendar size={15} aria-hidden="true" />
                      <span>Réserver ce départ</span>
                    </button>
                  </article>
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </section>

      {/* =====================================================================
          SECTION 11 — SPLIT FAQ ACCORDION (Exact Playa 1/3 Left Mint Pills + 2/3 Right)
          ===================================================================== */}
      <section id="faq" className="p-section">
        <div className="p-container">
          <div className="js-playa-reveal mb-10 max-w-2xl">
            <h2 className="p-title-1">Questions fréquentes</h2>
          </div>

          <div className="js-playa-reveal grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
            {/* Left 1/3 Question Pills */}
            <div className="space-y-1.5 lg:col-span-5">
              {FAQ_ITEMS.map((item) => {
                const isActive = item.id === openFaqId
                return (
                  <div key={item.id} className="space-y-2">
                    <button
                      type="button"
                      aria-expanded={isActive}
                      onClick={() => setOpenFaqId(item.id)}
                      className={`p-faq-pill text-left ${isActive ? 'is-active' : ''}`}
                    >
                      <span className="pr-4 text-sm font-normal leading-snug sm:text-base">
                        {item.question}
                      </span>
                      <Plus
                        size={18}
                        className={`shrink-0 transition-transform duration-300 ${
                          isActive ? 'rotate-45' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>

                    {/* Mobile Inline Answer */}
                    {isActive && (
                      <div className="rounded-[20px] bg-[#f6f6f6] p-5 text-sm leading-relaxed text-[#222222] lg:hidden">
                        {item.answer}
                      </div>
                    )}
                  </div>
                )
              })}
            </div>

            {/* Right 2/3 Editorial Answer Display (Desktop) */}
            <div className="hidden rounded-[32px] bg-[#f6f6f6] p-10 lg:col-span-7 lg:block">
              <h3 className="p-title-4 text-black">{activeFaq.question}</h3>
              <p className="p-body-1 mt-6 max-w-[54ch] text-[#2a2a2a]">
                {activeFaq.answer}
              </p>
              <div className="mt-8">
                <SplitActionButton
                  label={`Poser une question sur WhatsApp · ${COMPANY_INFO.phoneDisplay}`}
                  variant="mint"
                  href={whatsappLink(
                    `Bonjour ${COMPANY_INFO.founderName}, j’ai une question concernant : ${activeFaq.question}`,
                  )}
                  external
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 12 — FINAL NOTCHED BOOKING CTA BANNER (Exact 1360x634 SVG Mask!)
          ===================================================================== */}
      <section ref={bookingEndRef} className="p-section">
        <div className="p-container">
          <div
            className="p-booking-banner js-playa-reveal"
            style={bookingMaskStyle}
          >
            <img
              src="/images/tiebele-burkina.jpg"
              alt="Architecture traditionnelle peinte de la Cour Royale de Tiébélé au Burkina Faso"
              className="p-booking-banner__img"
              loading="eager"
              decoding="async"
            />
            <div className="p-booking-banner__scrim" aria-hidden="true" />

            <div className="relative z-10 flex max-w-3xl flex-col items-center space-y-6 text-center text-white">
              <h2 className="p-title-1 text-white">
                Prêt à expédier votre prochain colis vers le Burkina Faso ?
              </h2>
              <p className="p-body-1 max-w-[48ch] text-white/90">
                Obtenez votre cotation au kilo ou au m³ et suivez chaque étape
                en direct avec {COMPANY_INFO.founderName}.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                <PlayaPillButton
                  label="Demander une cotation"
                  size="lg"
                  onClick={() => goToDevis()}
                />
                <a
                  href={whatsappLink(
                    `Bonjour ${COMPANY_INFO.founderName}, je souhaite préparer un envoi FasoTransit vers le Burkina Faso.`,
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-14 items-center gap-2 rounded-[16px] bg-[#66e9a9] px-7 text-sm font-medium uppercase tracking-wide text-black transition-[border-radius,background-color] duration-300 hover:rounded-[34px] hover:bg-[#56d899]"
                >
                  <MessageCircle size={18} strokeWidth={2} aria-hidden="true" />
                  <span>WhatsApp · {COMPANY_INFO.phoneDisplay}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* Mobile-Only Sticky Bottom CTA Bar (exact theplaya.solutions mobile pattern) */}
      <button
        type="button"
        onClick={() => goToDevis()}
        className={`p-mobile-sticky-cta ${hideStickyCta ? 'is-hidden' : ''}`}
      >
        Demander une cotation
      </button>
    </main>
  )
}
