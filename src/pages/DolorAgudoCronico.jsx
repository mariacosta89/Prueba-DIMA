import { Link } from '../router.jsx';
import { PAIN_ISSUES, BODY_ZONES } from '../data/content.js';
import { PageHero, Photo, Section, CtaBand } from '../components/ui.jsx';

export default function DolorAgudoCronico() {
  return (
    <>
      <PageHero
        kicker="¡Libérate del dolor!"
        title="Dolor agudo y crónico en Pozuelo"
        lead="En Osteopatía Atlas tratamos tanto trastornos agudos (de aparición reciente y origen musculoesquelético) como trastornos crónicos que persisten más de 2-3 meses."
      />

      <Section title="Problemas que abordamos">
        <div className="split split--center">
          <div>
            <ul className="chips">
              {PAIN_ISSUES.map((issue) => (
                <li key={issue}>{issue}</li>
              ))}
            </ul>
            <p>
              Gracias a un enfoque integrador basado en <strong>osteopatía, fisioterapia y naturopatía</strong>,
              personalizamos cada tratamiento según la causa y evolución del problema.
            </p>
          </div>
          <Photo name="espalda" ratio="3 / 2" />
        </div>
      </Section>

      <Section tone="cream" title="Tratamos cada zona del cuerpo" intro="Citas disponibles de lunes a domingo para todas las zonas.">
        <ul className="cards cards--3 zones">
          {BODY_ZONES.map((zone, i) => (
            <li key={zone} className="card zone">
              <span className="zone__num" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
              <h3>{zone}</h3>
              <Link to="/reserva/" className="link-arrow">Reservar</Link>
            </li>
          ))}
        </ul>
      </Section>

      <CtaBand />
    </>
  );
}
