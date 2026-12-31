import SITE_CONFIG from '@/site-config.json';

/**
 * Zentrale Site-Konfiguration — einzige Quelle für Kontaktdaten,
 * Vertriebsversprechen und wiederkehrende Inhalte.
 * Änderungen hier wirken auf der gesamten Website.
 */

export const SITE = {
  name: 'AHAD Cleaning',
  legalName: 'AHAD Cleaning Company GmbH',
  url: SITE_CONFIG.canonicalOrigin,
  phone: '+49 7721 944 79 15',
  phoneHref: 'tel:+4977219447915',
  email: 'info@ahad-cleaning.de',
  emailHref: 'mailto:info@ahad-cleaning.de',
  address: {
    street: 'Max-Planck-Straße 11',
    zip: '78052',
    city: 'Villingen-Schwenningen',
    country: 'DE',
  },
  /** Wie im Impressum. Änderungen immer an beiden Stellen (ein Test vergleicht sie). */
  management: { name: 'Nurhan Yerlikaya', role: 'Geschäftsführerin' },
  register: { court: 'Amtsgericht Freiburg im Breisgau', number: 'HRB 712961' },
  vatId: 'DE301347274',
  foundingYear: 2015,
  hours: 'Mo–Fr · 08:00–17:00 Uhr',
  /** Dieselben Zeiten maschinenlesbar (Unternehmenseintrag) — muss zu `hours` passen. */
  openingHours: {
    days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
    opens: '08:00',
    closes: '17:00',
  },
  social: {
    instagram: 'https://www.instagram.com/ahad_cleaning/',
    linkedin: 'https://www.linkedin.com/company/ahad-cleaning-company-gmbh',
  },
  // WhatsApp Business — Sofortkanal. Nummer im internationalen Format
  // ohne Sonderzeichen (0174 3926183 → 491743926183).
  /** Zweites Geschäftsfeld der AHAD Cleaning Company GmbH (eigene Website). */
  careUrl: 'https://ahad-care.de',
  whatsapp: '491743926183',
  whatsappText: 'Hallo AHAD Cleaning, ich interessiere mich für ein Angebot zur Gebäudereinigung.',
} as const;

/** Fertiger WhatsApp-Deeplink mit vorbefülltem Text. */
const whatsappHref = (text: string) => `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(text)}`;
export const WHATSAPP_HREF = whatsappHref(SITE.whatsappText);
/** Nach abgeschickter Anfrage: knüpft an, statt noch einmal von vorn zu fragen. */
export const WHATSAPP_FOLLOW_UP_HREF = whatsappHref(
  'Guten Tag, ich habe gerade über Ihre Website eine Besichtigung angefragt und möchte etwas ergänzen: ',
);

/** Auf den Karriereseiten fragt niemand nach einem Reinigungsangebot. */
export const WHATSAPP_CAREER_HREF = whatsappHref(
  'Hallo AHAD Cleaning, ich interessiere mich für eine Stelle in der Gebäudereinigung.',
);

/**
 * Der eine Knopf in Kopfzeile, Handy-Menü und fester Leiste. Auf der Karriereseite sind
 * Bewerber unterwegs, keine Auftraggeber. In den Formularen selbst entfällt er: Dort
 * würde er aus dem Formular herausführen oder auf Schritt 1 zurückwerfen.
 */
export function ctaFor(pathname: string): { to: string; label: string } | null {
  const path = pathname.replace(/\/$/, '');
  if (path === '/angebot' || path === '/karriere/bewerbung') return null;
  if (path === '/karriere') return { to: '/karriere/bewerbung', label: 'Jetzt bewerben' };
  return { to: '/angebot', label: 'Besichtigung anfragen' };
}

/** Pfade, auf denen schwebende Conversion-Elemente (Sticky-Leiste, WhatsApp) verborgen bleiben. */
export const CONVERSION_HIDDEN_PATHS = ['/angebot', '/karriere/bewerbung', '/admin'] as const;
/** Die feste Handy-Leiste entfällt zusätzlich dort, wo ein Formular den eigenen Absende-Knopf hat. */
export const STICKY_CTA_HIDDEN_PATHS = [...CONVERSION_HIDDEN_PATHS, '/kontakt'] as const;

/**
 * Pruefmetadaten fuer oeffentliche Tatsachenbehauptungen. Ein Eintrag wird nur
 * publiziert, wenn ein nachvollziehbarer Nachweis vorhanden, die Pruefung
 * datiert und noch nicht abgelaufen ist. Leere Platzhalter sind fail-closed.
 */
