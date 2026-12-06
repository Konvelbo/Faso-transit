export type FreightMode = 'aerien' | 'maritime' | 'portuaire'
export type DepartureZone = 'europe' | 'amerique'

export const COMPANY_INFO = {
  brandName: 'FasoTransit',
  legalLabel: 'FasoTransit · Logistique & Diaspora Burkina Faso',
  founderName: 'KONVELBO Samuel',
  founderRole: 'Fondateur & Directeur des Opérations Transit',
  phoneRaw: '66607450',
  phoneDisplay: '66 60 74 50',
  phoneInternational: '+226 66 60 74 50',
  whatsappNumber: '22666607450',
  email: 'fiatechnologiecam@gmail.com',
  address: 'Secteur 5, Samadin, non loin du marché Paglawiri',
  city: 'Ouagadougou, Burkina Faso',
  hours: 'Lun – Sam · 08h00 – 19h00 (Suivi WhatsApp diaspora 7j/7)',
} as const

export interface LiveTelemetryItem {
  code: string
  route: string
  status: string
  timeLabel: string
}

export const HERO_TELEMETRY: LiveTelemetryItem[] = [
  {
    code: 'BF-2026-418',
    route: 'Port de Lomé → Samadin (Ouaga)',
    status: 'Conteneur dédouané — convoi routier en approche de Cinkansé',
    timeLabel: 'Il y a 12 min',
  },
  {
    code: 'BF-2026-509',
    route: 'Paris CDG → Aéroport de Ouagadougou',
    status: 'Fret aérien express arrivé — colis prêt au retrait au Secteur 5',
    timeLabel: 'Il y a 28 min',
  },
  {
    code: 'BF-2026-612',
    route: 'Montréal → Port de Tema → Bobo-Dioulasso',
    status: 'Groupage maritime embarqué — suivi WhatsApp actif',
    timeLabel: 'Il y a 1 h',
  },
]

export interface ServiceItem {
  id: string
  mode: FreightMode
  title: string
  kpiValue: string
  kpiLabel: string
  glowColor: string
  cardBg: 'white' | 'grey'
  image: string
  imageAlt: string
  description: string
  tags: string[]
}

export const LOGISTICS_SERVICES: ServiceItem[] = [
  {
    id: 'fret-aerien',
    mode: 'aerien',
    title: 'Fret Aérien Express',
    kpiValue: '3–5 j.',
    kpiLabel: 'Europe → Ouaga',
    glowColor: '#f8c749',
    cardBg: 'white',
    image: '/images/fret-aerien.jpg',
    imageAlt: 'Avion cargo gros porteur pour le fret aérien express vers Ouagadougou',
    description:
      'Vols cargo hebdomadaires depuis Paris, Bruxelles et Montréal vers Ouagadougou.',
    tags: [
      'Départs chaque semaine',
      'Tarif au kilo transparent',
      'Dédouanement inclus',
      'Retrait à Samadin dès l’arrivée',
    ],
  },
  {
    id: 'fret-maritime',
    mode: 'maritime',
    title: 'Fret Maritime & Groupage',
    kpiValue: '25–35 j.',
    kpiLabel: 'Port à Ouaga',
    glowColor: '#66e9a9',
    cardBg: 'grey',
    image: '/images/fret-maritime.jpg',
    imageAlt: 'Porte-conteneurs et portiques portuaires pour le fret maritime et groupage',
    description:
      'Envois économiques au m³, au carton, au fût bleu 220 L ou en conteneur 20’ et 40’.',
    tags: [
      'Groupage LCL dès 0,5 m³',
      'Fûts bleus 220 L & cartons',
      'Conteneurs 20’ & 40’ dédiés',
      'Envoi de véhicules & motos',
    ],
  },
  {
    id: 'dedouanement',
    mode: 'portuaire',
    title: 'Dédouanement & Transit Portuaire',
    kpiValue: '4 Ports',
    kpiLabel: 'Lomé · Abidjan · Tema · Cotonou',
    glowColor: '#f6bef0',
    cardBg: 'white',
    image: '/images/port-cotonou.jpg',
    imageAlt: 'Terminal à conteneurs du Port Autonome de Cotonou en Afrique de l’Ouest',
    description:
      'BESC, déclaration en douane, dépotage rapide et transit TRIE pris en charge.',
    tags: [
      'Émission BESC & connaissement',
      'Dépotage sans surestaries',
      'Transit douanier TRIE',
      'Conseil fiscal & exonérations',
    ],
  },
  {
    id: 'transport-routier',
    mode: 'portuaire',
    title: 'Transport Routier Inter-États',
    kpiValue: '100%',
    kpiLabel: 'Convois sécurisés',
    glowColor: '#78abdf',
    cardBg: 'grey',
    image: '/images/transport-routier.jpg',
    imageAlt: 'Poids lourd moderne assurant le transport routier depuis les ports côtiers vers le Burkina Faso',
    description:
      'Camions porte-conteneurs depuis Lomé, Abidjan, Tema et Cotonou jusqu’au Faso.',
    tags: [
      'Corridors Cinkansé & Niangoloko',
      'Porte-conteneurs & plateaux',
      'Livraison Ouaga & Bobo-Dioulasso',
      'Suivi GPS & point WhatsApp',
    ],
  },
]

