import { useCallback, useEffect, useRef, useState } from 'react';
import { collection, db, doc, serverTimestamp, setDoc, Timestamp, writeBatch, type FirebaseUser } from '@/firebase';
import type { View } from './address';
import { openFeed, watchRecord, type Feed, type Watched } from './feed';
import { AREA, isClosed, recordKey, type AdminRecord, type Area } from './records';

/** Zustand der letzten Änderung an einem Eintrag. */
export type SaveState = 'saving' | 'saved' | 'failed' | 'deleting' | 'deleted' | 'deleteFailed';
export const isDeletion = (state?: SaveState) => state === 'deleting' || state === 'deleted' || state === 'deleteFailed';
export interface Save {
  state: SaveState;
  record: AdminRecord;
  /** Noch keine Antwort. Ohne Verbindung meldet Firestore gar nichts, auch keinen Fehler: Die Änderung liegt dann nur in dieser Seite. */
  slow: boolean;
}
const SLOW_AFTER_MS = 8000;

const START: Feed = { state: 'loading', records: [], end: null, older: 'idle' };

function useFeed(area: Area) {
  const [feed, setFeed] = useState(START);
  const [attempt, setAttempt] = useState(0);
  const running = useRef<ReturnType<typeof openFeed> | null>(null);
  useEffect(() => {
    setFeed(START);
    const current = openFeed(area, setFeed);
    running.current = current;
    return current.close;
  }, [area, attempt]);
  return {
    feed,
    loadOlder: () => running.current?.loadOlder(),
    // Nach einem Fehler liefert Firestore nichts mehr: Neu laden heißt neu anmelden.
    reload: () => setAttempt((count) => count + 1),
  };
}

/** Alle Eingänge und der geöffnete, laufend aktuell, dazu Status ändern und Löschen. */
export function useRecords(user: FirebaseUser, open: View['open']) {
  const kinds = { offers: useFeed('offers'), contacts: useFeed('contacts'), jobs: useFeed('jobs') };
  const [watched, setWatched] = useState<(Watched & { key: string }) | null>(null);
  const [attempt, setAttempt] = useState(0);
  const [saves, setSaves] = useState<Record<string, Save | undefined>>({});

  const openKey = open && recordKey(open);
  const openArea = open?.area;
  const openId = open?.id;
  useEffect(() => {
    if (!openArea || !openId) return;
    const key = recordKey({ area: openArea, id: openId });
    return watchRecord(openArea, openId, (next) => setWatched({ key, ...next }));
  }, [openArea, openId, attempt]);

  /** Laufende Nummer der letzten Änderung je Eintrag: Nur ihr Ergebnis zählt, auch wenn ein früheres später kommt. */
  const latest = useRef<Record<string, number>>({});
  const begin = (record: AdminRecord, first: SaveState) => {
    const key = recordKey(record);
    const turn = (latest.current[key] ?? 0) + 1;
    latest.current[key] = turn;
    const mark = (state: SaveState | undefined, slow = false) => {
      if (latest.current[key] === turn) setSaves((current) => ({ ...current, [key]: state && { state, record, slow } }));
    };
    mark(first, !navigator.onLine);
    const timer = window.setTimeout(() => mark(first, true), SLOW_AFTER_MS);
    return (state: SaveState | undefined) => {
      window.clearTimeout(timer);
      mark(state);
    };
  };

  /** Eine Fehlermeldung, die am offenen Eintrag stand, ist gelesen und kommt nicht wieder. */
  const dismiss = useCallback(
    (key: string) =>
      setSaves((current) => (current[key]?.state === 'failed' || current[key]?.state === 'deleteFailed' ? { ...current, [key]: undefined } : current)),
    [],
  );

  const setStatus = async (record: AdminRecord, status: string) => {
    const { area, id } = record;
    if (!AREA[area].statuses.some(([value]) => value === status)) return;
    const retentionDays = isClosed(status) ? (area === 'jobs' ? 180 : 90) : 365;
    const mark = begin(record, 'saving');
    try {
      await setDoc(
        doc(db, AREA[area].collection, id),
        {
          status,
          updatedAt: serverTimestamp(),
          expiresAt: Timestamp.fromDate(new Date(Date.now() + retentionDays * 86_400_000)),
        },
        { merge: true },
      );
      mark('saved');
      // Bestätigung nur kurz: Stünde sie dauerhaft da, sagte sie bald nichts mehr.
      window.setTimeout(() => mark(undefined), 5000);
    } catch (error) {
      console.error(`Error updating status in ${AREA[area].collection}:`, error);
      mark('failed');
    }
  };

  /** Löschen mit Eintrag im Protokoll. Meldet, ob es geklappt hat. */
  const remove = async (record: AdminRecord): Promise<boolean> => {
    const { area, id } = record;
    const mark = begin(record, 'deleting');
    try {
      const batch = writeBatch(db);
      batch.delete(doc(db, AREA[area].collection, id));
      batch.set(doc(collection(db, 'admin_audit_logs')), {
        action: 'delete',
        collection: AREA[area].collection,
        recordId: id,
        actorUid: user.uid,
        actorEmail: user.email ?? '',
        createdAt: serverTimestamp(),
      });
      await batch.commit();
      mark('deleted');
      return true;
    } catch (error) {
      console.error('Admin deletion failed', error);
      mark('deleteFailed');
      return false;
    }
  };

  return {
    feeds: { offers: kinds.offers.feed, contacts: kinds.contacts.feed, jobs: kinds.jobs.feed },
    watched: watched?.key === openKey ? watched : null,
    saves,
    dismiss,
    setStatus,
    remove,
    loadOlder: (areas: readonly Area[]) => areas.forEach((area) => kinds[area].loadOlder()),
    reload: (areas: readonly Area[]) => {
      areas.forEach((area) => kinds[area].reload());
      setAttempt((count) => count + 1);
    },
  };
}
