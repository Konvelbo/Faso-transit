import { useLocation, useNavigate } from '@tanstack/react-router'
import { Menu, MessageCircle, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { COMPANY_INFO, whatsappLink } from '@/data/transit'
import { scrollToTarget } from '@/lib/motion'
import { FasoTransitLogo, PlayaPillButton } from './PlayaBrand'

const NAV_ITEMS = [
  { label: 'Services', target: '#services', route: '/' as const },
  { label: 'Corridors', target: '#corridors', route: '/' as const },
  { label: 'Tarifs & Départs', target: '#tarifs', route: '/' as const },
  { label: 'Agences', target: '#agences', route: '/' as const },
  { label: 'Suivi Colis', target: '#suivi', route: '/devis' as const },
  { label: 'FAQ', target: '#faq', route: '/' as const },
] as const

export function SiteHeader() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const navigate = useNavigate()
  const location = useLocation()

  useEffect(() => {
    if (!mobileOpen) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [mobileOpen])

  const handleNavClick = (route: '/' | '/devis', hash?: string) => {
    setMobileOpen(false)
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
    <>
      <header className="p-nav">
        <div className="p-nav__inner">
          <a
            href="/"
            className="inline-flex items-center"
            onClick={(e) => {
              e.preventDefault()
              handleNavClick('/')
            }}
          >
            <FasoTransitLogo size="nav" />
          </a>

          {/* Desktop Frosted Glass Pill Navbar (matching theplaya.solutions) */}
          <nav className="p-nav__glass" aria-label="Navigation principale">
            <ul className="p-nav__list">
              {NAV_ITEMS.map((item) => (
                <li key={item.label}>
                  <a
                    href={
                      item.route === '/devis'
                        ? `/devis${item.target}`
                        : `/${item.target}`
                    }
                    className="p-nav__link"
                    onClick={(e) => {
                      e.preventDefault()
                      handleNavClick(item.route, item.target)
                    }}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
            <PlayaPillButton
              label="Devis rapide"
              size="sm"
              onClick={() => handleNavClick('/devis')}
            />
          </nav>

          {/* Mobile Hamburger Trigger (#e8e8e8 square-rounded button matching Playa mobile) */}
          <button
            type="button"
            className="p-nav__burger"
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
            onClick={() => setMobileOpen((v) => !v)}
          >
            {mobileOpen ? (
              <X size={20} strokeWidth={2} aria-hidden="true" />
            ) : (
              <Menu size={20} strokeWidth={2} aria-hidden="true" />
            )}
          </button>
        </div>
      </header>

      {/* Mobile Rounded Full-Height Drawer */}
      <div
        className={`p-mobile-backdrop ${mobileOpen ? 'is-open' : ''}`}
        onClick={() => setMobileOpen(false)}
        aria-hidden="true"
      />
      <nav
        id="mobile-nav-drawer"
        aria-label="Menu mobile"
        aria-hidden={!mobileOpen}
        inert={!mobileOpen}
        data-lenis-prevent=""
        className={`p-mobile-drawer ${mobileOpen ? 'is-open' : ''}`}
      >
        <div className="flex flex-col gap-1.5">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.label}
              href={
                item.route === '/devis'
                  ? `/devis${item.target}`
                  : `/${item.target}`
              }
              className="p-mobile-drawer__link"
              onClick={(e) => {
                e.preventDefault()
                handleNavClick(item.route, item.target)
              }}
            >
              {item.label}
            </a>
          ))}
        </div>

        <div className="mt-auto space-y-3 border-t border-black/10 pt-5">
          <div className="text-xs leading-relaxed text-[#4d4d4d]">
            <strong className="block text-sm font-semibold text-black">
              {COMPANY_INFO.founderName}
            </strong>
            <span>{COMPANY_INFO.address}</span>
            <span className="block tabular-nums">
              Tél / WhatsApp : {COMPANY_INFO.phoneInternational}
            </span>
          </div>

          <a
            href={whatsappLink(
              'Bonjour Samuel, je souhaite suivre un colis ou demander un devis FasoTransit.',
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="flex w-full items-center justify-center gap-2 rounded-[14px] bg-[#66e9a9] px-4 py-3 text-sm font-medium text-black transition-colors hover:bg-[#56d899]"
          >
            <MessageCircle size={17} strokeWidth={2} aria-hidden="true" />
            <span>WhatsApp Suivi · {COMPANY_INFO.phoneDisplay}</span>
          </a>

          <PlayaPillButton
            label="Demander une cotation"
            size="md"
            className="w-full justify-center"
            onClick={() => handleNavClick('/devis')}
          />
        </div>
      </nav>
    </>
  )
}
