import { useEffect, useMemo, useState } from 'react';
import { Link, useRouter } from '../router.jsx';
import { SITE } from '../data/site.js';
import { SERVICES } from '../data/content.js';
import { addAppointment, listAppointmentsByDate, onDataChange } from '../lib/db.js';
import {
  SLOT_TIMES,
  blocksFor,
  canStartAt,
  formatDateLong,
  isOpenDay,
  isPastSlot,
  occupiedTimes,
  toISODate,
} from '../lib/slots.js';
import { PageHero, Section } from '../components/ui.jsx';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_RE = /^\+?[0-9 ()-]{9,16}$/;
const MAX_DAYS_AHEAD = 120;

export default function Reserva() {
  const { search } = useRouter();
  const requested = new URLSearchParams(search).get('servicio');
  const initialService = SERVICES.some((s) => s.id === requested) ? requested : '';

  const [serviceId, setServiceId] = useState(initialService);
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [fields, setFields] = useState({ name: '', phone: '', email: '', notes: '', privacy: false });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | saving | done | error | taken
  const [done, setDone] = useState(null);
  const [dayAppointments, setDayAppointments] = useState([]);
  const [dbError, setDbError] = useState(false);
  // La fecha de hoy se calcula en el navegador (no al generar el HTML) para no desajustar la hidratación.
  const [bounds, setBounds] = useState({ min: '', max: '' });

  useEffect(() => {
    const now = new Date();
    const max = new Date(now);
    max.setDate(max.getDate() + MAX_DAYS_AHEAD);
    setBounds({ min: toISODate(now), max: toISODate(max) });
  }, []);

  const service = SERVICES.find((s) => s.id === serviceId);
  const blocks = service ? blocksFor(service.minutes) : 1;

  // Carga las citas del día elegido y se refresca si cambian (otra pestaña).
  useEffect(() => {
    if (!date) {
      setDayAppointments([]);
      return undefined;
    }
    let alive = true;
    const load = () =>
      listAppointmentsByDate(date)
        .then((rows) => alive && setDayAppointments(rows))
        .catch(() => alive && setDbError(true));
    load();
    const off = onDataChange(load);
    return () => {
      alive = false;
      off();
    };
  }, [date]);

  const occupied = useMemo(() => occupiedTimes(dayAppointments, date), [dayAppointments, date]);
  const dateClosed = date ? !isOpenDay(date) : false;

  const slots = useMemo(
    () =>
      SLOT_TIMES.map((t) => ({
        time: t,
        disabled: !date || dateClosed || isPastSlot(date, t) || !canStartAt(t, blocks, occupied),
      })),
    [date, dateClosed, blocks, occupied],
  );
  const anyFree = slots.some((s) => !s.disabled);

  const setField = (key) => (e) =>
    setFields((f) => ({ ...f, [key]: e.target.type === 'checkbox' ? e.target.checked : e.target.value }));

  function validate() {
    const e = {};
    if (!service) e.service = 'Elige un servicio.';
    if (!date) e.date = 'Elige un día.';
    else if (dateClosed) e.date = 'Ese día no admitimos citas online.';
    if (date && !time) e.time = 'Elige una hora.';
    if (fields.name.trim().length < 2) e.name = 'Escribe tu nombre.';
    if (!PHONE_RE.test(fields.phone.trim())) e.phone = 'Escribe un teléfono válido (9 cifras como mínimo).';
    if (fields.email.trim() && !EMAIL_RE.test(fields.email.trim())) e.email = 'Revisa el correo electrónico.';
    if (!fields.privacy) e.privacy = 'Debes aceptar la política de privacidad.';
    return e;
  }

  async function onSubmit(ev) {
    ev.preventDefault();
    const e = validate();
    setErrors(e);
    if (Object.keys(e).length) return;
    setStatus('saving');
    try {
      const appt = await addAppointment({
        serviceId: service.id,
        serviceName: service.name,
        date,
        time,
        blocks,
        name: fields.name.trim(),
        phone: fields.phone.trim(),
        email: fields.email.trim(),
        notes: fields.notes.trim(),
      });
      setDone(appt);
      setStatus('done');
    } catch (err) {
      if (err.message === 'SLOT_TAKEN') {
        setTime('');
        listAppointmentsByDate(date).then(setDayAppointments).catch(() => {});
        setStatus('taken');
      } else {
        setStatus('error');
      }
    }
  }

  function reset() {
    setServiceId('');
    setDate('');
    setTime('');
    setFields({ name: '', phone: '', email: '', notes: '', privacy: false });
    setErrors({});
    setDone(null);
    setStatus('idle');
  }

  if (status === 'done' && done) {
    return (
      <>
        <PageHero title="Solicitud de cita recibida" kicker="Pedir cita" />
        <Section>
          <div className="card booking-done" role="status">
            <p className="badge badge--pendiente">Pendiente de confirmación</p>
            <h2>{done.serviceName}</h2>
            <p className="booking-done__when">
              {formatDateLong(done.date)} · {done.time} h
            </p>
            <p>
              El centro revisará tu solicitud y te confirmará la cita. Si necesitas cambiarla o es urgente, llámanos
              al <a href={SITE.phoneHref}>{SITE.phone}</a>.
            </p>
            <div className="hero__actions">
              <button type="button" className="btn btn--ghost" onClick={reset}>Pedir otra cita</button>
              <Link to="/" className="btn btn--primary">Volver al inicio</Link>
            </div>
          </div>
        </Section>
      </>
    );
  }

  const err = (key) => (errors[key] ? <p className="field__error" id={`r-${key}-err`}>{errors[key]}</p> : null);
  const describe = (key) => (errors[key] ? `r-${key}-err` : undefined);

  return (
    <>
      <PageHero
        kicker="Pedir cita"
        title="Reserva tu cita"
        lead="Elige servicio, día y hora. El centro revisará tu solicitud y te la confirmará."
      />
      <Section>
        {dbError && (
          <p className="alert alert--error" role="alert">
            Tu navegador no permite guardar la solicitud. Llámanos al <a href={SITE.phoneHref}>{SITE.phone}</a> para
            pedir cita.
          </p>
        )}
        <form className="form form--wide" onSubmit={onSubmit} noValidate>
          {status === 'taken' && (
            <p className="alert alert--error" role="alert">
              Esa hora acaba de ocuparse. Elige otra, por favor.
            </p>
          )}
          {status === 'error' && (
            <p className="alert alert--error" role="alert">
              No hemos podido guardar la solicitud. Llámanos al <a href={SITE.phoneHref}>{SITE.phone}</a>.
            </p>
          )}

          <div className={`field${errors.service ? ' field--error' : ''}`}>
            <label htmlFor="r-service">Servicio *</label>
            <select
              id="r-service"
              value={serviceId}
              onChange={(e) => {
                setServiceId(e.target.value);
                setTime('');
              }}
              aria-invalid={Boolean(errors.service)}
              aria-describedby={describe('service')}
            >
              <option value="">Selecciona un servicio…</option>
              {SERVICES.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.name} ({s.minutes}&apos;{s.price ? ` · ${s.price} €` : ''})
                </option>
              ))}
            </select>
            {err('service')}
          </div>

          <div className={`field${errors.date ? ' field--error' : ''}`}>
            <label htmlFor="r-date">Día *</label>
            <input
              id="r-date"
              type="date"
              value={date}
              min={bounds.min}
              max={bounds.max}
              onChange={(e) => {
                setDate(e.target.value);
                setTime('');
              }}
              aria-invalid={Boolean(errors.date)}
              aria-describedby={describe('date')}
            />
            {err('date')}
          </div>

          <fieldset className={`field slots${errors.time ? ' field--error' : ''}`}>
            <legend>Hora *</legend>
            {!date && <p className="hint">Elige primero un día.</p>}
            {date && !dateClosed && !anyFree && (
              <p className="hint">No quedan huecos libres ese día. Prueba con otro día.</p>
            )}
            {date && dateClosed && <p className="hint">Ese día no admitimos citas online.</p>}
            {date && !dateClosed && (
              <div className="slots__grid">
                {slots.map((s) => (
                  <label key={s.time} className={`slot${s.disabled ? ' slot--disabled' : ''}${time === s.time ? ' slot--on' : ''}`}>
                    <input
                      type="radio"
                      name="hora"
                      value={s.time}
                      checked={time === s.time}
                      disabled={s.disabled}
                      onChange={() => setTime(s.time)}
                    />
                    <span>{s.time}</span>
                  </label>
                ))}
              </div>
            )}
            {service && blocks > 1 && date && (
              <p className="hint">Esta sesión dura {service.minutes} minutos y ocupa dos huecos seguidos.</p>
            )}
            {err('time')}
          </fieldset>

          <div className="form__row">
            <div className={`field${errors.name ? ' field--error' : ''}`}>
              <label htmlFor="r-name">Nombre y apellidos *</label>
              <input id="r-name" type="text" autoComplete="name" value={fields.name} onChange={setField('name')} aria-invalid={Boolean(errors.name)} aria-describedby={describe('name')} />
              {err('name')}
            </div>
            <div className={`field${errors.phone ? ' field--error' : ''}`}>
              <label htmlFor="r-phone">Teléfono *</label>
              <input id="r-phone" type="tel" autoComplete="tel" inputMode="tel" value={fields.phone} onChange={setField('phone')} aria-invalid={Boolean(errors.phone)} aria-describedby={describe('phone')} />
              {err('phone')}
            </div>
          </div>

          <div className={`field${errors.email ? ' field--error' : ''}`}>
            <label htmlFor="r-email">Correo electrónico (opcional)</label>
            <input id="r-email" type="email" autoComplete="email" inputMode="email" value={fields.email} onChange={setField('email')} aria-invalid={Boolean(errors.email)} aria-describedby={describe('email')} />
            {err('email')}
          </div>

          <div className="field">
            <label htmlFor="r-notes">¿Quieres contarnos algo? (opcional)</label>
            <textarea id="r-notes" rows="3" value={fields.notes} onChange={setField('notes')} />
          </div>

          <div className={`field field--check${errors.privacy ? ' field--error' : ''}`}>
            <label>
              <input type="checkbox" checked={fields.privacy} onChange={setField('privacy')} aria-invalid={Boolean(errors.privacy)} />
              <span>
                Acepto la <Link to="/politica-de-privacidad/">política de privacidad</Link> *
              </span>
            </label>
            {err('privacy')}
          </div>

          <button type="submit" className="btn btn--primary" disabled={status === 'saving'}>
            {status === 'saving' ? 'Enviando…' : 'Solicitar cita'}
          </button>
          <p className="hint">
            Tu solicitud quedará <strong>pendiente</strong> hasta que el centro la confirme.
          </p>
        </form>
      </Section>
    </>
  );
}
