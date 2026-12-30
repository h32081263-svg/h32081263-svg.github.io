import { CustomTestPackage } from '../types/toeic';

export const MEDIA_DB_NAME = 'toeic850_media_db';
export const MEDIA_DB_VERSION = 1;
const STORE_MEDIA_BLOBS = 'mediaBlobs';
const STORE_CUSTOM_PACKAGES = 'customPackages';

export interface MediaBlobRecord {
  id: string;
  kind: 'audio' | 'image';
  name: string;
  mimeType: string;
  blob: Blob;
  createdAt: string;
}

// In-memory fallback for jsdom / Node tests / restricted contexts without IndexedDB
const memoryBlobs = new Map<string, MediaBlobRecord>();
const memoryPackages = new Map<string, CustomTestPackage>();
const objectUrlCache = new Map<string, string>();

let dbPromise: Promise<IDBDatabase | null> | null = null;

function hasIndexedDb(): boolean {
  return typeof indexedDB !== 'undefined' && indexedDB !== null;
}

function openMediaDb(): Promise<IDBDatabase | null> {
  if (!hasIndexedDb()) return Promise.resolve(null);
  if (dbPromise) return dbPromise;

  dbPromise = new Promise<IDBDatabase | null>((resolve) => {
    try {
      const request = indexedDB.open(MEDIA_DB_NAME, MEDIA_DB_VERSION);

      request.onupgradeneeded = () => {
        const db = request.result;
        if (!db.objectStoreNames.contains(STORE_MEDIA_BLOBS)) {
          db.createObjectStore(STORE_MEDIA_BLOBS, { keyPath: 'id' });
        }
        if (!db.objectStoreNames.contains(STORE_CUSTOM_PACKAGES)) {
          db.createObjectStore(STORE_CUSTOM_PACKAGES, { keyPath: 'id' });
        }
      };

      request.onsuccess = () => {
        const db = request.result;
        db.onversionchange = () => {
          db.close();
          dbPromise = null;
        };
        resolve(db);
      };

      request.onerror = () => {
        resolve(null);
      };

      request.onblocked = () => {
        resolve(null);
      };
    } catch {
      resolve(null);
    }
  });

  return dbPromise;
}

function txRequest<T>(
  db: IDBDatabase,
  storeName: string,
  mode: IDBTransactionMode,
  executor: (store: IDBObjectStore) => IDBRequest<T>
): Promise<T> {
  return new Promise<T>((resolve, reject) => {
    const tx = db.transaction(storeName, mode);
    const store = tx.objectStore(storeName);
    const req = executor(store);
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

export function revokeCachedMediaUrl(id: string): void {
  const existing = objectUrlCache.get(id);
  if (existing && typeof URL !== 'undefined' && typeof URL.revokeObjectURL === 'function') {
    try {
      URL.revokeObjectURL(existing);
    } catch {
      // ignore
    }
  }
  objectUrlCache.delete(id);
}

export async function saveMediaBlob(
  id: string,
  kind: 'audio' | 'image',
  name: string,
  mimeType: string,
  blob: Blob
): Promise<void> {
  const record: MediaBlobRecord = {
    id,
    kind,
    name,
    mimeType: mimeType || blob.type || (kind === 'audio' ? 'audio/mpeg' : 'image/png'),
    blob,
    createdAt: new Date().toISOString(),
  };

  revokeCachedMediaUrl(id);
  memoryBlobs.set(id, record);

  const db = await openMediaDb();
  if (!db) return;

  try {
    await txRequest(db, STORE_MEDIA_BLOBS, 'readwrite', (store) => store.put(record));
  } catch {
    // Fallback already stored in memoryBlobs
  }
}

export async function getMediaBlob(id: string): Promise<MediaBlobRecord | null> {
  if (!id) return null;
  const mem = memoryBlobs.get(id);
  if (mem) return mem;

  const db = await openMediaDb();
  if (!db) return null;

  try {
    const rec = await txRequest<MediaBlobRecord | undefined>(
      db,
      STORE_MEDIA_BLOBS,
      'readonly',
      (store) => store.get(id)
    );
    if (rec) {
      memoryBlobs.set(id, rec);
      return rec;
    }
    return null;
  } catch {
    return null;
  }
}

export async function getMediaBlobUrl(id: string): Promise<string | null> {
  if (!id) return null;
  const cachedUrl = objectUrlCache.get(id);
  if (cachedUrl) return cachedUrl;

  const record = await getMediaBlob(id);
  if (!record || !record.blob) return null;

  if (typeof URL !== 'undefined' && typeof URL.createObjectURL === 'function') {
    try {
      const url = URL.createObjectURL(record.blob);
      objectUrlCache.set(id, url);
      return url;
    } catch {
      return null;
    }
  }
  return null;
}

export async function deleteMediaBlob(id: string): Promise<void> {
  revokeCachedMediaUrl(id);
  memoryBlobs.delete(id);

  const db = await openMediaDb();
  if (!db) return;

  try {
    await txRequest(db, STORE_MEDIA_BLOBS, 'readwrite', (store) => store.delete(id));
  } catch {
    // ignore
  }
}

export async function saveCustomPackage(pkg: CustomTestPackage): Promise<void> {
  memoryPackages.set(pkg.id, pkg);

  const db = await openMediaDb();
  if (!db) return;

  try {
    await txRequest(db, STORE_CUSTOM_PACKAGES, 'readwrite', (store) => store.put(pkg));
  } catch {
    // Fallback already stored in memoryPackages
  }
}

export async function listCustomPackages(): Promise<CustomTestPackage[]> {
  const db = await openMediaDb();
  if (!db) {
    return Array.from(memoryPackages.values()).sort((a, b) =>
      b.createdAt.localeCompare(a.createdAt)
    );
  }

  try {
    const items = await txRequest<CustomTestPackage[]>(
      db,
      STORE_CUSTOM_PACKAGES,
      'readonly',
      (store) => store.getAll()
    );
    for (const pkg of items) {
      memoryPackages.set(pkg.id, pkg);
    }
    return items.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  } catch {
    return Array.from(memoryPackages.values()).sort((a, b) =>
      b.createdAt.localeCompare(a.createdAt)
    );
  }
}

export async function deleteCustomPackage(id: string): Promise<void> {
  const existing = memoryPackages.get(id);
  if (existing?.mediaMap) {
    for (const blobId of Object.values(existing.mediaMap)) {
      await deleteMediaBlob(blobId);
    }
  }
  memoryPackages.delete(id);

  const db = await openMediaDb();
  if (!db) return;

  try {
    const stored = await txRequest<CustomTestPackage | undefined>(
      db,
      STORE_CUSTOM_PACKAGES,
      'readonly',
      (store) => store.get(id)
    );
    if (stored?.mediaMap) {
      for (const blobId of Object.values(stored.mediaMap)) {
        await deleteMediaBlob(blobId);
      }
    }
    await txRequest(db, STORE_CUSTOM_PACKAGES, 'readwrite', (store) => store.delete(id));
  } catch {
    // ignore
  }
}
