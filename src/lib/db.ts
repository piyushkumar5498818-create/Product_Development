import { openDB, type IDBPDatabase } from 'idb';
import type { LabReport } from '@/types/lab';

const DB_NAME = 'vitalslens-local-db';
const DB_VERSION = 1;
const STORE_NAME = 'reports';

let dbPromise: Promise<IDBPDatabase> | null = null;

function getDb() {
  if (typeof window === 'undefined') {
    throw new Error('IndexedDB is only available in the browser');
  }
  if (!dbPromise) {
    dbPromise = openDB(DB_NAME, DB_VERSION, {
      upgrade(db) {
        if (!db.objectStoreNames.contains(STORE_NAME)) {
          const store = db.createObjectStore(STORE_NAME, { keyPath: 'id' });
          store.createIndex('reportDate', 'reportDate');
          store.createIndex('labSource', 'labSource');
        }
      },
    });
  }
  return dbPromise;
}

export async function getAllReports(): Promise<LabReport[]> {
  const db = await getDb();
  const items = (await db.getAll(STORE_NAME)) as LabReport[];
  return items.sort((a, b) => b.reportDate.localeCompare(a.reportDate));
}

export async function saveReport(report: LabReport): Promise<void> {
  const db = await getDb();
  await db.put(STORE_NAME, report);
}

export async function saveManyReports(reports: LabReport[]): Promise<void> {
  const db = await getDb();
  const tx = db.transaction(STORE_NAME, 'readwrite');
  for (const report of reports) {
    await tx.store.put(report);
  }
  await tx.done;
}

export async function deleteReport(id: string): Promise<void> {
  const db = await getDb();
  await db.delete(STORE_NAME, id);
}

export async function clearAllReports(): Promise<void> {
  const db = await getDb();
  await db.clear(STORE_NAME);
}
