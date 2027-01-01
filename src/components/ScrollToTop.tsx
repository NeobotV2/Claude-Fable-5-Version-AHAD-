import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';

/** Spätestens nach dieser Zeit wird der Seitentitel angesagt, auch wenn er sich nicht änderte. */
const ANNOUNCE_FALLBACK_MS = 1500;

/** Leseposition je Eintrag im Browserverlauf. Nur im Arbeitsspeicher, nichts auf dem Gerät. */
const positions = new Map<number, number>();
let lastEntry = 0;

/**
 * Nummer des aktuellen Eintrags. `location.key` reicht nicht: Alle Sprungmarken (#abschnitt)
 * heißen dort „default“ und bekämen die Position eines fremden Eintrags. Ein neuer Eintrag hat
 * noch keine Nummer und damit auch keine gemerkte Position.
 */
function historyEntry(): number {
  const state = window.history.state as { scrollEntry?: number } | null;
  if (state?.scrollEntry) return state.scrollEntry;
  // Date.now() statt 1, 2, 3 …: Nach einem Neuladen gibt es im Verlauf noch alte Nummern.
  lastEntry = Math.max(lastEntry + 1, Date.now());
  window.history.replaceState({ ...state, scrollEntry: lastEntry }, '');
  return lastEntry;
}

// Beim Vorrendern gibt es kein Layout; React warnt dort vor useLayoutEffect.
const useBrowserLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect;

/**
 * Seitenwechsel: neue Seiten beginnen oben, „Zurück“ und „Vor“ führen an die Stelle,
 * an der man war. Danach geht der Fokus in den Inhalt und der neue Titel wird angesagt.
 */
export default function ScrollToTop() {
  const location = useLocation();
  const page = location.pathname + location.search;
  const previousPage = useRef<string | null>(null);
  const isInitialRender = useRef(true);
  const [announcement, setAnnouncement] = useState('');

  // Der Browser stellte die Position sonst zu früh wieder her, noch auf der alten Seite.
  // Beim Verlassen zurück auf „auto“: Nach dem Neuladen übernimmt er das wieder selbst.
  useEffect(() => {
    const takeOver = () => {
      window.history.scrollRestoration = 'manual';
    };
    const handBack = () => {
      window.history.scrollRestoration = 'auto';
    };
    takeOver();
    window.addEventListener('pageshow', takeOver);
    window.addEventListener('pagehide', handBack);
    return () => {
      window.removeEventListener('pageshow', takeOver);
      window.removeEventListener('pagehide', handBack);
      handBack();
    };
  }, []);

  useBrowserLayoutEffect(() => {
    const first = previousPage.current === null;
    const samePage = previousPage.current === page;
    previousPage.current = page;

    const entry = historyEntry();
    const saved = positions.get(entry);
    // Sprungmarken auf derselben Seite scrollt der Browser selbst an.
    if (!first && (!samePage || saved !== undefined)) {
      window.scrollTo({ top: saved ?? 0, left: 0, behavior: 'instant' });
    }

    const remember = () => positions.set(entry, window.scrollY);
    // Nach dem Neuladen steht die Seite schon an ihrer Stelle, ohne dass jemand scrollt.
    if (first) remember();
    const stop = () => window.removeEventListener('scroll', remember);
    const onPop = () => {
      // Ab hier gehört jede Bewegung schon zum nächsten Eintrag. Ein zweiter Klick auf
      // dieselbe Sprungmarke meldet sich auch hier, bleibt aber im selben Eintrag.
      if ((window.history.state as { scrollEntry?: number } | null)?.scrollEntry !== entry) stop();
    };
    window.addEventListener('scroll', remember, { passive: true });
    window.addEventListener('popstate', onPop);
    return () => {
      stop();
      window.removeEventListener('popstate', onPop);
    };
  }, [location, page]);

  useEffect(() => {
    if (isInitialRender.current) {
      isInitialRender.current = false;
      return;
    }

    const frame = window.requestAnimationFrame(() => document.getElementById('main-content')?.focus({ preventScroll: true }));

    // Alle Unterseiten laden lazy: Beim Routenwechsel steht im <title> zunächst
    // noch die alte Seite. Angesagt wird deshalb erst, wenn Helmet den Titel
    // geändert hat – spätestens aber nach dem Fallback-Intervall.
    const previousTitle = document.title;
    let announced = false;
    const announce = () => {
      if (announced) return;
      announced = true;
      observer.disconnect();
      window.clearTimeout(fallback);
      setAnnouncement(document.title);
    };
    const observer = new MutationObserver(() => {
      if (document.title !== previousTitle) announce();
    });
    observer.observe(document.head, { childList: true, subtree: true, characterData: true });
    const fallback = window.setTimeout(announce, ANNOUNCE_FALLBACK_MS);

    return () => {
      window.cancelAnimationFrame(frame);
      observer.disconnect();
      window.clearTimeout(fallback);
    };
  }, [page]);

  return (
    <span className="sr-only" role="status" aria-live="polite" aria-atomic="true">
      {announcement}
    </span>
  );
}
