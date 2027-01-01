/// <reference lib="dom" />

/**
 * Ersatz für src/firebase.ts in den Browsertests des internen Bereichs. Kennt nur, was die
 * Verwaltung benutzt, und hält sich an die Reihenfolge des echten SDK: Eine eigene Änderung
 * steht sofort in den Listen, erst danach antwortet der Server. Lehnt er ab, kommt zuerst der
 * Fehler und dann die Liste mit dem alten Stand.
 *
 * Der Test legt vor dem Laden fest, was in der Datenbank steht: window.__admin = { data, mode }.
 */

type Data = Record<string, unknown>;
type Mode = 'ready' | 'signedOut' | 'loading' | 'offline' | 'denied' | 'error';
interface Setup {
  data: Record<string, Record<string, Data>>;
  mode?: Mode;
  /** Arten, die einzeln ausfallen, z. B. { leads: 'error' }. */
  modes?: Record<string, Mode>;
  /** Der Server lehnt Änderungen ab. */
  rejectWrites?: boolean;
  /** So lange braucht der Server für eine Änderung. */
  writeDelay?: number;
  /** Liegt schon im Zwischenspeicher, z. B. ['leads/c1']: Das melden die Listen sofort, erst danach antwortet der Server. */
  cached?: string[];
  /** So lange braucht der Server für die erste Antwort. */
  readDelay?: number;
  /** Das Konto ist freigeschaltet, aber seine Adresse noch nicht bestätigt. */
  unconfirmed?: boolean;
  /** Der Link in der Bestätigungs-Mail wurde geöffnet. */
  linkOpened?: boolean;
  /** So lehnt Firebase den Versand der Bestätigungs-Mail ab, z. B. 'auth/too-many-requests'. */
  mailError?: string;
  /** Alles, was geschrieben wurde. */
  writes: { type: 'set' | 'delete'; path: string; data?: Data }[];
  /** Verschickte Bestätigungs-Mails. */
  mails?: { to: string; url: string; language?: string }[];
}

const setup = (): Setup => {
  const target = window as unknown as { __admin?: Partial<Setup> };
  target.__admin ??= {};
  target.__admin.data ??= {};
  target.__admin.writes ??= [];
  return target.__admin as Setup;
};

export class Timestamp {
  constructor(private readonly ms: number) {}
  toMillis() {
    return this.ms;
  }
  toDate() {
    return new Date(this.ms);
  }
  /** Wie im echten SDK: Zeitpunkte lassen sich mit < und > vergleichen. */
  valueOf() {
    return this.ms;
  }
  static fromDate(date: Date) {
    return new Timestamp(date.getTime());
  }
}

/** Tests übergeben Zeitpunkte als { $time: '2026-12-30T08:55:00+01:00' }. */
const revive = (data: Data): Data =>
  Object.fromEntries(
    Object.entries(data).map(([key, value]) => [
      key,
      value && typeof value === 'object' && '$time' in value ? new Timestamp(Date.parse(String(value.$time))) : value,
    ]),
  );
const created = (data: Data) => {
  const time = revive(data).createdAt;
  return time instanceof Timestamp ? time.toMillis() : 0;
};

interface Ref {
  collection: string;
  id: string;
}
interface Query {
  collection: string;
  limit: number;
  after: Ref | null;
}
const docSnapshot = (collection: string, id: string, data: Data | undefined, fromCache = false) => ({
  id,
  ref: { collection, id },
  exists: () => data !== undefined,
  data: () => (data ? revive(data) : undefined),
  get: (field: string) => data && revive(data)[field],
  metadata: { fromCache, hasPendingWrites: false },
});
type DocSnapshot = ReturnType<typeof docSnapshot>;
export type QueryDocumentSnapshot = DocSnapshot;

export const auth: { languageCode?: string } = {};
export const db = {};
export const googleProvider = {};
export interface FirebaseUser {
  uid: string;
  email: string;
  emailVerified: boolean;
  reload(): Promise<void>;
  getIdToken(forceRefresh?: boolean): Promise<string>;
  getIdTokenResult(): Promise<{ claims: { email_verified: boolean } }>;
}

