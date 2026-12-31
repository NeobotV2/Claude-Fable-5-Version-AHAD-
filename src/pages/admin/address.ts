import type { Area } from './records';

/**
 * Was gerade zu sehen ist, steht in der Adresse: Neu laden, Lesezeichen und der Link in der
 * Benachrichtigungs-Mail führen an dieselbe Stelle. Ohne React und Firebase, damit es sich
 * direkt testen lässt.
 *
 * Alles steht hinter dem „#“: Die Kennung eines Eintrags erreicht so keinen Server, und
 * ScrollToTop behandelt den Wechsel nicht als neue Seite.
 */
export interface View {
  /** Nur eine Art zeigen; null zeigt alle. */
  area: Area | null;
  /** Auch abgeschlossene Vorgänge zeigen. */
  all: boolean;
  /** Der geöffnete Eintrag. */
  open: { area: Area; id: string } | null;
}

/** Steht am Eintrag im Browserverlauf, wenn jemand einen Eintrag geöffnet hat. */
export interface Visit {
  /** Der Fokus geht mit in den Eintrag. */
  opened: boolean;
  /** Davor war die Liste zu sehen: „Zurück zur Liste“ ist dann dasselbe wie „Zurück“. */
  fromList: boolean;
}

/** So heißen die Arten in der Adresse. Die Mail (api/_lib/admin-link.ts) benutzt dieselben Wörter. */
const NAME: Record<Area, string> = { offers: 'besichtigungen', contacts: 'nachrichten', jobs: 'bewerbungen' };
const areaOf = (name: string | null | undefined) => (Object.keys(NAME) as Area[]).find((area) => NAME[area] === name) ?? null;

export function readView(hash: string): View {
  const params = new URLSearchParams(hash.replace(/^#/, ''));
  const [, name, id] = params.get('eintrag')?.match(/^([a-z]+)\.([\w-]{1,128})$/) ?? [];
  const area = areaOf(name);
  return {
    area: areaOf(params.get('art')),
    all: params.get('status') === 'alle',
    open: area && id ? { area, id } : null,
  };
}

/** Leer in der Grundansicht, damit die Adresse dann einfach /admin heißt. */
export function viewHash({ area, all, open }: View): string {
  const params = new URLSearchParams();
  if (area) params.set('art', NAME[area]);
  if (all) params.set('status', 'alle');
  if (open) params.set('eintrag', `${NAME[open.area]}.${open.id}`);
  const text = params.toString();
  return text && `#${text}`;
}
