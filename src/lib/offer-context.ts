/**
 * Was der Besucher schon mitbringt, wenn er ein Formular öffnet: Leistung,
 * Objektart und Region der Seite, von der er kommt. Ohne React und ohne
 * Browser-Zugriffe, damit die Regeln direkt getestet werden können.
 */

/** Leistungsseite → Bezeichnung im Angebots-Funnel (muss zu OFFER_SERVICES auf dem Server passen). */
export const OFFER_SERVICE_BY_SLUG: Record<string, string> = {
  unterhaltsreinigung: 'Unterhaltsreinigung',
  'industrie-produktionsreinigung': 'Industrie- & Produktionsreinigung',
  maschinenreinigung: 'Industrie- & Produktionsreinigung',
  'glas-fassadenreinigung': 'Glas- & Fassadenreinigung',
  baureinigung: 'Baureinigung',
  'medizintechnik-reinigung': 'Medizintechnik- & Reinraumreinigung',
  'sonderreinigung-stillstandsservice': 'Sonderreinigung & Stillstandsservice',
  teppichreinigung: 'Sonderreinigung & Stillstandsservice',
  'winterdienst-hausmeisterservice': 'Winterdienst & Hausmeisterservice',
  'kuechenabluftreinigung-vdi-2052': 'Küchenabluftreinigung',
  sonstiges: 'Sonstige Leistung',
};

/** Branchenseite → Objektart in Schritt 1. */
export const OBJECT_TYPE_BY_INDUSTRY: Record<string, string> = {
  'industrie-produktion': 'Industrie & Produktion',
  medizintechnik: 'Medizintechnik & sensible Bereiche',
  'buero-verwaltung': 'Büro & Verwaltung',
  gewerbeobjekte: 'Gewerbe & Logistik',
  'hotellerie-objektbetrieb': 'Hotellerie & Objektbetrieb',
};

/**
 * Standortseite → Vorschlag für den Einsatzort. Bewusst „Raum …“: Die Seiten
 * gelten auch für das Umland, eine genaue Ortsangabe wäre geraten.
 */
export const REGION_BY_SLUG: Record<string, string> = {
  'villingen-schwenningen': 'Raum Villingen-Schwenningen',
  stuttgart: 'Raum Stuttgart',
  konstanz: 'Raum Konstanz',
  donaueschingen: 'Raum Donaueschingen',
  tuttlingen: 'Raum Tuttlingen',
};

export interface EntryContext {
  service: string;
  objectType: string;
  region: string;
}

/** Angaben in der Adresse (?service=, ?objekt=, ?ort=) gehen vor der zuletzt besuchten Seite. */
export function entryContext(
  search: string,
  attribution: { entryService: string; entryIndustry: string; entryRegion: string },
): EntryContext {
  const query = new URLSearchParams(search);
  const lookup = (map: Record<string, string>, key: string) => (Object.keys(map).includes(key) ? map[key] : '');
  return {
    service: lookup(OFFER_SERVICE_BY_SLUG, query.get('service') || attribution.entryService),
    objectType: lookup(OBJECT_TYPE_BY_INDUSTRY, query.get('objekt') || attribution.entryIndustry),
    region: lookup(REGION_BY_SLUG, query.get('ort') || attribution.entryRegion),
  };
}

/** Knöpfe mit eigenem Anliegen → Anfang der Nachricht. Sonst käme die Anfrage ohne ihr Thema an. */
const MESSAGE_BY_TOPIC: Record<string, string> = {
  referenzgespraech: 'Ich möchte vorab mit einem Ihrer Kunden sprechen. Branche und Leistung: ',
  aussenanlagen: 'Es geht um die Pflege von Außenanlagen. Ort und Flächen: ',
  praxisfrage: 'Ich habe eine Frage, die in Ihren Leitfäden fehlt: ',
};

/** Nachricht beim Öffnen des Kontaktformulars. Geschriebenes bleibt, ein unveränderter Anfang nicht. */
export function openingMessage(search: string, remembered = ''): string {
  const written = Object.values(MESSAGE_BY_TOPIC).includes(remembered) ? '' : remembered;
  const topic = new URLSearchParams(search).get('anliegen') ?? '';
  return written || (Object.keys(MESSAGE_BY_TOPIC).includes(topic) ? MESSAGE_BY_TOPIC[topic] : '');
}

/** Merkt sich, welche Vorauswahl von einer Seite stammt und ob der Besucher sie bestätigt hat. */
export interface AppliedPreset {
  service: string;
  objectType: string;
  /** Der Besucher hat Schritt 2 mit „Weiter“ verlassen: Die Leistungen sind seine Wahl. */
  servicesConfirmed: boolean;
}

export const NO_PRESET: AppliedPreset = { service: '', objectType: '', servicesConfirmed: false };

export interface PresetInput {
  objectType: string;
  services: string[];
  step: number;
  applied: AppliedPreset;
}

/**
 * Führt einen gespeicherten Entwurf mit der Seite zusammen, von der der
 * Besucher jetzt kommt:
 * - Gleiche Herkunft wie beim letzten Mal (z. B. Neuladen): Entwurf bleibt unverändert.
 * - Neue Leistungsseite: Die alte, nie bestätigte Vorauswahl wird ersetzt. Bestätigte
 *   oder selbst gewählte Leistungen bleiben, die neue kommt dazu.
 * - Neue Branchenseite: Die Objektart dieser Seite gilt.
 * Nach einer Änderung geht es höchstens bei Schritt 2 weiter, damit sie sichtbar ist.
 */
export function resolvePreset(draft: PresetInput | null, context: Pick<EntryContext, 'service' | 'objectType'>): PresetInput {
  const base = draft ?? { objectType: '', services: [], step: 1, applied: NO_PRESET };
  let { objectType, services, step } = base;
  const applied = { ...base.applied };

  if (context.service && context.service !== applied.service) {
    const kept = applied.servicesConfirmed ? services : services.filter((service) => service !== applied.service);
    services = kept.includes(context.service) ? kept : [...kept, context.service];
    applied.service = context.service;
    applied.servicesConfirmed = false;
    step = Math.min(step, 2);
  }
  if (context.objectType && context.objectType !== applied.objectType) {
    objectType = context.objectType;
    applied.objectType = context.objectType;
    // Die Objektart steht fest: Schritt 1 entfällt.
    step = 2;
  }
  // Ohne Objektart gibt es keinen späteren Schritt.
  if (!objectType) step = 1;
  return { objectType, services, step, applied };
}