export interface PortCorridor {
  id: string
  port: string
  country: string
  distanceOuaga: string
  transitTime: string
  accentColor: string
  specialty: string
  description: string
}

export const PORT_CORRIDORS: PortCorridor[] = [
  {
    id: 'lome',
    port: 'Port de Lomé',
    country: 'Togo',
    distanceOuaga: '980 km',
    transitTime: '48–72h route',
    accentColor: '#66e9a9',
    specialty: 'Corridor prioritaire groupage & diaspora',
    description:
      'Port en eau profonde le plus rapide vers Ouagadougou via la frontière de Cinkansé. Passage fluide des conteneurs de groupage Europe et des véhicules.',
  },
  {
    id: 'abidjan',
    port: 'Port d’Abidjan',
    country: 'Côte d’Ivoire',
    distanceOuaga: '1 150 km',
    transitTime: '72–96h route',
    accentColor: '#fad474',
    specialty: 'Axe stratégique Bobo-Dioulasso & Ouest',
    description:
      'Premier débouché historique pour les marchandises lourdes, les matériaux de construction et les livraisons directes vers Bobo-Dioulasso et Banfora.',
  },
  {
    id: 'tema',
    port: 'Port de Tema',
    country: 'Ghana',
    distanceOuaga: '1 010 km',
    transitTime: '60–84h route',
    accentColor: '#adf5f1',
    specialty: 'Fret Amérique du Nord & UK',
    description:
      'Plateforme moderne privilégiée pour les expéditions maritimes en provenance de Montréal, New York, Washington et Londres à destination du Burkina Faso.',
  },
  {
    id: 'cotonou',
    port: 'Port de Cotonou',
    country: 'Bénin',
    distanceOuaga: '1 040 km',
    transitTime: '60–84h route',
    accentColor: '#f6bef1',
    specialty: 'Véhicules, fûts & fret commercial',
    description:
      'Corridor agile et très compétitif pour le transit de véhicules d’occasion, pièces industrielles et groupages commerciaux vers Ouagadougou.',
  },
]

export interface TariffRow {
  id: string
  mode: FreightMode
  label: string
  unit: string
  priceFcfa: number
  priceEur: number
  delay: string
  details: string
  recommendedWeightOrVolume: string
}

