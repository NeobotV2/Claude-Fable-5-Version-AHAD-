import type { AdminRecord, Area } from './records';

/**
 * Regeln der Liste: Reihenfolge, Suche und welcher Eintrag nach dem Löschen folgt.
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
/** Rufnummer ohne Zeichen, Landes- und Ortsvorwahl-Null: +49 7721 …, 0049 7721 … und 07721 … sind dieselbe. */
const localDigits = (value: string) => value.replace(/\D/g, '').replace(/^(?:00)?49|^0/, '');

/** Sucht in allem, was der Eintrag zeigt. Mehrere Wörter müssen alle vorkommen. */
export function matches(record: AdminRecord, search: string): boolean {
  const text = search.trim();
  if (!text) return true;
  const shown = [record.title, record.person, record.email, record.phone, record.message, ...record.facts.map((fact) => fact.text)].join(' ');
  const content = `${plain(shown)} ${spelledOut(shown)}`;
  // Eine Nummer im Display kommt mit anderen Lücken als die im Formular.
  if (/^[\d\s+()/.-]+$/.test(text)) {
    const digits = localDigits(text);
    if (digits.length >= 3 && localDigits(record.phone).includes(digits)) return true;
  }
  return plain(text)
    .split(/\s+/)
    .every((word) => content.includes(word));
}

/** Der Eintrag, der nach dem Löschen an dieselbe Stelle rückt. */
export function neighbour(list: readonly AdminRecord[], area: Area, id: string): AdminRecord | null {
  const index = list.findIndex((record) => record.area === area && record.id === id);
  return index < 0 ? (list[0] ?? null) : (list[index + 1] ?? list[index - 1] ?? null);
}
