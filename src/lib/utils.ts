import { clsx, type ClassValue } from 'clsx';
import { extendTailwindMerge } from 'tailwind-merge';

/**
 * tailwind-merge kennt nur die Standard-Schriftgrößen. Die eigenen Größen aus
 * index.css (text-caption, text-nav …) müssen hier angemeldet sein — sonst
 * hält es sie für Textfarben und wirft z. B. `text-white` neben `text-nav`
 * weg (weiße Schrift auf Schaltflächen ginge verloren).
 * Neue Größen-Tokens bitte hier ergänzen.
 */
const twMerge = extendTailwindMerge({
  extend: {
    classGroups: {
      'font-size': [{ text: ['caption', 'nav', 'body-sm', 'lead', 'figure'] }],
    },
  },
});

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Kurztext für Übersichtskarten aus der Einleitung einer Seite. Endet vor dem
 * Doppelpunkt, wenn davor schon ein ganzer Satz oder genug Text steht; sonst
 * bliebe nur eine Stichwortliste übrig („Schichtpläne, Taktzeiten.“). Dann gilt
 * der erste vollständige Satz.
 */
export function leadTeaser(lead: string): string {
  const text = lead.trim();
  const head = text.split(':')[0].trim();
  if (head !== text && (head.length >= 140 || /[.!?]\s/.test(head))) return `${head.replace(/[.!?]+$/, '')}.`;
  return text.match(/^.{40,}?[.!?](?=\s|$)/)?.[0] ?? text;
}
