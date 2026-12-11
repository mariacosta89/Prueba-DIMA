import { Link } from '../router.jsx';
import { SITE } from '../data/site.js';
import { photoProps } from '../data/images.js';

// Logotipo. Si SITE.logoSrc tiene la ruta del logo oficial, se usa; si no, versión SVG.
export function Logo({ light = false }) {
  if (SITE.logoSrc) {
    return <img className="logo-img" src={SITE.logoSrc} alt={`${SITE.name}, osteopatía y fisioterapia`} width="180" height="56" />;
  }
  return (
    <span className={`logo${light ? ' logo--light' : ''}`}>
      <svg className="logo__mark" viewBox="0 0 64 64" aria-hidden="true" focusable="false">
        <rect width="64" height="64" rx="14" fill="#7F1D2D" />
        <path d="M32 12 14 52h8l3.6-9h12.8l3.6 9h8L32 12Zm-4.2 24L32 25.6 36.2 36h-8.4Z" fill="#FFFFFF" />
      </svg>
      <span className="logo__text">
        <strong>Centro Atlas</strong>
        <small>Osteopatía · Fisioterapia · Naturopatía</small>
      </span>
    </span>
  );
}

// Imagen con tamaño reservado (evita saltos de diseño) y carga diferida.
export function Photo({ name, eager = false, sizes = '(min-width: 900px) 50vw, 100vw', ratio = '4 / 3', className = '' }) {
  const p = photoProps(name);
  return (
    <img
      className={`photo ${className}`}
      style={{ aspectRatio: ratio }}
      src={p.src}
      srcSet={p.srcSet}
      sizes={sizes}
      alt={p.alt}
      loading={eager ? 'eager' : 'lazy'}
      fetchPriority={eager ? 'high' : undefined}
      decoding="async"
      width="800"
      height="600"
    />
  );
}

const ICONS = {
  spine: (
    <>
      <circle cx="24" cy="9" r="4" />
      <rect x="19" y="16" width="10" height="5" rx="2" />
      <rect x="19" y="24" width="10" height="5" rx="2" />
      <rect x="19" y="32" width="10" height="5" rx="2" />
      <rect x="19" y="40" width="10" height="5" rx="2" />
    </>
  ),
  baby: (
    <>
      <circle cx="24" cy="18" r="9" />
      <path d="M17 33c2 3 5 4 7 4s5-1 7-4c3 2 6 6 6 10H11c0-4 3-8 6-10Z" />
    </>
  ),
  organ: (
    <path d="M24 8c4 0 8 2 9 6 4 1 8 5 8 11 0 7-6 14-17 14S7 32 7 25c0-6 4-10 8-11 1-4 5-6 9-6Z" />
  ),
  sport: (
    <>
      <circle cx="24" cy="24" r="15" />
      <path d="M24 9v30M9 24h30M14 13c4 4 4 18 0 22M34 13c-4 4-4 18 0 22" />
    </>
  ),
  phone: (
    <path d="M14 8h6l3 8-4 3c2 4 5 7 9 9l3-4 8 3v6c0 2-2 4-4 4C20 37 11 28 10 12c0-2 2-4 4-4Z" />
  ),
};

export function Icon({ name, size = 28, filled = false }) {
  return (
    <svg
      className="icon"
      width={size}
      height={size}
      viewBox="0 0 48 48"
      aria-hidden="true"
      focusable="false"
      fill={filled ? 'currentColor' : 'none'}
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {ICONS[name]}
    </svg>
  );
}

export function PageHero({ title, kicker, lead, children }) {
  return (
    <section className="page-hero">
      <div className="container">
        {kicker && <p className="kicker">{kicker}</p>}
        <h1>{title}</h1>
        {lead && <p className="lead">{lead}</p>}
        {children}
      </div>
    </section>
  );
}

export function Section({ id, title, intro, tone = 'plain', children, headingLevel = 2 }) {
  const H = `h${headingLevel}`;
  return (
    <section id={id} className={`section section--${tone}`}>
      <div className="container">
        {title && (
          <header className="section__head">
            <H>{title}</H>
            {intro && <p className="section__intro">{intro}</p>}
          </header>
        )}
        {children}
      </div>
    </section>
  );
}

export function CtaBand({ title = '¿Tienes molestias o llevas tiempo sin encontrar solución?', text = 'Consúltanos sin compromiso. En Pozuelo, seguro que podemos ayudarte.' }) {
  return (
    <section className="cta-band">
      <div className="container cta-band__inner">
        <div>
          <h2>{title}</h2>
          <p>{text}</p>
        </div>
        <div className="cta-band__actions">
          <Link to="/reserva/" className="btn btn--primary">Pedir cita</Link>
          <a href={SITE.phoneHref} className="btn btn--ghost">Llamar al {SITE.phone}</a>
        </div>
      </div>
    </section>
  );
}
