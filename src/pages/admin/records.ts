import { Timestamp } from '@/firebase';
import { jobProfile } from '@/data/jobs';
import { dialable } from '@/lib/phone';

/**
 * Die drei Bereiche des internen Eingangs. Hier steht, was Firestore liefert und wie
 * es auf Deutsch heißt; die Anzeige liegt in RecordItem.tsx.
 */
export type Area = 'offers' | 'contacts' | 'jobs';

export const AREAS = ['offers', 'contacts', 'jobs'] as const satisfies readonly Area[];

interface AreaConfig {
  collection: 'offer_leads' | 'leads' | 'job_applications';
  name: string;
  /** Kurzform für die Reiter: Alle drei passen am Handy nebeneinander. */
  tab: string;
  /** Adresse des Bereichs, z. B. /admin#bewerbungen. */
  hash: string;
  /** Muss zu validManagedUpdate in firestore.rules passen. */
  statuses: readonly (readonly [value: string, label: string])[];
}

export const AREA: Record<Area, AreaConfig> = {
  offers: {
    collection: 'offer_leads',
    name: 'Angebotsanfragen',
    tab: 'Angebote',
    hash: '#angebotsanfragen',
    statuses: [
      ['new', 'Neu'],
      ['contacted', 'Kontaktiert'],
      ['visited', 'Besichtigt'],
      ['offered', 'Angebot erstellt'],
      ['closed', 'Abgeschlossen'],
    ],
  },
  contacts: {
    collection: 'leads',
    name: 'Kontaktanfragen',
    tab: 'Kontakt',
    hash: '#kontaktanfragen',
    statuses: [
      ['new', 'Neu'],
      ['contacted', 'Kontaktiert'],
      ['closed', 'Abgeschlossen'],
    ],
  },
  jobs: {
    collection: 'job_applications',
    name: 'Bewerbungen',
    tab: 'Bewerbungen',
    hash: '#bewerbungen',
    statuses: [
      ['new', 'Neu'],
      ['reviewed', 'Geprüft'],
      ['contacted', 'Kontaktiert'],
      ['rejected', 'Abgelehnt'],
      ['hired', 'Eingestellt'],
    ],
  },
};

/** Danach ist ein Vorgang beendet, die kürzere Aufbewahrungsfrist beginnt. */
export const isClosed = (status: string) => ['closed', 'rejected', 'hired'].includes(status);

const statusLabel = (area: Area, status: string) =>
  AREA[area].statuses.find(([value]) => value === status)?.[1] ?? status;

/** Ein Datensatz, fertig zum Anzeigen. Leere Angaben kommen gar nicht erst vor. */
export interface AdminRecord {
  id: string;
  /** Unternehmen, sonst die Person. */
  title: string;
  /** Die Person, wenn oben das Unternehmen steht. */
  person: string;
  phone: string;
  email: string;
  /** Nur Bewerbungen: Einwilligung für WhatsApp. */
  whatsapp: boolean | null;
  facts: { label: string; text: string }[];
  message: string;
  status: string;
  /** Die Benachrichtigung per E-Mail ging nicht hinaus: Der Eintrag steht nur hier. */
  mailMissing: boolean;
  createdAt: Timestamp | null;
  expiresAt: Timestamp | null;
  /** Zeile für den CSV-Export, passend zu CSV_COLUMNS. */
  csv: unknown[];
}

type Raw = Record<string, unknown>;
const text = (value: unknown): string => (typeof value === 'string' ? value.trim() : '');
const list = (value: unknown): string[] =>
  Array.isArray(value) ? value.filter((item): item is string => typeof item === 'string').slice(0, 20) : [];
const timestamp = (value: unknown): Timestamp | null => (value instanceof Timestamp ? value : null);

const dateTime = new Intl.DateTimeFormat('de-DE', { dateStyle: 'medium', timeStyle: 'short' });
const dateOnly = new Intl.DateTimeFormat('de-DE', { dateStyle: 'medium' });