export type EvidenceReference =
  | { kind: 'url'; value: string }
  | { kind: 'id'; value: string };

export interface PublicationVerification {
  owner: string;
  evidence: readonly EvidenceReference[];
  verifiedAt: string | null;
  expiresAt: string | null;
}

export function canPublishVerification(
  verification: PublicationVerification,
  now: Date = new Date(),
): boolean {
  const verifiedAt = verification.verifiedAt ? Date.parse(verification.verifiedAt) : Number.NaN;
  const expiresAt = verification.expiresAt ? Date.parse(verification.expiresAt) : Number.NaN;
  const evidenceIsValid =
    verification.evidence.length > 0 &&
    verification.evidence.every((item) => {
      if (item.kind === 'url') {
        try {
          return new URL(item.value).protocol === 'https:';
        } catch {
          return false;
        }
      }
      return item.value.trim().length > 0;
    });

  return (
    verification.owner.trim().length > 0 &&
    evidenceIsValid &&
    Number.isFinite(verifiedAt) &&
    Number.isFinite(expiresAt) &&
    verifiedAt <= now.getTime() &&
    expiresAt > now.getTime()
  );
}

/** Für neue Aussagen, deren Nachweis noch fehlt: Sie bleiben damit unveröffentlicht. */
export const pendingVerification = (owner: string): PublicationVerification => ({
  owner,
  evidence: [],
  verifiedAt: null,
  expiresAt: null,
});

/**
 * Dokumentierte Freigabe: Nachweis-ID (Ablage „Kundenfreigaben" der
 * Geschäftsführung), Prüfdatum und Wiedervorlage. Nach Ablauf fällt der
 * Eintrag automatisch auf „nicht veröffentlicht" zurück.
 */
const releasedVerification = (
  owner: string,
  evidenceId: string,
  verifiedAt = '2026-09-01',
  expiresAt = '2028-09-01',
): PublicationVerification => ({
  owner,
  evidence: [{ kind: 'id', value: evidenceId }],
  verifiedAt,
  expiresAt,
});

/**
 * Zentrales Claim-Register. Alle Aussagen unten sind von der Geschäftsführung
 * am 01.09.2026 bestätigt und freigegeben (Wiedervorlage 01.09.2028). Der
 * Unternehmenseintrag für den Hauptsitz (Adresse, Öffnungszeiten, Koordinaten)
 * ist seit dem 17.11.2026 freigegeben. Die Niederlassungen Stuttgart und Konstanz
 * hat die Geschäftsführung am 23.12.2026 mit Adresse bestätigt. Die ISO-Freigaben
 * laufen mit den Zertifikaten ab: Danach verschwindet die Angabe von selbst.
 */
export const CLAIM_VERIFICATIONS = {
  serviceLevels: releasedVerification('Operations / Geschäftsführung', 'freigaben/servicelevel-2026-09-01'),
  companyStatistics: releasedVerification('Geschäftsführung', 'freigaben/kennzahlen-2026-09-01'),
  googleBusinessProfile: releasedVerification('Marketing / Geschäftsführung', 'freigaben/google-unternehmensprofil-2026-09-01'),
  iso9001: releasedVerification('Qualitätsmanagement / Geschäftsführung', 'zertifikat/iso-9001-nr-2045548', '2026-12-23', '2027-09-03'),
  iso14001: releasedVerification('Qualitätsmanagement / Geschäftsführung', 'zertifikat/iso-14001-nr-205546', '2026-12-23', '2027-09-03'),
  insurance: releasedVerification('Geschäftsführung', 'freigaben/betriebshaftpflicht-2026-09-01'),
  workforce: releasedVerification('Personal / Geschäftsführung', 'freigaben/festanstellung-2026-09-01'),
  clientReferences: releasedVerification('Vertrieb / Geschäftsführung', 'freigaben/kundenlogos-2026-09-01'),
  featuredTestimonial: releasedVerification('Marketing / Datenschutz', 'freigaben/kundenstimme-sma-2026-09-01'),
  customerReviews: releasedVerification('Marketing / Datenschutz', 'freigaben/google-rezensionen-2026-09-01'),
  hqGeo: releasedVerification(
    'Geschäftsführung',
    'freigaben/hauptsitz-unternehmenseintrag-2026-11-17',
    '2026-11-17',
    '2028-11-17',
  ),
  stuttgartBranch: releasedVerification('Geschäftsführung', 'freigaben/niederlassung-stuttgart-2026-12-23', '2026-12-23', '2028-12-23'),
  konstanzBranch: releasedVerification('Geschäftsführung', 'freigaben/niederlassung-konstanz-2026-12-23', '2026-12-23', '2028-12-23'),
} satisfies Record<string, PublicationVerification>;