export const TARIFF_ROWS: TariffRow[] = [
  {
    id: 'air-standard',
    mode: 'aerien',
    label: 'Fret aérien standard (1 – 10 kg)',
    unit: '/ kg',
    priceFcfa: 5900,
    priceEur: 9,
    delay: '3 – 5 jours',
    details: 'Vêtements, chaussures, cosmétiques, effets personnels (min. 2 kg).',
    recommendedWeightOrVolume: '5',
  },
  {
    id: 'air-eco',
    mode: 'aerien',
    label: 'Fret aérien diaspora (11 – 50 kg)',
    unit: '/ kg',
    priceFcfa: 5250,
    priceEur: 8,
    delay: '3 – 5 jours',
    details: 'Tarif dégressif pour colis familiaux, équipements et petits appareils.',
    recommendedWeightOrVolume: '20',
  },
  {
    id: 'air-pro',
    mode: 'aerien',
    label: 'Fret aérien Pro & Commerçants (+50 kg)',
    unit: '/ kg',
    priceFcfa: 4600,
    priceEur: 7,
    delay: '4 – 6 jours',
    details: 'Stocks boutiques, pièces détachées et réassorts professionnels.',
    recommendedWeightOrVolume: '60',
  },
  {
    id: 'air-doc',
    mode: 'aerien',
    label: 'Pli & Documents Express Sécurisés',
    unit: 'forfait',
    priceFcfa: 26000,
    priceEur: 40,
    delay: '48 – 72 h',
    details: 'Actes officiels, procurations, dossiers bancaires ou passeports.',
    recommendedWeightOrVolume: '1',
  },
  {
    id: 'sea-carton',
    mode: 'maritime',
    label: 'Carton Diaspora Standard (60×40×40 cm)',
    unit: '/ carton',
    priceFcfa: 45000,
    priceEur: 69,
    delay: '25 – 32 jours',
    details: 'Groupage maritime sécurisé, dédouanement standard inclus jusqu’à Samadin.',
    recommendedWeightOrVolume: '1',
  },
  {
    id: 'sea-fut',
    mode: 'maritime',
    label: 'Fût Bleu 220 Litres (Diaspora)',
    unit: '/ fût',
    priceFcfa: 98000,
    priceEur: 150,
    delay: '25 – 35 jours',
    details: 'Fût scellé, acheminement portuaire + route inclus vers Ouagadougou.',
    recommendedWeightOrVolume: '1',
  },
  {
    id: 'sea-m3',
    mode: 'maritime',
    label: 'Groupage au Mètre Cube (m³)',
    unit: '/ m³',
    priceFcfa: 185000,
    priceEur: 280,
    delay: '25 – 35 jours',
    details: 'Électroménager, mobilier, matériaux solaires, palettes et caisses bois.',
    recommendedWeightOrVolume: '2',
  },
  {
    id: 'sea-container',
    mode: 'portuaire',
    label: 'Transit & Routage Conteneur 20’ (Ports → Ouaga)',
    unit: 'dès',
    priceFcfa: 1350000,
    priceEur: 2060,
    delay: '4 – 7 jours après navire',
    details: 'Dédouanement, BESC, manutention et transport routier depuis Lomé, Abidjan, Tema ou Cotonou.',
    recommendedWeightOrVolume: '28',
  },
]

export interface DepartureScheduleItem {
  id: string
  zone: DepartureZone
  mode: 'aerien' | 'maritime'
  originCity: string
  originCountry: string
  cutoffDate: string
  departureDate: string
  estimatedArrival: string
  corridor: string
  status: 'Ouvert' | 'Dernières places' | 'Départ confirmé'
}

export const DEPARTURE_SCHEDULE: DepartureScheduleItem[] = [
  {
    id: 'dep-par-air-1',
    zone: 'europe',
    mode: 'aerien',
    originCity: 'Paris (Aubervilliers / CDG)',
    originCountry: 'France',
    cutoffDate: '10 Déc. · 17h00',
    departureDate: '12 Déc.',
    estimatedArrival: '15 Déc. (Ouaga)',
    corridor: 'Vol Cargo Direct CDG → OUA',
    status: 'Départ confirmé',
  },
  {
    id: 'dep-bru-air-1',
    zone: 'europe',
    mode: 'aerien',
    originCity: 'Bruxelles (Anderlecht)',
    originCountry: 'Belgique',
    cutoffDate: '13 Déc. · 16h00',
    departureDate: '15 Déc.',
    estimatedArrival: '18 Déc. (Ouaga)',
    corridor: 'Vol Cargo BRU → OUA',
    status: 'Ouvert',
  },
  {
    id: 'dep-par-sea-1',
    zone: 'europe',
    mode: 'maritime',
    originCity: 'Paris & Lyon (Le Havre)',
    originCountry: 'France',
    cutoffDate: '16 Déc. · 18h00',
    departureDate: '19 Déc.',
    estimatedArrival: '16 Jan. (Samadin)',
    corridor: 'Port de Lomé → Ouagadougou',
    status: 'Dernières places',
  },
  {
    id: 'dep-bru-sea-1',
    zone: 'europe',
    mode: 'maritime',
    originCity: 'Bruxelles (Port d’Anvers)',
    originCountry: 'Belgique',
    cutoffDate: '21 Déc. · 17h00',
    departureDate: '24 Déc.',
    estimatedArrival: '22 Jan. (Samadin)',
    corridor: 'Port de Cotonou → Ouagadougou',
    status: 'Ouvert',
  },
  {
    id: 'dep-mtl-air-1',
    zone: 'amerique',
    mode: 'aerien',
    originCity: 'Montréal (Saint-Laurent)',
    originCountry: 'Canada',
    cutoffDate: '14 Déc. · 17h00',
    departureDate: '17 Déc.',
    estimatedArrival: '21 Déc. (Ouaga)',
    corridor: 'Fret Aérien YUL → Paris → OUA',
    status: 'Départ confirmé',
  },
  {
    id: 'dep-mtl-sea-1',
    zone: 'amerique',
    mode: 'maritime',
    originCity: 'Montréal (Port de Montréal)',
    originCountry: 'Canada',
    cutoffDate: '20 Déc. · 16h00',
    departureDate: '23 Déc.',
    estimatedArrival: '26 Jan. (Ouaga & Bobo)',
    corridor: 'Port de Tema → Ouagadougou',
    status: 'Ouvert',
  },
  {
    id: 'dep-nyc-sea-1',
    zone: 'amerique',
    mode: 'maritime',
    originCity: 'New York & Washington DC',
    originCountry: 'États-Unis',
    cutoffDate: '23 Déc. · 17h00',
    departureDate: '27 Déc.',
    estimatedArrival: '30 Jan. (Ouaga)',
    corridor: 'Port de Tema / Abidjan → Faso',
    status: 'Dernières places',
  },
]

