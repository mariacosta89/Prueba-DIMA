// Capa de datos con IndexedDB. Todo el acceso a datos pasa por este archivo,
// así que si algún día se cambia a un servidor real solo hay que reescribir aquí.
//
// Estados de una cita: 'pendiente' → 'confirmada' | 'cancelada'.
import { coveredTimes } from './slots.js';

const DB_NAME = 'centro-atlas';
const DB_VERSION = 1;
const CHANNEL = 'centro-atlas-changes';

let dbPromise = null;

function open() {
  if (dbPromise) return dbPromise;
  dbPromise = new Promise((resolve, reject) => {
    if (typeof indexedDB === 'undefined') {
      reject(new Error('NO_INDEXEDDB'));
      return;
    }
    const req = indexedDB.open(DB_NAME, DB_VERSION);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains('appointments')) {
        const s = db.createObjectStore('appointments', { keyPath: 'id' });
        s.createIndex('status', 'status');
        s.createIndex('date', 'date');
        s.createIndex('createdAt', 'createdAt');
      }
      if (!db.objectStoreNames.contains('messages')) {
        const s = db.createObjectStore('messages', { keyPath: 'id' });
        s.createIndex('createdAt', 'createdAt');
      }
      if (!db.objectStoreNames.contains('settings')) {
        db.createObjectStore('settings', { keyPath: 'key' });
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
    req.onblocked = () => reject(new Error('DB_BLOCKED'));
  });
  dbPromise.catch(() => {
    dbPromise = null;
  });
  return dbPromise;
}

// Ejecuta fn(store, tx) dentro de una transacción y devuelve el resultado de fn.
async function run(storeName, mode, fn) {
  const db = await open();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(storeName, mode);
    const store = tx.objectStore(storeName);
    let result;
    let failure = null;
    Promise.resolve()
      .then(() => fn(store, tx))
      .then((r) => {
        result = r;
      })
      .catch((e) => {
        failure = e;
        try {
          tx.abort();
        } catch {
          /* la transacción ya había terminado */
        }
      });
    tx.oncomplete = () => (failure ? reject(failure) : resolve(result));
    tx.onerror = () => reject(failure || tx.error);
    tx.onabort = () => reject(failure || tx.error || new Error('TX_ABORTED'));
  });
}

const request = (req) =>
  new Promise((resolve, reject) => {
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });

export const newId = () =>
  typeof crypto !== 'undefined' && crypto.randomUUID
    ? crypto.randomUUID()
    : `id-${Date.now()}-${Math.random().toString(16).slice(2)}`;

// --- Avisos entre pestañas del mismo navegador (el panel se actualiza solo) ---
let channel = null;
function getChannel() {
  if (channel || typeof BroadcastChannel === 'undefined') return channel;
  channel = new BroadcastChannel(CHANNEL);
  return channel;
}
const listeners = new Set();
function notify() {
  listeners.forEach((fn) => fn());
  getChannel()?.postMessage('changed');
}
export function onDataChange(fn) {
  listeners.add(fn);
  const ch = getChannel();
  const handler = () => fn();
  ch?.addEventListener('message', handler);
  return () => {
    listeners.delete(fn);
    ch?.removeEventListener('message', handler);
  };
}

// --- Citas ---
export async function addAppointment(data) {
  const blocks = data.blocks || 1;
  const appointment = {
    id: newId(),
    serviceId: data.serviceId,
    serviceName: data.serviceName,
    date: data.date,
    time: data.time,
    blocks,
    name: data.name,
    phone: data.phone,
    email: data.email || '',
    notes: data.notes || '',
    status: data.status || 'pendiente',
    createdAt: Date.now(),
    updatedAt: Date.now(),
  };
  await run('appointments', 'readwrite', async (store) => {
    // Comprobación y alta dentro de la misma transacción: evita citas duplicadas.
    const sameDay = await request(store.index('date').getAll(appointment.date));
    const wanted = new Set(coveredTimes(appointment.time, blocks));
    const clash = sameDay.some(
      (a) => a.status !== 'cancelada' && coveredTimes(a.time, a.blocks || 1).some((t) => wanted.has(t)),
    );
    if (clash) throw new Error('SLOT_TAKEN');
    store.add(appointment);
  });
  notify();
  return appointment;
}

export async function listAppointments() {
  return run('appointments', 'readonly', (store) => request(store.getAll()));
}

export async function listAppointmentsByDate(date) {
  return run('appointments', 'readonly', (store) => request(store.index('date').getAll(date)));
}

export async function setAppointmentStatus(id, status) {
  await run('appointments', 'readwrite', async (store) => {
    const current = await request(store.get(id));
    if (!current) throw new Error('NOT_FOUND');
    if (status !== 'cancelada' && current.status === 'cancelada') {
      const sameDay = await request(store.index('date').getAll(current.date));
      const wanted = new Set(coveredTimes(current.time, current.blocks || 1));
      const clash = sameDay.some(
        (a) =>
          a.id !== id &&
          a.status !== 'cancelada' &&
          coveredTimes(a.time, a.blocks || 1).some((t) => wanted.has(t)),
      );
      if (clash) throw new Error('SLOT_TAKEN');
    }
    store.put({ ...current, status, updatedAt: Date.now() });
  });
  notify();
}

export async function deleteAppointment(id) {
  await run('appointments', 'readwrite', (store) => {
    store.delete(id);
  });
  notify();
}

// --- Mensajes del formulario de contacto (no se envía ningún correo) ---
export async function addMessage(data) {
  const message = {
    id: newId(),
    name: data.name,
    email: data.email,
    subject: data.subject,
    message: data.message,
    read: false,
    createdAt: Date.now(),
  };
  await run('messages', 'readwrite', (store) => {
    store.add(message);
  });
  notify();
  return message;
}

export async function listMessages() {
  return run('messages', 'readonly', (store) => request(store.getAll()));
}

export async function setMessageRead(id, read) {
  await run('messages', 'readwrite', async (store) => {
    const current = await request(store.get(id));
    if (current) store.put({ ...current, read });
  });
  notify();
}

export async function deleteMessage(id) {
  await run('messages', 'readwrite', (store) => {
    store.delete(id);
  });
  notify();
}

// --- Ajustes (contraseña del panel) ---
export async function getSetting(key) {
  const row = await run('settings', 'readonly', (store) => request(store.get(key)));
  return row ? row.value : undefined;
}

export async function setSetting(key, value) {
  await run('settings', 'readwrite', (store) => {
    store.put({ key, value });
  });
}
