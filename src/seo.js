// SEO: título, descripción, URL canónica, Open Graph y datos estructurados de cada página.
// Se usa tanto en el navegador (al navegar) como al generar el HTML estático (npm run build).
import { SITE, SITE_TITLE } from './data/site.js';
import { PHOTOS } from './data/images.js';

export const ROUTES = {
  '/': {
    title: 'Osteopatía Atlas | Fisioterapia y Osteopatía en Pozuelo',
    description:
      'Descubre Osteopatía Atlas, tu centro osteopático en Pozuelo. Tratamientos personalizados para mejorar tu salud, eliminar dolores y recuperar el equilibrio natural de tu cuerpo.',
    name: 'Inicio',
  },
  '/osteopatia': {
    title: 'Osteopatía en Pozuelo | Osteopatía Atlas',
    description:
      'Mejora tu salud con tratamientos de osteopatía en Pozuelo. En Clínica Atlas te ayudamos a aliviar dolores y recuperar tu bienestar de forma natural.',
    name: 'Osteopatía',
  },
  '/agudo-cronico': {
    title: 'Dolor agudo y crónico en Pozuelo | Osteopatía Atlas',
    description:
      'Tratamos el dolor agudo y crónico en Pozuelo con osteopatía, fisioterapia y naturopatía. Recupera tu calidad de vida en Clínica Atlas Madrid.',
    name: 'Dolor agudo y crónico',
  },
  '/problema-materno-infantil': {
    title: 'Osteopatía materno-infantil en Pozuelo | Osteopatía Atlas',
    description:
      'Acompañamos a madres y bebés con osteopatía en Pozuelo. Tratamientos naturales para embarazo, parto y desarrollo infantil en Clínica Atlas.',
    name: 'Materno-infantil',
  },
  '/dolor-organico': {
    title: 'Dolor orgánico en Pozuelo | Osteopatía Atlas',
    description:
      'Tratamos el dolor orgánico con osteopatía en Pozuelo. Mejora tu salud visceral y funcional de forma natural en Clínica Atlas Madrid.',
    name: 'Dolor orgánico',
  },
  '/problemas-derivados-del-deporte': {
    title: 'Lesiones deportivas en Pozuelo | Osteopatía Atlas',
    description:
      'Prevención y tratamiento de lesiones deportivas en Pozuelo. Recupera tu rendimiento con osteopatía y fisioterapia en Clínica Atlas Madrid.',
    name: 'Lesiones deportivas',
  },
  '/tarifas': {
    title: 'Tarifas y Precios | Centro Osteopático Atlas',
    description:
      'Consulta las tarifas del Centro Osteopático Atlas en Pozuelo de Alarcón: precios de osteopatía, fisioterapia, naturopatía y servicios complementarios.',
    name: 'Tarifas',
  },
  '/contacto': {
    title: 'Contacta con Osteopatía Atlas | Cita en Pozuelo',
    description:
      'Contacta con el Centro Osteopático Atlas en Pozuelo de Alarcón. Solicita cita para osteopatía, fisioterapia, naturopatía o resuelve tus dudas aquí.',
    name: 'Contacto',
  },
  '/reserva': {
    title: 'Pedir cita online | Osteopatía Atlas Pozuelo',
    description:
      'Reserva tu cita en el Centro Osteopático Atlas de Pozuelo de Alarcón: elige servicio, día y hora y te confirmamos la cita.',
    name: 'Pedir cita',
  },
  '/politica-de-privacidad': {
    title: 'Política de privacidad | Osteopatía Atlas',
    description: 'Información sobre el tratamiento de los datos personales en el Centro Osteopático Atlas.',
    name: 'Política de privacidad',
  },
  '/admin': {
    title: 'Panel de administración | Centro Atlas',
    description: 'Gestión de citas del Centro Atlas.',
    name: 'Panel de administración',
    noindex: true,
  },
};

export const NOT_FOUND = {
  title: 'Página no encontrada | Osteopatía Atlas',
  description: 'La página que buscas no existe. Vuelve al inicio del Centro Atlas en Pozuelo.',
  name: 'No encontrada',
  noindex: true,
};

export const canonicalFor = (path) => `${SITE.url}${path === '/' ? '/' : `${path}/`}`;

