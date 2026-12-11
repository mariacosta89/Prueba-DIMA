import { Link } from '../router.jsx';
import { SITE } from '../data/site.js';
import { AREAS, PACKS, REVIEWS } from '../data/content.js';
import { Photo, Icon, Section, CtaBand } from '../components/ui.jsx';

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="container hero__grid">
          <div className="hero__text">
            <p className="kicker">Centro Atlas · Pozuelo de Alarcón, Madrid</p>
            <h1>Osteopatía, fisioterapia y naturopatía en Pozuelo</h1>
            <p className="lead">
              Soy <strong>{SITE.director}</strong>, director del <strong>Centro Atlas</strong>. Tratamos la salud
              de forma global, combinando osteopatía, fisioterapia y naturopatía para abordar no solo los síntomas,
              sino las causas reales de cada dolencia.
            </p>
            <div className="hero__actions">
              <Link to="/reserva/" className="btn btn--primary">Pedir cita</Link>
              <Link to="/tarifas/" className="btn btn--ghost">Ver tarifas</Link>
            </div>
            <p className="hero__proof">
              <strong>Más de 5.000 pacientes</strong> confían en nosotros ·{' '}
              {SITE.googleReviews.count} reseñas en Google
            </p>
          </div>
          <Photo name="hero" eager ratio="4 / 5" className="hero__photo" sizes="(min-width: 900px) 45vw, 100vw" />
        </div>
      </section>

      <Section title="Un método pensado para casos complejos" tone="cream">
        <div className="split">
          <p>
            Muchas patologías, especialmente las crónicas, afectan a varios sistemas del cuerpo, por eso aplicamos un
            enfoque personalizado y profundo.
          </p>
          <p>
            Mi método <strong>ION</strong> (Integración de Osteopatía y Naturopatía) está pensado para casos
            complejos que no han respondido a tratamientos convencionales. Requiere compromiso, pero puede marcar la
            diferencia si buscas un tratamiento eficaz y duradero.
          </p>
        </div>
        <p>
          <Link to="/osteopatia/" className="btn btn--ghost">Conoce más sobre osteopatía</Link>
        </p>
      </Section>

      <Section title="¿Qué te preocupa?" intro="Elige tu caso y descubre cómo podemos ayudarte.">
        <ul className="cards cards--4">
          {AREAS.map((a) => (
            <li key={a.key} className="card card--link">
              <span className="card__icon"><Icon name={a.icon} size={34} /></span>
              <h3>
                <Link to={a.path} className="card__stretch">{a.title}</Link>
              </h3>
              <p>{a.text}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section
        tone="cream"
        title="Nuevos packs y programas de tratamiento osteopático"
        intro="¿Dolor de espalda, cuello o migrañas? Programas personalizados e intensivos en Pozuelo para tratar la raíz del problema y mejorar tu calidad de vida."
      >
        <ul className="cards cards--3">
          {PACKS.map((p) => (
            <li key={p.title} className="card pack">
              <h3>{p.title}</h3>
              <ul className="ticks">
                <li>{p.sessions}</li>
                <li>{p.focus}</li>
                <li>{p.ideal}</li>
              </ul>
              {p.price && <p className="pack__price">Precio cerrado: <strong>{p.price}</strong></p>}
              <p className="pack__note">{p.note}</p>
            </li>
          ))}
        </ul>
        <div className="pack__cta">
          <h3>Reserva tu plaza hoy y comienza a vivir sin dolor</h3>
          <p>Rellena el formulario para solicitar tu oferta.</p>
          <Link to="/contacto/" className="btn btn--primary">Obtén tu oferta</Link>
        </div>
      </Section>

      <Section title="Un mensaje antes de empezar">
        <div className="prose">
          <p>
            No se puede resolver un problema <strong>multisistémico</strong> enfocándose solo en el sistema
            musculoesquelético. En muchos casos, para lograr una mejoría real y duradera, es necesario actuar también
            sobre la <strong>alimentación</strong>, los <strong>hábitos diarios</strong> y el estilo de vida. Lo sé,
            no es fácil. Muchos pacientes prefieren medicarse de por vida o incluso operarse antes que hacer esos
            cambios. Pero si llevas años adaptándote a una lesión o disfunción, es poco realista esperar una solución
            completa en dos semanas.
          </p>
          <p>Si tu problema es <strong>agudo y reciente</strong>, es probable que lo resolvamos con rapidez.</p>
          <p>
            Si es <strong>crónico</strong> y lleva años afectándote, también podemos ayudarte, pero necesitarás
            implicarte activamente en el proceso.
          </p>
          <p>
            Te invito a explorar la web y echar un vistazo a la sección de <Link to="/tarifas/">tarifas</Link>, donde
            encontrarás toda la información detallada. Cualquier duda puedes contactarme fácilmente{' '}
            <Link to="/contacto/">desde aquí</Link>.
          </p>
          <p className="prose__sign">Un saludo, {SITE.director}</p>
        </div>
      </Section>

      <Section
        tone="cream"
        title="Más de 5.000 pacientes confían en nosotros"
        intro={`${SITE.googleReviews.label} · ${SITE.googleReviews.count} reseñas en Google`}
      >
        <ul className="reviews" aria-label="Opiniones de pacientes en Google">
          {REVIEWS.map((r) => (
            <li key={r.name} className="review">
              <p className="review__stars" aria-label="5 de 5 estrellas">★★★★★</p>
              <blockquote>{r.text}</blockquote>
              <p className="review__name">{r.name}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section title="Curso de Oligoterapia: El arte de equilibrar el terreno">
        <div className="split split--center">
          <p>
            Descubre <strong>El arte de equilibrar el terreno</strong>, nuestro curso de oligoterapia diseñado para
            profundizar en el uso de los oligoelementos y comprender cómo pueden contribuir al equilibrio integral del
            organismo. Amplía tus conocimientos, incorpora nuevas herramientas a tu práctica y aprende desde un
            enfoque claro, práctico y aplicable.
          </p>
          <div>
            <p><strong>Da el siguiente paso en tu formación y reserva ahora tu plaza.</strong></p>
            <Link to="/contacto/" className="btn btn--primary">Pedir información del curso</Link>
          </div>
        </div>
      </Section>

      <CtaBand />
    </>
  );
}