export const collection = (_db: unknown, name: string): Query => ({ collection: name, limit: Infinity, after: null });
export const orderBy = () => (query: Query) => query;
export const limit = (count: number) => (query: Query) => ({ ...query, limit: count });
export const startAfter = (snapshot: DocSnapshot) => (query: Query) => ({ ...query, after: snapshot.ref });
export const query = (base: Query, ...parts: ((query: Query) => Query)[]) => parts.reduce((result, part) => part(result), base);
export const doc = (parent: Query | object, collectionName?: string, id?: string): Ref =>
  'collection' in parent ? { collection: parent.collection, id: `neu-${Math.random().toString(36).slice(2)}` } : { collection: collectionName!, id: id! };
export const serverTimestamp = () => Timestamp.fromDate(new Date());

const listeners = new Set<() => void>();
const emit = () => listeners.forEach((listener) => listener());

function read({ collection: name, limit: count, after }: Query): DocSnapshot[] {
  const sorted = Object.entries(setup().data[name] ?? {}).sort(([, a], [, b]) => created(b) - created(a));
  // Der Startpunkt gilt auch dann noch, wenn das Dokument selbst inzwischen gelöscht ist.
  const start = after ? cursors.get(`${after.collection}/${after.id}`)! : Infinity;
  return sorted
    .filter(([id, data]) => created(data) < start || (created(data) === start && id !== after?.id))
    .slice(0, count)
    .map(([id, data]) => docSnapshot(name, id, data));
}
const cursors = new Map<string, number>();

export function onSnapshot(target: Query | Ref, ...rest: unknown[]) {
  const [next, fail] = rest.filter((item) => typeof item === 'function') as [(snapshot: unknown) => void, (error: unknown) => void];
  const mode = tokenConfirmed() ? (setup().modes?.[target.collection] ?? setup().mode ?? 'ready') : 'denied';
  if (mode === 'loading') return () => {};
  if (mode === 'denied' || mode === 'error') {
    const code = mode === 'denied' ? 'permission-denied' : 'unavailable';
    const timer = setTimeout(() => fail(Object.assign(new Error(code), { code })), 0);
    return () => clearTimeout(timer);
  }

  const show = (fromCache: boolean, known: (path: string) => boolean = () => true) => {
    if ('id' in target) {
      const data = known(`${target.collection}/${target.id}`) ? setup().data[target.collection]?.[target.id] : undefined;
      return next(docSnapshot(target.collection, target.id, data, fromCache));
    }
    const docs = read(target).filter((item) => known(`${target.collection}/${item.id}`));
    docs.forEach((item) => cursors.set(`${target.collection}/${item.id}`, created(setup().data[target.collection][item.id])));
    next({ docs, size: docs.length, empty: docs.length === 0, metadata: { fromCache, hasPendingWrites: false } });
  };
  // Ohne Verbindung kennt das SDK nur, was im Zwischenspeicher liegt.
  const inCache = (path: string) => setup().cached?.includes(path) ?? false;
  if (mode === 'offline') {
    const timer = setTimeout(() => show(true, inCache), 0);
    return () => clearTimeout(timer);
  }
  const listener = () => show(false);
  const early = setup().cached?.some((path) => path.startsWith(`${target.collection}/`)) ? setTimeout(() => show(true, inCache), 0) : undefined;
  const timer = setTimeout(() => {
    listeners.add(listener);
    listener();
  }, setup().readDelay ?? 0);
  return () => {
    clearTimeout(early);
    clearTimeout(timer);
    listeners.delete(listener);
  };
}