/** Angaben wörtlich aus den Zertifikaten vom 03.09.2024. */
export const ISO_CERTIFICATES = [
  { norm: 'ISO 9001:2015', topic: 'Qualitätsmanagement', number: '2045548', verification: CLAIM_VERIFICATIONS.iso9001 },
  { norm: 'ISO 14001:2015', topic: 'Umweltmanagement', number: '205546', verification: CLAIM_VERIFICATIONS.iso14001 },
].filter((certificate) => canPublishVerification(certificate.verification));
export const ISO_CERTIFICATE_DETAILS = {
  issuer: 'ISO-ZERT GmbH, Reutlingen',
  firstIssued: '2015-05-29',
  issued: '2024-09-03',
  validUntil: '2027-09-02',
  validUntilText: '2.\u00a0September 2027',
  scope:
    'Gebäudereinigung, Kühlregalreinigung, Industriereinigung, Reinigung nach Hygieneplan im medizinischen Bereich und Glasreinigung',
} as const;

/** Niederlassungen neben der Zentrale. Besuche nur nach Terminvereinbarung. */
export const BRANCH_OFFICES = {
  stuttgart: { name: 'Stuttgart', street: 'Humboldtstraße\u00a027', zip: '70771', city: 'Leinfelden-Echterdingen' },
  konstanz: { name: 'Konstanz', street: 'Brückengasse\u00a01b', zip: '78462', city: 'Konstanz' },
} as const;

export type LocationPublicationMode = 'legal-headquarters' | 'branch';

export interface LocationPublication {
  name: string;
  path: string;
  mode: LocationPublicationMode;
  verification: PublicationVerification;
  publishLegalAddress: boolean;
  publishAsLocalBusiness: boolean;
  publishGeo: boolean;
}

/**
 * Koordinaten des Hauptsitzes. Bewusst leer, bis ein geprüfter Wert vorliegt
 * (z. B. aus dem Google-Unternehmensprofil) — geschätzte Koordinaten würden den
 * Eintrag auf der Karte an die falsche Stelle setzen. Solange hier `null`
 * steht, erscheint der Unternehmenseintrag ohne Koordinaten.
 */
export const HQ_GEO = null as { latitude: number; longitude: number } | null;

/**
 * Rollen der Ortsseiten. Die HQ-Adresse darf als rechtliche
 * Organization-Adresse erscheinen. Filial- und Geo-Markup bleibt ohne
 * gesonderten Standortnachweis gesperrt.
 */
export const LOCATION_PUBLICATIONS = {
  villingenSchwenningen: {
    name: 'Villingen-Schwenningen',
    path: '/standorte/villingen-schwenningen',
    mode: 'legal-headquarters',
    verification: CLAIM_VERIFICATIONS.hqGeo,
    publishLegalAddress: true,
    publishAsLocalBusiness: canPublishVerification(CLAIM_VERIFICATIONS.hqGeo),
    publishGeo: canPublishVerification(CLAIM_VERIFICATIONS.hqGeo) && HQ_GEO !== null,
  },
  stuttgart: {
    name: 'Stuttgart',
    path: '/standorte/stuttgart',
    mode: 'branch',
    verification: CLAIM_VERIFICATIONS.stuttgartBranch,
    publishLegalAddress: false,
    publishAsLocalBusiness: canPublishVerification(CLAIM_VERIFICATIONS.stuttgartBranch),
    publishGeo: false,
  },
  konstanz: {
    name: 'Konstanz',
    path: '/standorte/konstanz',
    mode: 'branch',
    verification: CLAIM_VERIFICATIONS.konstanzBranch,
    publishLegalAddress: false,
    publishAsLocalBusiness: canPublishVerification(CLAIM_VERIFICATIONS.konstanzBranch),
    publishGeo: false,
  },
} satisfies Record<string, LocationPublication>;

/**
 * Vertriebsversprechen — überall identisch kommuniziert.
 * WICHTIG: Diese Zusagen stehen öffentlich auf der Website und müssen
 * operativ abgesichert sein, sonst kippt das Vertrauensargument.
 */
const PROMISE_CANDIDATES = [
  // Bewusst ohne Fristen (Entscheidung der Geschäftsführung): keine Stunden- oder Tagesangaben.
  { value: 'Besichtigung', label: 'kostenlos und unverbindlich' },
  { value: 'Festpreis', label: 'nach Leistungsverzeichnis' },
  { value: 'Nachbesserung', label: 'kostenfrei bei berechtigter Reklamation' },
] as const;

