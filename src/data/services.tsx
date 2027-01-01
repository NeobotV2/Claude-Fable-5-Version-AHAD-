import { IMG } from '@/lib/images';
import type { FAQItem } from '@/components/ui/Accordion';

export interface ServiceData {
  slug: string;
  /** Weist im Seitenkopf darauf hin, dass man bei dringendem Bedarf am besten anruft. */
  urgentCall?: boolean;
  path: string;
  name: string;
  /** Eine Zeile für Listen (Übersicht, Startseite). */
  short: string;
  heroTitle: string;
  heroLead: string;
  seoTitle: string;
  seoDescription: string;
  keywords: string;
  image: string;
  /** Nur, wenn das Foto diese Arbeit zeigt. */
  detailImage?: string;
  scopeTitle: string;
  /** Nur, wenn der Satz mehr sagt als Einleitung und Liste. */
  scopeIntro?: string;
  scope: string[];
  faqs: FAQItem[];
  ctaTitle: string;
  ctaLead: string;
}

export const SERVICES: ServiceData[] = [
  {
    slug: 'unterhaltsreinigung',
    short: 'Büros, Flure und Sanitärräume nach festem Plan',
    path: '/leistungen/unterhaltsreinigung',
    name: 'Unterhaltsreinigung',
    heroTitle: 'Büroreinigung und Unterhaltsreinigung in Villingen-Schwenningen',
    heroLead:
      'Unterhaltsreinigung ist die regelmäßige Reinigung von Büros, Verwaltungs- und Gewerbeflächen in festen Intervallen, zum Beispiel täglich oder zweimal pro Woche. AHAD Cleaning übernimmt sie für Unternehmen in Villingen-Schwenningen, am Bodensee und im Raum Stuttgart: mit festem Team, eigener Objektleitung und dokumentierten Kontrollen.',
    seoTitle: 'Büroreinigung Villingen-Schwenningen für Firmen | AHAD',
    seoDescription:
      'Unterhaltsreinigung und Büroreinigung für Unternehmen in Villingen-Schwenningen und Region: feste Teams, eigene Objektleitung, dokumentierte Kontrollen.',
    keywords: 'Unterhaltsreinigung Unternehmen, Büroreinigung, Gebäudereinigung Villingen-Schwenningen, Reinigungsfirma Büro',
    image: IMG.unterhaltsreinigung,
    detailImage: IMG.unterhaltDetail,
    scopeTitle: 'Was zur Unterhaltsreinigung gehört',
    scope: [
      'Reinigungsplan und Leistungsverzeichnis für Ihr Objekt',
      'Büro-, Empfangs- und Besprechungsbereiche',
      'Sanitär- und Sozialräume',
      'Treppenhäuser, Verkehrsflächen und Aufzüge',
      'Digitale Leistungsnachweise',
    ],
    faqs: [
      {
        question: 'Wie werden die Reinigungsintervalle festgelegt?',
        answer:
          'Nach der Besichtigung legen wir Intervalle und Leistungsverzeichnis danach fest, wie Ihre Flächen tatsächlich genutzt werden. Sie bezahlen nur die Leistung, die gebraucht wird.',
      },
      {
        question: 'Was passiert bei Reklamationen?',
        answer:
          'Reklamationen melden Sie Ihrer festen Objektleitung oder unserer Zentrale, per Telefon unter +49 7721 944 79 15 oder per E-Mail. Die Objektleitung nimmt die Meldung auf, klärt die Ursache und vereinbart mit Ihnen die Nachbesserung. Jede Reklamation wird mit Datum, Maßnahme und Erledigung dokumentiert.',
      },
      {
        question: 'Können Sie unser bestehendes Reinigungsteam übernehmen?',
        answer:
          'Das prüfen wir gern mit Ihnen. Ob § 613a BGB gilt, hängt vom Einzelfall ab und sollte arbeitsrechtlich geprüft werden. Übernommene Kräfte arbeiten wir in unser Qualitätssystem ein.',
      },
    ],
    ctaTitle: 'Unterhaltsreinigung anfragen',
    ctaLead: 'Bei der Besichtigung legen wir Räume, Rhythmus und Zeiten fest. Danach erhalten Sie unser Angebot.',
  },
  {
    slug: 'industrie-produktionsreinigung',
    short: 'Hallen und Lager im laufenden Betrieb',
    path: '/leistungen/industrie-produktionsreinigung',
    name: 'Industrie- & Produktionsreinigung',
    heroTitle: 'Industriereinigung im laufenden Betrieb',
    heroLead:
      'Industriereinigung ist die Reinigung von Produktionshallen, Maschinen, Anlagen und Logistikflächen. AHAD Cleaning arbeitet dabei nach Ihrem Schichtplan, sodass die Produktion weiterläuft: nach den Unfallverhütungsvorschriften (UVV), mit Nachweisen für Ihre Audits und fester Objektleitung.',
    seoTitle: 'Industriereinigung im laufenden Betrieb | AHAD Cleaning',
    seoDescription:
      'Industriereinigung im laufenden Betrieb: Produktionshallen, Hallenböden und Logistikflächen schichtbegleitend, UVV-konform und für Audits dokumentiert.',
    keywords: 'Industriereinigung, Produktionsreinigung, Maschinenreinigung, Hallenreinigung, Industriereinigung Stuttgart',
    image: IMG.industrieFahrerin,
    detailImage: IMG.industrie,
    scopeTitle: 'Reinigung in Produktion und Logistik',
    scope: [
      'Maschinen- und Anlagenreinigung nach Herstellervorgaben',
      'Hallenböden: Kehren, Schrubben, Entfetten',
      'Reinigung während der Schicht',
      'Entfernen von Spänen, Öl und Emulsion',
      'Hochdruck- und Spezialverfahren',
      'Dokumentation für Audits und Zertifizierungen',
    ],
    faqs: [
      {
        question: 'Reinigen Sie im laufenden Betrieb?',
        answer:
          'Ja. Unsere Teams richten sich nach Ihren Schicht- und Betriebszeiten und arbeiten in produktionsfreien Zeiten oder parallel in abgegrenzten Bereichen, ohne Ihre Abläufe zu stören.',
      },
      {
        question: 'Wie stellen Sie Arbeitssicherheit sicher?',
        answer:
          'Alle Mitarbeitenden sind sicherheitsunterwiesen, mit persönlicher Schutzausrüstung (PSA) ausgestattet und für die jeweiligen Anlagen geschult. Unterweisungen und Befähigungen dokumentieren wir. Auf Wunsch erhalten Sie alle Nachweise.',
      },
      {
        question: 'Übernehmen Sie auch einmalige Grundreinigungen?',
        answer:
          'Ja, etwa nach Umbauten, vor Audits oder im geplanten Stillstand. Wir kalkulieren nach Aufwand und machen Ihnen ein verbindliches Festpreisangebot.',
      },
    ],
    ctaTitle: 'Reinigung im Schichtbetrieb besprechen',
    ctaLead: 'Bei der Besichtigung klären wir Schichtplan, Zeiten und Sicherheitsregeln.',
  },
  {
    slug: 'glas-fassadenreinigung',
    short: 'Fenster, Glasfronten, Fassaden und Sonnenschutz',
    path: '/leistungen/glas-fassadenreinigung',
    name: 'Glas- & Fassadenreinigung',
    heroTitle: 'Fensterreinigung, Glas- und Fassadenreinigung für Gewerbe',
    heroLead:
      'Glas- und Fassadenreinigung umfasst Fenster, Glasfronten, Glasdächer und Fassaden von Gewerbeobjekten. AHAD Cleaning reinigt sie streifenfrei mit Osmose-Technik und geeigneten Höhenzugängen; das Verfahren richtet sich nach dem Material der Fassade.',
    seoTitle: 'Fensterreinigung & Glasreinigung für Gewerbe | AHAD',
    seoDescription:
      'Fensterreinigung und Glasreinigung für Büros und Gewerbe in Villingen-Schwenningen und Region: Fenster, Rahmen, Glasfronten und Fassaden, mit Osmose-Technik.',
    keywords: 'Glasreinigung Unternehmen, Fassadenreinigung Gewerbe, Fensterreinigung Büro, Osmose Reinigung',
    image: IMG.glasDetail,
    detailImage: IMG.glasfassade,
    scopeTitle: 'Glas, Fassade und Sonnenschutz',
    scope: [
      'Glasfronten, Glasdächer und Fenster mit Rahmen',
      'Fassaden aus Metall, Stein, Putz und Eloxal, auch an historischen Gebäuden',
      'Jalousien, Lamellen und Sonnenschutzsysteme',
      'Osmose-Verfahren mit entmineralisiertem Wasser',
      'Feste Intervalle oder Einzelprojekte',
    ],
    faqs: [
      {
        question: 'Wie oft sollte eine Glas- und Fassadenreinigung durchgeführt werden?',
        answer:
          'Für Bürogebäude empfehlen wir eine Glasreinigung (innen und außen) 2- bis 4-mal jährlich. Die Fassadenreinigung hängt von Material und Umweltbelastung ab, ist aber meist alle 1 bis 3 Jahre sinnvoll, um den Werterhalt zu sichern.',
      },
      {
        question: 'Was ist das Osmose-Verfahren?',
        answer:
          'Beim Osmose-Verfahren arbeiten wir mit entmineralisiertem Wasser. Es löst Schmutz gut und trocknet ohne Streifen ab, chemische Reinigungsmittel sind nicht nötig. Das spart bei großen Glasflächen Zeit.',
      },
      {
        question: 'Können Sie auch schwer zugängliche Fassaden reinigen?',
        answer:
          'Ja. Wir setzen Hubsteiger ein und arbeiten bei Bedarf mit Industriekletterern. So reinigen wir auch Glasfronten, die vom Boden aus nicht erreichbar sind.',
      },
    ],
    ctaTitle: 'Glas- und Fassadenreinigung anfragen',
    ctaLead: 'Nennen Sie uns Gebäude und ungefähre Glasfläche.',
  },
  {
    slug: 'baureinigung',
    short: 'Grob-, Fein- und Endreinigung',
    path: '/leistungen/baureinigung',
    name: 'Baureinigung',
    heroTitle: 'Baureinigung und Bauendreinigung zum Abnahmetermin',
    heroLead:
      'Baureinigung ist die Reinigung während und nach Bauarbeiten, von der Baugrob- bis zur Baufeinreinigung. AHAD Cleaning übernimmt alle Phasen bei Neubau, Umbau und Sanierung und übergibt besenrein oder bezugsfertig zum vereinbarten Termin.',
    seoTitle: 'Baureinigung & Bauendreinigung für Gewerbe | AHAD',
    seoDescription:
      'Baureinigung und Bauendreinigung in Baden-Württemberg: Baugrob-, Baufein- und Endreinigung vor der Übergabe, abgestimmt mit Bauleitung und Bauzeitenplan.',
    keywords: 'Baureinigung, Baufeinreinigung, Baugrobreinigung, Bauendreinigung, Baustellenreinigung',
    image: IMG.baureinigung,
    detailImage: IMG.bauDetail,
    scopeTitle: 'Vom Rohbau bis zur Übergabe',
    scope: [
      'Baugrobreinigung und Entsorgung von Bauschutt',
      'Baufeinreinigung aller Oberflächen',
      'Fenster und Rahmen, mit Folienentfernung',
      'Endreinigung vor Übergabe und Abnahme, mit Dokumentation',
      'Flexible Einsatzzeiten nach Bauplan',
      'Abstimmung mit Bauleitung und Gewerken',
    ],
    faqs: [
      {
        question: 'Wie kurzfristig können Sie auf der Baustelle starten?',
        answer:
          'Durch unsere Teamstruktur können wir Kapazitäten kurzfristig bündeln. Sprechen Sie uns auch bei engen Abnahmeterminen an.',
      },
      {
        question: 'Was umfasst eine Baufeinreinigung?',
        answer:
          'Die vollständige Reinigung aller Oberflächen nach Abschluss der Gewerke: Böden, Fenster inklusive Rahmen und Folienentfernung, Sanitärobjekte, Einbauten und Beleuchtung, bis das Objekt bezugsfertig übergeben werden kann.',
      },
      {
        question: 'Arbeiten Sie mit Generalunternehmern zusammen?',
        answer:
          'Ja. Leistungsumfang, Sicherheitsanforderungen, Bauzeitenplan und Übergabepunkte stimmen wir direkt mit Bauleitung und Gewerken ab.',
      },
    ],
    ctaTitle: 'Baureinigung anfragen',
    ctaLead: 'Schicken Sie uns Eckdaten und Abnahmetermin.',
  },
  {
    slug: 'medizintechnik-reinigung',
    short: 'Produktion und Labore nach Ihren Vorgaben',
    path: '/leistungen/medizintechnik-reinigung',
    name: 'Medizintechnik & Reinraum',
    heroTitle: 'Reinigung für Medizintechnik und sensible Bereiche',
    heroLead:
      'Reinigung für Medizintechnik betrifft Produktion, Labore und sensible Fertigungsbereiche, in denen Hygiene über die Produktqualität entscheidet. AHAD Cleaning reinigt dort nach Ihren Arbeitsanweisungen (SOPs): mit geschultem, festem Team und dokumentierter Ausführung.',
    seoTitle: 'Reinraumreinigung & Medizintechnik-Reinigung | AHAD',
    seoDescription:
      'Reinraumreinigung und Reinigung für Medizintechnik in Tuttlingen, Villingen-Schwenningen und Region: nach Ihren SOPs und QM-Vorgaben, mit Nachweisen für Audits.',
    keywords: 'Medizintechnik Reinigung, Reinraumreinigung, ISO Reinigung, Hygienereinigung Produktion',
    image: IMG.brancheMedizin,
    scopeTitle: 'Reinigung nach Hygieneplan und SOP',
    scope: [
      'Produktions- und Laborflächen',
      'Schleusen, Umkleiden und Nebenbereiche',
      'Nur Reinigungsmittel, die Sie freigegeben haben',
      'Schulung und dokumentierte Unterweisung des Teams',
      'Leistungsnachweise für Ihre Audits',
    ],
    faqs: [
      {
        question: 'Arbeiten Sie nach unseren internen Hygienevorgaben?',
        answer:
          'Ja. Ihre SOPs und Hygienepläne sind für uns verbindlich. Wir übernehmen sie in unsere Checklisten und schulen unser festes Team auf Ihre Anforderungen.',
      },
      {
        question: 'Wie unterstützen Sie uns bei Audits?',
        answer:
          'Leistungsnachweise, Schulungsprotokolle und Kontrollberichte liegen vollständig vor und sind abrufbar, wenn Sie sie brauchen. Auf Wunsch nimmt Ihre AHAD-Objektleitung am Audit teil.',
      },
      {
        question: 'Setzen Sie wechselndes Personal ein?',
        answer:
          'Nein. Gerade in sensiblen Bereichen arbeiten wir mit festen, geschulten Teams. Jeder Personalwechsel wird angekündigt und neue Kräfte werden dokumentiert eingewiesen.',
      },
    ],
    ctaTitle: 'Hygieneanforderungen besprechen',
    ctaLead: 'Wir besprechen Ihre Vorgaben und Bereiche vertraulich und unverbindlich.',
  },
  {
    slug: 'sonderreinigung-stillstandsservice',
    urgentCall: true,
    short: 'Grundreinigung, auch in den Betriebsferien',
    path: '/leistungen/sonderreinigung-stillstandsservice',
    name: 'Sonderreinigung & Stillstandsservice',
    heroTitle: 'Sonderreinigung und Stillstandsservice',
    heroLead:
      'Sonderreinigung umfasst alle Arbeiten, die über die laufende Reinigung hinausgehen: Grundreinigung, Teppich- und Polsterreinigung oder Reinigung während eines geplanten Betriebsstillstands. AHAD Cleaning wählt das Verfahren nach der Aufgabe und setzt dafür geschulte Kräfte ein.',
    seoTitle: 'Sonderreinigung & Stillstandsservice | AHAD Cleaning',
    seoDescription:
      'Sonderreinigungen für Gewerbe und Industrie: Grundreinigung, Teppich- und Polsterreinigung, Stillstandsservice in Betriebsferien. Kalkuliert zum Festpreis.',
    keywords: 'Sonderreinigung, Grundreinigung, Teppichreinigung Büro, Stillstandsreinigung, Spezialreinigung',
    image: IMG.sonderreinigung,
    detailImage: IMG.sonderDusche,
    scopeTitle: 'Welche Sonderreinigungen wir übernehmen',
    scope: [
      'Grundreinigung und Beschichtung von Böden',
      'Teppiche, Polster und Stühle',
      'Stillstandsservice in Betriebsferien',
      'Reinigung nach Wasserschaden oder Umbau',
      'Graffiti-Entfernung und Spezialverfahren',
      'Einmalige Projekte oder feste Intervalle',
    ],
    faqs: [
      {
        question: 'Was ist ein Stillstandsservice?',
        answer:
          'Die gründliche Reinigung Ihrer Flächen und Anlagen während geplanter Betriebsruhen, etwa in Betriebsferien oder während einer Wartung. Ihr laufender Betrieb wird dadurch nicht gestört.',
      },
      {
        question: 'Wie schnell können Sie bei akuten Fällen helfen?',
        answer:
          'Bei akuten Verschmutzungen prüfen wir direkt mit Ihnen, welche Kapazitäten frei sind und was sicher möglich ist. Rufen Sie uns dafür bitte an.',
      },
      {
        question: 'Lohnt sich eine regelmäßige Grundreinigung?',
        answer:
          'Ja. Eine Grundreinigung ein- bis zweimal im Jahr verlängert die Lebensdauer von Bodenbelägen erheblich und senkt langfristig Ihre Instandhaltungskosten. Welches Intervall sinnvoll ist, besprechen wir mit Ihnen.',
      },
    ],
    ctaTitle: 'Sonderreinigung anfragen',
    ctaLead: 'Beschreiben Sie uns kurz, was gereinigt werden soll.',
  },
  {
    slug: 'winterdienst-hausmeisterservice',
    short: 'Räumen, Streuen, Kontrollgänge, Reparaturen',
    path: '/leistungen/winterdienst-hausmeisterservice',
    name: 'Winterdienst & Hausmeisterservice',
    heroTitle: 'Winterdienst und Hausmeisterservice in Villingen-Schwenningen',
    heroLead:
      'Winterdienst bedeutet Räumen und Streuen Ihrer Flächen, damit Sie Ihre Verkehrssicherungspflicht erfüllen. AHAD Cleaning übernimmt das für Unternehmen in Villingen-Schwenningen und dokumentiert jeden Einsatz. Das ganze Jahr über übernimmt der Hausmeisterservice die technische Objektbetreuung.',
    seoTitle: 'Winterdienst Villingen-Schwenningen für Gewerbe | AHAD',
    seoDescription:
      'Winterdienst für Gewerbe in Villingen-Schwenningen, Bad Dürrheim, Donaueschingen und Umgebung: Räumen und Streuen ab 4 Uhr, jeder Einsatz protokolliert.',
    keywords: 'Winterdienst Gewerbe, Hausmeisterservice, Verkehrssicherungspflicht, Räumdienst, Objektbetreuung',
    image: IMG.hausmeister,
    scopeTitle: 'Was wir übernehmen',
    scope: [
      'Räumen und Streuen bei Bedarf ab 4 Uhr, mit Wetterüberwachung',
      'Einsatzprotokolle mit Zeit, Fläche und Maßnahme',
      'Kontrollgänge und technische Sichtprüfungen',
      'Kleinreparaturen und Lampentausch',
      'Grünpflege und Betreuung der Außenanlagen',
      'Ein Ansprechpartner für alles',
    ],
    faqs: [
      {
        question: 'Übernehmen Sie die Räum- und Streupflicht für unser Objekt?',
        answer:
          'Ja. Die Räum- und Streupflicht für die vereinbarten Flächen übertragen Sie vertraglich auf uns. Jeder Einsatz wird mit Zeit, Fläche und Maßnahme protokolliert. Eine Kontroll- und Überwachungspflicht bleibt rechtlich beim Eigentümer oder Betreiber; die Protokolle zeigen Ihnen, wann und wo geräumt und gestreut wurde.',
      },
      {
        question: 'Ab wann sind die Flächen geräumt?',
        answer:
          'Wir überwachen die Wetterlage und beginnen bei Bedarf ab 4 Uhr morgens. Wir planen die Einsätze so, dass die vereinbarten Flächen vor Betriebsbeginn geräumt und gestreut sind.',
      },
      {
        question: 'In welchen Orten bieten Sie Winterdienst an?',
        answer:
          'Von unserer Zentrale in Villingen-Schwenningen aus betreuen wir Gewerbeobjekte in der Stadt und im Umland, etwa in Bad Dürrheim, Donaueschingen, St. Georgen, Königsfeld, Dauchingen und Brigachtal. Für weiter entfernte Standorte prüfen wir die Einsatzplanung vor dem Angebot.',
      },
      {
        question: 'Was umfasst der Hausmeisterservice?',
        answer:
          'Regelmäßige Kontrollgänge, Kleinreparaturen, Lampen- und Leuchtmitteltausch, Grünpflege sowie die Koordination von Fachfirmen. Den Umfang stellen wir nach Ihrem Objekt zusammen.',
      },
    ],
    ctaTitle: 'Winterdienst und Hausmeisterservice anfragen',
    ctaLead: 'Nennen Sie uns Flächen und Betriebsbeginn. Kurzfristige Einsätze übernehmen wir, soweit Kapazität frei ist.',
  },
  {
    slug: 'kuechenabluftreinigung-vdi-2052',
    short: 'Hauben, Kanäle, Ventilatoren, mit Protokoll',
    path: '/leistungen/kuechenabluftreinigung-vdi-2052',
    name: 'Küchenabluftreinigung (VDI 2052)',
    heroTitle: 'Küchenabluftreinigung nach VDI 2052 mit prüffähigem Nachweis',
    heroLead:
      'Küchenabluftreinigung nach VDI 2052 ist die Reinigung der gesamten Abluftanlage einer gewerblichen Küche: Hauben, Kanäle und Ventilatoren. Fett darin ist Brandlast und Hygienerisiko. AHAD Cleaning reinigt die Anlage außerhalb Ihrer Betriebszeiten, mit Protokoll und Fotos als Nachweis für Versicherung und Behörde.',
    seoTitle: 'Küchenabluft- & Lüftungsreinigung VDI 2052 | AHAD',
    seoDescription:
      'Küchenabluft- und Lüftungsreinigung für Gewerbeküchen nach VDI 2052: Hauben, Filter, Kanäle und Ventilatoren, mit prüffähigem Protokoll für die Versicherung.',
    keywords:
      'Küchenabluftreinigung VDI 2052, Abluftreinigung Gastronomie, Dunstabzug reinigen, Lüftungsreinigung Großküche, Fettfilter Reinigung',
    image: IMG.kueche,
    scopeTitle: 'Die komplette Abluftstrecke, nicht nur die Haube',
    scope: [
      'Abzugshauben und Fettfangfilter',
      'Komplette Abluftkanäle bis zum Ventilator',
      'Ventilatoren, Motoren und Brandschutzklappen',
      'Zu- und Abluftgitter, Lüftungsdecken',
      'Reinigung oder Austausch der Filtermedien',
      'Foto-Dokumentation vorher/nachher',
      'Reinigungsprotokoll mit Datum und Intervallempfehlung',
    ],
    faqs: [
      {
        question: 'Wie oft muss die Küchenabluft gereinigt werden?',
        answer:
          'Ein festes Intervall für alle Küchen gibt es nicht. Nach VDI 2052 wird es objektbezogen aus Nutzung, Fettbelastung, dem dokumentierten Anlagenzustand und den Vorgaben von Versicherung und Behörde abgeleitet. Wir legen es nach der Besichtigung fest und passen es anhand der Prüfergebnisse an.',
      },
      {
        question: 'Warum ist das für meine Versicherung wichtig?',
        answer:
          'Verfettete Abluftanlagen zählen zu den größten Brandrisiken in Küchen. Viele Versicherer setzen eine dokumentierte Reinigung nach VDI 2052 voraus. Fehlt der Nachweis, drohen im Schadensfall Leistungskürzungen.',
      },
      {
        question: 'Stören Sie meinen Betrieb?',
        answer:
          'Nein. Wir reinigen außerhalb Ihrer Öffnungs- und Produktionszeiten, auf Wunsch nachts. Den Termin legen wir so, dass bis zur nächsten Öffnung Zeit für die Freigabe bleibt.',
      },
    ],
    ctaTitle: 'Abluftanlage prüfen lassen',
    ctaLead: 'Wir prüfen Verschmutzungsgrad und Intervall Ihrer Anlage.',
  },
];

