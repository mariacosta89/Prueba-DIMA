import { SPORTS } from '../data/content.js';
import { PageHero, Photo, Section, CtaBand } from '../components/ui.jsx';

export default function Deporte() {
  return (
    <>
      <PageHero
        kicker="Mantente al más alto nivel"
        title="Lesiones deportivas en Pozuelo"
        lead="Tratamos a deportistas de élite con lesiones específicas del golf, pádel, tenis, triatlón… Aumenta tu rendimiento con nuestros programas específicos."
      />

      <Section title="Deportes que atendemos">
        <ul className="cards cards--2">
          {SPORTS.map((s) => (
            <li key={s.title} className="card card--media">
              <Photo name={s.photo} ratio="3 / 2" sizes="(min-width: 900px) 40vw, 100vw" />
              <div className="card__body">
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </Section>

      <CtaBand title="¿Quieres volver a tu mejor nivel?" text="Pide cita y diseñamos un plan para tu deporte." />
    </>
  );
}
