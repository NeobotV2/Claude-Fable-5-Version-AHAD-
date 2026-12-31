import { useCallback, useEffect, useRef, type MouseEvent, type RefObject } from 'react';
import { useLocation, useNavigate, useNavigationType } from 'react-router-dom';

/** So lange nach einem Schrittwechsel gilt ein weiterer Klick als versehentlich. */
const DOUBLE_TAP_MS = 500;

type StepState = { funnelStep?: number; funnelPushed?: boolean } | null;

/**
 * Schritt eines mehrstufigen Formulars im Browser-Verlauf statt nur im State.
 * So führt die Zurück-Taste des Browsers (und die Wischgeste am Handy) einen
 * Schritt zurück, statt das Formular zu verlassen. Ein Neuladen behält den Schritt.
 *
 * Der Schritt liegt im Verlaufs-Eintrag (location.state), nicht in der URL:
 * Pfad und Suchparameter bleiben gleich, damit Seitenwechsel-Effekte
 * (Scroll nach oben, Titelansage, Kampagnenparameter) nicht bei jedem Schritt auslösen.
 *
 * @param max       letzter Schritt
 * @param reachable höchster Schritt, für den die nötigen Angaben vorliegen
 * @param first     Schritt beim Öffnen; größer als 1, wenn Antworten schon feststehen
 */
export function useHistoryStep(max: number, reachable: number = max, first = 1) {
  const location = useLocation();
  const navigate = useNavigate();
  const state = location.state as StepState;
  const requested = typeof state?.funnelStep === 'number' ? state.funnelStep : first;
  const step = Math.max(1, Math.min(requested, reachable, max));

  const goTo = useCallback(
    (target: number, { replace = false }: { replace?: boolean } = {}) => {
      navigate(
        { pathname: location.pathname, search: location.search, hash: location.hash },
        // Nur nach einem einzelnen Schritt vorwärts liegt im Verlauf davor auch der vorige Schritt;
        // nach einem Sprung über die Schrittleiste führte die Browser-Taste irgendwohin.
        { replace, state: { funnelStep: Math.max(1, Math.min(target, max)), funnelPushed: !replace && target === step + 1 } },
      );
    },
    [location.hash, location.pathname, location.search, max, navigate, step],
  );

  const next = useCallback(() => goTo(step + 1), [goTo, step]);

  const back = useCallback(() => {
    // Wurde dieser Schritt per „Weiter“ erreicht, ist „Zurück“ derselbe Weg wie
    // die Browser-Taste. Sonst (z. B. nach Neuladen) den Eintrag ersetzen.
    if (state?.funnelPushed && step > 1) navigate(-1);
    else goTo(step - 1, { replace: true });
  }, [goTo, navigate, state?.funnelPushed, step]);

  return { step, next, back, goTo, hasStoredStep: typeof state?.funnelStep === 'number' };
}

/**
 * Holt eine Auswahl nach, die der Besucher getroffen hat, bevor React die
 * vorgerenderte Seite übernommen hat. Der Klick auf einen EarlyChoiceLink steht
 * dann als „#name=wert“ in der Adresse.
 *
 * Danach ist die Adresse wieder die alte, der Schritt steht wie sonst im
 * Verlaufs-Eintrag. Der Eintrag davor ist die Seite vor dem Klick: Die
 * Zurück-Taste führt wie bei einem normalen Klick zur Auswahl zurück.
 *
 * @param ready  erst nachholen, wenn das Formular seine Anfangswerte gesetzt hat
 * @param choose übernimmt den Wert und nennt den Schritt, mit dem es weitergeht;
 *               null bei unbekanntem Wert
 * @returns Zeitpunkt für useDoubleTapGuard: bis kurz danach meint ein Klick noch die Ansicht davor.
 *          Das gilt auch direkt nach dem Öffnen über einen Link: Ein Doppeltipp auf den Knopf der
 *          vorigen Seite beantwortete sonst ungesehen die erste Frage.
 */
export function useEarlyChoice(name: string, ready: boolean, choose: (value: string) => number | null) {
  const { hash, pathname, search } = useLocation();
  const navigate = useNavigate();
  const openedByLink = useNavigationType() === 'PUSH';
  const chosenAt = useRef(openedByLink ? performance.now() : -Infinity);
  const chooseRef = useRef(choose);
  chooseRef.current = choose;

  useEffect(() => {
    if (!ready) return;
    const value = new URLSearchParams(hash.slice(1)).get(name);
    const step = value === null ? null : chooseRef.current(value);
    if (step === null) return;
    chosenAt.current = performance.now();
    navigate({ pathname, search }, { replace: true, state: { funnelStep: step, funnelPushed: false } });
  }, [hash, name, navigate, pathname, ready, search]);

  return chosenAt;
}

/**
 * Schutz vor Doppelklick und Doppeltipp: Der erste Klick wechselt den Schritt,
 * der zweite träfe sonst eine Auswahl des nächsten Schritts, die niemand wollte.
 * Ignoriert wird nur ein Klick an derselben Stelle kurz nach einem Wechsel.
 * Als onClickCapture am Rahmen verwenden, im Formular wie in der Verwaltung (dort zählt
 * als „Schritt“, welcher Eintrag offen ist).
 *
 * Nach einer nachgeholten Auswahl (useEarlyChoice) wechselt der Schritt erst
 * verzögert. Wer währenddessen ungeduldig noch einmal tippt, meint die alte
 * Ansicht: Bis kurz nach dem Wechsel zählt dann kein Klick.
 */
export function useDoubleTapGuard(step: number | string | null, earlyChoiceAt?: RefObject<number>) {
  const last = useRef<{ x: number; y: number; time: number; step: number | string | null } | null>(null);
  return useCallback(
    (event: MouseEvent) => {
      const previous = last.current;
      const samePlace = previous !== null && Math.hypot(event.clientX - previous.x, event.clientY - previous.y) < 24;
      const doubleTap = previous !== null && previous.step !== step && samePlace && event.timeStamp - previous.time < DOUBLE_TAP_MS;
      const afterEarlyChoice = event.timeStamp - (earlyChoiceAt?.current ?? -Infinity) < DOUBLE_TAP_MS;
      // detail 0 = per Tastatur ausgelöst, dort gibt es keinen Doppeltipp.
      if (event.detail > 0 && (doubleTap || afterEarlyChoice)) {
        event.preventDefault();
        event.stopPropagation();
        return;
      }
      last.current = { x: event.clientX, y: event.clientY, time: event.timeStamp, step };
    },
    [earlyChoiceAt, step],
  );
}

/**
 * Räumt die Dankeseite auf, sobald der Besucher weitergeht. Wer nach dem Absenden die
 * Zurück-Taste nutzt oder das Formular neu aufruft, bekommt ein leeres Formular statt
 * derselben Bestätigung.
 */
export function useSuccessReset(isSuccess: boolean, reset: () => void) {
  const { key } = useLocation();
  const shownFor = useRef<string | null>(null);
  const resetRef = useRef(reset);
  resetRef.current = reset;

  useEffect(() => {
    if (!isSuccess) shownFor.current = null;
    else if (shownFor.current === null) shownFor.current = key;
    else if (shownFor.current !== key) resetRef.current();
  }, [isSuccess, key]);
}