function formatWith(format: Intl.DateTimeFormat, value: Timestamp | null): string {
  const date = value?.toDate();
  return date && !Number.isNaN(date.getTime()) ? format.format(date) : '';
}
export const formatReceived = (value: Timestamp | null) => {
  const formatted = formatWith(dateTime, value);
  return formatted ? `${formatted} Uhr` : 'Zeitpunkt unbekannt';
};
export const formatDay = (value: Timestamp | null) => formatWith(dateOnly, value);

/**
 * Excel hält „+49 …“ für eine Formel und streicht führende Nullen aus reinen Zahlen.
 * Mit 00 am Anfang und einem Leerzeichen bleibt die Nummer als Text stehen.
 */
const csvPhone = (value: string) => value.trim().replace(/^\+/, '00').replace(/^(\d{4})(?=\d+$)/, '$1 ');
const yesNo = (value: unknown) => (value === true ? 'Ja' : 'Nein');

/** „pending“ steht bis zum Versand im Datensatz. Nach fünf Minuten kommt keine E-Mail mehr. */
const isMailPending = (data: Raw) => {
  const created = timestamp(data.createdAt)?.toMillis() ?? 0;
  return data.notificationStatus === 'pending' && Date.now() - created < 5 * 60_000;
};

const facts = (entries: [label: string, text: string][]) =>
  entries.filter(([, value]) => value !== '').map(([label, value]) => ({ label, text: value }));

const base = (id: string, data: Raw) => ({
  id,
  phone: text(data.phone),
  email: text(data.email),
  whatsapp: null,
  message: '',
  status: text(data.status) || 'new',
  mailMissing: data.emailSent === false && !isMailPending(data),
  createdAt: timestamp(data.createdAt),
  expiresAt: timestamp(data.expiresAt),
});

const DETAIL_LABELS: Record<string, string> = {
  glassAccess: 'Glasflächen',
  productionMode: 'Produktion',
  constructionPhase: 'Bauphase',
  winterAreaType: 'Winterdienst',
  specialRequirements: 'Besonderheiten',
  desiredStart: 'Start',
};

function offer(id: string, data: Raw): AdminRecord {
  const company = text(data.companyName);
  const person = text(data.contactPerson);
  const details = Object.entries(data.serviceDetails && typeof data.serviceDetails === 'object' ? data.serviceDetails : {})
    .map(([key, value]): [string, string] => [DETAIL_LABELS[key] ?? key, text(value)])
    .filter(([, value]) => value !== '')
    .slice(0, 10);
  const record = base(id, data);
  return {
    ...record,
    title: company || person,
    person: company ? person : '',
    facts: facts([
      ['Objekt', text(data.objectType)],
      ['Ort', text(data.location)],
      ['Leistungen', list(data.services).join(', ')],
      ['Fläche', text(data.areaSize)],
      ['Häufigkeit', text(data.frequency)],
      ['Wünsche', list(data.anforderungen).join(', ')],
      ...details,
      ['Termin', text(data.preferredTime)],
    ]),
    csv: [
      id, company, person, record.email, csvPhone(record.phone), text(data.location), text(data.objectType),
      list(data.services), text(data.areaSize), text(data.frequency), list(data.anforderungen),
      details.map(([label, value]) => `${label}: ${value}`).join(' · '), text(data.preferredTime),
      statusLabel('offers', record.status), yesNo(data.emailSent), formatReceived(record.createdAt),
    ],
  };
}

function contact(id: string, data: Raw): AdminRecord {
  const company = text(data.company);
  const person = text(data.contactPerson);
  const service = text(data.serviceType);
  const record = base(id, data);
  return {
    ...record,
    title: company || person,
    person: company ? person : '',
    // „Noch offen“ ist die Vorgabe des Formulars, keine Angabe des Absenders.
    facts: facts([['Leistung', service === 'Noch offen' ? '' : service]]),
    message: text(data.message),
    csv: [
      id, person, company, record.email, csvPhone(record.phone), service, text(data.message),
      statusLabel('contacts', record.status), yesNo(data.emailSent), formatReceived(record.createdAt),
    ],
  };
}

