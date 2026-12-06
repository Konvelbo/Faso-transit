import {
  Check,
  Copy,
  Mail,
  MapPin,
  MessageCircle,
  Package,
  Search,
  ShieldCheck,
} from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import type { Value as PhoneValue } from 'react-phone-number-input'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { PhoneInput } from '@/components/ui/phone-input'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'
import {
  COMPANY_INFO,
  DEMO_TRACKING_RECORDS,
  formatEur,
  formatFcfa,
  mailtoLink,
  whatsappLink,
} from '@/data/transit'
import type { FreightMode } from '@/data/transit'
import { PlayaPillButton, SplitActionButton } from './PlayaBrand'

export interface QuotePrefill {
  mode?: FreightMode
  origin?: string
  measure?: string
  note?: string
}

const ORIGIN_CITIES = [
  'Paris & Île-de-France (France)',
  'Lyon (France)',
  'Bruxelles (Belgique)',
  'Montréal (Canada)',
  'New York / Washington DC (USA)',
  'Port de Lomé (Togo)',
  'Port d’Abidjan (Côte d’Ivoire)',
  'Port de Tema (Ghana)',
  'Port de Cotonou (Bénin)',
] as const

const GOODS_TYPES = [
  'Effets personnels & vêtements',
  'Fût bleu 220 L / Cartons diaspora',
  'Électroménager & électronique',
  'Pièces détachées & matériel pro',
  'Matériaux de construction / Solaire',
  'Véhicule / Moto / Engin',
  'Documents & plis urgents',
] as const

const DESTINATIONS_BF = [
  'Ouagadougou — Bureau Samadin (Secteur 5)',
  'Bobo-Dioulasso — Antenne Dioulassoba',
  'Livraison domicile Ouagadougou',
  'Koudougou / Banfora / Koupéla',
] as const

const TRACKING_STEPS = [
  { num: 1, label: 'Dépôt validé' },
  { num: 2, label: 'Embarqué' },
  { num: 3, label: 'Port & Douane' },
  { num: 4, label: 'Prêt à Samadin' },
] as const

