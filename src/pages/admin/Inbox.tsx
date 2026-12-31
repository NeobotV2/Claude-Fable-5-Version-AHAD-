import { startTransition, useEffect, useMemo, useRef, useState, type MouseEvent } from 'react';
import { Link, useLocation, useNavigate, type Location } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { auth, signOut, type FirebaseUser } from '@/firebase';
import SEO from '@/components/SEO';
import { Button } from '@/components/ui/Button';
import { controlClasses, Select } from '@/components/ui/Form';
import { useDoubleTapGuard } from '@/lib/funnel-step';
import { cn } from '@/lib/utils';
import { readView, viewHash, type View, type Visit } from './address';
import ExportMenu from './ExportMenu';
import type { LoadState } from './feed';
import { focusRow, LIST_ID, useFocusKeeper } from './focus';
import { matches, newestFirst } from './listing';
import RecordDetail from './RecordDetail';
import RecordRow from './RecordRow';
import { AREA, AREAS, isClosed, recordKey, rowId, type AdminRecord, type Area } from './records';
import { inThisTab, useLeaveWarning, useMinute, useOnline, useWide } from './screen';
import { isDeletion, useRecords, type Save } from './useRecords';

/** „Besichtigungen und Bewerbungen“; sind es alle, schlicht „Anfragen“. */
const namesOf = (areas: readonly Area[]) => (areas.length === AREAS.length ? 'Anfragen' : areas.map((area) => AREA[area].name).join(' und '));

/** Hinweis in der Liste: gleiche Kanten wie die Zeilen. */
const NOTE = 'border-line px-gutter py-5 text-body-sm text-slate sm:px-gutter-sm lg:px-5';
/** Meldung für die ganze Seite. */
const PROBLEM = 'border-line px-gutter text-body-sm font-medium text-danger sm:px-gutter-sm lg:px-5';

const WATCH_TEXT: Record<LoadState | 'gone', string> = {
  loading: 'Anfrage wird geladen …',
  ready: 'Anfrage wird geladen …',
  gone: 'Diese Anfrage gibt es nicht mehr. Sie wurde gelöscht.',
  offline: 'Keine Internetverbindung. Die Anfrage erscheint, sobald die Verbindung steht.',
  denied: 'Dieses Konto hat keinen Zugriff auf die Anfrage.',
  error: 'Die Anfrage konnte nicht geladen werden. Bitte die Seite neu laden.',
};

const idOf = ({ area, id }: AdminRecord) => ({ area, id });
const NO_FILTER = { area: null, all: true } as const;

