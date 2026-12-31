import { jobProfile } from '../../data/jobs.ts';
import { dialable } from '../../lib/phone.ts';

/**
 * Die drei Arten von Eingängen. Hier steht, was Firestore liefert und wie es auf Deutsch
 * heißt; die Anzeige liegt in RecordList.tsx und RecordDetail.tsx. Ohne Firebase und mit
 * relativen Importen, damit die Tests die Übersetzung direkt prüfen können.
 */
export type Area = 'offers' | 'contacts' | 'jobs';

export const AREAS = ['offers', 'contacts', 'jobs'] as const satisfies readonly Area[];

interface AreaConfig {
  collection: 'offer_leads' | 'leads' | 'job_applications';
  /** Ein Eingang dieser Art, z. B. „Besichtigung: Unterhaltsreinigung“. */
  kind: string;
  /** Mehrzahl für Filter, Meldungen und den Dateinamen beim Export. */
  name: string;
  /** Wie der Eintrag im Löschknopf heißt. */
  noun: string;
  /** So beginnt die Zeile über dem Namen. „Besichtigung am …“ läse sich wie ein Termin. */
  received: string;
  /** Muss zu validManagedUpdate in firestore.rules passen. */
  statuses: readonly (readonly [value: string, label: string])[];
}

export const AREA: Record<Area, AreaConfig> = {
  offers: {
    collection: 'offer_leads',
    kind: 'Besichtigung',
    name: 'Besichtigungen',
    noun: 'Anfrage',
    received: 'Besichtigung angefragt am',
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
    kind: 'Nachricht',
    name: 'Nachrichten',
    noun: 'Nachricht',
    received: 'Nachricht vom',
    statuses: [
      ['new', 'Neu'],
      ['contacted', 'Kontaktiert'],
      ['closed', 'Abgeschlossen'],
    ],
  },
  jobs: {
    collection: 'job_applications',
    kind: 'Bewerbung',
    name: 'Bewerbungen',
    noun: 'Bewerbung',
    received: 'Bewerbung vom',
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

export const statusLabel = (area: Area, status: string) =>
  AREA[area].statuses.find(([value]) => value === status)?.[1] ?? status;

/** Ein Datensatz, fertig zum Anzeigen. Leere Angaben kommen gar nicht erst vor. */
export interface AdminRecord {
  area: Area;
  id: string;
  /** Unternehmen, sonst die Person. */
  title: string;
  /** Die Person, wenn oben das Unternehmen steht. */
  person: string;
  phone: string;
  email: string;
  /** Nur Bewerbungen: Einwilligung für WhatsApp. */
  whatsapp: boolean | null;
  /** Worum es geht, in einer Zeile für die Liste. */
  preview: string;
  /** Ort des Objekts oder Wohnort, für die Liste. */
  place: string;
  facts: { label: string; text: string }[];
  message: string;
  status: string;
  /** Benachrichtigung per E-Mail; „pending“ steht bis zum Versand im Datensatz. */
  mail: 'sent' | 'pending' | 'failed';
  /** Zeitpunkte in Millisekunden. */
  createdAt: number | null;
  expiresAt: number | null;
  /** Zeile für den CSV-Export, passend zu CSV_COLUMNS. */
  csv: unknown[];
}

type Raw = Record<string, unknown>;
const text = (value: unknown): string => (typeof value === 'string' ? value.trim() : '');
const list = (value: unknown): string[] =>
  Array.isArray(value) ? value.filter((item): item is string => typeof item === 'string').slice(0, 20) : [];
/** Firestore liefert Zeitpunkte als Timestamp-Objekt. Alles andere ist kein Zeitpunkt. */
const millis = (value: unknown): number | null => {
  if (!value || typeof value !== 'object' || !('toMillis' in value) || typeof value.toMillis !== 'function') return null;
  const result = Number(value.toMillis());
  return Number.isFinite(result) ? result : null;
};

const dateTime = new Intl.DateTimeFormat('de-DE', { dateStyle: 'medium', timeStyle: 'short' });
const dateOnly = new Intl.DateTimeFormat('de-DE', { dateStyle: 'medium' });
const timeOnly = new Intl.DateTimeFormat('de-DE', { timeStyle: 'short' });
const dayAndMonth = new Intl.DateTimeFormat('de-DE', { day: 'numeric', month: 'short' });

export const formatReceived = (value: number | null) => (value === null ? 'Zeitpunkt unbekannt' : `${dateTime.format(value)} Uhr`);
export const formatDay = (value: number | null) => (value === null ? '' : dateOnly.format(value));

/** Eingang in der Liste: heute die Uhrzeit, sonst so kurz wie eindeutig. */
export function formatWhen(value: number | null, now: number): string {
  if (value === null) return '';
  const day = (time: number) => new Date(time).toDateString();
  if (day(value) === day(now)) return timeOnly.format(value);
  const yesterday = new Date(now);
  yesterday.setDate(yesterday.getDate() - 1);
  if (day(value) === yesterday.toDateString()) return 'Gestern';
  return new Date(value).getFullYear() === new Date(now).getFullYear() ? dayAndMonth.format(value) : dateOnly.format(value);
}

/**
 * Excel hält „+49 …“ für eine Formel und streicht führende Nullen aus reinen Zahlen.
 * Mit 00 am Anfang und einem Leerzeichen bleibt die Nummer als Text stehen.
 */
const csvPhone = (value: string) => value.trim().replace(/^\+/, '00').replace(/^(\d{4})(?=\d+$)/, '$1 ');
const yesNo = (value: unknown) => (value === true ? 'Ja' : 'Nein');

/**
 * Die Benachrichtigung ging nicht hinaus, der Eintrag steht nur hier. Nach fünf Minuten kommt keine mehr.
 * Hat ihn schon jemand bearbeitet, ist das ohne Belang.
 */
export const mailMissing = ({ status, mail, createdAt }: AdminRecord, now: number) =>
  status === 'new' && (mail === 'failed' || (mail === 'pending' && now - (createdAt ?? 0) > 5 * 60_000));

const facts = (entries: [label: string, text: string][]) =>
  entries.filter(([, value]) => value !== '').map(([label, value]) => ({ label, text: value }));

const base = (area: Area, id: string, data: Raw) => ({
  area,
  id,
  phone: text(data.phone),
  email: text(data.email),
  place: text(data.location),
  whatsapp: null,
  message: '',
  status: text(data.status) || 'new',
  mail: data.emailSent !== false ? ('sent' as const) : data.notificationStatus === 'pending' ? ('pending' as const) : ('failed' as const),
  createdAt: millis(data.createdAt),
  expiresAt: millis(data.expiresAt),
});

const DETAIL_LABELS: Record<string, string> = {
  glassAccess: 'Glasflächen',
  productionMode: 'Produktion',
  constructionPhase: 'Bauphase',
  winterAreaType: 'Winterdienst',
  specialRequirements: 'Besonderheiten',
  desiredStart: 'Start',
};

const lineOf = (...parts: string[]) => parts.filter(Boolean).join(', ');
/** „Guten Tag,“ oder „Sehr geehrte Damen und Herren,“ sagt in der Liste nichts: Dort zählt der erste Satz danach. */
const GREETING = /^(?:sehr geehrte|guten? (?:tag|morgen|abend)|gr(?:ü|ue)(?:ß|ss)|hallo|hi\b|moin|liebe)(?:(?!\b(?:wir|ich)\b)[^,!.\n]){0,60}[,!.\n]\s*/i;
const firstWords = (message: string) => {
  const words = (message.replace(GREETING, '') || message).replace(/\s+/g, ' ').slice(0, 160);
  return words.charAt(0).toUpperCase() + words.slice(1);
};

function offer(id: string, data: Raw): AdminRecord {
  const company = text(data.companyName);
  const person = text(data.contactPerson);
  const details = Object.entries(data.serviceDetails && typeof data.serviceDetails === 'object' ? data.serviceDetails : {})
    .map(([key, value]): [string, string] => [DETAIL_LABELS[key] ?? key, text(value)])
    .filter(([, value]) => value !== '')
    .slice(0, 10);
  const record = base('offers', id, data);
  return {
    ...record,
    title: company || person,
    person: company ? person : '',
    preview: list(data.services).join(', ') || text(data.objectType),
    facts: facts([
      // Das Erste, was man für die Besichtigung braucht: wo und wann.
      ['Ort', text(data.location)],
      ['Wunschtermin', text(data.preferredTime)],
      ['Objekt', text(data.objectType)],
      ['Leistungen', list(data.services).join(', ')],
      ['Fläche', text(data.areaSize)],
      ['Wie oft', text(data.frequency)],
      ['Wünsche', list(data.anforderungen).join(', ')],
      ...details,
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
  const record = base('contacts', id, data);
  // „Noch offen“ ist die Vorgabe des Formulars, keine Angabe des Absenders.
  const wanted = service === 'Noch offen' ? '' : service;
  const message = text(data.message);
  return {
    ...record,
    title: company || person,
    person: company ? person : '',
    // Die Leistung steht rechts. In der Liste zählt, was jemand schreibt: „Sonstiges“ kann dringend sein.
    preview: firstWords(message) || wanted,
    facts: facts([['Leistung', wanted]]),
    message,
    csv: [
      id, person, company, record.email, csvPhone(record.phone), service, message,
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
  const record = base('jobs', id, data);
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
    preview: lineOf(text(data.department), text(data.jobType)),
    whatsapp: data.whatsappOptIn === true,
    facts: facts([
      ['Sprache', language],
      ['Stelle', appliedFor],
      ['Bereich', text(data.department)],
      ['Arbeitsmodell', text(data.jobType)],
      ['Start', start === 'Sofort' ? 'sofort' : startDay && `ab ${startDay}`],
      ['Erfahrung', EXPERIENCE[experience] ?? experience],
      ['Arbeitsweg', mobility === 'Nur in' ? (place ? `nur in der Nähe von ${place}` : 'nur in der Nähe (kein Ort angegeben)') : mobility.replace(/^Ich (habe ein|nutze) /, '')],
      ['Wohnort', mobility === 'Nur in' ? '' : place],
      // Erlaubt zeigt schon der Knopf.
      ['WhatsApp', data.whatsappOptIn === true ? '' : 'nicht erlaubt'],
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

/** Eindeutig über alle Arten hinweg. */
export const recordKey = ({ area, id }: Pick<AdminRecord, 'area' | 'id'>) => `${AREA[area].collection}/${id}`;
/** Zeile in der Liste. Dorthin geht der Fokus zurück, wenn der Eintrag wieder zu ist. */
export const rowId = ({ area, id }: Pick<AdminRecord, 'area' | 'id'>) => `eintrag-${area}-${id}`;

/** Anruf aus dem Datensatz; null, wenn im Feld keine wählbare Nummer steht. */
export const callHref = (phone: string) => {
  const number = dialable(phone);
  return number ? `tel:${number}` : null;
};
