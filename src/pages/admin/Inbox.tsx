import { startTransition, useEffect, useLayoutEffect, useMemo, useRef, useState, useSyncExternalStore, type MouseEvent } from 'react';
import { Link, useLocation, useNavigate, type Location } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { auth, signOut, type FirebaseUser } from '@/firebase';
import SEO from '@/components/SEO';
import { Button } from '@/components/ui/Button';
import { controlClasses, Select } from '@/components/ui/Form';
import { cn } from '@/lib/utils';
import { readView, viewHash, type View } from './address';
import ExportMenu from './ExportMenu';
import { matches, neighbour, newestFirst } from './listing';
import { RecordRow } from './RecordList';
import RecordDetail from './RecordDetail';
import { AREA, AREAS, isClosed, recordKey, rowId, type AdminRecord, type Area } from './records';
import type { LoadState } from './feed';
import { useRecords, type Save } from './useRecords';

/** Ab hier stehen Liste und Eintrag nebeneinander; dieselbe Grenze wie „lg:“ in Tailwind. */
const WIDE = '(width >= 64rem)';
let lastWide = false;
/** Beim Drucken zählt die Breite des Papiers. Baute sich die Seite dafür um, verlöre die Liste ihre Stelle. */
const isWide = () => {
  if (!window.matchMedia('print').matches) lastWide = window.matchMedia(WIDE).matches;
  return lastWide;
};
const useWide = () =>
  useSyncExternalStore(
    (onChange) => {
      const media = window.matchMedia(WIDE);
      media.addEventListener('change', onChange);
      return () => media.removeEventListener('change', onChange);
    },
    isWide,
    () => false,
  );

/** Aktuelle Zeit auf die Minute: Bleibt die Seite über Nacht offen, stimmen „Gestern“ und die Uhrzeiten trotzdem. */
function useMinute(): number {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const timer = window.setInterval(() => setNow(Date.now()), 60_000);
    return () => window.clearInterval(timer);
  }, []);
  return now;
}

/** „Besichtigungen, Nachrichten und Bewerbungen“ */
const namesOf = (areas: readonly Area[]) => areas.map((area) => AREA[area].name).join(', ').replace(/, ([^,]+)$/, ' und $1');

/** Hinweis in der Liste: gleiche Kanten wie die Zeilen. */
const NOTE = 'border-line px-gutter py-5 text-body-sm text-slate sm:px-gutter-sm lg:px-5';

const WATCH_TEXT: Record<LoadState | 'gone', string> = {
  loading: 'Anfrage wird geladen …',
  ready: 'Anfrage wird geladen …',
  gone: 'Diese Anfrage gibt es nicht mehr. Sie wurde gelöscht.',
  offline: 'Keine Internetverbindung. Die Anfrage erscheint, sobald die Verbindung steht.',
  denied: 'Dieses Konto hat keinen Zugriff auf die Anfrage.',
  error: 'Die Anfrage konnte nicht geladen werden. Bitte die Seite neu laden.',
};

const idOf = ({ area, id }: AdminRecord) => ({ area, id });

const LIST_ID = 'liste';
/** Auf die Zeile. Gibt es sie nicht mehr, auf die an ihrer Stelle, und in einer leeren Liste auf die Liste. */
function focusRow(id: string, place: number) {
  const list = document.getElementById(LIST_ID);
  const rows = list?.querySelectorAll<HTMLElement>('li > a') ?? [];
  const target = document.getElementById(id) ?? rows[Math.min(place, rows.length - 1)] ?? list;
  if (!target) return;
  target.focus({ preventScroll: true });
  const { top, bottom } = target.getBoundingClientRect();
  // Ist sie am Handy schon zu sehen, bleibt die Liste genau da, wo sie war.
  if (isWide() || bottom <= 0 || top >= window.innerHeight) target.scrollIntoView({ block: 'nearest', behavior: 'instant' });
}
/** Für Knöpfe in der Liste, die beim Drücken verschwinden: Der Fokus fiele sonst an den Anfang der Seite. */
const focusList = () => document.getElementById(LIST_ID)?.focus({ preventScroll: true });
/** Niemand ist inzwischen woanders: Der Fokus steht noch dort oder ist mit einem verschwundenen Knopf auf die Seite gefallen. */
const focusStayedIn = (part: Element | null) => {
  const active = document.activeElement;
  return !active || active.contains(part) || Boolean(part?.contains(active));
};
/** Mit Strg oder Befehlstaste öffnet der Klick einen neuen Tab. Dieser hier bleibt dann, wie er ist. */
const inThisTab = (event: MouseEvent) => !(event.metaKey || event.ctrlKey || event.shiftKey || event.altKey);

