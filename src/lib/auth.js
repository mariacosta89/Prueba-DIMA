// Acceso al panel de administración.
// La contraseña NO está en el código: la crea la persona responsable la primera vez
// que abre /admin/. Se guarda solo su "huella" (PBKDF2), nunca el texto.
//
// Aviso: como no hay servidor, esto protege el panel de miradas casuales en ese
// navegador, no es una seguridad real. Ver README (sección "Limitaciones").
import { getSetting, setSetting } from './db.js';

const SESSION_KEY = 'atlas-admin-session';
const ITERATIONS = 210000;
export const MIN_PASSWORD_LENGTH = 8;

const toB64 = (bytes) => btoa(String.fromCharCode(...bytes));
const fromB64 = (s) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0));

async function derive(password, saltB64) {
  const keyMaterial = await crypto.subtle.importKey('raw', new TextEncoder().encode(password), 'PBKDF2', false, [
    'deriveBits',
  ]);
  const bits = await crypto.subtle.deriveBits(
    { name: 'PBKDF2', salt: fromB64(saltB64), iterations: ITERATIONS, hash: 'SHA-256' },
    keyMaterial,
    256,
  );
  return toB64(new Uint8Array(bits));
}

export async function isPasswordSet() {
  return Boolean(await getSetting('adminPassword'));
}

export async function createPassword(password) {
  if (!crypto?.subtle) throw new Error('NO_CRYPTO');
  const salt = toB64(crypto.getRandomValues(new Uint8Array(16)));
  const hash = await derive(password, salt);
  await setSetting('adminPassword', { salt, hash });
  startSession();
}

let failures = 0;
let lockedUntil = 0;

export async function login(password) {
  const wait = lockedUntil - Date.now();
  if (wait > 0) throw new Error(`LOCKED:${Math.ceil(wait / 1000)}`);
  const stored = await getSetting('adminPassword');
  if (!stored) throw new Error('NO_PASSWORD');
  const hash = await derive(password, stored.salt);
  if (hash === stored.hash) {
    failures = 0;
    startSession();
    return true;
  }
  failures += 1;
  if (failures >= 3) lockedUntil = Date.now() + Math.min(60000, 5000 * 2 ** (failures - 3));
  return false;
}

function startSession() {
  try {
    sessionStorage.setItem(SESSION_KEY, '1');
  } catch {
    /* navegación privada estricta */
  }
}

export function hasSession() {
  try {
    return sessionStorage.getItem(SESSION_KEY) === '1';
  } catch {
    return false;
  }
}

export function logout() {
  try {
    sessionStorage.removeItem(SESSION_KEY);
  } catch {
    /* nada que borrar */
  }
}
