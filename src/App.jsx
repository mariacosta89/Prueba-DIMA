import { useEffect, useRef } from 'react';
import { Router, useRouter } from './router.jsx';
import { applyHead, getHead } from './seo.js';
import { setupReveal } from './lib/reveal.js';
import { Header, Footer, StickyCta } from './components/Layout.jsx';
import Home from './pages/Home.jsx';
import Osteopatia from './pages/Osteopatia.jsx';
import DolorAgudoCronico from './pages/DolorAgudoCronico.jsx';
import MaternoInfantil from './pages/MaternoInfantil.jsx';
import DolorOrganico from './pages/DolorOrganico.jsx';
import Deporte from './pages/Deporte.jsx';
import Tarifas from './pages/Tarifas.jsx';
import Contacto from './pages/Contacto.jsx';
import Reserva from './pages/Reserva.jsx';
import Privacidad from './pages/Privacidad.jsx';
import Admin from './pages/Admin.jsx';
import NotFound from './pages/NotFound.jsx';

const PAGES = {
  '/': Home,
  '/osteopatia': Osteopatia,
  '/agudo-cronico': DolorAgudoCronico,
  '/problema-materno-infantil': MaternoInfantil,
  '/dolor-organico': DolorOrganico,
  '/problemas-derivados-del-deporte': Deporte,
  '/tarifas': Tarifas,
  '/contacto': Contacto,
  '/reserva': Reserva,
  '/politica-de-privacidad': Privacidad,
  '/admin': Admin,
};

function Shell() {
  const { path } = useRouter();
  const Page = PAGES[path] || NotFound;
  const first = useRef(true);
  const main = useRef(null);

  useEffect(() => {
    applyHead(getHead(path));
    // En el primer pintado no se mueve el foco; al navegar, sí (accesibilidad con lector de pantalla).
    if (first.current) first.current = false;
    else main.current?.focus({ preventScroll: true });
    // Aparición al hacer scroll: no en el panel ni en el formulario de reserva (zonas de trabajo).
    if (path === '/admin' || path === '/reserva') return undefined;
    return setupReveal();
  }, [path]);

  return (
    <>
      <Header />
      <main id="contenido" ref={main} tabIndex={-1}>
        <Page />
      </main>
      <Footer />
      <StickyCta />
    </>
  );
}

export default function App({ url }) {
  return (
    <Router url={url}>
      <Shell />
    </Router>
  );
}
