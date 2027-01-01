/**
 * Telefonfelder nehmen Freitext an („0170 1234567 ab 16 Uhr“, „+49 (0)7721 …“).
 * Liefert die erste Nummer darin in wählbarer Form oder null, wenn keine enthalten ist.
 */
export function dialable(value: string): string | null {
  const match = value.match(/\+?\d[\d\s()/.-]*\d/);
  if (!match) return null;
  let digits = '';
  for (const char of match[0].replace(/\(0\)/, '')) {
    // Nach einer vollständigen Nummer beginnt hier eine zweite oder ein Zusatz wie „(16-20 Uhr)“.
    if ((char === '/' || char === '(') && digits.length >= 9) break;
    if (/[\d+]/.test(char)) digits += char;
  }
  // Länger ist keine Nummer der Welt: lieber kein Link als einer zur falschen.
  const length = digits.replace('+', '').length;
  return length >= 5 && length <= 15 ? digits : null;
}

/** Dieselbe Nummer im internationalen Format ohne Zeichen, wie wa.me sie erwartet. */
export function whatsappNumber(value: string): string | null {
  const number = dialable(value);
  if (!number) return null;
  if (number.startsWith('+')) return number.slice(1);
  if (number.startsWith('00')) return number.slice(2);
  return number.startsWith('0') ? `49${number.slice(1)}` : number;
}

/** Arabische und persische Ziffern sowie unsichtbare Zeichen aus kopierten Nummern in einfache Ziffern wandeln. */
export function plainDigits(value: string): string {
  return value
    .replace(/\p{Cf}/gu, '')
    .replace(/[\u0660-\u0669\u06F0-\u06F9]/g, (digit) => String(digit.charCodeAt(0) & 0xf))
    .replace(/[\u2010-\u2015\u2212]/g, '-');
}