export interface AgencyLocation {
  id: string
  region: 'burkina' | 'diaspora'
  city: string
  country: string
  role: string
  address: string
  hours: string
  contactNote: string
  image?: string
  imageAlt?: string
  monumentCaption?: string
}

export const BURKINA_OFFICES: AgencyLocation[] = [
  {
    id: 'ouaga-samadin',
    region: 'burkina',
    city: 'Ouagadougou — Siège & Retrait Principal',
    country: 'Burkina Faso',
    role: 'Direction Générale · Retrait Colis & Dédouanement',
    address: 'Secteur 5, Samadin, non loin du marché Paglawiri, Ouagadougou',
    hours: 'Lun – Sam · 08h00 – 19h00',
    contactNote: `Responsable : ${COMPANY_INFO.founderName} · ${COMPANY_INFO.phoneDisplay}`,
    image: '/images/monument-heros-ouaga-alt.jpg',
    imageAlt: 'Monument aux Héros Nationaux à Ouagadougou, Burkina Faso',
    monumentCaption: 'Monument aux Héros Nationaux · Ouagadougou',
  },
  {
    id: 'bobo-dioulasso',
    region: 'burkina',
    city: 'Bobo-Dioulasso — Antenne Ouest',
    country: 'Burkina Faso',
    role: 'Retrait Colis & Arrivages Corridor Abidjan',
    address: 'Secteur 1, Dioulassoba / Axe Route de Banfora, Bobo-Dioulasso',
    hours: 'Lun – Sam · 08h30 – 18h00',
    contactNote: `Coordination directe via Samadin · ${COMPANY_INFO.phoneDisplay}`,
    image: '/images/mosquee-bobo.jpg',
    imageAlt: 'La Grande Mosquée de Dioulasso-Bâ à Bobo-Dioulasso, Burkina Faso',
    monumentCaption: 'Grande Mosquée de Dioulasso-Bâ · Bobo-Dioulasso',
  },
]

