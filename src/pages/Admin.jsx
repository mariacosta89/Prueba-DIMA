import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  addAppointment,
  deleteAppointment,
  deleteMessage,
  listAppointments,
  listMessages,
  onDataChange,
  setAppointmentStatus,
  setMessageRead,
} from '../lib/db.js';
import { MIN_PASSWORD_LENGTH, createPassword, hasSession, isPasswordSet, login, logout } from '../lib/auth.js';
import { downloadCSV, toCSV } from '../lib/csv.js';
import { formatDateShort, formatDateTime, toISODate } from '../lib/slots.js';
import { SERVICES } from '../data/content.js';

const STATUS_LABEL = { pendiente: 'Pendiente', confirmada: 'Confirmada', cancelada: 'Cancelada' };
const slotKey = (a) => `${a.date} ${a.time}`;

export default function Admin() {
  const [view, setView] = useState('loading'); // loading | setup | login | panel | unavailable

  useEffect(() => {
    let alive = true;
    (async () => {
      try {
        const set = await isPasswordSet();
        if (!alive) return;
        if (!set) setView('setup');
        else setView(hasSession() ? 'panel' : 'login');
      } catch {
        if (alive) setView('unavailable');
      }
    })();
    return () => {
      alive = false;
    };
  }, []);

  return (
    <section className="admin">
      <div className="container">
        <h1 className="admin__title">Panel de administración</h1>
        {view === 'loading' && <p>Cargando…</p>}
        {view === 'unavailable' && (
          <p className="alert alert--error" role="alert">
            Este navegador no permite guardar datos (IndexedDB). Prueba con otro navegador o fuera del modo privado.
          </p>
        )}
        {view === 'setup' && <PasswordForm mode="setup" onDone={() => setView('panel')} />}
        {view === 'login' && <PasswordForm mode="login" onDone={() => setView('panel')} />}
        {view === 'panel' && (
          <Panel
            onLogout={() => {
              logout();
              setView('login');
            }}
          />
        )}
      </div>
    </section>
  );
}

function PasswordForm({ mode, onDone }) {
  const [password, setPassword] = useState('');
  const [repeat, setRepeat] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const setup = mode === 'setup';

  async function submit(e) {
    e.preventDefault();
    setError('');
    if (setup) {
      if (password.length < MIN_PASSWORD_LENGTH) return setError(`La contraseña debe tener al menos ${MIN_PASSWORD_LENGTH} caracteres.`);
      if (password !== repeat) return setError('Las contraseñas no coinciden.');
    }
    setBusy(true);
    try {
      if (setup) {
        await createPassword(password);
        onDone();
      } else if (await login(password)) {
        onDone();
      } else {
        setError('Contraseña incorrecta.');
      }
    } catch (err) {
      if (err.message?.startsWith('LOCKED:')) setError(`Demasiados intentos. Espera ${err.message.split(':')[1]} segundos.`);
      else if (err.message === 'NO_CRYPTO') setError('Este navegador necesita una conexión segura (https) para proteger el acceso.');
      else setError('No se ha podido completar la operación.');
    } finally {
      setBusy(false);
    }
  }

  return (
    <form className="form admin__login" onSubmit={submit}>
      <h2>{setup ? 'Crea la contraseña del panel' : 'Acceso al panel'}</h2>
      {setup && (
        <p className="hint">
          Es la primera vez que se abre el panel en este navegador. Elige una contraseña de al menos{' '}
          {MIN_PASSWORD_LENGTH} caracteres y guárdala en un lugar seguro.
        </p>
      )}
      {error && <p className="alert alert--error" role="alert">{error}</p>}
      <div className="field">
        <label htmlFor="a-pass">Contraseña</label>
        <input id="a-pass" type="password" autoComplete={setup ? 'new-password' : 'current-password'} value={password} onChange={(e) => setPassword(e.target.value)} />
      </div>
      {setup && (
        <div className="field">
          <label htmlFor="a-pass2">Repite la contraseña</label>
          <input id="a-pass2" type="password" autoComplete="new-password" value={repeat} onChange={(e) => setRepeat(e.target.value)} />
        </div>
      )}
      <button type="submit" className="btn btn--primary" disabled={busy}>
        {setup ? 'Crear contraseña y entrar' : 'Entrar'}
      </button>
    </form>
  );
}