export const PROMISES = canPublishVerification(CLAIM_VERIFICATIONS.serviceLevels)
  ? PROMISE_CANDIDATES
  : [];

/** Eine Zahl für alle Stellen: Kennzahlen, Unternehmensseite, strukturierte Daten, llms.txt. */
export const EMPLOYEE_COUNT = 90;

/**
 * Eckdaten der Startseite. Jeder Wert trägt seinen Beleg direkt darunter, jeder Teil
 * hängt an seiner eigenen Freigabe und entfällt ohne sie. Werte gemäß Pressemitteilung
 * vom 31.08.2026: „seit 2015 am Markt“ und „rund 90 Mitarbeiterinnen und Mitarbeiter“.
 * „10+“ bleibt richtig, ohne jedes Jahr nachgepflegt zu werden.
 */
export const KEY_FACTS: { value: string; label: string; sub?: string }[] = [
  ...(canPublishVerification(CLAIM_VERIFICATIONS.companyStatistics)
    ? [
        {
          value: String(EMPLOYEE_COUNT),
          label: 'Mitarbeitende',
          sub: canPublishVerification(CLAIM_VERIFICATIONS.workforce) ? 'fest angestellt und sozialversichert' : undefined,
        },
        { value: '10+', label: 'Jahre am Markt', sub: `gegründet ${SITE.foundingYear}` },
        { value: '3', label: 'Standorte', sub: 'Villingen-Schwenningen, Stuttgart, Konstanz' },
      ]
    : []),
  ...(ISO_CERTIFICATES.length === 2
    ? [{ value: 'ISO', label: '9001 und 14001 zertifiziert', sub: 'Qualitäts- und Umweltmanagement' }]
    : []),
];

/**
 * Öffentliche Google-Bewertung — nur zur sichtbaren Anzeige + Verlinkung.
 * Kein self-serving AggregateRating-JSON-LD für die eigene Organization.
 * `url` führt zum Google-Unternehmensprofil; sobald der exakte Profil-Link
 * (Google-Maps-Freigabelink) vorliegt, hier eintragen – bis dahin die
 * Google-Maps-Suche nach dem Firmennamen.
 */
const GOOGLE_RATING_CANDIDATE = {
  value: 4.8,
  count: 20,
  url: 'https://www.google.com/maps/search/AHAD+Cleaning+Company+GmbH+Villingen-Schwenningen',
} as const;

/** Nur mit freigegebener Bewertung und https-Link zum Profil. */
export const GOOGLE_RATING =
  canPublishVerification(CLAIM_VERIFICATIONS.googleBusinessProfile) &&
  GOOGLE_RATING_CANDIDATE.url.startsWith('https://')
    ? GOOGLE_RATING_CANDIDATE
    : null;

export interface ClientReference {
  name: string;
  domain: string;
  /** Lokaler Pfad zum freigegebenen Logo, z. B. '/images/clients/goldbeck.svg'.
   *  Wenn gesetzt, zeigt das Referenz-Band das Logo statt der Wortmarke. */
  logo?: string;
  /**
   * Kurzname neben dem Logo — für Logos, die ohne Schriftzug nicht erkennbar
   * sind (reines Bildzeichen oder sehr feine Wortmarke).
   */
  caption?: string;
  /** @deprecated Externe Hotlinks vermeiden — Logos lokal unter logo ablegen. */
  logoUrl?: string;
  verification: PublicationVerification;
}

// Je Organisation eine dokumentierte Namens- und Logofreigabe (Ablage
// „Kundenfreigaben", Geschäftsführung). Das Register in
// docs/content/verification-register.json spiegelt diesen Stand.
const clientRelease = (id: string): PublicationVerification =>
  releasedVerification('Vertrieb / Datenschutz', `freigaben/kunden/${id}-2026-09-01`);

