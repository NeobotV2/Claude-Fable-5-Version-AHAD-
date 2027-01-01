import { useLayoutEffect, useRef, type FocusEvent } from 'react';
import type { Location } from 'react-router-dom';
import type { Visit } from './address';
import { isWide } from './screen';

export const LIST_ID = 'liste';

/** Fokus auf die Zeile. Gibt es sie nicht mehr, auf die an ihrer Stelle, und in einer leeren Liste auf die Liste. */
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
function showRow(id: string) {
  const list = document.getElementById(LIST_ID);
  const row = document.getElementById(id);
  if (!list || !row) return;
  const frame = list.getBoundingClientRect();
  const { top, bottom } = row.getBoundingClientRect();
  list.scrollTop += Math.min(top - frame.top, 0) || Math.max(bottom - frame.bottom, 0);
}

/** An welcher Stelle der Liste der Fokus steht. Knöpfe und Links zwischen den Zeilen zählen zum Anfang. */
const placeOf = (target: Element) => Math.max(0, [...document.querySelectorAll(`#${LIST_ID} li > a`)].indexOf(target));

interface Situation {
  visit: Location<Visit | null>;
  /** Kennung der Zeile des offenen Eintrags. */
  row: string | null;
  /** Ihre Stelle in der Liste; -1, wenn sie nicht darin steht. */
  index: number;
  wide: boolean;
  settled: boolean;
  filters: string;
  search: string;
}

/** Tastaturfokus und Bildlauf: wohin es geht, wenn ein Eintrag sich öffnet, schließt oder verschwindet. */
export function useFocusKeeper({ visit, row, index, wide, settled, filters, search }: Situation) {
  const { state } = visit;
  const pane = useRef<HTMLElement>(null);
  const title = useRef<HTMLHeadingElement>(null);
  /** Stelle des offenen Eintrags in der Liste: Ist er danach gelöscht oder abgeschlossen, geht es dort weiter. */
  const place = useRef(0);
  useLayoutEffect(() => {
    if (index >= 0) place.current = index;
  }, [index]);
  const last = useRef({ visit, row });
  useLayoutEffect(() => {
    const before = last.current;
    last.current = { visit, row };
    // Beim Laden der Seite, beim Suchen und beim Filtern bleibt der Fokus, wo er ist.
    if (before.visit === visit || (wide && !state?.opened)) return;
    if (row) {
      if (row !== before.row && !wide) window.scrollTo({ top: 0, behavior: 'instant' });
      title.current?.focus({ preventScroll: !wide });
    } else if (before.row) focusRow(before.row, place.current);
  }, [visit, row, wide, state]);

  /** Worauf der Fokus steht: Stelle in der Liste oder „im Eintrag“. Nimmt React das Element weg, meldet der Browser kein blur. */
  const focusAt = useRef<number | 'record' | null>(null);
  const noFocus = () => void (focusAt.current = null);
  // Verschwindet es (Zeile abgeschlossen, Knopf erledigt, Eintrag gelöscht), geht es daneben weiter statt am Anfang der Seite.
  useLayoutEffect(() => {
    const at = focusAt.current;
    if (at === null || document.activeElement !== document.body) return;
    if (row && (at === 'record' || !wide)) (title.current ?? pane.current)?.focus({ preventScroll: true });
    else focusRow('', at === 'record' ? place.current : at);
  });

  // Eine andere Liste beginnt oben. Danach kommt der offene Eintrag ins Bild: Ein Link führt auch zu denen weit unten.
  useLayoutEffect(() => {
    document.getElementById(LIST_ID)?.scrollTo(0, 0);
  }, [filters, search]);
  const listed = settled && wide && index >= 0;
  const searching = search.trim() !== '';
  useLayoutEffect(() => {
    if (listed && row) showRow(row);
  }, [listed, row, filters, searching]);

  return {
    pane,
    title,
    place,
    inList: { onFocus: ({ target }: FocusEvent) => void (focusAt.current = placeOf(target)), onBlur: noFocus },
    inRecord: { onFocus: () => void (focusAt.current = 'record'), onBlur: noFocus },
  };
}
