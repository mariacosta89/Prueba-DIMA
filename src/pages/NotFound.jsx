import { Link } from '../router.jsx';
import { PageHero } from '../components/ui.jsx';

export default function NotFound() {
  return (
    <PageHero title="No encontramos esa página" lead="Puede que el enlace esté desfasado. Prueba desde el inicio o pide tu cita directamente.">
      <div className="hero__actions">
        <Link to="/" className="btn btn--primary">Ir al inicio</Link>
        <Link to="/reserva/" className="btn btn--ghost">Pedir cita</Link>
      </div>
    </PageHero>
  );
}
