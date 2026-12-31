import { useEffect, useState, useSyncExternalStore, type MouseEvent } from 'react';

/** Was der Posteingang über Bildschirm, Uhr, Tastaturfokus und Maustasten wissen muss. */

/** Ab hier stehen Liste und Eintrag nebeneinander; dieselbe Grenze wie „lg:“ in Tailwind. */
const WIDE = '(min-width: 64rem)';
let lastWide = false;
/** Beim Drucken zählt die Breite des Papiers. Baute sich die Seite dafür um, verlöre die Liste ihre Stelle. */
const isWide = () => {
  if (!window.matchMedia('print').matches) lastWide = window.matchMedia(WIDE).matches;
  return lastWide;
};
export const useWide = () =>
  useSyncExternalStore(
    (onChange) => {
      const media = window.matchMedia(WIDE);
      media.addEventListener('change', onChange);
      return () => media.removeEventListener('change', onChange);
    },
    isWide,
    () => false,
  );

/** Meldet nur, was sicher ist: Ohne Netz kommt nichts Neues, und Änderungen warten im Arbeitsspeicher dieser Seite. */
export const useOnline = () =>
  useSyncExternalStore(
    (onChange) => {
      window.addEventListener('online', onChange);
      window.addEventListener('offline', onChange);
      return () => {
        window.removeEventListener('online', onChange);
        window.removeEventListener('offline', onChange);
      };
    },
    () => navigator.onLine,
    () => true,
  );

/** Aktuelle Zeit auf die Minute: Bleibt die Seite über Nacht offen, stimmen „Gestern“ und die Uhrzeiten trotzdem. */
export function useMinute(): number {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const timer = window.setInterval(() => setNow(Date.now()), 60_000);
    return () => window.clearInterval(timer);
  }, []);
  return now;
}

export const LIST_ID = 'liste';
/** Auf die Zeile. Gibt es sie nicht mehr, auf die an ihrer Stelle, und in einer leeren Liste auf die Liste. */
export function focusRow(id: string, place: number) {
  const list = document.getElementById(LIST_ID);
  const rows = list?.querySelectorAll<HTMLElement>('li > a') ?? [];
  const target = document.getElementById(id) ?? rows[Math.min(place, rows.length - 1)] ?? list;
  if (!target) return;
  target.focus({ preventScroll: true });
  const { top, bottom } = target.getBoundingClientRect();
  // Ist sie am Handy schon zu sehen, bleibt die Liste genau da, wo sie war.
  if (isWide() || bottom <= 0 || top >= window.innerHeight) target.scrollIntoView({ block: 'nearest', behavior: 'instant' });
}
/** Scrollt die Liste neben dem Eintrag, bis die Zeile zu sehen ist. Nach scrollIntoView begänne die Tabulatortaste in älteren Browsern erst hinter der Zeile. */
export function showRow(id: string) {
  const list = document.getElementById(LIST_ID);
  const row = document.getElementById(id);
  if (!list || !row) return;
  const frame = list.getBoundingClientRect();
  const { top, bottom } = row.getBoundingClientRect();
  list.scrollTop += Math.min(top - frame.top, 0) || Math.max(bottom - frame.bottom, 0);
}
/** An welcher Stelle der Liste der Fokus steht. Knöpfe und Links zwischen den Zeilen zählen zum Anfang. */
export const placeOf = (target: Element) => Math.max(0, [...document.querySelectorAll(`#${LIST_ID} li > a`)].indexOf(target));
/** Mit Strg oder Befehlstaste öffnet der Klick einen neuen Tab. Dieser hier bleibt dann, wie er ist. */
export const inThisTab = (event: MouseEvent) => !(event.metaKey || event.ctrlKey || event.shiftKey || event.altKey);
