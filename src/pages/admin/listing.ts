import { plainDigits } from '../../lib/phone.ts';
import { AREA, statusLabel, type AdminRecord } from './records.ts';

/**
 * Regeln der Liste: Reihenfolge und Suche.
 * Ohne React und Firebase, damit sie sich direkt testen lassen.
 */

/** Neueste zuerst, über alle Arten hinweg. Ohne Zeitpunkt ans Ende. */
export const newestFirst = (records: readonly AdminRecord[]) =>
  [...records].sort((a, b) => (b.createdAt ?? 0) - (a.createdAt ?? 0) || a.id.localeCompare(b.id));

/** Buchstaben, die sich nicht in Grundbuchstabe und Zeichen zerlegen lassen, etwa aus polnischen und türkischen Namen. */
const LETTERS: Record<string, string> = { ß: 'ss', ł: 'l', ı: 'i', ø: 'o', đ: 'd', æ: 'ae', œ: 'oe' };
/** Ohne Akzente: „Müller“ und „Muller“ sind dasselbe, „Yıldız“ und „Yildiz“ auch. */
const plain = (value: string) =>
  value
    .toLowerCase()
    .normalize('NFD')
    .replace(/\p{M}/gu, '')
    .replace(/[ßłıøđæœ]/g, (letter) => LETTERS[letter]);
/** Ausgeschriebene Umlaute: „Mueller“. */
const spelledOut = (value: string) => plain(value.toLowerCase().normalize('NFC').replace(/[äöü]/g, '$&e'));
/** Rufnummer ohne Zeichen, deutsche Landesvorwahl und Nullen davor: +49 (0)7721 …, 0049 7721 … und 07721 … sind dieselbe. */
const localDigits = (value: string) => value.replace('(0)', '').replace(/\D/g, '').replace(/^(?:00)?490?|^00?/, '');

/** Sucht in allem, was der Eintrag zeigt, auch in Art und Status („angebot erstellt“). Mehrere Wörter müssen alle vorkommen. */
export function matches(record: AdminRecord, search: string): boolean {
  const text = search.trim();
  if (!text) return true;
  const shown = [
    AREA[record.area].kind, statusLabel(record.area, record.status),
    record.title, record.person, record.email, record.phone, record.message, ...record.facts.map((fact) => fact.text),
  ].join(' ');
  const content = `${plain(shown)} ${spelledOut(shown)}`;
  // Eine Nummer aus dem Display oder einer Signatur („Tel.: …“) kommt mit anderen Lücken und Strichen als die im Formular.
  const number = plainDigits(text).replace(/^tel\S*/i, '');
  if (/^[\d\s+()/.-]+$/.test(number)) {
    const digits = localDigits(number);
    if (digits.length >= 3 && localDigits(record.phone).includes(digits)) return true;
  }
  return plain(text)
    .split(/\s+/)
    .every((word) => content.includes(word));
}