/** Steht am Eintrag im Browserverlauf, wenn jemand einen Eintrag geöffnet hat. */
interface Visit {
  /** Der Fokus geht mit in den Eintrag. */
  opened: boolean;
  /** Davor war die Liste zu sehen: „Alle Anfragen“ ist dann dasselbe wie „Zurück“. */
  fromList: boolean;
}

export default function Inbox({ user }: { user: FirebaseUser }) {
  const visit = useLocation() as Location<Visit | null>;
  const { hash, state } = visit;
  const navigate = useNavigate();
  const wide = useWide();
  const now = useMinute();
  const [search, setSearch] = useState('');
  const view = useMemo(() => readView(hash), [hash]);

  // Nebeneinander steht rechts immer ein Eintrag. Hat niemand einen gewählt, ist es der neueste, beim
  // Suchen der erste Treffer. Das steht nicht in der Adresse: Ein Lesezeichen auf /admin soll morgen
  // den dann neuesten zeigen. Es gilt, solange in der Adresse derselbe Eintrag steht (`base`).
  const [preset, setPreset] = useState<{ base: string | null; open: View['open'] } | null>(null);
  // Zusammen mit einem Wechsel der Adresse: beides in einem Schritt, denn der Router nimmt sich dafür selbst
  // eine Transition. Sonst öffnete sich dazwischen kurz ein dritter Eintrag.
  const presetWithAddress = (next: typeof preset) => startTransition(() => setPreset(next));
  const base = view.open && recordKey(view.open);
  const active = wide && preset?.base === base ? preset : null;
  const opened = active ? active.open : view.open;
  const openKey = opened && recordKey(opened);

  const { feeds, watched, saves, ...store } = useRecords(user, opened);

  const { offers, contacts, jobs } = feeds;
  const everything = useMemo(() => newestFirst([offers, contacts, jobs].flatMap((feed) => feed.records)), [offers, contacts, jobs]);
  const listFor = ({ area, all }: View, text: string) =>
    everything.filter(
      (item) =>
        (!area || item.area === area) &&
        // Beim Abschließen bleibt die Zeile, bis der Server geantwortet hat.
        (all || !isClosed(item.status) || saves[recordKey(item)]?.state === 'saving') &&
        matches(item, text),
    );
  const list = listFor(view, search);
  const inArea = view.area ? everything.filter((item) => item.area === view.area) : everything;
  const isNew = (item: AdminRecord) => item.status === 'new';
  const fresh = everything.filter(isNew).length;
  const searching = search.trim() !== '';
  const otherHits = searching ? everything.filter((item) => matches(item, search)).length - list.length : 0;

  const shownAreas = view.area ? [view.area] : AREAS;
  const inState = (wanted: LoadState) => shownAreas.filter((area) => feeds[area].state === wanted);
  const settled = inState('loading').length === 0;
  const denied = AREAS.some((area) => feeds[area].state === 'denied');

  // Von diesen Arten kann es ältere geben, die noch nicht geladen sind. In der gemischten Liste fehlen sie
  // ab dem jüngsten dieser Enden; genau dort steht dann der Hinweis, nicht erst ganz unten.
  const partial = AREAS.filter((area) => feeds[area].end);
  const more = shownAreas.filter((area) => feeds[area].end);
  const since = Math.max(0, ...more.map((area) => feeds[area].end?.createdAt ?? 0));
  const gap = searching ? list.length : list.filter((item) => (item.createdAt ?? 0) >= since).length;
  /** Zahlen erst, wenn es welche gibt: „Offen 0“ beim Laden wäre falsch. Das Plus heißt, dass noch etwas fehlt. */
  const counted = (count: number) =>
    settled && inState('ready').length > 0 ? `${count}${more.length > 0 || inState('ready').length < shownAreas.length ? '+' : ''}` : '';
  const olderState = (['loading', 'failed'] as const).find((wanted) => more.some((area) => feeds[area].older === wanted));

  if (wide && settled && !view.open && !active && list[0]) setPreset({ base: null, open: idOf(list[0]) });

  const save = openKey ? saves[openKey]?.state : undefined;
  /** Beim Löschen ist der Eintrag sofort aus allen Listen. Er bleibt offen, bis der Server geantwortet hat. */
  const [leaving, setLeaving] = useState<AdminRecord | null>(null);
  const left = leaving && recordKey(leaving) === openKey && (save === 'deleting' || save === 'deleteFailed') ? leaving : undefined;
  const record = watched?.record ?? everything.find((item) => recordKey(item) === openKey) ?? left;

  const latestKey = useRef(openKey);
  useEffect(() => {
    latestKey.current = openKey;
    setLeaving(null);
  }, [openKey]);

  const pane = useRef<HTMLElement>(null);
  const title = useRef<HTMLHeadingElement>(null);
  const row = opened && rowId(opened);
  /** Stelle des offenen Eintrags in der Liste: Ist er danach gelöscht oder abgeschlossen, geht es dort weiter. */
  const place = useRef(0);
  const index = list.findIndex((item) => recordKey(item) === openKey);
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

  // Eine andere Liste beginnt oben. Danach kommt der offene Eintrag ins Bild: Ein Link führt auch zu denen weit unten.
  useLayoutEffect(() => {
    document.getElementById(LIST_ID)?.scrollTo(0, 0);
  }, [view.area, view.all, search]);
  const listed = settled && wide && index >= 0;
  useLayoutEffect(() => {
    if (listed && row) document.getElementById(row)?.scrollIntoView({ block: 'nearest', behavior: 'instant' });
  }, [listed, row, view.area, view.all]);

  const addressOf = (next: Partial<View>) => ({ search: visit.search, hash: viewHash({ ...view, ...next }) });

  /** Anderer Filter: Der offene Eintrag bleibt, wenn er dazu passt, sonst öffnet der erste der neuen Liste. */
  const filter = (next: Partial<View>) => {
    const target = { ...view, ...next };
    const fits = opened && (!target.area || opened.area === target.area) && (target.all || !record || !isClosed(record.status));
    return {
      to: addressOf({ ...next, open: fits ? view.open : null }),
      apply: () => {
        if (fits) return;
        const first = listFor(target, search)[0];
        presetWithAddress(first ? { base: null, open: idOf(first) } : null);
      },
    };
  };

  const searchFor = (text: string) => {
    setSearch(text);
    if (!text.trim()) return setPreset(null);
    // Rechts darf dabei nie ein anderer Kunde stehen bleiben: Ein eiliger Klick träfe den falschen.
    const found = listFor(view, text);
    if (!found.some((item) => recordKey(item) === openKey)) setPreset({ base, open: found[0] ? idOf(found[0]) : null });
  };

  const closeRecord = () => {
    if (!state?.fromList) navigate(addressOf({ open: null }), { replace: true });
    // Beim schnellen zweiten Tippen ist der Browser schon einen Schritt weiter als die Seite.
    else if (window.history.state?.key === visit.key) navigate(-1);
  };

  const remove = async (target: AdminRecord) => {
    const { noun } = AREA[target.area];
    if (!window.confirm(`${noun} von „${target.title || 'Ohne Namen'}“ dauerhaft löschen? Das Löschen wird protokolliert.`)) return;
    const next = neighbour(list, target.area, target.id);
    setLeaving(target);
    // Wer inzwischen selbst weitergeklickt hat, bleibt dort.
    if (!(await store.remove(target)) || latestKey.current !== recordKey(target)) return;
    if (!wide) return closeRecord();
    const visitNext: Visit = { opened: focusStayedIn(pane.current), fromList: false };
    presetWithAddress({ base: null, open: next && idOf(next) });
    navigate({ search: visit.search, hash: viewHash({ ...readView(window.location.hash), open: null }) }, { replace: true, state: visitNext });
  };

  // Firestore behält Geladenes im Arbeitsspeicher. Erst neu laden leert ihn für das nächste Konto an diesem Gerät.
  const signOutHere = () =>
    void signOut(auth).then(
      () => window.location.replace('/admin'),
      (error) => console.error('Logout error:', error),
    );

  const filterLink = (all: boolean, label: string, count: number) => {
    const { to, apply } = filter({ all });
    return (
      <Link
        to={to}
        replace
        onClick={(event) => inThisTab(event) && apply()}
        aria-current={view.all === all || undefined}
        className={cn(
          'flex min-h-11 items-center rounded-md font-semibold text-navy transition-colors',
          view.all === all ? 'border border-accent bg-accent/8 px-[calc(0.625rem-1px)]' : 'px-2.5 hover:bg-paper',
        )}
      >
        {`${label} ${counted(count)}`.trim()}
      </Link>
    );
  };

  /** So öffnet sich ein Eintrag, aus der Liste wie aus einer Meldung. */
  const opening = (item: AdminRecord) => ({
    to: addressOf({ open: idOf(item) }),
    // Am Handy führt „Zurück“ zur Liste, nebeneinander nicht durch jeden gelesenen Eintrag.
    replace: view.open !== null,
    state: { opened: true, fromList: !view.open } satisfies Visit,
    onClick: (event: MouseEvent) => inThisTab(event) && presetWithAddress(null),
  });

  const rows = (items: readonly AdminRecord[]) =>
    items.length > 0 && (
      <ul>
        {items.map((item) => (
          <RecordRow
            key={recordKey(item)}
            record={item}
            link={opening(item)}
            current={recordKey(item) === openKey}
            save={saves[recordKey(item)]?.state}
            now={now}
          />
        ))}
      </ul>
    );

  /** Änderungen, die nicht ankamen, während schon ein anderer Eintrag offen war. */
  const failed = Object.values(saves).filter(
    (item): item is Save => (item?.state === 'failed' || item?.state === 'deleteFailed') && recordKey(item.record) !== openKey,
  );

  const things = view.area ? AREA[view.area].name : 'Anfragen';
  const offline = inState('offline');
  let notice = '';
  if (!settled) notice = `${things} werden geladen …`;
  else if (offline.length > 0) notice = `Keine Internetverbindung. Die ${namesOf(offline)} erscheinen, sobald die Verbindung steht.`;
  else if (list.length === 0 && inState('ready').length > 0)
    notice = searching ? 'Nichts gefunden.' : inArea.length > 0 ? `Keine offenen ${things}.` : `Noch keine ${things} eingegangen.`;
  const amount = `${counted(list.length)} ${searching ? 'Treffer' : list.length === 1 ? 'Eintrag' : 'Einträge'}`;

  const allHits = filter({ all: true, area: null });
  const content = (
    <>
      {/* Immer da, nur der Text wechselt: So lesen Vorleseprogramme ihn vor. Mit Einträgen darunter reicht für Sehende die Liste. */}
      <p role="status" className={notice ? NOTE : 'sr-only'}>
        {notice || (list.length > 0 && amount)}
      </p>
      {inState('error').length > 0 && (
        <div role="alert" className={cn(NOTE, 'border-b')}>
          <p className="font-semibold text-danger">Die {namesOf(inState('error'))} konnten nicht geladen werden.</p>
          <button
            type="button"
            onClick={() => {
              store.reload(inState('error'));
              focusList();
            }}
            className="inline-link min-h-11"
          >
            Erneut laden
          </button>
        </div>
      )}
      {settled && otherHits > 0 && (
        <p className={cn(NOTE, 'border-b py-1.5')}>
          <Link
            to={allHits.to}
            replace
            onClick={(event) => {
              if (!inThisTab(event)) return;
              allHits.apply();
              focusList();
            }}
            className="inline-link inline-block py-2.5"
          >
            {otherHits} {list.length > 0 && (otherHits === 1 ? 'weiterer ' : 'weitere ')}Treffer in allen Anfragen zeigen
          </Link>
        </p>
      )}
      {settled && rows(list.slice(0, gap))}
      {settled && more.length > 0 && (
        <div className={cn(NOTE, 'border-b')}>
          <p>Ältere {namesOf(more)} sind noch nicht geladen.</p>
          <Button
            variant="outline"
            aria-disabled={olderState === 'loading'}
            onClick={() => {
              // Auf die Zeile davor: Von dort geht es mit den neuen weiter, auch wenn der Knopf danach fehlt.
              if (gap > 0) focusRow(rowId(list[gap - 1]), gap - 1);
              else focusList();
              store.loadOlder(more);
            }}
            className="mt-3"
          >
            {olderState === 'loading' ? 'Wird geladen …' : 'Ältere laden'}
          </Button>
          {olderState === 'failed' && (
            <p role="alert" className="mt-2 font-medium text-danger">
              Nicht geladen. Bitte noch einmal versuchen.
            </p>
          )}
        </div>
      )}
      {settled && rows(list.slice(gap))}
    </>
  );

  return (
    <div className="flex min-h-screen flex-col bg-white lg:h-dvh lg:min-h-0 print:block print:h-auto">
      <SEO title={`${fresh > 0 ? `(${fresh}) ` : ''}Anfragen | AHAD Cleaning`} description="Anfragen und Bewerbungen, nur für freigeschaltete Konten." noindex />

      {/* Am Handy zwei Zeilen: Titel und Export, darunter Konto und Abmelden. */}
      <header className={cn('flex flex-wrap items-center gap-x-6 border-b border-line px-gutter py-1.5 sm:flex-nowrap sm:px-gutter-sm lg:py-3', opened && !denied && 'max-lg:hidden')}>
        <div className="flex w-full min-w-0 flex-wrap items-center justify-between gap-x-4">
          <div className="flex min-h-11 items-center gap-3 whitespace-nowrap">
            <h1 className="text-xl font-bold text-navy">Anfragen</h1>
            {fresh > 0 && <p className="text-body-sm font-semibold text-accent">{fresh} neu</p>}
          </div>
          {!denied && <ExportMenu records={{ offers: offers.records, contacts: contacts.records, jobs: jobs.records }} partial={partial} />}
        </div>
        <div className="flex min-w-0 items-center justify-between gap-x-6 max-sm:w-full sm:shrink-0">
          <span className="truncate text-body-sm text-slate sm:max-w-60" title={user.email ?? undefined}>
            <span className="sr-only">Angemeldet als </span>
            {user.email}
          </span>
          <button type="button" onClick={signOutHere} className="min-h-11 text-body-sm font-semibold text-slate transition-colors hover:text-navy">
            Abmelden
          </button>
        </div>
      </header>

      {/* Über Liste und Eintrag, damit es in jeder Ansicht zu sehen ist. */}
      <div role="alert" className="print:hidden">
        {failed.map(({ state: problem, record: item }) => (
          <p key={recordKey(item)} className="flex items-center gap-4 border-b border-line px-gutter py-1.5 text-body-sm font-medium text-danger sm:px-gutter-sm">
            {`${item.title || 'Ohne Namen'}: ${problem === 'failed' ? 'Status nicht gespeichert.' : 'Nicht gelöscht.'}`}
            <Link {...opening(item)} className="inline-link inline-block py-2.5">
              Öffnen
            </Link>
          </p>
        ))}
      </div>

      {denied ? (
        <div role="alert" className="px-gutter py-10 sm:px-gutter-sm">
          <p className="font-semibold text-danger">Dieses Konto ({user.email}) hat keinen Zugriff auf die Anfragen.</p>
          <Button variant="outline" className="mt-4" onClick={signOutHere}>
            Mit anderem Konto anmelden
          </Button>
        </div>
      ) : (
        <div className="flex-1 lg:grid lg:min-h-0 lg:grid-cols-[27rem_minmax(0,1fr)] print:block">
          <section aria-label="Liste der Anfragen" className={cn('lg:flex lg:min-h-0 lg:flex-col lg:border-e lg:border-line', opened && 'max-lg:hidden print:hidden')}>
            <div className="flex flex-wrap items-center gap-2 border-b border-line px-gutter py-3 sm:px-gutter-sm lg:px-5 print:hidden">
              {filterLink(false, 'Offen', inArea.filter((item) => !isClosed(item.status)).length)}
              {filterLink(true, 'Alle', inArea.length)}
              <div className="grow">
                <label htmlFor="art" className="sr-only">
                  Art
                </label>
                <Select
                  id="art"
                  value={view.area ?? ''}
                  onChange={(event) => {
                    const { to, apply } = filter({ area: AREAS.find((area) => area === event.target.value) ?? null });
                    apply();
                    navigate(to, { replace: true });
                  }}
                  // So breit wie die Auswahl: Reicht der Platz daneben nicht, rückt sie in eine eigene Zeile.
                  className="field-sizing-content h-11 ps-2.5 pe-8"
                >
                  <option value="">Alle Arten</option>
                  {AREAS.map((area) => {
                    const count = feeds[area].records.filter(isNew).length;
                    return (
                      <option key={area} value={area}>
                        {AREA[area].name}
                        {count > 0 && ` · ${count} neu`}
                      </option>
                    );
                  })}
                </Select>
              </div>
              <div className="flex grow-[2] basis-64 items-center gap-3">
                <label htmlFor="suchen" className="text-body-sm text-slate">
                  Suchen
                </label>
                <input
                  id="suchen"
                  type="search"
                  autoComplete="off"
                  value={search}
                  onChange={(event) => searchFor(event.target.value)}
                  className={cn(controlClasses, 'h-11 min-w-0')}
                />
              </div>
            </div>
            {/* relative: Sonst zählt unsichtbarer Text darin zur Höhe der ganzen Seite. */}
            <div id={LIST_ID} tabIndex={-1} className="outline-none lg:relative lg:min-h-0 lg:flex-1 lg:overflow-y-auto">
              {content}
            </div>
          </section>

          {/* key: Jeder Eintrag beginnt oben, auch wenn der vorige weit gescrollt war. tabIndex: Nach einem Klick in den Text scrollt auch die Tastatur. */}
          <section key={openKey} ref={pane} tabIndex={-1} aria-label="Ausgewählte Anfrage" className={cn('outline-none lg:relative lg:min-h-0 lg:overflow-y-auto print:overflow-visible', !opened && 'max-lg:hidden')}>
            {opened && (
              <>
                {wide ? (
                  // Nur für die Tastatur: von hier zurück auf die Zeile in der Liste.
                  <button type="button" onClick={() => row && focusRow(row, place.current)} className="skip-link">
                    Zurück zur Liste
                  </button>
                ) : (
                  <div className="border-b border-line px-gutter sm:px-gutter-sm print:hidden">
                    <h1 className="sr-only">Anfragen</h1>
                    <button type="button" onClick={closeRecord} className="text-link my-0 min-h-11">
                      <ArrowLeft size={16} aria-hidden="true" />
                      Alle Anfragen
                    </button>
                  </div>
                )}
                {record ? (
                  <RecordDetail
                    record={record}
                    wide={wide}
                    now={now}
                    save={save}
                    titleRef={title}
                    onStatus={(status) => void store.setStatus(record, status)}
                    onDelete={() => void remove(record)}
                  />
                ) : (
                  <p role="status" className="px-gutter py-8 text-slate sm:px-gutter-sm lg:px-10">
                    {WATCH_TEXT[watched?.state ?? 'loading']}
                  </p>
                )}
              </>
            )}
          </section>
        </div>
      )}
    </div>
  );
}
