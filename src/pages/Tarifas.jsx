import { Link } from '../router.jsx';
import { SITE } from '../data/site.js';
import { SERVICES, PROGRAMS, BONOS_NOTICE, euro } from '../data/content.js';
import { PageHero, Section, CtaBand } from '../components/ui.jsx';

export default function Tarifas() {
  return (
    <>
      <PageHero
        kicker="Tarifas y promociones para todos"
        title="Tarifas y precios"
        lead="Te lo ponemos fácil para que puedas contar con nosotros siempre que lo necesites."
      />

      <Section title="Sesiones individuales">
        <ul className="cards cards--3">
          {SERVICES.filter((s) => !s.hidden).map((s) => (
            <li key={s.id} className="card price">
              <h3>{s.name}</h3>
              <p className="price__amount">{euro(s.price)}</p>
              <p className="price__duration">Duración: {s.minutes}&apos;</p>
              <p>{s.text}</p>
              <Link to={`/reserva/?servicio=${s.id}`} className="btn btn--primary btn--small">Pedir cita</Link>
            </li>
          ))}
        </ul>
        <p className="notice"><strong>Aviso sobre bonos:</strong> {BONOS_NOTICE}</p>
      </Section>

      <Section tone="cream" title="Programas de tratamiento">
        <ul className="cards cards--2">
          {PROGRAMS.map((p) => (
            <li key={p.name} className="card price">
              <h3>{p.name}</h3>
              <p className="price__amount">{euro(p.price)}</p>
              <p>{p.text}</p>
              <p><strong>Ideal para:</strong> {p.ideal}</p>
              <a href={SITE.mobileHref} className="btn btn--ghost btn--small">+ Información · {SITE.mobile}</a>
            </li>
          ))}
        </ul>
      </Section>

      <CtaBand title="¿No sabes qué programa te conviene?" text="Cuéntanos tu caso y te orientamos sin compromiso." />
    </>
  );
}