export function QuoteAndTrackingSection({
  prefill,
  standalone = false,
}: {
  prefill: QuotePrefill | null
  standalone?: boolean
}) {
  // --- Tracking State ---
  const [trackingQuery, setTrackingQuery] = useState('BF-2026-418')
  const [activeCode, setActiveCode] = useState('BF-2026-418')

  const trackingRecord = DEMO_TRACKING_RECORDS[activeCode.trim().toUpperCase()]

  // --- Quote Form State ---
  const [mode, setMode] = useState<FreightMode>('aerien')
  const [originCity, setOriginCity] = useState<string>(ORIGIN_CITIES[0])
  const [goodsType, setGoodsType] = useState<string>(GOODS_TYPES[0])
  const [destination, setDestination] = useState<string>(DESTINATIONS_BF[0])
  const [measure, setMeasure] = useState('10')
  const [fullName, setFullName] = useState('')
  const [phone, setPhone] = useState<PhoneValue | undefined>(undefined)
  const [email, setEmail] = useState('')
  const [notes, setNotes] = useState('')
  const [quoteRef, setQuoteRef] = useState<string | null>(null)
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (!prefill) return
    if (prefill.mode) setMode(prefill.mode)
    if (prefill.origin) {
      const matched = ORIGIN_CITIES.find((c) =>
        c.toLowerCase().includes(prefill.origin!.toLowerCase()),
      )
      if (matched) setOriginCity(matched)
    }
    if (prefill.measure) setMeasure(prefill.measure)
    if (prefill.note) setNotes(prefill.note)
  }, [prefill])

  const numericMeasure = useMemo(() => {
    const parsed = Number.parseFloat(measure.replace(',', '.'))
    return Number.isFinite(parsed) && parsed > 0 ? parsed : 1
  }, [measure])

  const estimatedFcfa = useMemo(() => {
    if (mode === 'aerien') {
      if (numericMeasure >= 50) return numericMeasure * 4600
      if (numericMeasure >= 11) return numericMeasure * 5250
      return Math.max(2, numericMeasure) * 5900
    }
    if (mode === 'maritime') {
      return numericMeasure * 185000
    }
    // portuaire / conteneur
    return Math.max(1350000, numericMeasure * 65000)
  }, [mode, numericMeasure])

  const modeLabel =
    mode === 'aerien'
      ? 'Fret Aérien Express'
      : mode === 'maritime'
        ? 'Fret Maritime & Groupage'
        : 'Transit Portuaire & Routage'

  const unitLabel =
    mode === 'aerien'
      ? 'Poids estimé (kg)'
      : mode === 'maritime'
        ? 'Volume estimé (m³)'
        : 'Volume / Tonnage estimé (m³)'

  const quoteSummary = useMemo(() => {
    const lines = [
      `DEMANDE DE COTATION — ${COMPANY_INFO.brandName} (${COMPANY_INFO.founderName})`,
      quoteRef ? `Référence : ${quoteRef}` : '',
      `Service : ${modeLabel}`,
      `Ville / Port de départ : ${originCity}`,
      `Type de marchandise : ${goodsType}`,
      `${unitLabel} : ${numericMeasure} ${mode === 'aerien' ? 'kg' : 'm³'}`,
      `Destination Burkina Faso : ${destination}`,
      `Estimation indicative : ${formatFcfa(estimatedFcfa)} (${formatEur(estimatedFcfa)})`,
      `Expéditeur : ${fullName || 'Non renseigné'} | Tél : ${phone || 'Non renseigné'} | E-mail : ${email || 'Non renseigné'}`,
      notes.trim() ? `Précisions : ${notes.trim()}` : '',
    ]
    return lines.filter(Boolean).join('\n')
  }, [
    quoteRef,
    modeLabel,
    originCity,
    goodsType,
    unitLabel,
    numericMeasure,
    mode,
    destination,
    estimatedFcfa,
    fullName,
    phone,
    email,
    notes,
  ])

  const handleTrackingSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!trackingQuery.trim()) return
    setActiveCode(trackingQuery.trim().toUpperCase())
  }

  const handleQuoteSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const ref = `FT-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`
    setQuoteRef(ref)
  }

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(quoteSummary)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2400)
    } catch {
      // Ignore clipboard failure
    }
  }

  return (
    <section
      id="devis"
      className={standalone ? 'pb-14 pt-4 lg:pb-20' : 'p-section'}
    >
      <div className="p-container">
        {!standalone && (
          <div className="mb-10 max-w-3xl space-y-4">
            <h2 className="p-title-1">
              Demande de cotation rapide &amp; suivi de vos colis
            </h2>
            <p className="p-body-1 text-[#4d4d4d]">
              Estimez instantanément votre envoi en FCFA et en euros, ou suivez
              votre colis en temps réel avec l’équipe de{' '}
              <strong className="font-medium text-black">
                {COMPANY_INFO.founderName}
              </strong>{' '}
              sur WhatsApp.
            </p>
          </div>
        )}

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
          {/* LEFT COLUMN: Instant Parcel Tracking + Dedicated WhatsApp */}
          <div id="suivi" className="space-y-6 lg:col-span-5">
            <div className="rounded-[28px] bg-[#f6f6f6] p-6 sm:p-8 space-y-6">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="p-title-4">Suivi colis en direct</h3>
                  <p className="mt-1.5 text-sm text-[#4d4d4d]">
                    Saisissez votre numéro de bordereau FasoTransit pour voir
                    l’étape exacte de votre expédition.
                  </p>
                </div>
                <span
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#66e9a9] text-black"
                  aria-hidden="true"
                >
                  <Package size={20} strokeWidth={1.9} />
                </span>
              </div>

              <form
                onSubmit={handleTrackingSubmit}
                className="flex flex-col gap-2.5 sm:flex-row"
              >
                <Label htmlFor="tracking-input" className="sr-only">
                  Numéro de suivi colis
                </Label>
                <Input
                  id="tracking-input"
                  type="text"
                  value={trackingQuery}
                  onChange={(e) => setTrackingQuery(e.target.value)}
                  placeholder="Ex. BF-2026-418"
                  className="flex-1 uppercase tabular-nums"
                />
                <button
                  type="submit"
                  className="inline-flex h-12 shrink-0 cursor-pointer items-center justify-center gap-2 rounded-[14px] bg-black px-5 text-sm font-medium text-white transition-[border-radius,background-color] duration-300 hover:rounded-[28px] hover:bg-[#1e1e1e]"
                >
                  <Search size={16} strokeWidth={2} aria-hidden="true" />
                  <span>Vérifier</span>
                </button>
              </form>

              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-medium text-[#4d4d4d]">
                  Exemples démo :
                </span>
                {Object.keys(DEMO_TRACKING_RECORDS).map((code) => (
                  <button
                    key={code}
                    type="button"
                    onClick={() => {
                      setTrackingQuery(code)
                      setActiveCode(code)
                    }}
                    className={`cursor-pointer rounded-full border px-3 py-1 text-xs font-medium tabular-nums transition-colors ${
                      activeCode === code
                        ? 'border-black bg-black text-white'
                        : 'border-black/20 bg-white text-black hover:border-black'
                    }`}
                  >
                    {code}
                  </button>
                ))}
              </div>

              {trackingRecord ? (
                <div className="space-y-5 border-t border-black/10 pt-5">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <strong className="text-base font-semibold text-black tabular-nums">
                      {trackingRecord.code} · {trackingRecord.clientHint}
                    </strong>
                    <span className="rounded-full bg-[#66e9a9] px-3 py-1 text-xs font-medium text-black">
                      {trackingRecord.eta}
                    </span>
                  </div>

                  {/* Connected Playa-style 4-step milestone chain */}
                  <ol className="grid grid-cols-4 gap-2" aria-label="Étapes du colis">
                    {TRACKING_STEPS.map((step) => {
                      const done = step.num <= trackingRecord.currentStep
                      const current = step.num === trackingRecord.currentStep
                      return (
                        <li
                          key={step.num}
                          className="flex flex-col items-center text-center gap-1.5"
                        >
                          <span
                            className={`flex h-9 w-9 items-center justify-center rounded-full border text-xs font-semibold tabular-nums transition-colors ${
                              current
                                ? 'border-black bg-black text-[#66e9a9]'
                                : done
                                  ? 'border-black bg-[#66e9a9] text-black'
                                  : 'border-black/25 bg-white text-[#525252]'
                            }`}
                          >
                            {step.num}
                          </span>
                          <span className="text-[11px] font-medium leading-tight text-black">
                            {step.label}
                          </span>
                        </li>
                      )
                    })}
                  </ol>

                  <div className="space-y-1.5 text-sm text-[#3a3a3a]">
                    <p>
                      <strong className="font-medium text-black">Trajet :</strong>{' '}
                      {trackingRecord.origin} → {trackingRecord.destination}
                    </p>
                    <p>
                      <strong className="font-medium text-black">Mode :</strong>{' '}
                      {trackingRecord.mode} ({trackingRecord.weightOrVolume})
                    </p>
                    <p>
                      <strong className="font-medium text-black">
                        Dernier point ({trackingRecord.lastUpdate}) :
                      </strong>{' '}
                      {trackingRecord.locationNote}
                    </p>
                  </div>
                </div>
              ) : (
                <div className="space-y-3 border-t border-black/10 pt-5 text-sm text-[#4d4d4d]">
                  <p>
                    Le bordereau <strong className="text-black">{activeCode}</strong>{' '}
                    n’apparaît pas encore dans l’aperçu en ligne. Contactez
                    directement notre ligne WhatsApp pour une vérification
                    instantanée par {COMPANY_INFO.founderName}.
                  </p>
                </div>
              )}

              <div className="border-t border-black/10 pt-5">
                <SplitActionButton
                  label={`Suivi WhatsApp · ${COMPANY_INFO.phoneDisplay}`}
                  variant="mint"
                  href={whatsappLink(
                    `Bonjour ${COMPANY_INFO.founderName}, je souhaite suivre mon colis référence ${activeCode || 'FasoTransit'}.`,
                  )}
                  external
                />
              </div>
            </div>

            {/* Burkinabe Heritage Visual Accent Card (Pics de Sindou 4K) */}
            <div className="relative overflow-hidden rounded-[28px] bg-black">
              <img
                src="/images/pics-sindou.jpg"
                alt="Pics de Sindou au Burkina Faso — couverture logistique nationale"
                className="h-56 w-full object-cover opacity-85"
                loading="eager"
                decoding="async"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                <p className="text-sm font-medium text-[#66e9a9]">
                  Pics de Sindou · Burkina Faso
                </p>
                <p className="mt-1 text-lg font-medium leading-snug">
                  Un interlocuteur burkinabè joignable avant, pendant et après
                  chaque expédition.
                </p>
                <p className="mt-2 flex items-center gap-1.5 text-xs text-white/85">
                  <MapPin size={14} aria-hidden="true" />
                  <span>{COMPANY_INFO.address}, Ouagadougou</span>
                </p>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: Full shadcn/ui + react-phone-number-input Quick Quote Form */}
          <div className="border-t border-black/12 pt-8 lg:col-span-7 lg:border-t-0 lg:border-l lg:pl-9 lg:pt-0">
            <div className="mb-6 flex flex-wrap items-start justify-between gap-4 border-b border-black/10 pb-6">
              <div>
                <h3 className="p-title-4">Formulaire de cotation rapide</h3>
                <p className="mt-1.5 text-sm text-[#4d4d4d]">
                  Sans paiement en ligne · Réponse personnalisée par{' '}
                  {COMPANY_INFO.founderName}.
                </p>
              </div>
              <div className="rounded-[18px] bg-[#f6bef0] px-4 py-2.5 text-right tabular-nums">
                <span className="block text-xs font-medium text-black/80">
                  Estimation indicative
                </span>
                <strong className="block text-lg font-semibold text-black">
                  {formatFcfa(estimatedFcfa)}
                </strong>
                <span className="block text-xs text-black/80">
                  {formatEur(estimatedFcfa)}
                </span>
              </div>
            </div>

            <form onSubmit={handleQuoteSubmit} className="space-y-5">
              {/* Freight Mode RadioGroup (shadcn/ui) */}
              <div className="space-y-2">
                <Label>Mode d’expédition</Label>
                <RadioGroup
                  value={mode}
                  onValueChange={(v) => {
                    const next = v as FreightMode
                    setMode(next)
                    if (next === 'aerien' && Number(measure) > 100) setMeasure('10')
                    if (next === 'maritime') setMeasure('1.5')
                    if (next === 'portuaire') setMeasure('28')
                  }}
                  className="grid grid-cols-1 gap-2.5 sm:grid-cols-3"
                >
                  {[
                    { id: 'mode-air', value: 'aerien', title: 'Fret Aérien', sub: 'Au kilo (3–5 j.)' },
                    { id: 'mode-sea', value: 'maritime', title: 'Maritime / Groupage', sub: 'Au m³ ou fût' },
                    { id: 'mode-port', value: 'portuaire', title: 'Transit Portuaire', sub: 'Lomé · Abidjan · Tema · Cotonou' },
                  ].map((opt) => (
                    <Label
                      key={opt.value}
                      htmlFor={opt.id}
                      className={`flex cursor-pointer items-start gap-2.5 rounded-[14px] border p-3.5 transition-colors ${
                        mode === opt.value
                          ? 'border-black bg-[#66e9a9]/40'
                          : 'border-black/15 bg-white hover:border-black/45'
                      }`}
                    >
                      <RadioGroupItem id={opt.id} value={opt.value} className="mt-0.5" />
                      <span className="min-w-0">
                        <span className="block text-sm font-semibold text-black">
                          {opt.title}
                        </span>
                        <span className="block text-xs font-normal text-[#4d4d4d]">
                          {opt.sub}
                        </span>
                      </span>
                    </Label>
                  ))}
                </RadioGroup>
              </div>

              {/* Origin + Goods Type (shadcn/ui Select) */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="quote-origin">Ville ou port de départ</Label>
                  <Select value={originCity} onValueChange={setOriginCity}>
                    <SelectTrigger id="quote-origin" aria-label="Ville de départ">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {ORIGIN_CITIES.map((city) => (
                        <SelectItem key={city} value={city}>
                          {city}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="quote-goods">Type de marchandise</Label>
                  <Select value={goodsType} onValueChange={setGoodsType}>
                    <SelectTrigger id="quote-goods" aria-label="Type de marchandise">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {GOODS_TYPES.map((type) => (
                        <SelectItem key={type} value={type}>
                          {type}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* Weight/Volume + Destination BF */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="quote-measure">{unitLabel}</Label>
                  <Input
                    id="quote-measure"
                    type="number"
                    min="0.5"
                    step="0.5"
                    required
                    value={measure}
                    onChange={(e) => setMeasure(e.target.value)}
                    placeholder={mode === 'aerien' ? 'Ex. 15' : 'Ex. 2'}
                    className="tabular-nums"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="quote-dest">Point de retrait au Burkina</Label>
                  <Select value={destination} onValueChange={setDestination}>
                    <SelectTrigger id="quote-dest" aria-label="Point de retrait">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {DESTINATIONS_BF.map((dest) => (
                        <SelectItem key={dest} value={dest}>
                          {dest}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* Contact Fields (shadcn Input + react-phone-number-input PhoneInput) */}
              <div className="space-y-2">
                <Label htmlFor="quote-name">Nom complet</Label>
                <Input
                  id="quote-name"
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Ex. Aminata Sawadogo"
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="quote-phone">Téléphone / WhatsApp</Label>
                  <PhoneInput
                    id="quote-phone"
                    name="phone"
                    value={phone}
                    onChange={setPhone}
                    defaultCountry="BF"
                    required
                    placeholder="+226 66 60 74 50"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="quote-email">Adresse e-mail</Label>
                  <Input
                    id="quote-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="vous@exemple.com"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="quote-notes">
                  Dimensions, nombre de colis ou besoins spécifiques (facultatif)
                </Label>
                <Textarea
                  id="quote-notes"
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Ex. 2 fûts bleus + 1 réfrigérateur, besoin d’enlèvement à Saint-Denis..."
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                <PlayaPillButton
                  label="Générer ma cotation"
                  type="submit"
                  size="lg"
                />
                <span className="flex items-center gap-2 text-xs text-[#4d4d4d]">
                  <ShieldCheck size={16} aria-hidden="true" />
                  <span>Validation directe par {COMPANY_INFO.founderName}</span>
                </span>
              </div>
            </form>

            {quoteRef && (
              <div
                className="mt-7 space-y-4 rounded-[22px] bg-[#f6f6f6] p-5 sm:p-6"
                role="region"
                aria-live="polite"
                aria-label="Récapitulatif de cotation généré"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <strong className="text-lg font-semibold text-black">
                    Cotation prête · Réf. {quoteRef}
                  </strong>
                  <span className="rounded-full bg-[#66e9a9] px-3 py-1 text-xs font-medium text-black tabular-nums">
                    {formatFcfa(estimatedFcfa)}
                  </span>
                </div>

                <pre className="whitespace-pre-wrap rounded-[14px] bg-white p-4 font-sans text-xs leading-relaxed text-black sm:text-sm">
                  {quoteSummary}
                </pre>

                <div className="flex flex-wrap items-center gap-2.5">
                  <a
                    href={whatsappLink(quoteSummary)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-[14px] bg-[#66e9a9] px-4 py-2.5 text-sm font-medium text-black transition-[border-radius,background-color] duration-300 hover:rounded-[28px] hover:bg-[#56d899]"
                  >
                    <MessageCircle size={16} aria-hidden="true" />
                    <span>WhatsApp ({COMPANY_INFO.phoneDisplay})</span>
                  </a>

                  <a
                    href={mailtoLink(
                      `Cotation ${quoteRef} — ${modeLabel}`,
                      quoteSummary,
                    )}
                    className="inline-flex items-center gap-2 rounded-[14px] bg-black px-4 py-2.5 text-sm font-medium text-white transition-[border-radius] duration-300 hover:rounded-[28px]"
                  >
                    <Mail size={16} aria-hidden="true" />
                    <span>Par e-mail</span>
                  </a>

                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex cursor-pointer items-center gap-2 rounded-[14px] border border-black/20 bg-white px-4 py-2.5 text-sm font-medium text-black transition-colors hover:border-black"
                  >
                    {copied ? (
                      <Check size={16} aria-hidden="true" />
                    ) : (
                      <Copy size={16} aria-hidden="true" />
                    )}
                    <span>{copied ? 'Copié' : 'Copier'}</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