function Panel({ onLogout }) {
  const [appointments, setAppointments] = useState([]);
  const [messages, setMessages] = useState([]);
  const [tab, setTab] = useState('citas');
  const [filter, setFilter] = useState('pendiente');
  const [query, setQuery] = useState('');
  const [error, setError] = useState('');
  const [loaded, setLoaded] = useState(false);
  const [today, setToday] = useState('');

  const load = useCallback(async () => {
    try {
      const [a, m] = await Promise.all([listAppointments(), listMessages()]);
      setAppointments(a);
      setMessages(m);
      setLoaded(true);
    } catch {
      setError('No se han podido leer los datos.');
    }
  }, []);

  useEffect(() => {
    setToday(toISODate(new Date()));
    load();
    return onDataChange(load);
  }, [load]);

  const counts = useMemo(() => {
    const c = { todas: appointments.length, pendiente: 0, confirmada: 0, cancelada: 0 };
    appointments.forEach((a) => {
      c[a.status] += 1;
    });
    return c;
  }, [appointments]);

  const todayCount = useMemo(
    () => appointments.filter((a) => a.date === today && a.status !== 'cancelada').length,
    [appointments, today],
  );
  const unread = messages.filter((m) => !m.read).length;

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return appointments
      .filter((a) => filter === 'todas' || a.status === filter)
      .filter(
        (a) =>
          !q ||
          [a.name, a.phone, a.email, a.serviceName, a.notes].some((v) => (v || '').toLowerCase().includes(q)),
      )
      .sort((x, y) => slotKey(x).localeCompare(slotKey(y)));
  }, [appointments, filter, query]);

  const run = async (fn) => {
    setError('');
    try {
      await fn();
    } catch (e) {
      setError(e.message === 'SLOT_TAKEN' ? 'Ese hueco ya está ocupado por otra cita.' : 'No se ha podido completar la acción.');
    }
  };

  function exportCSV() {
    const csv = toCSV(visible, [
      { label: 'Estado', get: (a) => STATUS_LABEL[a.status] },
      { label: 'Fecha', get: (a) => a.date },
      { label: 'Hora', get: (a) => a.time },
      { label: 'Servicio', get: (a) => a.serviceName },
      { label: 'Nombre', get: (a) => a.name },
      { label: 'Teléfono', get: (a) => a.phone },
      { label: 'Correo', get: (a) => a.email },
      { label: 'Comentarios', get: (a) => a.notes },
      { label: 'Solicitada', get: (a) => new Date(a.createdAt).toISOString() },
    ]);
    downloadCSV(`citas-${today || 'centro-atlas'}.csv`, csv);
  }

  async function loadDemo() {
    const names = ['Lucía Martín', 'Javier Ortega', 'Carmen Ruiz', 'Pablo Serrano', 'Elena Gil', 'Andrés Vidal'];
    const picks = [
      ['osteopatia', 1, '10:00', 'pendiente'],
      ['primera-visita', 1, '12:00', 'confirmada'],
      ['fisioterapia', 2, '17:00', 'pendiente'],
      ['naturopatia', 3, '09:00', 'confirmada'],
      ['nutricion', 4, '11:00', 'cancelada'],
      ['osteopatia', 5, '18:00', 'pendiente'],
    ];
    await run(async () => {
      for (let i = 0; i < picks.length; i += 1) {
        const [serviceId, plus, time, status] = picks[i];
        const s = SERVICES.find((x) => x.id === serviceId);
        const d = new Date();
        d.setDate(d.getDate() + plus);
        await addAppointment({
          serviceId,
          serviceName: s.name,
          date: toISODate(d),
          time,
          blocks: s.minutes > 60 ? 2 : 1,
          name: names[i],
          phone: `6${String(10000000 + i * 1111111).slice(0, 8)}`,
          email: '',
          notes: i === 0 ? 'Dolor lumbar desde hace dos semanas.' : '',
          status,
        });
      }
    });
  }

  return (
    <div className="panel">
      <div className="panel__top">
        <p className="hint">
          Los datos se guardan en este navegador. Ver README para entender qué implica.
        </p>
        <button type="button" className="btn btn--ghost btn--small" onClick={onLogout}>Cerrar sesión</button>
      </div>

      <ul className="stats">
        <li className="stat stat--pendiente"><strong>{counts.pendiente}</strong><span>Pendientes</span></li>
        <li className="stat stat--confirmada"><strong>{counts.confirmada}</strong><span>Confirmadas</span></li>
        <li className="stat"><strong>{todayCount}</strong><span>Hoy</span></li>
        <li className="stat"><strong>{unread}</strong><span>Mensajes sin leer</span></li>
      </ul>

      {error && <p className="alert alert--error" role="alert">{error}</p>}

      <div className="tabs" role="tablist" aria-label="Secciones del panel">
        <button type="button" role="tab" id="tab-citas" aria-selected={tab === 'citas'} aria-controls="panel-citas" className={tab === 'citas' ? 'on' : ''} onClick={() => setTab('citas')}>
          Citas
        </button>
        <button type="button" role="tab" id="tab-mensajes" aria-selected={tab === 'mensajes'} aria-controls="panel-mensajes" className={tab === 'mensajes' ? 'on' : ''} onClick={() => setTab('mensajes')}>
          Mensajes {unread > 0 && <span className="pill">{unread}</span>}
        </button>
      </div>

      {tab === 'citas' && (
        <div role="tabpanel" id="panel-citas" aria-labelledby="tab-citas">
          <div className="toolbar">
            <div className="filters" role="group" aria-label="Filtrar por estado">
              {['pendiente', 'confirmada', 'cancelada', 'todas'].map((f) => (
                <button key={f} type="button" aria-pressed={filter === f} className={filter === f ? 'on' : ''} onClick={() => setFilter(f)}>
                  {f === 'todas' ? 'Todas' : `${STATUS_LABEL[f]}s`} <span className="pill">{counts[f]}</span>
                </button>
              ))}
            </div>
            <div className="field toolbar__search">
              <label htmlFor="a-search" className="sr-only">Buscar citas</label>
              <input id="a-search" type="search" placeholder="Buscar por nombre, teléfono, servicio…" value={query} onChange={(e) => setQuery(e.target.value)} />
            </div>
            <button type="button" className="btn btn--ghost btn--small" onClick={exportCSV} disabled={!visible.length}>
              Exportar CSV
            </button>
          </div>

          {loaded && !appointments.length && (
            <div className="empty">
              <p>Todavía no hay citas. Cuando alguien las solicite aparecerán aquí.</p>
              <button type="button" className="btn btn--ghost btn--small" onClick={loadDemo}>Cargar citas de ejemplo</button>
            </div>
          )}
          {loaded && appointments.length > 0 && !visible.length && <p className="empty">No hay citas con ese filtro.</p>}

          <ul className="appts">
            {visible.map((a) => (
              <AppointmentCard key={a.id} a={a} today={today} run={run} />
            ))}
          </ul>
        </div>
      )}

      {tab === 'mensajes' && (
        <div role="tabpanel" id="panel-mensajes" aria-labelledby="tab-mensajes">
          {loaded && !messages.length && <p className="empty">No hay mensajes.</p>}
          <ul className="appts">
            {[...messages]
              .sort((a, b) => b.createdAt - a.createdAt)
              .map((m) => (
                <li key={m.id} className={`appt${m.read ? '' : ' appt--unread'}`}>
                  <div className="appt__main">
                    <p className="appt__when">{m.subject}</p>
                    <p><strong>{m.name}</strong> · <a href={`mailto:${m.email}`}>{m.email}</a></p>
                    <p className="appt__notes">{m.message}</p>
                    <p className="appt__meta">{formatDateTime(m.createdAt)}</p>
                  </div>
                  <div className="appt__actions">
                    <button type="button" className="btn btn--ghost btn--small" onClick={() => run(() => setMessageRead(m.id, !m.read))}>
                      {m.read ? 'Marcar sin leer' : 'Marcar leído'}
                    </button>
                    <ConfirmDelete label="Eliminar" onConfirm={() => run(() => deleteMessage(m.id))} />
                  </div>
                </li>
              ))}
          </ul>
        </div>
      )}
    </div>
  );
}

