/**
 * Eingaben eines Formulars, solange die Website geöffnet ist. Wer kurz auf eine
 * andere Seite geht (z. B. vom Angebots- zum Kontaktformular), findet Name und
 * Nachricht wieder vor.
 *
 * Bewusst nur im Arbeitsspeicher: Kontaktdaten landen nie auf dem Gerät und
 * sind nach dem Schließen oder Neuladen der Seite weg.
 */
const memory = new Map<string, unknown>();

export function rememberForm<T extends object>(key: string, value: T): void {
  memory.set(key, value);
}

export function recallForm<T extends object>(key: string): Partial<T> {
  return (memory.get(key) as Partial<T> | undefined) ?? {};
}

export function forgetForm(key: string): void {
  memory.delete(key);
}

/** Kontaktdaten, die Angebots- und Kontaktformular gemeinsam haben. */
export interface SharedContact {
  person: string;
  company: string;
  email: string;
  phone: string;
}

export const SHARED_CONTACT = 'contact';