function localBusiness() {
  return {
    '@context': 'https://schema.org',
    '@type': 'MedicalClinic',
    '@id': `${SITE.url}/#clinic`,
    name: SITE.legalName,
    url: `${SITE.url}/`,
    telephone: '+34917155778',
    email: SITE.email,
    image: `https://images.unsplash.com/${PHOTOS.hero.id}?auto=format&fit=crop&w=1200&q=70`,
    description: ROUTES['/'].description,
    address: {
      '@type': 'PostalAddress',
      streetAddress: SITE.address.street,
      postalCode: SITE.address.postalCode,
      addressLocality: SITE.address.city,
      addressRegion: SITE.address.region,
      addressCountry: SITE.address.country,
    },
    sameAs: [SITE.facebook],
    availableService: ['Osteopatía', 'Fisioterapia', 'Naturopatía', 'Nutrición', 'Homeopatía'].map((name) => ({
      '@type': 'MedicalTherapy',
      name,
    })),
  };
}

function breadcrumbs(path, name) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Inicio', item: `${SITE.url}/` },
      { '@type': 'ListItem', position: 2, name, item: canonicalFor(path) },
    ],
  };
}

export function getHead(path) {
  const route = ROUTES[path] || NOT_FOUND;
  const known = Boolean(ROUTES[path]);
  const jsonLd = [];
  if (path === '/') jsonLd.push(localBusiness());
  else if (known && !route.noindex) jsonLd.push(breadcrumbs(path, route.name));
  return {
    title: route.title,
    description: route.description,
    canonical: known ? canonicalFor(path) : null,
    robots: route.noindex ? 'noindex, nofollow' : 'index, follow, max-image-preview:large',
    image: `https://images.unsplash.com/${PHOTOS.hero.id}?auto=format&fit=crop&w=1200&q=70`,
    jsonLd,
  };
}

const esc = (s) =>
  String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

// HTML del <head> para el HTML estático (sin JavaScript, lo leen los buscadores).
export function headToHtml(head) {
  const tags = [
    `<title>${esc(head.title)}</title>`,
    `<meta name="description" content="${esc(head.description)}" />`,
    `<meta name="robots" content="${esc(head.robots)}" />`,
    head.canonical ? `<link rel="canonical" href="${esc(head.canonical)}" />` : '',
    `<meta property="og:type" content="website" />`,
    `<meta property="og:locale" content="es_ES" />`,
    `<meta property="og:site_name" content="${esc(SITE_TITLE)}" />`,
    `<meta property="og:title" content="${esc(head.title)}" />`,
    `<meta property="og:description" content="${esc(head.description)}" />`,
    head.canonical ? `<meta property="og:url" content="${esc(head.canonical)}" />` : '',
    `<meta property="og:image" content="${esc(head.image)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    ...head.jsonLd.map((j) => `<script type="application/ld+json">${JSON.stringify(j).replace(/</g, '\\u003c')}</script>`),
  ];
  return tags.filter(Boolean).join('\n    ');
}

function setMeta(selector, attr, value, create) {
  let el = document.head.querySelector(selector);
  if (!el && create) {
    el = document.createElement(create.tag);
    Object.entries(create.attrs).forEach(([k, v]) => el.setAttribute(k, v));
    document.head.appendChild(el);
  }
  if (el) el.setAttribute(attr, value);
}

// Actualiza el <head> al navegar sin recargar la página.
export function applyHead(head) {
  document.title = head.title;
  setMeta('meta[name="description"]', 'content', head.description, { tag: 'meta', attrs: { name: 'description' } });
  setMeta('meta[name="robots"]', 'content', head.robots, { tag: 'meta', attrs: { name: 'robots' } });
  setMeta('meta[property="og:title"]', 'content', head.title, { tag: 'meta', attrs: { property: 'og:title' } });
  setMeta('meta[property="og:description"]', 'content', head.description, {
    tag: 'meta',
    attrs: { property: 'og:description' },
  });
  const canonical = document.head.querySelector('link[rel="canonical"]');
  if (head.canonical) {
    setMeta('link[rel="canonical"]', 'href', head.canonical, { tag: 'link', attrs: { rel: 'canonical' } });
    setMeta('meta[property="og:url"]', 'content', head.canonical, { tag: 'meta', attrs: { property: 'og:url' } });
  } else if (canonical) {
    canonical.remove();
  }
  document.head.querySelectorAll('script[type="application/ld+json"]').forEach((n) => n.remove());
  head.jsonLd.forEach((j) => {
    const s = document.createElement('script');
    s.type = 'application/ld+json';
    s.textContent = JSON.stringify(j);
    document.head.appendChild(s);
  });
}