const CLIENT_REFERENCE_CANDIDATES: ClientReference[] = [
  { name: 'Allianz', domain: 'allianz.de', logo: '/images/clients/allianz.svg', verification: clientRelease('allianz') },
  { name: 'GOLDBECK', domain: 'goldbeck.de', logo: '/images/clients/goldbeck.svg', verification: clientRelease('goldbeck') },
  { name: 'Bundesagentur für Arbeit', domain: 'arbeitsagentur.de', logo: '/images/clients/bundesagentur-fuer-arbeit.png', caption: 'Agentur für Arbeit', verification: clientRelease('arbeitsagentur') },
  { name: 'Bareiss', domain: 'bareiss.com', logo: '/images/clients/bareiss.png', caption: 'Bareiss', verification: clientRelease('bareiss') },
  { name: 'BDT', domain: 'bdt.de', logo: '/images/clients/bdt.svg', verification: clientRelease('bdt') },
  { name: 'Köster', domain: 'koester-bau.de', logo: '/images/clients/koester.png', verification: clientRelease('koester') },
  { name: 'Aesthetify by Dr. Rick & Dr. Nick', domain: 'aesthetify.de', logo: '/images/clients/aesthetify.svg', caption: 'Aesthetify', verification: clientRelease('aesthetify') },
  { name: 'Käppelehof', domain: 'kaeppelehof.de', logo: '/images/clients/kaeppelehof.png', verification: clientRelease('kaeppelehof') },
  { name: 'Kur- und Bäder GmbH Bad Dürrheim', domain: 'badduerrheim.de', logo: '/images/clients/kur-baeder-bad-duerrheim.png', verification: clientRelease('kur-baeder') },
  { name: 'naturenergie netze', domain: 'naturenergie-netze.de', logo: '/images/clients/naturenergie-netze.svg', verification: clientRelease('naturenergie-netze') },
  // Kein freigegebenes Logo vorhanden -> erscheint nur dort, wo Wortmarken gezeigt werden.
  { name: 'Schwarzwald-Baar-Kreis', domain: 'schwarzwald-baar-kreis.de', verification: clientRelease('schwarzwald-baar-kreis') },
  { name: 'SMA Südwest Messe- und Ausstellungs-GmbH', domain: 'suedwest-messe.de', logo: '/images/clients/sma-suedwest-messe.png', verification: clientRelease('suedwest-messe') },
];

export const CLIENT_REFERENCES = CLIENT_REFERENCE_CANDIDATES.filter((reference) =>
  canPublishVerification(reference.verification),
);

/**
 * Das AHAD-Versprechen — benannte Risikoumkehr mit „Zähnen".
 * Bewusst nur Zusagen, die operativ haltbar sind (Nachbesserung,
 * Festpreis, faire Laufzeit). Keine erfundenen Werte. Eine feste
 * Reaktionszeit wird bewusst nicht zugesagt.
 */
const GUARANTEE_CANDIDATES = [
  {
    title: 'Nachbesserung',
    promise: 'Zu Recht beanstandete Leistungen bessern wir kostenfrei nach.',
  },
  {
    title: 'Festpreis',
    promise: 'Sie erhalten ein Leistungsverzeichnis mit festem Preis, ohne versteckte Nachträge.',
  },
  {
    title: 'Laufzeit',
    promise: 'Wir vereinbaren faire Vertragslaufzeiten ohne lange Mindestbindung.',
  },
] as const;

export const GUARANTEES = canPublishVerification(CLAIM_VERIFICATIONS.serviceLevels)
  ? GUARANTEE_CANDIDATES
  : [];

/**
 * Ansprechpartner für Angebote. Name, Funktion und Zitat stehen wörtlich in der
 * veröffentlichten Meldung zu Güntzel Objekt-Service (ein Test vergleicht beides).
 */
export const SALES_CONTACT = {
  name: 'Muhammet Ali Yerlikaya',
  role: 'Prokurist und Vertriebsleiter',
  quote: 'Wir sind selbst ein Familienbetrieb aus Villingen-Schwenningen und kennen diese Arbeit.',
} as const;

/**
 * Hervorgehobene, ECHTE Kundenstimme (mit Freigabe des Kunden inkl. Logo).
 * Wortlaut unverändert. Das wichtigste Vertrauenselement der Seite:
 * namentlich, detailliert, von einem langjährigen regionalen Auftraggeber.
 */
export interface FeaturedTestimonialData {
  quote: string;
  /** Zusammenhängender Anfang des Zitats (ganze Sätze, unverändert) für Unterseiten. */
  excerpt: string;
  person: string;
  personRole: string;
  company: string;
  shortName: string;
  location: string;
  relationship: string;
  logo: string;
  verification: PublicationVerification;
}

/**
 * Kundenstimme der SMA Südwest Messe- und Ausstellungs-GmbH – Wortlaut
 * unverändert, Nennung von Name, Funktion und Logo vom Kunden freigegeben.
 */
