// Genera una página HTML por cada ruta (para que Google lea el contenido sin ejecutar JavaScript),
// además de sitemap.xml y 404.html. Se ejecuta solo al hacer `npm run build`.
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const root = resolve(import.meta.dirname, '..');
const dist = join(root, 'dist');
const serverEntry = join(root, 'dist-server', 'entry-server.js');
const SITE_URL = 'https://osteopatiaatlas.com';

const { render, ROUTES } = await import(pathToFileURL(serverEntry).href);
const template = await readFile(join(dist, 'index.html'), 'utf8');

if (!template.includes('<!--app-head-->') || !template.includes('<!--app-html-->')) {
  throw new Error('index.html no contiene los marcadores <!--app-head--> y <!--app-html-->');
}

function fill(head, html) {
  return template.replace('<!--app-head-->', () => head).replace('<!--app-html-->', () => html);
}

const paths = Object.keys(ROUTES);
for (const path of paths) {
  const { html, head } = render(path);
  const file = path === '/' ? join(dist, 'index.html') : join(dist, path, 'index.html');
  await mkdir(dirname(file), { recursive: true });
  await writeFile(file, fill(head, html));
}

// Página 404 (la usan GitHub Pages, Netlify, etc. para direcciones que no existen).
const notFound = render('/pagina-no-encontrada');
await writeFile(join(dist, '404.html'), fill(notFound.head, notFound.html));

// Mapa del sitio: solo las páginas públicas.
const urls = paths
  .filter((p) => !ROUTES[p].noindex)
  .map((p) => `  <url><loc>${SITE_URL}${p === '/' ? '/' : `${p}/`}</loc></url>`)
  .join('\n');
await writeFile(
  join(dist, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
);
await writeFile(
  join(dist, 'robots.txt'),
  `User-agent: *\nAllow: /\nDisallow: /admin/\n\nSitemap: ${SITE_URL}/sitemap.xml\n`,
);

console.log(`Prerender listo: ${paths.length} páginas + 404.html + sitemap.xml + robots.txt`);
