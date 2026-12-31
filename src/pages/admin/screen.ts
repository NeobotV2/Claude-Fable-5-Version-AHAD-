import { useEffect, useRef, useState, useSyncExternalStore, type MouseEvent } from 'react';

/** Was der Posteingang über Bildschirm, Verbindung, Uhr und Maustasten wissen muss. */

/** Ab hier stehen Liste und Eintrag nebeneinander; dieselbe Grenze wie „lg:“ in Tailwind. */
const WIDE = '(min-width: 64rem)';
let lastWide = false;
/** Beim Drucken zählt die Breite des Papiers. Baute sich die Seite dafür um, verlöre die Liste ihre Stelle. */
export const isWide = () => {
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

/**
 * Fragt vor dem Schließen der Seite nach, solange `pending` gilt. Das Ergebnis stellt die Frage bis zu einem Zeitpunkt ab.
 * „Anrufen“ und „E-Mail“ verlassen die Seite nicht. Chrome fragte trotzdem: Der Klick zählt dort als Wechsel der Adresse.
 */
export function useLeaveWarning(pending: boolean) {
  const noWarningUntil = useRef(0);
  useEffect(() => {
    if (!pending) return;
    const onClick = ({ target, timeStamp }: Event) => {
      if (target instanceof Element && target.closest('a[href^="tel:"], a[href^="mailto:"]')) noWarningUntil.current = timeStamp + 1000;
    };
    const warn = (event: BeforeUnloadEvent) => event.timeStamp > noWarningUntil.current && event.preventDefault();
    document.addEventListener('click', onClick);
    window.addEventListener('beforeunload', warn);
    return () => {
      document.removeEventListener('click', onClick);
      window.removeEventListener('beforeunload', warn);
    };
  }, [pending]);
  return noWarningUntil;
}

/** Mit Strg oder Befehlstaste öffnet der Klick einen neuen Tab. Dieser hier bleibt dann, wie er ist. */
export const inThisTab = (event: MouseEvent) => !(event.metaKey || event.ctrlKey || event.shiftKey || event.altKey);