export const FEATURED_TESTIMONIAL: FeaturedTestimonialData | null = {
  quote:
    'Die Firma AHAD Cleaning Company GmbH ist ein sehr zuverlässiger und flexibler Partner, der auch auf kurzfristigen Reinigungsbedarf schnell reagiert. Die gute Erreichbarkeit und die engagierte Kundenbetreuung machen die Zusammenarbeit besonders angenehm. Neben der Grundreinigung unserer Hallen vor und nach den Veranstaltungen übernimmt das Team während der Veranstaltungen die Toilettenbetreuung und den Reinigungsdienst. Darüber hinaus werden die Unterhaltsreinigung unserer Büroräume sowie Glas- und Sonderreinigungen ganzjährig bei uns durchgeführt.',
  excerpt:
    'Die Firma AHAD Cleaning Company GmbH ist ein sehr zuverlässiger und flexibler Partner, der auch auf kurzfristigen Reinigungsbedarf schnell reagiert. Die gute Erreichbarkeit und die engagierte Kundenbetreuung machen die Zusammenarbeit besonders angenehm.',
  person: 'Diana Graupner',
  personRole: 'Leitung Veranstaltungskoordination',
  company: 'SMA Südwest Messe- und Ausstellungs-GmbH',
  shortName: 'Südwest Messe',
  location: 'Villingen-Schwenningen',
  relationship: 'Langjähriger Kunde',
  logo: '/images/clients/sma-suedwest-messe.png',
  verification: CLAIM_VERIFICATIONS.featuredTestimonial,
};

const canPublishTestimonial = (testimonial: FeaturedTestimonialData | null): boolean =>
  testimonial !== null && canPublishVerification(testimonial.verification);

export const FEATURED_TESTIMONIAL_PUBLISHABLE = canPublishTestimonial(FEATURED_TESTIMONIAL);

/**
 * Echte Kundenbewertungen (z. B. von Google) für die sichtbare Ausgabe.
 * LEER lassen, bis verifizierte Bewertungen vorliegen. Unabhängig vom Inhalt
 * dieser Liste wird kein Organization-AggregateRating-Markup ausgegeben.
 */
export interface Review {
  author: string;
  role?: string;
  rating: number; // 1–5
  date?: string; // ISO, optional
  text: string;
}

/**
 * Echte, öffentliche Google-Rezensionen (Auswahl im Wortlaut).
 * Reihenfolge bewusst nach B2B-Aussagekraft: zuerst die Bewertung, die den
 * vollständigen Ablauf (Vorbesichtigung, Angebot, Ausführung, Dokumentation)
 * beschreibt, dann sachliche Empfehlungen. Bewertungen zu privaten Aufträgen
 * (Fenster, Carport) fehlen bewusst; alle stehen im verlinkten Google-Profil.
 * Inhalte unverändert — nur Auswahl und Anordnung sind kuratiert.
 */
/** Öffentliche Google-Rezensionen im Wortlaut; Wiedergabe dokumentiert freigegeben. */
const REVIEW_CANDIDATES: Review[] = [
  {
    author: 'Matthias Porsche',
    role: 'Rottweil',
    rating: 5,
    text:
      'Vom ersten Telefonat, über die Vorbesichtigung, die Angebotserstellung und Beauftragung bis hin zur Ausführung: sehr freundlich, vertrauenserweckend, kompetent, professionell, zuverlässig — mit einem erstklassigen, meine Erwartungen übersteigenden Reinigungsergebnis zu einem angemessenen Preis. Da ich am Tag der Reinigung nicht anwesend war, schickte man mir nach Beendigung der Arbeiten ein ausführliches Video vom Ergebnis. Eine nette, vertrauenserweckende Geste! Diesem Unternehmen würde ich mich jederzeit wieder anvertrauen und werde es weiterempfehlen.',
  },
  {
    author: 'Marvin Krüger',
    rating: 5,
    text: 'Kann ich nur empfehlen! Toller Service — sehr freundliche und kompetente Kommunikation. Besser geht es eigentlich nicht mehr.',
  },
];

/** Einzelstimmen nur mit dokumentierter Wiedergabe- und Namensfreigabe. */
export const REVIEWS: Review[] = canPublishVerification(CLAIM_VERIFICATIONS.customerReviews)
  ? REVIEW_CANDIDATES
  : [];

/**
 * Quelle/Profil-Link für „alle Bewertungen ansehen" — Google-Unternehmensprofil.
 * Bewertungen stehen sichtbar und mit dieser Quelle verlinkt auf der Seite. Auf der
 * eigenen Organization/LocalBusiness-Website wird bewusst kein
 * Review-/AggregateRating-Markup ausgegeben.
 */
export const REVIEWS_SOURCE_URL = GOOGLE_RATING?.url ?? null;

