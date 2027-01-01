import { IMG } from '@/lib/images';
import { ISO_CERTIFICATES, ISO_CERTIFICATE_DETAILS } from '@/lib/site';
import type { FAQItem } from '@/components/ui/Accordion';

export interface BrancheData {
  slug: string;
  path: string;
  name: string;
  claim: string;
  heroTitle: string;
  heroLead: string;
  seoTitle: string;
  seoDescription: string;
  keywords: string;
  image: string;
  /** Typische Schmerzpunkte der Branche — Problem zuerst, dann die Lösung. */
  pains: { title: string; text: string }[];
  solutions: string[];
  /** Slugs der passenden Leistungen; Name und Adresse kommen aus services.tsx. */
  services: string[];
  faqs: FAQItem[];
}

export const BRANCHEN: BrancheData[] = [
  {
    slug: 'industrie-produktion',
    path: '/branchen/industrie-produktion',
    name: 'Industrie & Produktion',
    claim: 'Im Schichtbetrieb',
    heroTitle: 'Reinigung, die sich nach Ihrer Produktion richtet',
    heroLead:
      'Schichtpläne, Taktzeiten, Arbeitssicherheit: Wir planen die Reinigung so, dass Ihre Anlagen weiterlaufen. Sie haben ein festes Team, eine feste Objektleitung und Nachweise für Ihre Audits.',
    seoTitle: 'Reinigung für Industrie & Produktion | AHAD Cleaning',
    seoDescription:
      'Industriereinigung im laufenden Betrieb: schichtintegriert, UVV-konform, auditfähig dokumentiert. Für Produktionsbetriebe in Süddeutschland.',
    keywords: 'Reinigung Industrie, Produktionsreinigung, Hallenreinigung, Industriereinigung Schichtbetrieb',
    image: IMG.brancheIndustrie,
    pains: [
      {
        title: 'Reinigung stört die Produktion',
        text: 'Viele Dienstleister arbeiten nach eigenem Plan und stehen dann mitten in Ihrer Schicht im Weg.',
      },
      {
        title: 'Sicherheitsauflagen werden unterschätzt',
        text: 'Unterweisungen fehlen, die Schutzausrüstung sitzt nicht, im Audit fehlen die Nachweise. Das Risiko tragen Sie.',
      },
      {
        title: 'Qualität schwankt mit dem Personal',
        text: 'Ständig wechselnde Kräfte kennen weder Anlagen noch Abläufe und müssen immer neu eingewiesen werden.',
      },
    ],
    solutions: [
      'Reinigung während der Schicht zu abgestimmten Zeiten',
      'Feste, sicherheitsunterwiesene Teams je Objekt',
      'Maschinen- und Anlagenreinigung nach Herstellervorgabe',
      'Dokumentierte Unterweisungen nach den Unfallverhütungsvorschriften (UVV)',
      'Feste Objektleitung als Ansprechpartner bei Problemen',
      'Leistungsnachweise für Ihre Audits',
    ],
    services: [
      'industrie-produktionsreinigung',
      'unterhaltsreinigung',
      'sonderreinigung-stillstandsservice',
    ],
    faqs: [
      {
        question: 'Wie stimmen Sie sich mit unserer Produktionsplanung ab?',
        answer:
          'Ihre AHAD-Objektleitung plant die Reinigungszeiten gemeinsam mit Ihrer Schicht- oder Produktionsleitung, wöchentlich oder nach Bedarf. Änderungen fließen direkt in die Einsatzplanung ein.',
      },
      {
        question: 'Sind Ihre Mitarbeitenden für Industrieumgebungen geschult?',
        answer:
          'Ja. Alle Kräfte erhalten dokumentierte Sicherheitsunterweisungen, tragen die vorgeschriebene Schutzausrüstung und werden objektspezifisch eingearbeitet, einschließlich der Verhaltensregeln an Maschinen und Anlagen.',
      },
      {
        question: 'Kann die Reinigung bei laufender Produktion stattfinden?',
        answer:
          'Hallenböden, Verkehrswege und Logistikflächen reinigen wir schichtbegleitend. Maschinen und Anlagen reinigen wir je nach Herstellervorgabe im laufenden Betrieb, im Teilstillstand oder während der Betriebsruhe. Freigabe und Sicherung der Anlage liegen bei Ihren Verantwortlichen.',
      },
      {
        question: 'Welche Nachweise erhalten wir für Kundenaudits?',
        answer:
          'Wir dokumentieren Leistungen, Unterweisungen und Kontrollen. Diese Nachweise können Sie in Kunden- und Zertifizierungsaudits vorlegen.',
      },
    ],
  },
  {
    slug: 'medizintechnik',
    path: '/branchen/medizintechnik',
    name: 'Medizintechnik',
    claim: 'Mit Nachweisen für Audits',
    heroTitle: 'Reinigung nach Ihren Hygienevorgaben',
    heroLead:
      'In der Medizintechnik hängen Zertifikate und Kundenvertrauen an dokumentierter Sauberkeit. Wir reinigen nach Ihren SOPs: mit festem, geschultem Personal und vollständigen Nachweisen.',
    seoTitle: 'Reinigung für Medizintechnik-Unternehmen | AHAD Cleaning',
    seoDescription:
      'Auditfähige Reinigung für Medizintechnik und sensible Produktionsbereiche: nach Ihren SOPs, vollständig dokumentiert. Für Betriebe in Süddeutschland.',
    keywords: 'Reinigung Medizintechnik, Reinraumreinigung, ISO 13485 Reinigung, Hygienereinigung',
    image: IMG.brancheMedizin,
    pains: [
      {
        title: 'Audits decken Lücken auf',
        text: 'Fehlende Reinigungsnachweise werden im Zertifizierungsaudit schnell zur Abweichung mit Folgekosten.',
      },
      {
        title: 'SOPs werden ignoriert',
        text: 'Ungeschulte Reinigungskräfte kennen weder Hygieneschleusen noch Verhaltensregeln in sensiblen Zonen.',
      },
      {
        title: 'Personalwechsel ohne Einweisung',
        text: 'Jede neue, nicht eingewiesene Kraft ist in sensiblen Bereichen ein unkalkulierbares Risiko.',
      },
    ],
    solutions: [
      'Reinigung nach Ihren SOPs und Hygieneplänen',
      'Festes, hygienegeschultes Stammpersonal',
      'Dokumentierte Einweisungen und Schulungsnachweise',
      'Nur Mittel und Verfahren, die Sie freigegeben haben',
      'Leistungsdokumentation je Zone',
      'Audit-Begleitung durch Ihre Objektleitung',
    ],
    services: [
      'medizintechnik-reinigung',
      'unterhaltsreinigung',
      'glas-fassadenreinigung',
    ],
    faqs: [
      {
        question: 'Unterstützen Sie uns bei ISO-Audits?',
        answer:
          'Ja. Alle Leistungen, Schulungen und Kontrollen sind dokumentiert und abrufbar. Auf Wunsch nimmt Ihre AHAD-Objektleitung am Audit teil und beantwortet Fragen der Auditoren.',
      },
      {
        question: 'Wie gehen Sie mit unseren Hygienezonen um?',
        answer:
          'Wir übernehmen Ihre Hygienezonen so in unsere Reinigungspläne, wie Sie sie vorgeben: getrennte Ausrüstung je Zone, definierte Wege, dokumentierte Schleusenprozesse.',
      },
      {
        question: 'Nach welchen Vorgaben reinigen Sie in der Medizintechnik?',
        answer:
          'Ihre SOPs und Hygienepläne sind für uns verbindlich. Wir übernehmen sie in unsere Checklisten, weisen das feste Team dokumentiert ein und verwenden nur von Ihnen freigegebene Mittel und Verfahren.',
      },
      // Verschwindet von selbst, wenn die Zertifikate abgelaufen sind.
      ...(ISO_CERTIFICATES.length === 2
        ? [
            {
              question: 'Welche ISO-Zertifikate hat AHAD Cleaning?',
              answer: `AHAD Cleaning ist nach ISO\u00a09001:2015 und ISO\u00a014001:2015 zertifiziert. Der Geltungsbereich umfasst die Reinigung nach Hygieneplan im medizinischen Bereich. Ausgestellt hat die Zertifikate die ${ISO_CERTIFICATE_DETAILS.issuer}. Sie gelten bis ${ISO_CERTIFICATE_DETAILS.validUntilText}.`,
            },
          ]
        : []),
    ],
  },
  {
    slug: 'buero-verwaltung',
    path: '/branchen/buero-verwaltung',
    name: 'Büro & Verwaltung',
    claim: 'Passend zu Ihren Bürozeiten',
    heroTitle: 'Büroreinigung, um die sich intern niemand kümmern muss',
    heroLead:
      'Empfang, Besprechungsräume, Arbeitsplätze, Sanitär: Wir halten Ihre Büros sauber und gepflegt.',
    seoTitle: 'Büroreinigung & Verwaltungsgebäude | AHAD Cleaning',
    seoDescription:
      'Büroreinigung für Unternehmen und Verwaltungen: feste Teams, planbare Qualität, digitale Nachweise. Villingen-Schwenningen, Stuttgart, Konstanz.',
    keywords: 'Büroreinigung, Reinigung Verwaltung, Unterhaltsreinigung Büro, Reinigungsfirma Büro Stuttgart',
    image: IMG.brancheBuero,
    pains: [
      {
        title: 'Beschwerden landen bei Ihnen',
        text: 'Bei vollen Papierkörben und fleckigen Tischen beschweren sich Ihre Mitarbeitenden beim Office-Management.',
      },
      {
        title: 'Niemand fühlt sich zuständig',
        text: 'Beim Dienstleister wechseln die Ansprechpartner, das Problem bleibt.',
      },
      {
        title: 'Qualität ist Glückssache',
        text: 'Mal gut, mal schlampig: Ohne Kontrollen und Nachweise weiß niemand, was tatsächlich gereinigt wurde.',
      },
    ],
    solutions: [
      'Feste Reinigungsteams mit Objektleitung',
      'Reinigungszeiten passend zu Ihren Bürozeiten',
      'Empfang und Besprechungsräume mit Vorrang',
      'Sanitärräume nach festgelegtem Hygienestandard',
      'Digitale Checklisten und Qualitätsberichte',
      'Klare Zuständigkeit bei jedem Anliegen',
    ],
    services: [
      'unterhaltsreinigung',
      'glas-fassadenreinigung',
      'sonderreinigung-stillstandsservice',
    ],
    faqs: [
      {
        question: 'Reinigen Sie vor oder nach unseren Bürozeiten?',
        answer:
          'Wie es für Sie passt: früh morgens, abends oder tagsüber in gering frequentierten Zeiten. Gemeinsam definieren wir Zeitfenster, die Ihren Betrieb nicht stören.',
      },
      {
        question: 'Wie schnell reagieren Sie auf Sonderwünsche?',
        answer:
          'Ihre Objektleitung klärt den Bedarf, etwa eine Zusatzreinigung nach einer Veranstaltung oder geänderte Intervalle, und stimmt die nächsten Schritte mit Ihnen ab.',
      },
      {
        question: 'Was gehört zur Büroreinigung?',
        answer:
          'Zur Büroreinigung gehören Empfang, Arbeitsplätze, Besprechungsräume, Flure und Sanitärräume. Welche Arbeit wie oft anfällt, legen wir im Leistungsverzeichnis für Ihr Objekt fest. Es ist zugleich die Grundlage für den Festpreis.',
      },
      {
        question: 'Wer kümmert sich, wenn etwas nicht sauber ist?',
        answer:
          'Ihre feste Objektleitung. Sie nimmt die Meldung auf, klärt die Ursache und vereinbart die Nachbesserung. Zu Recht beanstandete Leistungen bessern wir kostenfrei nach.',
      },
    ],
  },
  {
    slug: 'gewerbeobjekte',
    path: '/branchen/gewerbeobjekte',
    name: 'Gewerbeobjekte',
    claim: 'Große Flächen nach Plan',
    heroTitle: 'Gewerbeflächen sauber und verkehrssicher betreiben',
    heroLead:
      'Logistikhallen, Handelsflächen, Mischobjekte: Wir betreuen große Gewerbeimmobilien wirtschaftlich, von der laufenden Reinigung bis zum Winterdienst, mit einem Vertrag und einem Ansprechpartner.',
    seoTitle: 'Reinigung für Gewerbeobjekte & Logistik | AHAD Cleaning',
    seoDescription:
      'Reinigung für Gewerbeimmobilien, Logistik- und Handelsflächen: maschinelle Großflächenreinigung, Winterdienst und Hausmeisterservice in einem Vertrag.',
    keywords: 'Reinigung Gewerbe, Hallenreinigung Logistik, Gewerbeimmobilien Reinigung, Objektbetreuung',
    image: IMG.brancheGewerbe,
    pains: [
      {
        title: 'Viele Dienstleister, viel Koordination',
        text: 'Reinigung, Winterdienst und Hausmeister bedeuten oft drei Verträge und drei Ansprechpartner.',
      },
      {
        title: 'Großflächen sprengen das Budget',
        text: 'Ohne passende Maschinen und Intervalle wird die Reinigung großer Flächen unnötig teuer.',
      },
      {
        title: 'Verkehrssicherung wird zum Risiko',
        text: 'Ungeräumte Wege oder fehlende Nachweise können im Schadensfall richtig teuer werden.',
      },
    ],
    solutions: [
      'Objektbetreuung mit einem Vertrag',
      'Maschinelle Reinigung für Großflächen',
      'Intervalle nach Nutzung',
      'Winterdienst mit dokumentierter Verkehrssicherung',
      'Hausmeisterservice und Kontrollgänge',
      'Kosten je Fläche ausgewiesen',
    ],
    services: [
      'unterhaltsreinigung',
      'winterdienst-hausmeisterservice',
      'industrie-produktionsreinigung',
    ],
    faqs: [
      {
        question: 'Können Sie mehrere Standorte gleichzeitig betreuen?',
        answer:
          'Ja. Wir betreuen Portfolios mit mehreren Objekten in ganz Süddeutschland, mit einheitlichen Standards, einem zentralen Ansprechpartner und einer gemeinsamen Abrechnung.',
      },
      {
        question: 'Lohnt sich maschinelle Reinigung für unsere Flächen?',
        answer:
          'Bei großen Hart- und Industrieböden fast immer: Aufsitz- und Scheuersaugmaschinen senken die Kosten pro Quadratmeter deutlich. Wir rechnen Ihnen beide Varianten durch.',
      },
      {
        question: 'Übernehmen Sie auch Winterdienst und Hausmeisterservice?',
        answer:
          'Ja, mit demselben Vertrag und demselben Ansprechpartner wie die Reinigung. Räumen und Streuen protokollieren wir mit Zeit, Fläche und Maßnahme. Dazu kommen Kontrollgänge, Kleinreparaturen und Grünpflege.',
      },
      {
        question: 'Wie werden die Kosten für mehrere Flächen ausgewiesen?',
        answer:
          'Wir weisen die Kosten je Fläche aus. So sehen Sie, was Halle, Büro und Außenbereich jeweils kosten. Grundlage ist ein Leistungsverzeichnis mit festem Preis.',
      },
    ],
  },
  {
    slug: 'hotellerie-objektbetrieb',
    path: '/branchen/hotellerie-objektbetrieb',
    name: 'Hotellerie & Objektbetrieb',
    claim: 'Hotels, Kur- und Freizeitbetriebe',
    heroTitle: 'Sauberkeit, die Ihre Gäste bemerken und bewerten',
    heroLead:
      'In Hotellerie und Objektbetrieb ist Sauberkeit Teil des Produkts. Wir unterstützen Ihr Housekeeping und reinigen Ihr Objekt: in gleichbleibender Qualität, auch bei Belegungsspitzen.',
    seoTitle: 'Reinigung für Hotellerie & Objektbetrieb | AHAD Cleaning',
    seoDescription:
      'Reinigung für Hotels, Kur- und Freizeitbetriebe: Housekeeping-Support, öffentliche Bereiche, Wellness. Gleichbleibende Qualität, Kapazität nach Belegung.',
    keywords: 'Hotelreinigung, Housekeeping Dienstleister, Reinigung Hotellerie, Wellnessbereich Reinigung',
    image: IMG.brancheHotel,
    pains: [
      {
        title: 'Personalmangel im Housekeeping',
        text: 'Offene Stellen und Krankheitswellen gefährden Check-in-Zeiten und Gästezufriedenheit.',
      },
      {
        title: 'Schwankende Auslastung',
        text: 'Messen, Saison, Veranstaltungen: Ein starrer Personalplan passt selten zur tatsächlichen Belegung.',
      },
      {
        title: 'Eine schlechte Bewertung kostet',
        text: 'Ein Haar im Bad reicht für eine schlechte Online-Bewertung, und die bleibt lange sichtbar.',
      },
    ],
    solutions: [
      'Unterstützung im Housekeeping mit eingespielten Teams',
      'Flexible Kapazität nach Belegung und Saison',
      'Öffentliche Bereiche, Wellness und Gastronomie',
      'Qualitätskontrollen nach Ihrem Hotelstandard',
      'Diskretes, geschultes Personal',
      'Kurzfristige Verstärkung bei Spitzen',
    ],
    services: [
      'unterhaltsreinigung',
      'sonderreinigung-stillstandsservice',
      'glas-fassadenreinigung',
    ],
    faqs: [
      {
        question: 'Können Sie kurzfristig bei Belegungsspitzen unterstützen?',
        answer:
          'Ja. Mit unserem Personalpool verstärken wir Ihr Housekeeping kurzfristig. Die Kräfte werden nach Ihren Standards und Abläufen eingearbeitet.',
      },
      {
        question: 'Arbeiten Ihre Teams nach unseren Hotelstandards?',
        answer:
          'Ja. Wir übernehmen Ihre Zimmer- und Reinigungsstandards in unsere Checklisten und prüfen sie mit eigenen Qualitätskontrollen, auch wenn das Personal wechselt.',
      },
      {
        question: 'Welche Bereiche reinigen Sie im Hotel?',
        answer:
          'Wir unterstützen Ihr Housekeeping bei den Zimmern und reinigen öffentliche Bereiche, Wellness und Gastronomie. Umfang und Zeiten stimmen wir auf Belegung und Saison ab.',
      },
      {
        question: 'Reinigen Sie auch, während Gäste im Haus sind?',
        answer:
          'Ja. Unsere Teams arbeiten diskret im laufenden Gästebetrieb und richten sich nach Ihren Abläufen.',
      },
    ],
  },
];

export const getBranche = (slug: string) => BRANCHEN.find((b) => b.slug === slug)!;
