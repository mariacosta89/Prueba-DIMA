import { Link } from '../router.jsx';
import { OSTEO_TYPES, FREE_REVIEW_POINTS } from '../data/content.js';
import { PageHero, Photo, Section, CtaBand } from '../components/ui.jsx';

export default function Osteopatia() {
  return (
    <>
      <PageHero
        kicker="Cuidado de la salud global del paciente"
        title="Osteopatía en Pozuelo"
        lead="Desarrollada por Andrew Taylor Still, la osteopatía estudia los desequilibrios biomecánicos, estructurales y funcionales, y en especial los trastornos del sistema músculo-esquelético."
      />

      <Section title="¿En qué consiste la osteopatía?">
        <div className="split split--center">
          <div className="prose">
            <p>
              Se basa en el concepto de que todos los sistemas del cuerpo trabajan conjuntamente y están
              relacionados, y por tanto <strong>los trastornos en un sistema pueden repercutir en el funcionamiento
              de los otros.</strong>
            </p>
          </div>
          <Photo name="osteopatia" ratio="3 / 2" />
        </div>
      </Section>

      <Section tone="cream" title="Completa revisión gratuita">
        <p className="section__intro">
          Queremos verte bien. Por eso todos nuestros pacientes tienen derecho a una revisión gratuita cada 6 meses,
          sin compromiso alguno, que consta de los siguientes puntos a revisar:
        </p>
        <ol className="steps">
          {FREE_REVIEW_POINTS.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ol>
        <p>
          <Link to="/reserva/?servicio=revision-gratuita" className="btn btn--primary">Reserva tu cita</Link>
        </p>
      </Section>

      <Section title="Tipos de osteopatía">
        <ul className="cards cards--3">
          {OSTEO_TYPES.map((t) => (
            <li key={t.title} className="card card--media">
              <Photo name={t.photo} ratio="3 / 2" sizes="(min-width: 900px) 33vw, 100vw" />
              <div className="card__body">
                <h3>{t.title}</h3>
                <p>{t.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </Section>

      <Section tone="cream" title="Osteopatía infantil">
        <p>
          También tratamos a bebés y niños de forma segura, natural y adaptada a cada etapa de su desarrollo.
        </p>
        <p>
          <Link to="/problema-materno-infantil/" className="btn btn--ghost">Ver tratamientos materno-infantiles</Link>
        </p>
      </Section>

      <CtaBand />
    </>
  );
}