export const DIASPORA_DROPPOINTS: AgencyLocation[] = [
  {
    id: 'paris-idf',
    region: 'diaspora',
    city: 'Paris & Île-de-France',
    country: 'France',
    role: 'Hub Europe · Aérien & Maritime',
    address: 'Zone Logistique Aubervilliers / Saint-Denis (93300) · Enlèvement IDF disponible',
    hours: 'Mar – Sam · 09h30 – 18h30',
    contactNote: 'Dépôt sur rendez-vous WhatsApp +226 66 60 74 50',
  },
  {
    id: 'lyon-rhone',
    region: 'diaspora',
    city: 'Lyon & Auvergne-Rhône-Alpes',
    country: 'France',
    role: 'Relais Groupage & Colis',
    address: 'Plateforme partenaire Vénissieux / Est Lyonnais (69200)',
    hours: 'Mer – Sam · 10h00 – 18h00',
    contactNote: 'Navette groupage hebdomadaire vers Le Havre & CDG',
  },
  {
    id: 'bruxelles',
    region: 'diaspora',
    city: 'Bruxelles',
    country: 'Belgique',
    role: 'Hub Benelux · Port d’Anvers & BRU',
    address: 'Quartier Anderlecht / Proche Gare du Midi (1070 Bruxelles)',
    hours: 'Mar – Sam · 10h00 – 18h30',
    contactNote: 'Dépôt cartons, fûts 220 L et véhicules',
  },
  {
    id: 'montreal',
    region: 'diaspora',
    city: 'Montréal',
    country: 'Canada',
    role: 'Hub Amérique du Nord',
    address: 'Arrondissement Saint-Laurent / Montréal-Nord (QC)',
    hours: 'Mar – Sam · 09h30 – 17h30 (EST)',
    contactNote: 'Groupage maritime vers Tema & aérien express',
  },
  {
    id: 'newyork-dc',
    region: 'diaspora',
    city: 'New York & Washington DC',
    country: 'États-Unis',
    role: 'Relais Côte Est USA',
    address: 'Points partenaires Bronx (NY) & Silver Spring (MD)',
    hours: 'Mer – Sam · 10h00 – 18h00 (EST)',
    contactNote: 'Envois effets personnels, pièces auto & conteneurs',
  },
]

export interface TrackingRecord {
  code: string
  clientHint: string
  origin: string
  destination: string
  mode: string
  weightOrVolume: string
  currentStep: 1 | 2 | 3 | 4
  eta: string
  lastUpdate: string
  locationNote: string
}

export const DEMO_TRACKING_RECORDS: Partial<Record<string, TrackingRecord>> = {
  'BF-2026-418': {
    code: 'BF-2026-418',
    clientHint: 'Fût 220 L + 2 cartons',
    origin: 'Paris (Aubervilliers)',
    destination: 'Ouagadougou — Samadin',
    mode: 'Fret Maritime · Port de Lomé',
    weightOrVolume: '1,4 m³',
    currentStep: 3,
    eta: 'Arrivée prévue sous 48h à Samadin',
    lastUpdate: 'Aujourd’hui · 09h40',
    locationNote: 'Conteneur dédouané au Port de Lomé, camion en transit vers Cinkansé.',
  },
  'BF-2026-509': {
    code: 'BF-2026-509',
    clientHint: 'Colis express 14 kg',
    origin: 'Bruxelles (Anderlecht)',
    destination: 'Ouagadougou — Samadin',
    mode: 'Fret Aérien Express',
    weightOrVolume: '14 kg',
    currentStep: 4,
    eta: 'Disponible immédiatement',
    lastUpdate: 'Aujourd’hui · 11h15',
    locationNote: 'Colis vérifié et prêt au retrait au Secteur 5, Samadin (près du marché Paglawiri).',
  },
  'BF-2026-612': {
    code: 'BF-2026-612',
    clientHint: 'Groupage électroménager',
    origin: 'Montréal (Saint-Laurent)',
    destination: 'Bobo-Dioulasso',
    mode: 'Fret Maritime · Port de Tema',
    weightOrVolume: '2,5 m³',
    currentStep: 2,
    eta: 'Arrivée portuaire estimée sous 14 jours',
    lastUpdate: 'Hier · 16h20',
    locationNote: 'Conteneur embarqué à Montréal, navigation en cours vers le Port de Tema.',
  },
}

