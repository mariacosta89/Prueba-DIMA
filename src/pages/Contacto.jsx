import { useState } from 'react';
import { Link } from '../router.jsx';
import { SITE } from '../data/site.js';
import { addMessage } from '../lib/db.js';
import { PageHero, Section, Photo } from '../components/ui.jsx';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const EMPTY = { name: '', email: '', subject: '', message: '', privacy: false };

export default function Contacto() {
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | saving | done | error

  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.type === 'checkbox' ? e.target.checked : e.target.value }));

  function validate() {
    const e = {};
    if (form.name.trim().length < 2) e.name = 'Escribe tu nombre.';
    if (!EMAIL_RE.test(form.email.trim())) e.email = 'Escribe un correo válido.';
    if (form.subject.trim().length < 3) e.subject = 'Indica el asunto.';
    if (form.message.trim().length < 5) e.message = 'Escribe tu mensaje.';
    if (!form.privacy) e.privacy = 'Debes aceptar la política de privacidad.';
    return e;
  }

  async function onSubmit(ev) {
    ev.preventDefault();
    const e = validate();
    setErrors(e);
    if (Object.keys(e).length) return;
    setStatus('saving');
    try {
      await addMessage({
        name: form.name.trim(),
        email: form.email.trim(),
        subject: form.subject.trim(),
        message: form.message.trim(),
      });
      setForm(EMPTY);
      setStatus('done');
    } catch {
      setStatus('error');
    }
  }

  const field = (key, label, props = {}) => (
    <div className={`field${errors[key] ? ' field--error' : ''}`}>
      <label htmlFor={`c-${key}`}>{label} *</label>
      {props.rows ? (
        <textarea id={`c-${key}`} value={form[key]} onChange={set(key)} aria-invalid={Boolean(errors[key])} aria-describedby={errors[key] ? `c-${key}-err` : undefined} {...props} />
      ) : (
        <input id={`c-${key}`} value={form[key]} onChange={set(key)} aria-invalid={Boolean(errors[key])} aria-describedby={errors[key] ? `c-${key}-err` : undefined} {...props} />
      )}
      {errors[key] && <p className="field__error" id={`c-${key}-err`}>{errors[key]}</p>}
    </div>
  );

  return (
    <>
      <PageHero
        kicker="Ponte en contacto"
        title="Contacto"
        lead="Queremos que nuestra relación continúe cuando salgas de la consulta. Si tienes cualquier consulta o comentario, escríbenos y te responderemos lo antes posible."
      />

      <Section>
        <div className="contact-grid">
          <div className="contact-info">
            <h2>Datos del centro</h2>
            <dl>
              <dt>Dirección postal</dt>
              <dd>
                {SITE.address.street}, {SITE.address.postalCode} {SITE.address.city}, {SITE.address.region}
              </dd>
              <dt>Teléfono</dt>
              <dd><a href={SITE.phoneHref}>{SITE.phone}</a></dd>
              <dt>Móvil / programas</dt>
              <dd><a href={SITE.mobileHref}>{SITE.mobile}</a></dd>
              <dt>Correo electrónico</dt>
              <dd><a href={`mailto:${SITE.email}`}>{SITE.email}</a></dd>
            </dl>
            <p>
              <a href={SITE.mapsUrl} className="btn btn--ghost" target="_blank" rel="noopener noreferrer">Cómo llegar</a>
            </p>
            <p>
              ¿Prefieres reservar directamente? <Link to="/reserva/">Pide tu cita online</Link>.
            </p>
            <Photo name="contacto" ratio="3 / 2" sizes="(min-width: 900px) 40vw, 100vw" />
          </div>

          <form className="form" onSubmit={onSubmit} noValidate>
            <h2>Envíanos un mensaje</h2>
            {status === 'done' && (
              <p className="alert alert--ok" role="status">
                ¡Gracias! Hemos registrado tu mensaje. Si es urgente, llámanos al <a href={SITE.phoneHref}>{SITE.phone}</a>.
              </p>
            )}
            {status === 'error' && (
              <p className="alert alert--error" role="alert">
                No hemos podido guardar el mensaje en este navegador. Llámanos al <a href={SITE.phoneHref}>{SITE.phone}</a>.
              </p>
            )}
            {field('name', 'Nombre', { type: 'text', autoComplete: 'name' })}
            {field('email', 'Correo electrónico', { type: 'email', autoComplete: 'email', inputMode: 'email' })}
            {field('subject', 'Asunto', { type: 'text' })}
            {field('message', 'Mensaje', { rows: 5 })}
            <div className={`field field--check${errors.privacy ? ' field--error' : ''}`}>
              <label>
                <input type="checkbox" checked={form.privacy} onChange={set('privacy')} aria-invalid={Boolean(errors.privacy)} />
                <span>
                  Acepto la <Link to="/politica-de-privacidad/">política de privacidad</Link> *
                </span>
              </label>
              {errors.privacy && <p className="field__error">{errors.privacy}</p>}
            </div>
            <button type="submit" className="btn btn--primary" disabled={status === 'saving'}>
              {status === 'saving' ? 'Enviando…' : 'Enviar'}
            </button>
          </form>
        </div>
      </Section>
    </>
  );
}
