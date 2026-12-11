// Fotografías de banco gratuitas (Unsplash License: uso libre, incluido comercial).
// Para cambiar una foto basta con sustituir el identificador por otro de unsplash.com,
// o con poner una ruta propia que empiece por "/" (por ejemplo "/images/consulta.webp").
export const PHOTOS = {
  hero: { id: 'photo-1706353399656-210cca727a33', alt: 'Fisioterapeuta tratando la espalda de un paciente', by: 'Marc Zeman' },
  osteopatia: { id: 'photo-1519824145371-296894a0daa9', alt: 'Masaje terapéutico en la espalda', by: 'Toa Heftiba' },
  fisioterapia: { id: 'photo-1649751361457-01d3a696c7e6', alt: 'Exploración de la pierna de un paciente', by: 'yury kirillov' },
  espalda: { id: 'photo-1745327883508-b6cd32e5dde5', alt: 'Terapeuta realizando un masaje de espalda', by: 'Jakub Klucký' },
  materno: { id: 'photo-1583710457367-47de0ea21fef', alt: 'Madre con su bebé en brazos', by: 'Hollie Santos' },
  bebe: { id: 'photo-1582486225644-aeacf6aa0b1b', alt: 'Mano de un adulto sosteniendo la mano de un bebé', by: 'Nathan Dumlao' },
  naturopatia: { id: 'photo-1545840716-c82e9eec6930', alt: 'Frascos con hierbas y especias secas', by: 'Bundo Kim' },
  organico: { id: 'photo-1514733670139-4d87a1941d55', alt: 'Taza de infusión sobre una mesa de madera', by: 'Lisa Hobbs' },
  padel: { id: 'photo-1658723826297-fe4d1b1e6600', alt: 'Palas de pádel y pelotas amarillas en una pista azul', by: 'Sergio Contreras' },
  golf: { id: 'photo-1592937238247-cd0090e02f65', alt: 'Campo de golf con árboles al fondo', by: 'Matthew McBrayer' },
  futbol: { id: 'photo-1575361204480-aadea25e6e68', alt: 'Balón de fútbol sobre el césped', by: 'Wesley Tingey' },
  triatlon: { id: 'photo-1516147697747-02adcafd3fda', alt: 'Tres ciclistas en carretera', by: 'paolo candelo' },
  contacto: { id: 'photo-1639162906614-0603b0ae95fd', alt: 'Persona recibiendo un masaje de espalda', by: 'Simon HUMLER' },
};

const WIDTHS = [480, 800, 1200];

function url(photo, w) {
  if (photo.id.startsWith('/')) return photo.id;
  return `https://images.unsplash.com/${photo.id}?auto=format&fit=crop&w=${w}&q=70`;
}

export function photoProps(key) {
  const photo = PHOTOS[key];
  const external = !photo.id.startsWith('/');
  return {
    src: url(photo, 800),
    srcSet: external ? WIDTHS.map((w) => `${url(photo, w)} ${w}w`).join(', ') : undefined,
    alt: photo.alt,
  };
}
