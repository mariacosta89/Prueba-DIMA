import { renderToString } from 'react-dom/server';
import App from './App.jsx';
import { ROUTES, NOT_FOUND, getHead, headToHtml } from './seo.js';

export { ROUTES };

// Devuelve el HTML de una ruta y su bloque <head> (lo usa scripts/prerender.mjs).
export function render(path) {
  const html = renderToString(<App url={path === '/' ? '/' : `${path}/`} />);
  return { html, head: headToHtml(getHead(path)) };
}

export const notFoundRoute = NOT_FOUND;
