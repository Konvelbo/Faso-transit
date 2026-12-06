import { Link, createFileRoute } from '@tanstack/react-router'
import { ArrowLeft, MapPin, MessageCircle, Phone } from 'lucide-react'
import { useEffect } from 'react'
import { SplitActionButton } from '@/components/PlayaBrand'
import { QuoteAndTrackingSection } from '@/components/QuoteAndTrackingSection'
import type { QuotePrefill } from '@/components/QuoteAndTrackingSection'
import { COMPANY_INFO, whatsappLink } from '@/data/transit'
import type { FreightMode } from '@/data/transit'
import { scrollToTarget } from '@/lib/motion'

export interface DevisSearch {
  mode?: FreightMode
  origin?: string
  measure?: string
  note?: string
}

function isFreightMode(value: unknown): value is FreightMode {
  return value === 'aerien' || value === 'maritime' || value === 'portuaire'
}

export const Route = createFileRoute('/devis')({
  validateSearch: (search: Record<string, unknown>): DevisSearch => ({
    mode: isFreightMode(search.mode) ? search.mode : undefined,
    origin: typeof search.origin === 'string' && search.origin ? search.origin : undefined,
    measure: typeof search.measure === 'string' && search.measure ? search.measure : undefined,
    note: typeof search.note === 'string' && search.note ? search.note : undefined,
  }),
  head: () => ({
    meta: [
      {
        title:
          'Devis Rapide & Suivi Colis | FasoTransit par KONVELBO Samuel',
      },
      {
        name: 'description',
        content:
          'Estimez votre envoi aérien, maritime ou portuaire vers le Burkina Faso et suivez vos colis en direct avec KONVELBO Samuel (+226 66 60 74 50).',
      },
    ],
  }),
  component: DevisPage,
})

function DevisPage() {
  const search = Route.useSearch()

  const prefill: QuotePrefill | null =
    search.mode || search.origin || search.measure || search.note
      ? {
          mode: search.mode,
          origin: search.origin,
          measure: search.measure,
          note: search.note,
        }
      : null

  useEffect(() => {
    const hash = window.location.hash
    if (hash === '#suivi') {
      window.setTimeout(() => scrollToTarget('#suivi'), 120)
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' })
    }
  }, [])

  return (
    <main className="bg-white text-black">
      {/* Dedicated Devis Page Header */}
      <section className="p-hero pb-6">
        <div className="p-container">
          <div className="mb-6">
            <Link
              to="/"
              className="inline-flex items-center gap-2 rounded-full border border-black/15 bg-[#f6f6f6] px-4 py-2 text-sm font-medium text-black transition-colors hover:border-black hover:bg-[#66e9a9]"
            >
              <ArrowLeft size={16} aria-hidden="true" />
              <span>Retour à l’accueil</span>
            </Link>
          </div>

          <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-7">
              <h1 className="p-title-hero">
                Devis rapide &amp;
                <br />
                Suivi de vos colis
              </h1>
            </div>

            <div className="flex flex-col items-start gap-4 lg:col-span-4 lg:col-start-9">
              <p className="p-body-1 max-w-[44ch] text-[#4d4d4d]">
                Estimez votre expédition en FCFA et en euros, ou suivez votre
                colis en temps réel avec{' '}
                <strong className="font-medium text-black">
                  {COMPANY_INFO.founderName}
                </strong>
                .
              </p>

              <SplitActionButton
                label={`WhatsApp direct · ${COMPANY_INFO.phoneDisplay}`}
                variant="mint"
                href={whatsappLink(
                  `Bonjour ${COMPANY_INFO.founderName}, je souhaite demander un devis rapide ou suivre un colis FasoTransit.`,
                )}
                external
              />
            </div>
          </div>
        </div>
      </section>

      {/* Full Interactive Quote Form + Instant Parcel Tracker */}
      <QuoteAndTrackingSection prefill={prefill} standalone />

      {/* Compact Burkinabe Reassurance Strip */}
      <section className="pb-14 pt-2">
        <div className="p-container">
          <div className="grid grid-cols-1 gap-4 rounded-[28px] bg-[#f6f6f6] p-6 sm:p-8 md:grid-cols-3">
            <div className="space-y-1.5">
              <p className="flex items-center gap-2 text-sm font-semibold text-black">
                <MapPin size={16} aria-hidden="true" />
                <span>Bureau principal Ouagadougou</span>
              </p>
              <p className="text-sm text-[#4d4d4d]">
                {COMPANY_INFO.address}, {COMPANY_INFO.city}
              </p>
            </div>

            <div className="space-y-1.5">
              <p className="flex items-center gap-2 text-sm font-semibold text-black">
                <Phone size={16} aria-hidden="true" />
                <span>Ligne directe &amp; WhatsApp</span>
              </p>
              <p className="text-sm text-[#4d4d4d] tabular-nums">
                {COMPANY_INFO.founderName} · {COMPANY_INFO.phoneInternational}
              </p>
            </div>

            <div className="space-y-1.5">
              <p className="flex items-center gap-2 text-sm font-semibold text-black">
                <MessageCircle size={16} aria-hidden="true" />
                <span>4 corridors portuaires couverts</span>
              </p>
              <p className="text-sm text-[#4d4d4d]">
                Lomé · Abidjan · Tema · Cotonou + Fret aérien hebdomadaire
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