export interface FaqItem {
  id: string
  question: string
  answer: string
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'delais',
    question: 'Quels sont les délais réels entre l’Europe / l’Amérique et le Burkina Faso ?',
    answer:
      'En fret aérien express, comptez 3 à 5 jours ouvrés entre le départ de Paris ou Bruxelles et la mise à disposition à notre bureau de Samadin (Ouagadougou), et 48 à 72h pour les plis urgents. En fret maritime & groupage, le délai global porte-à-bureau est de 25 à 35 jours via Lomé, Abidjan, Tema ou Cotonou, dédouanement et transport routier inclus.',
  },
  {
    id: 'calcul-tarif',
    question: 'Comment est calculé le prix au kilo (aérien) ou au mètre cube (maritime) ?',
    answer:
      'En aérien, le tarif s’applique au poids réel (kg) ou au poids volumétrique (L × l × h en cm ÷ 5000) si le colis est très volumineux et léger. En maritime, vous choisissez soit nos forfaits simples (carton standard ou fût bleu 220 L), soit la facturation au m³ exact (185 000 FCFA / m³). Notre formulaire de cotation vous donne une estimation immédiate avant confirmation directe par KONVELBO Samuel.',
  },
  {
    id: 'douane',
    question: 'Dois-je gérer le dédouanement au port de Lomé, Abidjan, Tema ou Cotonou ?',
    answer:
      'Non. FasoTransit prend en charge l’ensemble de la chaîne documentaire et douanière (BESC, formalités portuaires, transit TRIE et acheminement routier jusqu’à Ouagadougou ou Bobo-Dioulasso). Pour les effets personnels en groupage, le dédouanement standard est intégré dans le devis sans frais cachés.',
  },
  {
    id: 'retrait-proche',
    question: 'Un membre de ma famille peut-il récupérer le colis à Samadin à ma place ?',
    answer:
      'Oui, c’est le fonctionnement habituel pour la diaspora. Il vous suffit d’indiquer le nom complet et le numéro burkinabè du destinataire lors du dépôt. Dès l’arrivée au Secteur 5 de Samadin (non loin du marché Paglawiri), nous appelons votre proche qui récupère le colis sur présentation de sa CNIB ou passeport et du code bordereau.',
  },
  {
    id: 'marchandises-interdites',
    question: 'Quels articles sont réglementés ou interdits à l’expédition ?',
    answer:
      'En fret aérien, les batteries lithium en vrac, aérosols sous pression, liquides inflammables et produits dangereux sont strictement interdits par la réglementation IATA. En maritime, presque tous les biens domestiques, matériaux, équipements solaires et véhicules sont acceptés sous réserve de déclaration transparente lors de l’inventaire.',
  },
  {
    id: 'suivi-whatsapp',
    question: 'Comment suivre l’avancement de mon colis jusqu’à son arrivée au Faso ?',
    answer:
      'Chaque dépôt génère un numéro de suivi (ex. BF-2026-418). Vous pouvez vérifier les étapes sur cette page ou écrire à tout moment sur notre ligne WhatsApp dédiée au +226 66 60 74 50 : KONVELBO Samuel et son équipe vous envoient des points d’étape clairs à l’embarquement, au débarquement portuaire et à l’arrivée à Samadin.',
  },
]

export const FOOTER_PLAYGROUND_TAGS = [
  { label: 'Ouagadougou · Samadin', color: '#66e9a9', rotate: -4 },
  { label: 'Port de Lomé', color: '#f6bef1', rotate: 3 },
  { label: 'Fret Aérien 72h', color: '#fad474', rotate: -2 },
  { label: 'Port d’Abidjan', color: '#adf5f1', rotate: 4 },
  { label: 'Bobo-Dioulasso', color: '#f6bef1', rotate: -3 },
  { label: 'Port de Tema', color: '#66e9a9', rotate: 2 },
  { label: 'Groupage Diaspora', color: '#fad474', rotate: -5 },
  { label: 'Port de Cotonou', color: '#adf5f1', rotate: 3 },
  { label: 'Paris ⇄ Faso', color: '#f6bef1', rotate: -2 },
  { label: 'Montréal ⇄ Faso', color: '#66e9a9', rotate: 4 },
  { label: 'Dédouanement TRIE', color: '#ff9480', rotate: -3 },
  { label: 'Bruxelles ⇄ Faso', color: '#fad474', rotate: 2 },
] as const

export function formatFcfa(n: number): string {
  return `${Math.round(n)
    .toLocaleString('fr-FR')
    .replace(/\u202f|\u00a0/g, ' ')} FCFA`
}

export function formatEur(fcfa: number): string {
  const eur = Math.round(fcfa / 655.957)
  return `≈ ${eur.toLocaleString('fr-FR').replace(/\u202f|\u00a0/g, ' ')} €`
}

export function whatsappLink(text: string): string {
  return `https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(text)}`
}

export function mailtoLink(subject: string, body: string): string {
  return `mailto:${COMPANY_INFO.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
}
