import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Download } from 'lucide-react';
import {
  auth,
  collection,
  db,
  doc,
  googleProvider,
  limit,
  onAuthStateChanged,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  signInWithPopup,
  signOut,
  Timestamp,
  writeBatch,
  type FirebaseUser,
} from '@/firebase';
import Logo from '@/components/Logo';
import SEO from '@/components/SEO';
import { Button } from '@/components/ui/Button';
import { buildSemicolonCsv } from '@/lib/csv';
import { cn } from '@/lib/utils';
import RecordItem, { type SaveState } from './admin/RecordItem';
import { AREA, AREAS, CSV_COLUMNS, isClosed, recordElementId, toRecord, type AdminRecord, type Area } from './admin/records';

/** Mehr gibt die Regel boundedAdminList in firestore.rules je Abfrage nicht frei. */
const PAGE_LIMIT = 100;

type ListState = { status: 'loading' } | { status: 'offline' } | { status: 'error'; denied: boolean } | { status: 'ready'; items: AdminRecord[] };
type Lists = Record<Area, ListState>;
const LIST_ID = 'eingaenge';
const LOADING: Lists = { offers: { status: 'loading' }, contacts: { status: 'loading' }, jobs: { status: 'loading' } };

const errorCode = (error: unknown) => (error && typeof error === 'object' && 'code' in error ? String(error.code) : '');

/** CSV mit Semikolon und BOM: öffnet mit richtigen Umlauten in deutschem Excel. */
function downloadCsv(area: Area, items: readonly AdminRecord[]) {
  const csv = buildSemicolonCsv(CSV_COLUMNS[area], items.map((item) => item.csv));
  const url = URL.createObjectURL(new Blob(['\ufeff' + csv], { type: 'text/csv;charset=utf-8' }));
  const link = document.createElement('a');
  link.href = url;
  link.download = `${AREA[area].hash.slice(1)}-${new Date().toISOString().slice(0, 10)}.csv`;
  link.click();
  URL.revokeObjectURL(url);
}

export default function Admin() {
  const [user, setUser] = useState<FirebaseUser | null>(null);
  const [checkingAccount, setCheckingAccount] = useState(true);

  useEffect(
    // Zugriffsschutz liegt bewusst NICHT im Client: Welche Konten lesen dürfen,
    // entscheiden allein die Firestore-Sicherheitsregeln (siehe firestore.rules).
    () =>
      onAuthStateChanged(auth, (firebaseUser) => {
        setUser(firebaseUser);
        setCheckingAccount(false);
      }),
    [],
  );

  if (checkingAccount) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-white">
        {/* Auch der Ladezweig braucht SEO: Er ist es, der beim Vorrendern
            ausgeliefert wird — ohne ihn bleibt der Seitentitel leer. */}
        <SEO title="Admin | AHAD Cleaning" description="Geschützter Verwaltungsbereich von AHAD Cleaning." noindex />
        <p role="status" className="text-slate">
          Anmeldung wird geprüft …
        </p>
      </div>
    );
  }

  // Je Konto ein eigener Eingang: Nach dem Abmelden bleiben keine Daten im Speicher der Seite.
  return user ? <Inbox key={user.uid} user={user} /> : <Login />;
}

