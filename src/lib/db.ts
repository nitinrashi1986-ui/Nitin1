import { openDB, IDBPDatabase } from 'idb';

export interface OfflineAction {
  id: string;
  type: 'like' | 'comment' | 'post';
  payload: any;
  timestamp: number;
}

export interface CachedPost {
  id: string;
  data: any;
  blob?: Blob;
  timestamp: number;
}

const DB_NAME = 'EverScrollDB';
const STORE_ACTIONS = 'offline_actions';
const STORE_CACHE = 'content_cache';

export async function initDB() {
  return openDB(DB_NAME, 1, {
    upgrade(db) {
      if (!db.objectStoreNames.contains(STORE_ACTIONS)) {
        db.createObjectStore(STORE_ACTIONS, { keyPath: 'id' });
      }
      if (!db.objectStoreNames.contains(STORE_CACHE)) {
        db.createObjectStore(STORE_CACHE, { keyPath: 'id' });
      }
    },
  });
}

export async function addToOfflineQueue(action: Omit<OfflineAction, 'id' | 'timestamp'>) {
  const db = await initDB();
  const newAction: OfflineAction = {
    ...action,
    id: crypto.randomUUID(),
    timestamp: Date.now(),
  };
  await db.add(STORE_ACTIONS, newAction);
  return newAction;
}

export async function getOfflineQueue() {
  const db = await initDB();
  return db.getAll(STORE_ACTIONS);
}

export async function clearOfflineQueue() {
  const db = await initDB();
  const tx = db.transaction(STORE_ACTIONS, 'readwrite');
  await tx.objectStore(STORE_ACTIONS).clear();
  await tx.done;
}

export async function cacheContent(post: any) {
  const db = await initDB();
  await db.put(STORE_CACHE, {
    id: post.id,
    data: post,
    timestamp: Date.now(),
  });
}

export async function getCachedContent() {
  const db = await initDB();
  return db.getAll(STORE_CACHE);
}
