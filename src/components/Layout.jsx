import { useEffect, useState } from 'react';
import { Link, useRouter } from '../router.jsx';
import { SITE } from '../data/site.js';
import { Logo, Icon } from './ui.jsx';

const NAV = [
  { to: '/osteopatia/', label: 'Osteopatía' },
  { to: '/agudo-cronico/', label: 'Dolor agudo y crónico' },
  { to: '/problema-materno-infantil/', label: 'Materno-infantil' },
  { to: '/dolor-organico/', label: 'Dolor orgánico' },
  { to: '/problemas-derivados-del-deporte/', label: 'Deporte' },
  { to: '/tarifas/', label: 'Tarifas' },
  { to: '/contacto/', label: 'Contacto' },
];

const isActive = (path, to) => path === to.replace(/\/$/, '');

export function Header() {
  const { path } = useRouter();
  const [open, setOpen] = useState(false);

  // Cierra el menú móvil al cambiar de página.
  useEffect(() => setOpen(false), [path]);

  return (
    <header className="header">
      <a className="skip-link" href="#contenido">Ir al contenido</a>
      <div className="container header__bar">
        <Link to="/" className="header__logo" aria-label="Centro Atlas, ir al inicio">
          <Logo />
        </Link>
        <button
          type="button"
          className="menu-toggle"
          aria-expanded={open}
          aria-controls="menu-principal"
          onClick={() => setOpen((v) => !v)}
        >
          <span className="menu-toggle__bars" aria-hidden="true" />
          <span className="sr-only">{open ? 'Cerrar menú' : 'Abrir menú'}</span>
        </button>
        <nav id="menu-principal" className={`nav${open ? ' nav--open' : ''}`} aria-label="Principal">
          <ul>
            {NAV.map((item) => (
              <li key={item.to}>
                <Link to={item.to} aria-current={isActive(path, item.to) ? 'page' : undefined}>
                  {item.label}
                </Link>
              </li>
            ))}
            <li className="nav__cta">
              <Link to="/reserva/" className="btn btn--primary btn--small">Pedir cita</Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div>
          <Logo light />
          <p className="footer__about">
            Salud global del paciente: osteopatía, fisioterapia y naturopatía en Pozuelo de Alarcón, Madrid.
          </p>
        </div>
        <div>
          <h2 className="footer__title">Contacto</h2>
          <address>
            {SITE.address.street}
            <br />
            {SITE.address.postalCode} {SITE.address.city}, {SITE.address.region}
            <br />
            <a href={SITE.phoneHref}>{SITE.phone}</a>
            <br />
            <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
            <br />
            <a href={SITE.mapsUrl} target="_blank" rel="noopener noreferrer">Cómo llegar</a>
          </address>
        </div>
        <div>
          <h2 className="footer__title">Servicios</h2>
          <ul className="footer__list">
            {NAV.slice(0, 6).map((item) => (
              <li key={item.to}>
                <Link to={item.to}>{item.label}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="footer__title">Centro</h2>
          <ul className="footer__list">
            <li><Link to="/reserva/">Pedir cita</Link></li>
            <li><Link to="/contacto/">Contacto</Link></li>
            <li><Link to="/politica-de-privacidad/">Política de privacidad</Link></li>
            <li><a href={SITE.facebook} target="_blank" rel="noopener noreferrer">Facebook</a></li>
          </ul>
        </div>
      </div>
      <div className="container footer__legal">
        <p>
          © {SITE.legalName}. Fotografías de{' '}
          <a href="https://unsplash.com" target="_blank" rel="noopener noreferrer">Unsplash</a>.
        </p>
      </div>
    </footer>
  );
}

// Barra fija en móvil: llamar o pedir cita siempre a mano.
export function StickyCta() {
  const { path } = useRouter();
  if (path === '/reserva' || path === '/admin') return null;
  return (
    <div className="sticky-cta">
      <a href={SITE.phoneHref} className="btn btn--ghost btn--small">
        <Icon name="phone" size={18} /> Llamar
      </a>
      <Link to="/reserva/" className="btn btn--primary btn--small">Pedir cita</Link>
    </div>
  );
}