function AppointmentCard({ a, today, run }) {
  const past = today && a.date < today;
  return (
    <li className={`appt appt--${a.status}`}>
      <div className="appt__main">
        <p className="appt__when">
          {formatDateShort(a.date)} · {a.time} h
          <span className={`badge badge--${a.status}`}>{STATUS_LABEL[a.status]}</span>
          {past && a.status !== 'cancelada' && <span className="badge">Pasada</span>}
        </p>
        <p className="appt__service">{a.serviceName}</p>
        <p>
          <strong>{a.name}</strong> · <a href={`tel:${a.phone.replace(/[^+\d]/g, '')}`}>{a.phone}</a>
          {a.email && <> · <a href={`mailto:${a.email}`}>{a.email}</a></>}
        </p>
        {a.notes && <p className="appt__notes">{a.notes}</p>}
        <p className="appt__meta">Solicitada el {formatDateTime(a.createdAt)}</p>
      </div>
      <div className="appt__actions">
        {a.status !== 'confirmada' && (
          <button type="button" className="btn btn--primary btn--small" onClick={() => run(() => setAppointmentStatus(a.id, 'confirmada'))}>
            Confirmar
          </button>
        )}
        {a.status === 'confirmada' && (
          <button type="button" className="btn btn--ghost btn--small" onClick={() => run(() => setAppointmentStatus(a.id, 'pendiente'))}>
            Volver a pendiente
          </button>
        )}
        {a.status !== 'cancelada' && (
          <button type="button" className="btn btn--ghost btn--small" onClick={() => run(() => setAppointmentStatus(a.id, 'cancelada'))}>
            Cancelar
          </button>
        )}
        <ConfirmDelete label="Eliminar" onConfirm={() => run(() => deleteAppointment(a.id))} />
      </div>
    </li>
  );
}

// Borrar pide una segunda pulsación para evitar errores.
function ConfirmDelete({ label, onConfirm }) {
  const [asking, setAsking] = useState(false);
  if (!asking) {
    return (
      <button type="button" className="btn btn--danger-ghost btn--small" onClick={() => setAsking(true)}>
        {label}
      </button>
    );
  }
  return (
    <span className="confirm">
      <span>¿Seguro?</span>
      <button type="button" className="btn btn--danger btn--small" onClick={onConfirm}>Sí, eliminar</button>
      <button type="button" className="btn btn--ghost btn--small" onClick={() => setAsking(false)}>No</button>
    </span>
  );
}