export const WEBSITE_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': `${SITE.url}/#website`,
  url: `${SITE.url}/`,
  name: SITE.name,
  alternateName: ['AHAD Cleaning Company', 'ahad-cleaning.de'],
  inLanguage: 'de-DE',
  publisher: { '@id': `${SITE.url}/#organization` },
};

/**
 * Kompakter Organization-Knoten fuer Unterseiten-Schemas (Service/Article):
 * loest die @id-Referenz AUF DERSELBEN SEITE auf — Schema-Parser lesen nur die
 * aktuelle Seite, eine reine @id-Referenz auf die Startseite bliebe haengend.
 */
/** Einsatzgebiet für Service-Markup: konkret statt „Süddeutschland“. */
export const AREA_SERVED = [
  { '@type': 'City', name: 'Villingen-Schwenningen' },
  { '@type': 'AdministrativeArea', name: 'Schwarzwald-Baar-Kreis' },
  { '@type': 'City', name: 'Donaueschingen' },
  { '@type': 'City', name: 'Tuttlingen' },
  { '@type': 'City', name: 'Rottweil' },
  { '@type': 'City', name: 'Stuttgart' },
  { '@type': 'City', name: 'Konstanz' },
  { '@type': 'State', name: 'Baden-Württemberg' },
] as const;

/**
 * Leistungen für das Organization-Schema (knowsAbout / hasOfferCatalog).
 * Statisch statt aus data/services.tsx, um keinen Import-Zyklus zu erzeugen;
 * ein Test prüft, dass jeder Pfad eine indexierbare Seite im Route-Manifest ist.
 */
export const ORG_SERVICES = [
  { name: 'Gebäudereinigung', path: '/leistungen' },
  { name: 'Unterhaltsreinigung und Büroreinigung', path: '/leistungen/unterhaltsreinigung' },
  { name: 'Industrie- und Produktionsreinigung', path: '/leistungen/industrie-produktionsreinigung' },
  { name: 'Maschinenreinigung', path: '/leistungen/maschinenreinigung' },
  { name: 'Fensterreinigung und Glasreinigung', path: '/leistungen/glas-fassadenreinigung' },
  { name: 'Baureinigung und Bauendreinigung', path: '/leistungen/baureinigung' },
  { name: 'Reinraumreinigung und Medizintechnik-Reinigung', path: '/leistungen/medizintechnik-reinigung' },
  { name: 'Sonderreinigung und Stillstandsservice', path: '/leistungen/sonderreinigung-stillstandsservice' },
  { name: 'Teppichreinigung', path: '/leistungen/teppichreinigung' },
  { name: 'Winterdienst und Hausmeisterservice', path: '/leistungen/winterdienst-hausmeisterservice' },
  { name: 'Küchenabluftreinigung nach VDI 2052', path: '/leistungen/kuechenabluftreinigung-vdi-2052' },
] as const;

export const ORG_REF = {
  '@type': 'Organization',
  '@id': `${SITE.url}/#organization`,
  name: 'AHAD Cleaning Company GmbH',
  url: `${SITE.url}/`,
  telephone: SITE.phone,
} as const;

export const ORGANIZATION_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  '@id': `${SITE.url}/#organization`,
  name: SITE.legalName,
  legalName: SITE.legalName,
  alternateName: ['AHAD Cleaning', 'AHAD'],
  url: `${SITE.url}/`,
  logo: `${SITE.url}/logo.png`,
  vatID: SITE.vatId,
  foundingDate: String(SITE.foundingYear),
  // Geschäftsführung wie im Impressum; schema.org kennt dafür kein eigenes Feld.
  employee: [
    {
      '@type': 'Person',
      name: SITE.management.name,
      jobTitle: SITE.management.role,
      worksFor: { '@id': `${SITE.url}/#organization` },
    },
    {
      '@type': 'Person',
      name: SALES_CONTACT.name,
      jobTitle: SALES_CONTACT.role,
      worksFor: { '@id': `${SITE.url}/#organization` },
    },
  ],
  hasCertification: ISO_CERTIFICATES.map((certificate) => ({
    '@type': 'Certification',
    name: `${certificate.norm} (${certificate.topic})`,
    certificationIdentification: certificate.number,
    issuedBy: { '@type': 'Organization', name: ISO_CERTIFICATE_DETAILS.issuer },
    validFrom: ISO_CERTIFICATE_DETAILS.issued,
    expires: ISO_CERTIFICATE_DETAILS.validUntil,
  })),
  numberOfEmployees: { '@type': 'QuantitativeValue', value: EMPLOYEE_COUNT },
  image: `${SITE.url}/og-image.jpg`,
  description:
    'Gebäudereinigung, Industriereinigung und Unterhaltsreinigung für Unternehmen in Villingen-Schwenningen, Stuttgart, Konstanz und Süddeutschland.',
  telephone: SITE.phone,
  email: SITE.email,
  areaServed: AREA_SERVED,
  contactPoint: {
    '@type': 'ContactPoint',
    telephone: SITE.phone,
    contactType: 'customer service',
    areaServed: 'DE',
    availableLanguage: 'German',
  },
  address: {
    '@type': 'PostalAddress',
    streetAddress: SITE.address.street,
    addressLocality: SITE.address.city,
    postalCode: SITE.address.zip,
    addressRegion: 'Baden-Württemberg',
    addressCountry: SITE.address.country,
  },
  // ahad-care.de gehört zur selben GmbH (zweites Geschäftsfeld) -> selbe Entität.
  sameAs: [SITE.social.instagram, SITE.social.linkedin, SITE.careUrl],
  // Verknüpft die Firma mit ihren Leistungsthemen und den Leistungsseiten, damit
  // Suchmaschinen und KI-Systeme die Entität eindeutig den Suchbegriffen zuordnen.
  knowsAbout: ORG_SERVICES.map((s) => s.name),
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Leistungen der AHAD Cleaning Company GmbH',
    itemListElement: ORG_SERVICES.map((s) => ({
      '@type': 'Offer',
      itemOffered: { '@type': 'Service', name: s.name, url: `${SITE.url}${s.path}` },
    })),
  },
};

