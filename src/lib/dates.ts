const longDate = new Intl.DateTimeFormat('de-DE', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });

/**
 * Kalendertag ausgeschrieben: „2026-07-13“ → „13. Juli 2026“. Auf allen Seiten dieselbe Form;
 * das geschützte Leerzeichen hält Tag und Monat in einer Zeile.
 */
export function formatDate(day: string): string {
  return longDate.format(new Date(`${day}T00:00:00Z`)).replace(' ', '\u00a0');
}