function Login() {
  const [state, setState] = useState<{ pending: boolean; error: string }>({ pending: false, error: '' });

  const handleLogin = async () => {
    if (state.pending) return;
    setState({ pending: true, error: '' });
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (error) {
      console.error('Login error:', error);
      const code = errorCode(error);
      setState({
        pending: false,
        error:
          code === 'auth/popup-closed-by-user' || code === 'auth/cancelled-popup-request'
            ? 'Anmeldung abgebrochen.'
            : code === 'auth/popup-blocked'
              ? 'Der Browser hat das Anmeldefenster blockiert. Bitte Pop-ups für diese Seite erlauben und erneut anmelden.'
              : 'Anmeldung fehlgeschlagen. Bitte Verbindung prüfen und erneut versuchen.',
      });
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-paper p-4">
      <SEO title="Admin Login | AHAD Cleaning" description="Admin Bereich für AHAD Cleaning." noindex />
      <div className="w-full max-w-sm border border-line bg-white p-8">
        <Logo size={34} />
        <h1 className="mt-8 text-2xl font-bold text-navy">Anfragen und Bewerbungen</h1>
        <p className="mt-2 mb-6 text-slate">Nur für freigeschaltete Google-Konten.</p>
        <Button size="lg" onClick={handleLogin} aria-disabled={state.pending} className="w-full">
          {state.pending ? 'Anmeldung läuft …' : 'Mit Google anmelden'}
        </Button>
        {state.error && (
          <p role="alert" className="mt-4 text-body-sm font-medium text-danger">
            {state.error}
          </p>
        )}
      </div>
    </div>
  );
}

function Inbox({ user }: { user: FirebaseUser }) {
  const { hash } = useLocation();
  const area = AREAS.find((key) => AREA[key].hash === hash) ?? 'offers';
  const [lists, setLists] = useState<Lists>(LOADING);
  const [saves, setSaves] = useState<Record<string, SaveState | undefined>>({});
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    setLists(LOADING);
    const set = (key: Area, state: ListState) => setLists((current) => ({ ...current, [key]: state }));
    const unsubscribe = AREAS.map((key) =>
      onSnapshot(
        query(collection(db, AREA[key].collection), orderBy('createdAt', 'desc'), limit(PAGE_LIMIT)),
        // Sonst meldet Firestore bei einem leeren Bereich nie, dass die Verbindung wieder steht.
        { includeMetadataChanges: true },
        (snapshot) =>
          set(
            key,
            // Ohne Verbindung meldet Firestore nach einigen Sekunden eine leere Liste aus dem
            // Zwischenspeicher. Das heißt nicht „keine Anfragen“; sobald die Verbindung steht,
            // folgt die richtige Liste von selbst.
            snapshot.empty && snapshot.metadata.fromCache
              ? { status: 'offline' }
              : { status: 'ready', items: snapshot.docs.map((entry) => toRecord(key, entry.id, entry.data())) },
          ),
        (error) => {
          console.error(`Admin listener failed: ${AREA[key].collection}`, error);
          // Danach liefert Firestore nichts mehr: Neu laden heißt neu anmelden (reloadKey).
          set(key, { status: 'error', denied: errorCode(error) === 'permission-denied' });
        },
      ),
    );
    return () => unsubscribe.forEach((stop) => stop());
  }, [reloadKey]);

  const markSave = (key: string, state: SaveState | undefined) => setSaves((current) => ({ ...current, [key]: state }));
  /** Laufende Nummer der letzten Änderung je Datensatz: Nur ihr Ergebnis zählt. */
  const latestSave = useRef<Record<string, number>>({});

  const updateStatus = async (record: AdminRecord, status: string) => {
    if (!AREA[area].statuses.some(([value]) => value === status)) return;
    const key = `${AREA[area].collection}/${record.id}`;
    const retentionDays = isClosed(status) ? (area === 'jobs' ? 180 : 90) : 365;
    const save = (latestSave.current[key] ?? 0) + 1;
    latestSave.current[key] = save;
    const finish = (state: SaveState | undefined) => latestSave.current[key] === save && markSave(key, state);
    markSave(key, 'saving');
    try {
      await setDoc(
        doc(db, AREA[area].collection, record.id),
        {
          status,
          updatedAt: serverTimestamp(),
          expiresAt: Timestamp.fromDate(new Date(Date.now() + retentionDays * 86_400_000)),
        },
        { merge: true },
      );
      finish('saved');
      // Bestätigung nur kurz: Stünde sie dauerhaft da, sagte sie bald nichts mehr.
      window.setTimeout(() => finish(undefined), 5000);
    } catch (error) {
      console.error(`Error updating status in ${AREA[area].collection}:`, error);
      finish('failed');
    }
  };

  const deleteRecord = async (record: AdminRecord) => {
    if (!window.confirm(`„${record.title || 'Datensatz'}“ dauerhaft löschen? Dieser Vorgang wird protokolliert.`)) return;
    const collectionName = AREA[area].collection;
    const key = `${collectionName}/${record.id}`;
    const items = lists[area].status === 'ready' ? lists[area].items : [];
    const index = items.findIndex((item) => item.id === record.id);
    const neighbour = items[index + 1] ?? items[index - 1];
    markSave(key, 'deleting');
    try {
      const batch = writeBatch(db);
      batch.delete(doc(db, collectionName, record.id));
      batch.set(doc(collection(db, 'admin_audit_logs')), {
        action: 'delete',
        collection: collectionName,
        recordId: record.id,
        actorUid: user.uid,
        actorEmail: user.email ?? '',
        createdAt: serverTimestamp(),
      });
      await batch.commit();
      markSave(key, undefined);
      // Mit dem Eintrag ist auch der Knopf weg. Ohne neues Ziel finge die Tastatur wieder oben auf der Seite an.
      const active = document.activeElement;
      if (!active || active === document.body || document.getElementById(recordElementId(record.id))?.contains(active)) {
        document.getElementById(neighbour ? recordElementId(neighbour.id) : LIST_ID)?.focus({ preventScroll: true });
      }
    } catch (error) {
      console.error('Admin deletion failed', error);
      markSave(key, 'deleteFailed');
    }
  };

  const handleLogout = () => signOut(auth).catch((error) => console.error('Logout error:', error));

  const list = lists[area];
  const name = AREA[area].name;

  let content: ReactNode;
  if (list.status === 'loading') {
    content = (
      <p role="status" className="py-10 text-slate">
        {name} werden geladen …
      </p>
    );
  } else if (list.status === 'offline') {
    content = (
      <p role="status" className="py-10 text-slate">
        Keine Internetverbindung. Die {name} erscheinen, sobald die Verbindung steht.
      </p>
    );
  } else if (list.status === 'error') {
    content = (
      <div role="alert" className="py-10">
        <p className="font-semibold text-danger">
          {list.denied ? `Dieses Konto (${user.email}) hat keinen Zugriff auf die Anfragen.` : `Die ${name} konnten nicht geladen werden.`}
        </p>
        <Button variant="outline" className="mt-4" onClick={list.denied ? handleLogout : () => setReloadKey((key) => key + 1)}>
          {list.denied ? 'Mit anderem Konto anmelden' : 'Erneut laden'}
        </Button>
      </div>
    );
  } else if (list.items.length === 0) {
    content = <p className="py-10 text-slate">Noch keine {name} eingegangen.</p>;
  } else {
    content = (
      <>
        {list.items.map((record) => (
          <RecordItem
            key={record.id}
            area={area}
            record={record}
            save={saves[`${AREA[area].collection}/${record.id}`]}
            onStatus={(status) => updateStatus(record, status)}
            onDelete={() => deleteRecord(record)}
          />
        ))}
        {list.items.length === PAGE_LIMIT && (
          <p className="border-t border-line py-6 text-body-sm text-slate">Ältere als die {PAGE_LIMIT} neuesten Einträge werden nicht angezeigt.</p>
        )}
      </>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <SEO title="Admin Dashboard | AHAD Cleaning" description="Verwaltung von Bewerbungen und Angeboten." noindex />

      <header className="border-b border-line">
        <div className="container-page flex min-h-16 flex-wrap items-center justify-between gap-x-6">
          <Logo size={32} />
          <p className="flex min-w-0 flex-1 items-center justify-end gap-x-4 text-body-sm text-slate">
            <span className="truncate" title={user.email ?? undefined}>
              <span className="sr-only sm:not-sr-only">Angemeldet als </span>
              {user.email}
            </span>
            <button type="button" onClick={handleLogout} className="inline-link min-h-11">
              Abmelden
            </button>
          </p>
        </div>
      </header>

      <div className="container-page pt-6 pb-section">
        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
          <h1 className="text-2xl font-bold text-navy">Anfragen und Bewerbungen</h1>
          {/* Immer da, sonst springen Bereiche und Liste, sobald die Einträge eintreffen. */}
          <Button
            variant="outline"
            disabled={list.status !== 'ready' || list.items.length === 0}
            onClick={() => list.status === 'ready' && downloadCsv(area, list.items)}
          >
            <Download size={17} aria-hidden="true" />
            {name} als CSV
          </Button>
        </div>

        <nav aria-label="Bereiche" className="mt-5 overflow-x-auto">
          <ul className="flex min-w-max gap-x-5 border-b border-line min-[360px]:gap-x-7 sm:gap-x-9">
            {AREAS.map((key) => {
              const state = lists[key];
              const fresh = state.status === 'ready' ? state.items.filter((item) => item.status === 'new').length : 0;
              return (
                <li key={key}>
                  <Link
                    to={AREA[key].hash}
                    replace
                    aria-current={key === area ? 'page' : undefined}
                    className={cn(
                      '-mb-px block border-b-2 pt-2 pb-2.5 font-semibold transition-colors',
                      key === area ? 'border-accent text-navy' : 'border-transparent text-slate hover:text-navy',
                    )}
                  >
                    {AREA[key].tab}
                    <span className={cn('block text-caption', fresh > 0 ? 'text-accent' : 'font-normal text-slate')}>
                      {state.status === 'ready' ? `${fresh} neu` : state.status === 'loading' ? 'lädt …' : 'nicht geladen'}
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Die erste Trennlinie wäre doppelt mit der Linie unter den Bereichen. */}
        <div id={LIST_ID} tabIndex={-1} className="[&>article:first-child]:border-t-0">
          {content}
        </div>
      </div>
    </div>
  );
}