const languageNames = new Intl.DisplayNames('de', { type: 'language' });
const languageName = (code: string) => {
  try {
    return code ? (languageNames.of(code) ?? code) : '';
  } catch {
    return code;
  }
};
const EXPERIENCE: Record<string, string> = { Ja: 'ja', Quereinsteiger: 'noch keine' };

function job(id: string, data: Raw): AdminRecord {
  const record = base(id, data);
  const jobId = text(data.jobId);
  // Unbekannte Kennungen kommen vor (Link mit eigenem Zusatz) und bleiben lesbar stehen.
  const appliedFor = jobProfile(jobId)?.title ?? (jobId || 'Initiativbewerbung');
  const start = text(data.startDate);
  const startDay = /^\d{4}-\d{2}-\d{2}$/.test(start) ? start.split('-').reverse().join('.') : start;
  const mobility = text(data.mobility);
  const place = text(data.location);
  const language = languageName(text(data.language));
  const experience = text(data.experience);
  return {
    ...record,
    title: text(data.name),
    person: '',
    whatsapp: data.whatsappOptIn === true,
    facts: facts([
      ['Beworben als', appliedFor],
      ['Bereich', text(data.department)],
      ['Arbeitsmodell', text(data.jobType)],
      ['Start', start === 'Sofort' ? 'sofort' : startDay && `ab ${startDay}`],
      ['Erfahrung', EXPERIENCE[experience] ?? experience],
      ['Arbeitsweg', mobility === 'Nur in' ? (place ? `nur in der Nähe von ${place}` : 'nur in der Nähe (kein Ort angegeben)') : mobility.replace(/^Ich (habe ein|nutze) /, '')],
      ['Wohnort', mobility === 'Nur in' ? '' : place],
      ['Sprache', language],
    ]),
    csv: [
      id, text(data.name), csvPhone(record.phone), text(data.jobType), text(data.department), appliedFor, experience,
      startDay, mobility, place, language, yesNo(data.whatsappOptIn), statusLabel('jobs', record.status),
      yesNo(data.emailSent), formatReceived(record.createdAt),
    ],
  };
}

const NORMALIZE: Record<Area, (id: string, data: Raw) => AdminRecord> = { offers: offer, contacts: contact, jobs: job };
export const toRecord = (area: Area, id: string, data: Raw): AdminRecord => NORMALIZE[area](id, data);

export const CSV_COLUMNS: Record<Area, readonly string[]> = {
  offers: ['ID', 'Firma', 'Kontakt', 'E-Mail', 'Telefon', 'Standort', 'Objekt', 'Leistungen', 'Fläche', 'Intervall', 'Anforderungen', 'Details', 'Zeitfenster Besichtigung', 'Status', 'E-Mail gesendet', 'Erstellt'],
  contacts: ['ID', 'Kontakt', 'Firma', 'E-Mail', 'Telefon', 'Leistung', 'Nachricht', 'Status', 'E-Mail gesendet', 'Erstellt'],
  jobs: ['ID', 'Name', 'Telefon', 'Arbeitsmodell', 'Bereich', 'Stelle', 'Erfahrung', 'Start', 'Mobilität', 'Standort', 'Sprache', 'WhatsApp erlaubt', 'Status', 'E-Mail gesendet', 'Erstellt'],
};

/** Sprungziel eines Eintrags: Dorthin geht der Fokus, wenn der Eintrag davor gelöscht wurde. */
export const recordElementId = (recordId: string) => `eintrag-${recordId}`;

/** Anruf aus dem Datensatz; null, wenn im Feld keine wählbare Nummer steht. */
export const callHref = (phone: string) => {
  const number = dialable(phone);
  return number ? `tel:${number}` : null;
};