/**
 * Vertiefende Leistungsseiten zu einzelnen Arbeiten aus den Leistungsbereichen.
 * Eigene URL für eigene Suchanfragen, aber kein neunter Bereich in Menüs und Zählern.
 */
export const DETAIL_SERVICES: ServiceData[] = [
  {
    slug: 'maschinenreinigung',
    short: 'Späne, Öl und Staub, mit Protokoll je Anlage',
    path: '/leistungen/maschinenreinigung',
    name: 'Maschinenreinigung',
    heroTitle: 'Maschinen- und Anlagenreinigung für die Produktion',
    heroLead:
      'Maschinenreinigung entfernt Späne, Kühlschmierstoff, Öl und Staub von Bearbeitungszentren, Fertigungslinien, Förderanlagen und Maschinenumfeldern. AHAD Cleaning arbeitet nach den Vorgaben des Herstellers und Ihrer Arbeitssicherheit: je nach Anlage im laufenden Betrieb, im Teilstillstand oder während der Betriebsruhe.',
    seoTitle: 'Maschinenreinigung für Industrie & Produktion | AHAD',
    seoDescription:
      'Maschinen- und Anlagenreinigung im laufenden Betrieb oder im Stillstand: nach Herstellervorgaben, mit Freigabe und Protokoll, für Produktionsbetriebe.',
    keywords: 'Maschinenreinigung, Anlagenreinigung, Industriereinigung Maschinen, Maschinenreinigung Villingen-Schwenningen, Stillstandsreinigung',
    image: IMG.industrieDetail,
    detailImage: IMG.industrie,
    scopeTitle: 'Welche Maschinen und Anlagen wir reinigen',
    scopeIntro:
      'Regelmäßige Reinigung hält Arbeitsbereiche sicher und erleichtert Wartung und Sichtkontrollen.',
    scope: [
      'Bearbeitungszentren und Werkzeugmaschinen (außen und Arbeitsraum)',
      'Fertigungs- und Montagelinien',
      'Förderbänder, Transport- und Verpackungsanlagen',
      'Maschinenumfeld, Gruben und Hallenböden',
      'Entfernen von Spänen, Öl- und Emulsionsrückständen',
      'Reinigung im Stillstand und zwischen den Jahren',
    ],
    faqs: [
      {
        question: 'Reinigen Sie Maschinen im laufenden Betrieb?',
        answer:
          'Das Maschinenumfeld und abgegrenzte Bereiche ja. Arbeitsräume und Bereiche mit bewegten Teilen reinigen wir nur, wenn die Anlage stillsteht und Ihre Verantwortlichen sie freigegeben haben.',
      },
      {
        question: 'Wer gibt die Anlage frei?',
        answer:
          'Freigabe, Abschaltung und Sicherung gegen Wiedereinschalten liegen bei Ihren Verantwortlichen. Wir stimmen den Ablauf vorab ab, unterweisen unser Team für die Anlage und dokumentieren die Übergabe.',
      },
      {
        question: 'Wann ist ein Stillstand sinnvoll?',
        answer:
          'Für gründliche Reinigungen von Arbeitsräumen, Gruben und Förderanlagen. Viele Betriebe nutzen geplante Wartungen, Wochenenden oder die Betriebsruhe zwischen den Jahren. Diese Termine sollten Sie frühzeitig einplanen.',
      },
    ],
    ctaTitle: 'Maschinenreinigung anfragen',
    ctaLead: 'Nennen Sie uns Anlagen und mögliche Zeitfenster.',
  },
  {
    slug: 'teppichreinigung',
    short: 'Teppichböden, Polster und Bürostühle',
    path: '/leistungen/teppichreinigung',
    name: 'Teppichreinigung',
    heroTitle: 'Teppichreinigung für Büros und Gewerbe in Villingen-Schwenningen',
    heroLead:
      'Gewerbliche Teppichreinigung umfasst Teppichböden, Polstermöbel und Bürostühle in Büros, Hotels, Praxen und Verkaufsräumen. AHAD Cleaning reinigt sie in Villingen-Schwenningen außerhalb Ihrer Betriebszeiten und sagt Ihnen vorher, ab wann die Flächen wieder begehbar sind.',
    seoTitle: 'Teppichreinigung für Büro & Gewerbe in VS | AHAD',
    seoDescription:
      'Teppichreinigung für Büros, Hotels und Gewerbe in Villingen-Schwenningen: Teppichboden, Polster und Bürostühle, gereinigt außerhalb Ihrer Betriebszeit.',
    keywords: 'Teppichreinigung Villingen-Schwenningen, Teppichbodenreinigung Büro, Polsterreinigung Gewerbe, Bürostuhlreinigung',
    image: IMG.teppich,
    detailImage: IMG.teppichSauger,
    scopeTitle: 'Was wir reinigen',
    scopeIntro:
      'Teppichböden in Büros und Fluren nutzen sich vor allem an Laufwegen, Eingängen und unter Bürostühlen ab. Eine regelmäßige Zwischenreinigung und eine gründliche Tiefenreinigung in größeren Abständen halten den Belag länger nutzbar.',
    scope: [
      'Teppichböden und Teppichfliesen in Büros und Fluren',
      'Laufstraßen, Eingangsbereiche und Sauberlaufzonen',
      'Fleckentfernung, auch Streusalzränder nach dem Winter',
      'Polstermöbel in Empfang, Lounge und Besprechung',
      'Bürostühle und Konferenzbestuhlung',
      'Einmalige Aufträge oder feste Intervalle',
    ],
    faqs: [
      {
        question: 'Wie lange muss der Teppich nach der Reinigung trocknen?',
        answer:
          'Das hängt von Verfahren, Belag, Raumklima und Lüftung ab. Wir planen die Reinigung deshalb außerhalb der Betriebszeit und sagen Ihnen vorher, ab wann die Flächen wieder begehbar sind.',
      },
      {
        question: 'Wie oft sollte Teppichboden im Büro gereinigt werden?',
        answer:
          'Abgesaugt wird im Rahmen der Unterhaltsreinigung regelmäßig. Eine Tiefenreinigung richtet sich nach Nutzung: Eingänge und Laufstraßen brauchen sie deutlich öfter als Einzelbüros. Wir schlagen Ihnen nach der Besichtigung ein Intervall je Bereich vor.',
      },
      {
        question: 'Bekommen Sie Streusalzränder wieder heraus?',
        answer:
          'Streusalz hinterlässt nach dem Winter oft weiße Ränder an Eingängen. Meist lassen sie sich mit einer gezielten Fleckbehandlung und anschließender Reinigung entfernen. Ob ein Fleck vollständig herausgeht, sehen wir uns vorab vor Ort an.',
      },
      {
        question: 'Reinigen Sie auch Teppiche für Privathaushalte?',
        answer:
          'Unser Schwerpunkt sind Unternehmen, Verwaltungen, Hotels und Praxen. Für Privathaushalte rufen Sie uns bitte an, dann klären wir, ob wir den Auftrag übernehmen können.',
      },
    ],
    ctaTitle: 'Teppichreinigung anfragen',
    ctaLead: 'Nennen Sie uns Flächen und Belagsart.',
  },
];

export const getService = (slug: string) =>
  [...SERVICES, ...DETAIL_SERVICES].find((s) => s.slug === slug)!;
