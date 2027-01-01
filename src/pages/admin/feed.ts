import { collection, db, doc, limit, onSnapshot, orderBy, query, startAfter, type QueryDocumentSnapshot } from '@/firebase';
import { AREA, toRecord, type AdminRecord, type Area } from './records';

/**
 * Lesen aus Firestore, laufend aktuell. Die Liste ist immer genau das, was die offenen Abfragen
 * gerade zeigen; nichts wird daneben gesammelt. So kann kein Eintrag stehen bleiben, den es nicht
 * mehr gibt, und keiner verschwinden, der nur nach hinten gerutscht ist.
 */

/** Mehr gibt die Regel boundedAdminList in firestore.rules je Abfrage nicht frei. */
const PAGE_LIMIT = 100;
/**
 * So viele Einträge stehen in zwei Abfragen zugleich. Jeder neue Eingang schiebt den letzten aus der
 * ersten Abfrage; ohne Überlappung stünde er dann in keiner mehr und fehlte mitten in der Liste.
 */
const OVERLAP = 20;
/** Sonst meldet Firestore nie, dass „leer“ oder „nicht da“ jetzt vom Server kommt. */
const OPTIONS = { includeMetadataChanges: true };

export type LoadState = 'loading' | 'ready' | 'offline' | 'denied' | 'error';

export interface Feed {
  state: LoadState;
  records: readonly AdminRecord[];
  /** Ältester Eintrag, hinter dem es weitere geben kann; null heißt: alles geladen. */
  end: AdminRecord | null;
  older: 'idle' | 'loading' | 'failed';
}

export const errorCode = (error: unknown) => (error && typeof error === 'object' && 'code' in error ? String(error.code) : '');
const failure = (error: unknown): LoadState => (errorCode(error) === 'permission-denied' ? 'denied' : 'error');
const lastOf = <T,>(items: readonly T[]): T | undefined => items[items.length - 1];
/** Steht `a` in der Abfrage vor `b`? Bei gleichem Zeitpunkt ordnet Firestore nach der Kennung, ebenfalls absteigend. */
const isBefore = (a: QueryDocumentSnapshot, b: QueryDocumentSnapshot) =>
  a.get('createdAt') > b.get('createdAt') || (!(a.get('createdAt') < b.get('createdAt')) && a.id > b.id);

interface Page {
  /** Die Abfrage beginnt hinter diesem Eintrag. */
  after?: QueryDocumentSnapshot;
  docs: readonly QueryDocumentSnapshot[];
  /** Stand der letzten Antwort vom Server. Dazwischen mischt der Zwischenspeicher mit. */
  confirmed?: readonly QueryDocumentSnapshot[];
  /** War schon einmal voll: Dahinter kann es ältere geben. */
  full: boolean;
  offline: boolean;
  stop: () => void;
}

/** Eine Art von Eingängen: die 100 neuesten und mit jedem loadOlder() weitere. */
export function openFeed(area: Area, emit: (feed: Feed) => void) {
  const newestFirst = query(collection(db, AREA[area].collection), orderBy('createdAt', 'desc'));
  const pages: Page[] = [];
  let state: LoadState | null = null;
  let failed = false;

  const publish = () => {
    // Vor der ersten Antwort des Servers liegt höchstens ein Teil im Zwischenspeicher.
    const answered = pages.filter((page) => page.confirmed);
    const entries = new Map(answered.flatMap((page) => page.docs.map((entry) => [entry.id, entry] as const)));
    const reached = lastOf(answered);
    const end = reached?.full && lastOf(reached.confirmed ?? []);
    emit({
      state: state ?? (answered.length > 0 ? 'ready' : pages[0].offline ? 'offline' : 'loading'),
      records: [...entries.values()].map((entry) => toRecord(area, entry.id, entry.data())),
      end: end ? toRecord(area, end.id, end.data()) : null,
      older: failed ? 'failed' : answered.length > 0 && pages.length > answered.length ? 'loading' : 'idle',
    });
  };

  const open = (after?: QueryDocumentSnapshot) => {
    const page: Page = { after, docs: [], full: false, offline: false, stop: () => {} };
    pages.push(page);
    page.stop = onSnapshot(
      query(newestFirst, ...(after ? [startAfter(after)] : []), limit(PAGE_LIMIT)),
      OPTIONS,
      (snapshot) => {
        page.docs = snapshot.docs;
        if (!snapshot.metadata.fromCache) {
          page.confirmed = snapshot.docs;
          page.full ||= snapshot.size === PAGE_LIMIT;
          // Kamen mehr neue Einträge, als die Überlappung fasst, klafft dahinter eine Lücke: Dort endet die Liste wieder.
          const gap = pages.findIndex(({ confirmed }, index) => {
            const next = pages[index + 1]?.after;
            return next && confirmed?.length === PAGE_LIMIT && isBefore(confirmed[PAGE_LIMIT - 1], next);
          });
          if (gap >= 0) pages.splice(gap + 1).forEach((rest) => rest.stop());
        }
        // Ohne Verbindung meldet Firestore nach einigen Sekunden eine leere Liste. Das heißt nicht „keine Anfragen“;
        // sobald die Verbindung steht, folgt die richtige von selbst.
        page.offline = !page.confirmed && snapshot.empty;
        publish();
      },
      (error) => {
        // Danach liefert diese Abfrage nichts mehr.
        console.error(`Admin listener failed: ${AREA[area].collection}`, error);
        if (page === pages[0]) state = failure(error);
        else {
          failed = true;
          pages.splice(pages.indexOf(page)).forEach((rest) => rest.stop());
        }
        publish();
      },
    );
  };
  open();

  return {
    loadOlder: () => {
      const oldest = lastOf(pages);
      // Auch beim Doppelklick: Solange die nächste Abfrage nicht geantwortet hat, ist hier Schluss.
      const known = oldest?.confirmed ?? [];
      const after = oldest?.full && known[Math.max(0, known.length - 1 - OVERLAP)];
      if (!after) return;
      failed = false;
      open(after);
      publish();
    },
    close: () => pages.forEach((page) => page.stop()),
  };
}

export interface Watched {
  state: LoadState | 'gone';
  record: AdminRecord | null;
}

/** Der geöffnete Eintrag wird immer selbst beobachtet, auch wenn er zu alt für die Liste ist. */
export function watchRecord(area: Area, id: string, emit: (watched: Watched) => void) {
  let confirmed = false;
  return onSnapshot(
    doc(db, AREA[area].collection, id),
    OPTIONS,
    (entry) => {
      confirmed ||= !entry.metadata.fromCache;
      const data = entry.data();
      if (confirmed) emit(data ? { state: 'ready', record: toRecord(area, id, data) } : { state: 'gone', record: null });
      // Bis der Server geantwortet hat, heißt „nicht da“ nur: nicht im Zwischenspeicher. Und was dort
      // liegt, kann ein anderes Konto geladen haben.
      else emit({ state: data ? 'loading' : 'offline', record: null });
    },
    (error) => {
      console.error(`Admin listener failed: ${AREA[area].collection}/${id}`, error);
      emit({ state: failure(error), record: null });
    },
  );
}
