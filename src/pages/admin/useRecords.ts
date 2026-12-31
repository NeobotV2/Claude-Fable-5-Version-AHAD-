import { useEffect, useRef, useState } from 'react';
import { collection, db, doc, serverTimestamp, setDoc, Timestamp, writeBatch, type FirebaseUser } from '@/firebase';
import type { View } from './address';
import { openFeed, watchRecord, type Feed, type Watched } from './feed';
import { AREA, isClosed, recordKey, type AdminRecord, type Area } from './records';

/** Zustand der letzten Änderung an einem Eintrag. */
export type SaveState = 'saving' | 'saved' | 'failed' | 'deleting' | 'deleteFailed';
export interface Save {
  state: SaveState;
  record: AdminRecord;
}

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

  const mark = (record: AdminRecord, state: SaveState | undefined) =>
    setSaves((current) => ({ ...current, [recordKey(record)]: state && { state, record } }));
  /** Laufende Nummer der letzten Änderung je Eintrag: Nur ihr Ergebnis zählt. */
  const latestSave = useRef<Record<string, number>>({});

  const setStatus = async (record: AdminRecord, status: string) => {
    const { area, id } = record;
    if (!AREA[area].statuses.some(([value]) => value === status)) return;
    const key = recordKey(record);
    const retentionDays = isClosed(status) ? (area === 'jobs' ? 180 : 90) : 365;
    const save = (latestSave.current[key] ?? 0) + 1;
    latestSave.current[key] = save;
    const finish = (state: SaveState | undefined) => latestSave.current[key] === save && mark(record, state);
    mark(record, 'saving');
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
      finish('saved');
      // Bestätigung nur kurz: Stünde sie dauerhaft da, sagte sie bald nichts mehr.
      window.setTimeout(() => finish(undefined), 5000);
    } catch (error) {
      console.error(`Error updating status in ${AREA[area].collection}:`, error);
      finish('failed');
    }
  };

  /** Löschen mit Eintrag im Protokoll. Meldet, ob es geklappt hat. */
  const remove = async (record: AdminRecord): Promise<boolean> => {
    const { area, id } = record;
    mark(record, 'deleting');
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
      return true;
    } catch (error) {
      console.error('Admin deletion failed', error);
      mark(record, 'deleteFailed');
      return false;
    }
  };

  return {
    feeds: { offers: kinds.offers.feed, contacts: kinds.contacts.feed, jobs: kinds.jobs.feed },
    watched: watched?.key === openKey ? watched : null,
    saves,
    setStatus,
    remove,
    loadOlder: (areas: readonly Area[]) => areas.forEach((area) => kinds[area].loadOlder()),
    reload: (areas: readonly Area[]) => {
      areas.forEach((area) => kinds[area].reload());
      setAttempt((count) => count + 1);
    },
  };
}
