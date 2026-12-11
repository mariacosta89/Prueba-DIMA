// Horario de citas. Cada hueco dura 1 hora; los servicios de 90 min ocupan 2 huecos.
// IMPORTANTE: confirmar con el centro los horarios reales y ajustar aquí.
export const SLOT_TIMES = [
  '09:00', '10:00', '11:00', '12:00', '13:00', '14:00',
  '15:00', '16:00', '17:00', '18:00', '19:00',
];

// Días de la semana en los que se admiten citas (0 = domingo … 6 = sábado).
export const OPEN_DAYS = [0, 1, 2, 3, 4, 5, 6];

export const blocksFor = (minutes) => Math.max(1, Math.ceil((minutes || 45) / 60));

export function coveredTimes(time, blocks = 1) {
  const i = SLOT_TIMES.indexOf(time);
  if (i < 0) return [time];
  return SLOT_TIMES.slice(i, i + blocks);
}

export function canStartAt(time, blocks, occupied) {
  const i = SLOT_TIMES.indexOf(time);
  if (i < 0 || i + blocks > SLOT_TIMES.length) return false;
  return SLOT_TIMES.slice(i, i + blocks).every((t) => !occupied.has(t));
}

export function occupiedTimes(appointments, date) {
  const set = new Set();
  for (const a of appointments) {
    if (a.date === date && a.status !== 'cancelada') {
      coveredTimes(a.time, a.blocks || 1).forEach((t) => set.add(t));
    }
  }
  return set;
}

export const pad = (n) => String(n).padStart(2, '0');
export const toISODate = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;

export function parseISODate(s) {
  const [y, m, d] = s.split('-').map(Number);
  return new Date(y, m - 1, d);
}

export function isPastSlot(date, time, now = new Date()) {
  const [h, mi] = time.split(':').map(Number);
  const d = parseISODate(date);
  d.setHours(h, mi, 0, 0);
  return d <= now;
}

export const isOpenDay = (date) => OPEN_DAYS.includes(parseISODate(date).getDay());

export const formatDateLong = (s) =>
  new Intl.DateTimeFormat('es-ES', { weekday: 'long', day: 'numeric', month: 'long' }).format(parseISODate(s));

export const formatDateShort = (s) =>
  new Intl.DateTimeFormat('es-ES', { weekday: 'short', day: 'numeric', month: 'short' }).format(parseISODate(s));

export const formatDateTime = (ms) =>
  new Intl.DateTimeFormat('es-ES', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }).format(new Date(ms));