/** Sofort in die Listen, dann die Antwort des Servers abwarten. */
async function write(apply: () => void) {
  const { data, rejectWrites, writeDelay = 0 } = setup();
  const previous = structuredClone(data);
  apply();
  emit();
  await new Promise((resolve) => setTimeout(resolve, writeDelay));
  if (!rejectWrites) return;
  setTimeout(() => {
    setup().data = previous;
    emit();
  }, 0);
  throw Object.assign(new Error('permission-denied'), { code: 'permission-denied' });
}
const plain = (data: Data): Data =>
  Object.fromEntries(Object.entries(data).map(([key, value]) => [key, value instanceof Timestamp ? { $time: value.toDate().toISOString() } : value]));

/** Ohne „merge“ ersetzt Firestore den ganzen Datensatz. */
export const setDoc = (ref: Ref, data: Data, options: { merge?: boolean } = {}) =>
  write(() => {
    const target = setup();
    const records = (target.data[ref.collection] ??= {});
    records[ref.id] = { ...(options.merge && records[ref.id]), ...plain(data) };
    target.writes.push({ type: 'set', path: `${ref.collection}/${ref.id}`, data: plain(data) });
  });

export function writeBatch() {
  const steps: (() => void)[] = [];
  return {
    delete: (ref: Ref) =>
      steps.push(() => {
        delete setup().data[ref.collection]?.[ref.id];
        setup().writes.push({ type: 'delete', path: `${ref.collection}/${ref.id}` });
      }),
    set: (ref: Ref, data: Data) =>
      steps.push(() => setup().writes.push({ type: 'set', path: `${ref.collection}/${ref.id}`, data: plain(data) })),
    commit: () => write(() => steps.forEach((step) => step())),
  };
}

/**
 * Wie im echten SDK zählt für die Datenbank, was im Anmelde-Token steht. Dort kommt eine Bestätigung
 * erst mit dem nächsten Token an, auch wenn das Konto selbst schon als bestätigt gilt.
 */
const TOKEN = 'token-bestaetigt';
const tokenConfirmed = () => !setup().unconfirmed || sessionStorage.getItem(TOKEN) !== null;
const user: FirebaseUser = {
  uid: 'test',
  email: 'verwaltung@example.com',
  emailVerified: tokenConfirmed(),
  reload: async () => {
    user.emailVerified = tokenConfirmed() || Boolean(setup().linkOpened);
  },
  getIdToken: async () => {
    if (user.emailVerified) sessionStorage.setItem(TOKEN, 'ja');
    return 'token';
  },
  getIdTokenResult: async () => ({ claims: { email_verified: tokenConfirmed() } }),
};
export async function sendEmailVerification(_user: FirebaseUser, { url }: { url: string }) {
  const code = setup().mailError;
  if (code) throw Object.assign(new Error(code), { code });
  setup().mails = [...(setup().mails ?? []), { to: user.email, url, language: auth.languageCode }];
}
/** Die Anmeldung übersteht wie im echten SDK ein Neuladen, die Abmeldung auch. */
const SIGNED_OUT = 'abgemeldet';
const currentUser = () => (setup().mode === 'signedOut' || sessionStorage.getItem(SIGNED_OUT) ? null : user);
const signInListeners = new Set<(value: FirebaseUser | null) => void>();
export function onAuthStateChanged(_auth: unknown, listener: (value: FirebaseUser | null) => void) {
  signInListeners.add(listener);
  setTimeout(() => listener(currentUser()), 0);
  return () => signInListeners.delete(listener);
}
export async function signInWithPopup() {
  setup().mode = 'ready';
  sessionStorage.removeItem(SIGNED_OUT);
  signInListeners.forEach((listener) => listener(user));
}
export async function signOut() {
  sessionStorage.setItem(SIGNED_OUT, 'ja');
  signInListeners.forEach((listener) => listener(null));
}

/** Ein Eingang oder eine Änderung von außen, während die Seite offen ist. */
(window as unknown as { __change: (collection: string, id: string, data: Data | null) => void }).__change = (name, id, data) => {
  const records = (setup().data[name] ??= {});
  if (data) records[id] = { ...records[id], ...data };
  else delete records[id];
  emit();
};