const HQ = LOCATION_PUBLICATIONS.villingenSchwenningen;

/**
 * Unternehmenseintrag für den Hauptsitz: Adresse, Telefon und Öffnungszeiten in
 * der Form, die Suchmaschinen für Karten- und Ortsergebnisse auswerten. Gehört
 * als Standort zur Organization oben (parentOrganization) und erscheint nur
 * mit gültiger Freigabe im Claim-Register. Koordinaten kommen erst dazu, wenn
 * HQ_GEO einen geprüften Wert trägt. Bewertungssterne bleiben bewusst draußen.
 */
export const HQ_LOCAL_BUSINESS_SCHEMA = HQ.publishAsLocalBusiness
  ? {
      '@context': 'https://schema.org',
      '@type': 'LocalBusiness',
      '@id': `${SITE.url}/#hauptsitz`,
      name: SITE.legalName,
      alternateName: 'AHAD Cleaning',
      description:
        'Gebäudereinigung, Industriereinigung, Glasreinigung und Winterdienst für Firmen in Villingen-Schwenningen, am Bodensee und im Raum Stuttgart.',
      url: `${SITE.url}${HQ.path}`,
      image: `${SITE.url}/og-image.jpg`,
      logo: `${SITE.url}/logo.png`,
      telephone: SITE.phone,
      email: SITE.email,
      vatID: ORGANIZATION_SCHEMA.vatID,
      parentOrganization: { '@id': `${SITE.url}/#organization` },
      sameAs: [SITE.social.instagram, SITE.social.linkedin],
      address: ORGANIZATION_SCHEMA.address,
      openingHoursSpecification: [
        {
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: SITE.openingHours.days,
          opens: SITE.openingHours.opens,
          closes: SITE.openingHours.closes,
        },
      ],
      ...(HQ.publishGeo && HQ_GEO
        ? { geo: { '@type': 'GeoCoordinates', latitude: HQ_GEO.latitude, longitude: HQ_GEO.longitude } }
        : {}),
      areaServed: AREA_SERVED,
    }
  : null;

/** Eintrag einer Niederlassung: gehört zur Organization, ohne Öffnungszeiten und Koordinaten. */
export function branchSchema(key: keyof typeof BRANCH_OFFICES) {
  const publication = LOCATION_PUBLICATIONS[key];
  if (!publication.publishAsLocalBusiness) return null;
  const office = BRANCH_OFFICES[key];
  return {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    '@id': `${SITE.url}/#niederlassung-${key}`,
    name: `${SITE.legalName}, Niederlassung ${office.name}`,
    url: `${SITE.url}${publication.path}`,
    image: `${SITE.url}/og-image.jpg`,
    telephone: SITE.phone,
    email: SITE.email,
    parentOrganization: { '@id': `${SITE.url}/#organization` },
    address: {
      '@type': 'PostalAddress',
      streetAddress: office.street.replace('\u00a0', ' '),
      addressLocality: office.city,
      postalCode: office.zip,
      addressRegion: 'Baden-Württemberg',
      addressCountry: SITE.address.country,
    },
  };
}
