import { useEffect, useLayoutEffect, useRef } from 'react';

interface EarlyTap {
  value: string;
  stop: () => void;
}

declare global {
  interface Window {
    __earlyTap?: EarlyTap;
  }
}

/**
 * Holt den Tipp ab, den public/early-tap.js vor dem Start des Formulars gemerkt
 * hat, und schaltet das Skript ab. Jeder Tipp gilt genau einmal.
 */
export function takeEarlyTap(target: Pick<Window, '__earlyTap'>): string {
  const value = target.__earlyTap?.value ?? '';
  target.__earlyTap?.stop();
  // Bleibt gesetzt: Lädt das Skript erst nach dem Formular, tut es nichts mehr.
  target.__earlyTap = { value: '', stop: () => undefined };
  return value;
}

/** Auf dem Server gibt es kein Layout; React warnt dort sonst bei jedem Prerender. */
const useBeforePaint = typeof window === 'undefined' ? useEffect : useLayoutEffect;

/**
 * Wert aus `data-early-tap` des frühen Tipps, sonst ''. Er steht im ersten
 * useEffect der Seite bereit: Abgeholt wird vorher, damit derselbe Tipp nicht
 * zusätzlich als normaler Klick zählt.
 */
export function useEarlyTap() {
  const tap = useRef('');
  useBeforePaint(() => {
    tap.current = takeEarlyTap(window) || tap.current;
  }, []);
  return tap;
}
