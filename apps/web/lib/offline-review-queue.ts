const DB_NAME = "nihongo_bjt_reviews";
const DB_VERSION = 1;
const STORE = "pending";

export type QueuedReview = {
  clientMutationId: string;
  elapsedMs?: number;
  rating: "again" | "hard" | "good" | "easy";
  userFlashcardId: string;
  userId: string;
};

type Stored = QueuedReview & { enqueuedAt: number };

function openDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(DB_NAME, DB_VERSION);
    req.onerror = () => reject(req.error);
    req.onsuccess = () => resolve(req.result);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(STORE)) {
        db.createObjectStore(STORE, { autoIncrement: true });
      }
    };
  });
}

export async function enqueueReview(item: QueuedReview): Promise<void> {
  const db = await openDb();
  await new Promise<void>((resolve, reject) => {
    const tx = db.transaction(STORE, "readwrite");
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
    tx.objectStore(STORE).add({ ...item, enqueuedAt: Date.now() } satisfies Stored);
  });
  db.close();
}

async function forEachUserCursor(
  userId: string,
  mode: IDBTransactionMode,
  visit: (row: Stored, cursor: IDBCursorWithValue) => void
): Promise<void> {
  const db = await openDb();
  await new Promise<void>((resolve, reject) => {
    const tx = db.transaction(STORE, mode);
    const r = tx.objectStore(STORE).openCursor();
    r.onerror = () => reject(r.error);
    r.onsuccess = () => {
      const cursor = r.result;
      if (!cursor) {
        resolve();
        return;
      }
      const row = cursor.value as Stored;
      if (row.userId === userId) {
        visit(row, cursor);
      }
      cursor.continue();
    };
  });
  db.close();
}

function toQueuedReview(row: Stored): QueuedReview {
  return {
    clientMutationId: row.clientMutationId,
    elapsedMs: row.elapsedMs,
    rating: row.rating,
    userFlashcardId: row.userFlashcardId,
    userId: row.userId
  };
}

/** Removes and returns queued reviews for one learner only. */
export async function drainForUser(userId: string): Promise<QueuedReview[]> {
  const out: QueuedReview[] = [];
  await forEachUserCursor(userId, "readwrite", (row, cursor) => {
    out.push(toQueuedReview(row));
    cursor.delete();
  });
  return out;
}

/** Reads queued reviews for one learner in FIFO order without removing them from IndexedDB. */
export async function peekForUser(userId: string): Promise<QueuedReview[]> {
  const out: QueuedReview[] = [];
  await forEachUserCursor(userId, "readonly", (row) => {
    out.push(toQueuedReview(row));
  });
  return out;
}

/** Deletes only the specified acknowledged clientMutationIds for one learner from IndexedDB. */
export async function removeQueuedReviewsForUser(
  userId: string,
  clientMutationIds: ReadonlySet<string>
): Promise<void> {
  if (clientMutationIds.size === 0) return;
  await forEachUserCursor(userId, "readwrite", (row, cursor) => {
    if (clientMutationIds.has(row.clientMutationId)) cursor.delete();
  });
}

export async function queueSizeForUser(userId: string): Promise<number> {
  let n = 0;
  await forEachUserCursor(userId, "readonly", () => {
    n += 1;
  });
  return n;
}
