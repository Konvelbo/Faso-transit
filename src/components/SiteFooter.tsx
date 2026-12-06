import { useLocation, useNavigate } from '@tanstack/react-router'
import { Mail, MapPin, Phone } from 'lucide-react'
import { COMPANY_INFO, whatsappLink } from '@/data/transit'
import { scrollToTarget } from '@/lib/motion'
import { FooterPhysics } from './FooterPhysics'
import { FasoTransitLogo, SplitActionButton } from './PlayaBrand'

export function SiteFooter() {
  const navigate = useNavigate()
  const location = useLocation()

  const goTo = (route: '/' | '/devis', hash?: string) => {
    if (location.pathname === route) {
      if (hash) {
        scrollToTarget(hash)
      } else {
        scrollToTarget(0)
      }
      return
    }
    void navigate({
      to: route,
      hash: hash ? hash.replace('#', '') : undefined,
    }).then(() => {
      if (hash) {
        window.setTimeout(() => scrollToTarget(hash), 140)
      } else {
        window.scrollTo({ top: 0, behavior: 'auto' })
      }
    })
  }

  return (
    <footer className="p-footer">
      <div className="p-container">
        <div className="p-footer__grid">
          {/* Left Half: HUGE Full-Width Mint Split-Pill Logo + #f6f6f6 Directory Card */}
          <div className="p-footer__left">
            <a
              href="/"
              className="block w-full"
              onClick={(e) => {
                e.preventDefault()
                goTo('/')
              }}
            >
              <FasoTransitLogo size="footer" />
            </a>

            <div className="p-footer__menu">
              <div className="grid grid-cols-1 gap-8 text-center sm:grid-cols-2 sm:text-left">
                <div className="space-y-6">
                  <div className="space-y-3">
                    <p className="text-sm font-normal text-black/60">
                      Solutions
                    </p>
                    <ul className="space-y-2.5 text-base font-normal text-black">
                      {[
                        { label: 'Fret Aérien Express', hash: '#services' },
                        { label: 'Fret Maritime & Groupage', hash: '#services' },
                        { label: 'Dédouanement 4 Ports', hash: '#corridors' },
                        { label: 'Transport Routier Inter-États', hash: '#corridors' },
                      ].map((item) => (
                        <li key={item.label}>
                          <a
                            href={`/${item.hash}`}
                            className="transition-opacity hover:opacity-60"
                            onClick={(e) => {
                              e.preventDefault()
                              goTo('/', item.hash)
                            }}
                          >
                            {item.label}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="space-y-2.5 pt-2">
                    <p className="text-sm font-normal text-black/60">
                      Contact direct
                    </p>
                    <p className="text-base font-medium text-black">
                      {COMPANY_INFO.founderName}
                    </p>
                    <p className="flex items-center justify-center gap-2 text-sm text-black tabular-nums sm:justify-start">
                      <Phone size={15} aria-hidden="true" />
                      <a
                        href={`tel:+226${COMPANY_INFO.phoneRaw}`}
                        className="hover:opacity-65"
                      >
                        {COMPANY_INFO.phoneInternational}
                      </a>
                    </p>
                    <p className="flex items-center justify-center gap-2 text-sm text-black sm:justify-start">
                      <Mail size={15} aria-hidden="true" />
                      <a
                        href={`mailto:${COMPANY_INFO.email}`}
                        className="break-all hover:opacity-65"
                      >
                        {COMPANY_INFO.email}
                      </a>
                    </p>
                  </div>
                </div>

                <div className="flex flex-col justify-between gap-8">
                  <div className="space-y-3">
                    <ul className="space-y-2.5 text-base font-normal text-black">
                      {[
                        { label: 'Demander une cotation', route: '/devis' as const, hash: undefined },
                        { label: 'Tarifs kg & m³', route: '/' as const, hash: '#tarifs' },
                        { label: 'Calendrier des départs', route: '/' as const, hash: '#tarifs' },
                        { label: 'Agences Diaspora & Faso', route: '/' as const, hash: '#agences' },
                        { label: 'Suivi de colis', route: '/devis' as const, hash: '#suivi' },
                        { label: 'Questions fréquentes', route: '/' as const, hash: '#faq' },
                      ].map((item) => (
                        <li key={item.label}>
                          <a
                            href={
                              item.route === '/devis'
                                ? `/devis${item.hash ?? ''}`
                                : `/${item.hash}`
                            }
                            className="transition-opacity hover:opacity-60"
                            onClick={(e) => {
                              e.preventDefault()
                              goTo(item.route, item.hash)
                            }}
                          >
                            {item.label}
                          </a>
                        </li>
                      ))}
                    </ul>

                    <p className="flex items-start justify-center gap-2 pt-3 text-xs leading-relaxed text-[#4d4d4d] sm:justify-start">
                      <MapPin
                        size={14}
                        className="mt-0.5 shrink-0 text-black"
                        aria-hidden="true"
                      />
                      <span>
                        {COMPANY_INFO.address}, {COMPANY_INFO.city}
                      </span>
                    </p>
                  </div>

                  <div className="flex flex-col items-center space-y-2.5 sm:items-start">
                    <p className="text-sm font-normal text-black/60">
                      Suivi Colis WhatsApp
                    </p>
                    <SplitActionButton
                      label="Écrire à Samuel"
                      href={whatsappLink(
                        `Bonjour ${COMPANY_INFO.founderName}, je vous contacte depuis FasoTransit.`,
                      )}
                      external
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Half: Authentic Matter.js Physics Playground matching theplaya.solutions */}
          <div className="p-footer__right">
            <FooterPhysics />
          </div>
        </div>

        <div className="p-footer__bottom">
          <p>©2024—{new Date().getFullYear()} {COMPANY_INFO.brandName}</p>
          <p>{COMPANY_INFO.founderName} · Ouagadougou, Burkina Faso</p>
          <p className="flex items-center gap-2 font-medium text-black">
            <span
              className="inline-flex h-3 w-4 overflow-hidden rounded-[2px] border border-black/15"
              aria-hidden="true"
            >
              <span className="flex h-full w-full flex-col">
                <span className="h-1/2 w-full bg-[#ef2b2d]" />
                <span className="h-1/2 w-full bg-[#009e49]" />
              </span>
            </span>
            <span>100% Burkinabè · Logistique &amp; Diaspora</span>
          </p>
        </div>
      </div>
    </footer>
  )
}