export default function Inbox({ user }: { user: FirebaseUser }) {
  const visit = useLocation() as Location<Visit | null>;
  const { hash, state } = visit;
  const navigate = useNavigate();
  const wide = useWide();
  const now = useMinute();
  const online = useOnline();
  const [search, setSearch] = useState('');
  /** Sucht ohne Filter, bis das Feld wieder leer ist. Die Adresse behält den Filter, zu dem es dann zurückgeht. */
  const [everywhere, setEverywhere] = useState(false);
  const address = useMemo(() => readView(hash), [hash]);
  const view: View = everywhere ? { ...address, ...NO_FILTER } : address;

  // Nebeneinander steht rechts immer ein Eintrag. Hat niemand einen gewählt, ist es der neueste, beim
  // Suchen der erste Treffer. Das steht nicht in der Adresse: Ein Lesezeichen auf /admin soll morgen
  // den dann neuesten zeigen. Es gilt, solange die Adresse dieselbe bleibt (`base`).
  const [preset, setPreset] = useState<{ base: string; open: View['open'] } | null>(null);
  const presetBeforeSearch = useRef(preset);
  // Zusammen mit einem Wechsel der Adresse: beides in einem Schritt, denn der Router nimmt sich dafür selbst
  // eine Transition. Sonst öffnete sich dazwischen kurz ein dritter Eintrag.
  const presetWithAddress = (next: typeof preset) => startTransition(() => setPreset(next));
  const base = viewHash(address);
  const active = wide && preset?.base === base ? preset : null;
  const opened = active ? active.open : view.open;
  const openKey = opened && recordKey(opened);

  const { feeds, watched, saves, dismiss, ...store } = useRecords(user, opened);
  // Beim schnellen zweiten Tippen steht an derselben Stelle schon etwas anderes: „Anrufen“ oder ein anderer Eintrag.
  const ignoreDoubleTap = useDoubleTapGuard(openKey);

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
  const newOnes = everything.filter((item) => item.status === 'new');
  const searching = search.trim() !== '';
  const otherHits = searching ? everything.filter((item) => matches(item, search)).length - list.length : 0;

  const shownAreas = view.area ? [view.area] : AREAS;
  const inState = (wanted: LoadState) => shownAreas.filter((area) => feeds[area].state === wanted);
  const settled = inState('loading').length === 0;
  const denied = AREAS.some((area) => feeds[area].state === 'denied');

  // Von diesen Arten kann es ältere geben, die noch nicht geladen sind. In der gemischten Liste fehlen sie
  // ab dem jüngsten dieser Enden; genau dort steht dann der Hinweis, nicht erst ganz unten.
  const more = shownAreas.filter((area) => feeds[area].end);
  const since = Math.max(0, ...more.map((area) => feeds[area].end?.createdAt ?? 0));
  const gap = searching ? list.length : list.filter((item) => (item.createdAt ?? 0) >= since).length;
  /** Zahlen erst, wenn es welche gibt: „Offen 0“ beim Laden wäre falsch. Das Plus heißt, dass noch etwas fehlt. */
  const counted = (count: number, areas: readonly Area[] = shownAreas) => {
    const kinds = areas.map((area) => feeds[area]);
    if (kinds.some((kind) => kind.state === 'loading') || !kinds.some((kind) => kind.state === 'ready')) return '';
    return `${count}${kinds.some((kind) => kind.state !== 'ready' || kind.end) ? '+' : ''}`;
  };
  const fresh = newOnes.length > 0 ? counted(newOnes.length, AREAS) : '';
  const olderState = (['loading', 'failed'] as const).find((wanted) => more.some((area) => feeds[area].older === wanted));

  if (wide && settled && !opened && list[0]) setPreset({ base, open: idOf(list[0]) });

  const save = openKey ? saves[openKey] : undefined;
  /** Beim Löschen ist der Eintrag sofort aus allen Listen. Er bleibt offen, bis der Server geantwortet hat. */
  const [leaving, setLeaving] = useState<AdminRecord | null>(null);
  const left = leaving && recordKey(leaving) === openKey && isDeletion(save?.state) ? leaving : undefined;
  const record = watched?.record ?? everything.find((item) => recordKey(item) === openKey) ?? left;

  const latestKey = useRef(openKey);
  useEffect(() => {
    latestKey.current = openKey;
    setLeaving(null);
    return () => {
      if (openKey) dismiss(openKey);
    };
  }, [openKey, dismiss]);

  // Was noch nicht beim Server ist, ginge mit dem Schließen der Seite verloren.
  const pending = Object.values(saves).some((item) => item?.state === 'saving' || item?.state === 'deleting');
  const noWarningUntil = useLeaveWarning(pending);

  const row = opened && rowId(opened);
  const index = list.findIndex((item) => recordKey(item) === openKey);
  const { pane, title, place, inList, inRecord } = useFocusKeeper({ visit, row, index, wide, settled, filters: viewHash({ ...view, open: null }), search });

  const addressOf = (next: Partial<View>) => ({ search: visit.search, hash: viewHash({ ...address, ...next }) });

  /** Anderer Filter: Der offene Eintrag bleibt, wenn er dazu passt, sonst öffnet der erste der neuen Liste. */
  const filter = (next: Partial<View>) => {
    const target = { ...view, ...next };
    const fits = (open: View['open']) => {
      if (!open || (target.area && open.area !== target.area)) return false;
      const item = recordKey(open) === openKey ? record : everything.find((other) => recordKey(other) === recordKey(open));
      return target.all || !item || !isClosed(item.status);
    };
    // Beim Suchen steht rechts ein Treffer und in der Adresse noch der Eintrag davor: Beide müssen passen.
    const to = addressOf({ ...target, open: fits(view.open) ? view.open : null });
    return {
      to,
      apply: () =>
        startTransition(() => {
          setEverywhere(false);
          const first = listFor(target, search)[0];
          setPreset({ base: to.hash, open: fits(opened) ? opened : first ? idOf(first) : null });
        }),
    };
  };

  /** Beim Suchen darf rechts nie ein anderer Kunde stehen bleiben: Ein eiliger Klick träfe den falschen. */
  const openHit = (found: readonly AdminRecord[]) => {
    if (!found.some((item) => recordKey(item) === openKey)) setPreset({ base, open: found[0] ? idOf(found[0]) : null });
  };
  const searchFor = (text: string) => {
    if (!searching) presetBeforeSearch.current = preset;
    setSearch(text);
    if (text.trim()) return openHit(listFor(view, text));
    // Wieder leer: Es öffnet sich, was vor der Suche offen war, wenn es das noch gibt.
    const before = presetBeforeSearch.current;
    setEverywhere(false);
    setPreset(everything.some((item) => before?.open && recordKey(item) === recordKey(before.open)) ? before : null);
  };
  const searchEverywhere = () => {
    setEverywhere(true);
    openHit(listFor({ ...view, ...NO_FILTER }, search));
  };

  /** Beim sehr schnellen zweiten Tippen ist der Browser schon einen Schritt weiter als die Seite. Der erste Eintrag im Verlauf hat keinen Schlüssel. */
  const isAhead = () => (window.history.state?.key ?? 'default') !== visit.key;
  const closed = useRef<typeof visit | null>(null);
  const closeRecord = () => {
    if (!state?.fromList) return navigate(addressOf({ open: null }), { replace: true });
    // Nur einmal je Besuch: „Zurück“ dauert einen Moment, und ein zweiter Tipp darin führte aus der Verwaltung hinaus.
    if (closed.current === visit) return;
    closed.current = visit;
    navigate(-1);
  };

  const remove = async (target: AdminRecord) => {
    const { noun } = AREA[target.area];
    if (!window.confirm(`${noun} von „${target.title || 'Ohne Namen'}“ dauerhaft löschen? Das Löschen wird protokolliert.`)) return;
    // Was nachrückt, auch wenn der Eintrag nach dem Abschließen schon nicht mehr in der Liste stand.
    const rest = list.filter((item) => recordKey(item) !== recordKey(target));
    const next = rest[Math.min(place.current, rest.length - 1)] ?? null;
    const addressNow = () => readView(window.location.hash);
    const before = addressNow().open?.id;
    setLeaving(target);
    // Wer inzwischen selbst weitergeklickt hat, bleibt dort. Die Adresse weiß es einen Moment früher als die Seite.
    if (!(await store.remove(target)) || latestKey.current !== recordKey(target) || addressNow().open?.id !== before) return;
    if (!wide) return closeRecord();
    // War er nur ein Treffer der Suche, steht in der Adresse noch der Eintrag davor. Der bleibt.
    const hash = viewHash({ ...addressNow(), ...(before === target.id && { open: null }) });
    presetWithAddress({ base: hash, open: next && idOf(next) });
    navigate({ search: visit.search, hash }, { replace: true });
  };

  const signOutHere = async () => {
    if (pending && !window.confirm('Eine Änderung ist noch nicht gespeichert und geht verloren. Trotzdem abmelden?')) return;
    noWarningUntil.current = Infinity;
    try {
      await signOut(auth);
    } catch (error) {
      noWarningUntil.current = 0;
      console.error('Logout error:', error);
    }
  };

  const filterLink = (all: boolean, label: string, count: number) => {
    const { to, apply } = filter({ all });
    return (
      <Link
        to={to}
        replace
        onClick={(event) => inThisTab(event) && apply()}
        aria-current={view.all === all || undefined}
        className={cn(
          // Platz für zwei Ziffern, am Rechner für drei: Wenn die Zahlen kommen oder sich ändern, rückt daneben nichts.
          'flex min-h-11 items-center justify-center rounded-md font-semibold text-navy transition-colors',
          all ? 'min-w-18 lg:min-w-25' : 'min-w-20 lg:min-w-25',
          view.all === all ? 'border border-accent bg-accent/8 px-[calc(0.5rem-1px)]' : 'px-2 hover:bg-paper',
        )}
      >
        {`${label} ${counted(count)}`.trim()}
      </Link>
    );
  };

  /** So öffnet sich ein Eintrag, aus der Liste wie aus einer Meldung. */
  const opening = (item: AdminRecord, filters: Partial<View> = {}, alongWith?: () => void) => ({
    to: addressOf({ ...filters, open: idOf(item) }),
    // Nebeneinander führt „Zurück“ zum Eintrag davor, etwa zu einem versehentlich abgeschlossenen; am Handy zur Liste.
    // Derselbe noch einmal ist kein neuer Schritt.
    replace: recordKey(item) === openKey || (!wide && view.open !== null),
    state: { opened: true, fromList: !opened } satisfies Visit,
    onClick: (event: MouseEvent) => {
      if (!inThisTab(event)) return;
      if (isAhead()) return event.preventDefault();
      // Was von selbst offen war, steht noch nicht in der Adresse. Auch dorthin soll „Zurück“ führen.
      if (opened && !view.open && openKey !== recordKey(item)) {
        navigate(addressOf({ open: opened }), { replace: true, state: { opened: true, fromList: false } satisfies Visit });
      }
      alongWith?.();
      presetWithAddress(null);
    },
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
            save={saves[recordKey(item)]}
            now={now}
          />
        ))}
      </ul>
    );

  /** Änderungen, die nicht ankamen, während schon ein anderer Eintrag offen war. */
  const failed = Object.values(saves).filter(
    (item): item is Save => (item?.state === 'failed' || item?.state === 'deleteFailed') && recordKey(item.record) !== openKey,
  );

  const disconnected = !online && AREAS.some((area) => feeds[area].state === 'ready');
  const onTop = !wide && opened !== null;
  const things = view.area ? AREA[view.area].name : 'Anfragen';
  const offline = inState('offline');
  let notice = '';
  if (!settled) notice = `${things} werden geladen …`;
  else if (offline.length > 0) notice = `Keine Internetverbindung. Die ${namesOf(offline)} erscheinen, sobald die Verbindung steht.`;
  else if (list.length === 0 && inState('ready').length > 0)
    notice = searching ? (otherHits > 0 || more.length > 0 ? 'Hier nichts gefunden.' : 'Nichts gefunden.') : inArea.length > 0 ? `Keine offenen ${things}.` : `Noch keine ${things}.`;
  const amount = `${counted(list.length)} ${searching ? 'Treffer' : list.length !== 1 ? things : view.area ? AREA[view.area].kind : 'Anfrage'}`;

  const content = (
    <>
      {/* Immer da, nur der Inhalt wechselt: So lesen Vorleseprogramme ihn vor. Mit Einträgen darunter reicht für Sehende die Liste. */}
      <div role="status">
        <p className={notice ? NOTE : 'sr-only'}>{notice || (list.length > 0 && amount)}</p>
        {settled && otherHits > 0 && (
          <p className={cn(NOTE, 'border-b py-1.5')}>
            <button type="button" onClick={searchEverywhere} className="inline-link min-h-11">
              {`${otherHits} ${list.length === 0 ? '' : otherHits === 1 ? 'weiteren ' : 'weitere '}Treffer in allen Anfragen zeigen`}
            </button>
          </p>
        )}
      </div>
      {inState('error').length > 0 && (
        <div role="alert" className={cn(NOTE, 'border-b')}>
          <p className="font-semibold text-danger">Die {namesOf(inState('error'))} konnten nicht geladen werden.</p>
          <Button variant="outline" onClick={() => store.reload(inState('error'))} className="mt-3">
            Erneut laden
          </Button>
        </div>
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
    // Handy im Querformat: Die Kameraaussparung verdeckt keinen Text (wie container-page in index.css).
    <div className="flex flex-col bg-white sm:max-lg:pl-[max(0px,calc(env(safe-area-inset-left)-2rem))] sm:max-lg:pr-[max(0px,calc(env(safe-area-inset-right)-2rem))] lg:h-dvh print:block print:h-auto" onClickCapture={ignoreDoubleTap}>
      <SEO title={`${fresh && `(${fresh}) `}Anfragen | AHAD Cleaning`} description="Anfragen und Bewerbungen, nur für freigeschaltete Konten." noindex />

      {/* Am Handy zwei Zeilen: Titel und Export, darunter Konto und Abmelden. */}
      <header className={cn('flex flex-wrap items-center gap-x-6 border-b border-line px-gutter py-1.5 sm:flex-nowrap sm:px-gutter-sm lg:px-5 lg:py-3', opened && !denied && 'max-lg:hidden')}>
        <div className="flex w-full min-w-0 flex-wrap items-center justify-between gap-x-4">
          {/* Auf sehr schmalen Bildschirmen eine eigene Zeile: Sonst rückte alles nach unten, sobald „4 neu“ erscheint. */}
          <div className="flex min-h-11 items-center gap-3 whitespace-nowrap max-[22rem]:w-full">
            <h1 className="text-xl font-bold text-navy">Anfragen</h1>
            {fresh && (
              // Führt zum jüngsten, den noch niemand bearbeitet hat, auch wenn er weit unten steht.
              <Link
                {...opening(newOnes[0], { area: address.area === newOnes[0].area ? address.area : null }, () => {
                  setSearch('');
                  setEverywhere(false);
                })}
                className="inline-link inline-flex min-h-11 items-center text-body-sm"
              >
                {fresh} neu
              </Link>
            )}
          </div>
          {!denied && <ExportMenu feeds={feeds} />}
        </div>
        <div className="flex min-w-0 items-center justify-between gap-x-6 max-sm:w-full sm:shrink-0">
          <span className="truncate text-body-sm text-slate sm:max-w-60" title={user.email ?? undefined}>
            <span className="sr-only">Angemeldet als </span>
            {user.email}
          </span>
          <button type="button" onClick={() => void signOutHere()} className="min-h-11 text-body-sm font-semibold text-slate transition-colors hover:text-navy">
            Abmelden
          </button>
        </div>
      </header>

      {/* Am unteren Rand: Kommt eine Meldung dazu, verrutscht darüber nichts. Nur wo unten schon „Anrufen“ steht, kommt sie nach oben. */}
      <div className={cn('sticky z-10 bg-white print:hidden', onTop ? 'top-0' : 'order-last bottom-0', !onTop && (disconnected || failed.length > 0) && 'pb-[env(safe-area-inset-bottom)]')}>
        <p role="status" className={cn(PROBLEM, 'not-empty:py-2.5', onTop ? 'not-empty:border-b' : 'not-empty:border-t')}>
          {disconnected && 'Keine Internetverbindung'}
        </p>
        <div role="alert">
          {failed.map(({ state: problem, record: item }) => (
            <p key={recordKey(item)} className={cn(PROBLEM, 'flex items-center gap-4 py-1', onTop ? 'border-b' : 'border-t')}>
              {`${item.title || 'Ohne Namen'}: ${problem === 'failed' ? 'Status nicht gespeichert.' : 'Nicht gelöscht.'}`}
              <Link {...opening(item)} className="inline-link inline-flex min-h-11 items-center">
                Öffnen
              </Link>
            </p>
          ))}
        </div>
      </div>

      {denied ? (
        <div role="alert" className="px-gutter py-10 sm:px-gutter-sm lg:px-5">
          <p className="font-semibold text-danger">Dieses Konto ({user.email}) hat keinen Zugriff auf die Anfragen.</p>
          <Button variant="outline" className="mt-4" onClick={() => void signOutHere()}>
            Mit anderem Konto anmelden
          </Button>
        </div>
      ) : (
        <div className="flex-1 lg:grid lg:min-h-0 lg:grid-cols-[27rem_minmax(0,1fr)] print:block">
          <section aria-label="Liste der Anfragen" className={cn('lg:flex lg:min-h-0 lg:flex-col lg:border-e lg:border-line', opened && 'max-lg:hidden print:hidden')}>
            <div className="flex flex-wrap items-center gap-2 border-b border-line px-gutter py-3 sm:gap-x-4 sm:px-gutter-sm lg:gap-x-2 lg:px-5 print:hidden">
              {filterLink(false, 'Offen', inArea.filter((item) => !isClosed(item.status)).length)}
              {filterLink(true, 'Alle', inArea.length)}
              {/* Bleibt immer in dieser Zeile, notfalls gekürzt: Beim Wechseln der Art verschiebt sich nichts. */}
              <div className="min-w-0 flex-1 basis-28">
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
                  className="h-11 text-ellipsis ps-2 pe-7"
                >
                  <option value="">Alle Arten</option>
                  {AREAS.map((area) => (
                    <option key={area} value={area}>
                      {AREA[area].name}
                    </option>
                  ))}
                </Select>
              </div>
              <div className="flex grow-[2] basis-64 items-center gap-2">
                <label htmlFor="suchen" className="text-body-sm text-slate">
                  Suchen
                </label>
                <input
                  id="suchen"
                  type="search"
                  autoComplete="off"
                  spellCheck={false}
                  value={search}
                  onChange={(event) => searchFor(event.target.value)}
                  // Am Handy schließt die Suchtaste die Tastatur: Darunter liegen die Treffer.
                  onKeyDown={(event) => event.key === 'Enter' && !wide && event.currentTarget.blur()}
                  className={cn(controlClasses, 'h-11 min-w-0')}
                />
              </div>
            </div>
            {/* relative: Sonst zählt unsichtbarer Text darin zur Höhe der ganzen Seite. */}
            <div
              id={LIST_ID}
              tabIndex={-1}
              {...inList}
              className="focus-visible:-outline-offset-2 lg:relative lg:min-h-0 lg:flex-1 lg:overflow-y-auto"
            >
              {content}
            </div>
          </section>

          {/* key: Jeder Eintrag beginnt oben, auch wenn der vorige weit gescrollt war. tabIndex: Nach einem Klick in den Text scrollt auch die Tastatur. */}
          <section
            key={openKey}
            ref={pane}
            tabIndex={-1}
            {...inRecord}
            aria-label="Ausgewählte Anfrage"
            className={cn('outline-none lg:relative lg:min-h-0 lg:overflow-y-auto print:overflow-visible', !opened && 'max-lg:hidden')}
          >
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
                      Zurück zur Liste
                    </button>
                  </div>
                )}
                {/* Immer da, damit Vorleseprogramme mitbekommen, wenn der Eintrag kommt oder verschwindet. */}
                <p role="status" className={record ? 'sr-only' : 'px-gutter py-8 text-slate sm:px-gutter-sm lg:px-10'}>
                  {!record && WATCH_TEXT[watched?.state ?? 'loading']}
                </p>
                {record && (
                  <RecordDetail
                    record={record}
                    wide={wide}
                    now={now}
                    save={save}
                    titleRef={title}
                    onStatus={(status) => void store.setStatus(record, status)}
                    onDelete={() => void remove(record)}
                  />
                )}
              </>
            )}
          </section>
        </div>
      )}
    </div>
  );
}
