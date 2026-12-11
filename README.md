# Web de Centro Atlas

Web moderna, rápida y pensada primero para el móvil del **Centro Atlas** (osteopatía, fisioterapia y naturopatía en Pozuelo de Alarcón), con **reserva de citas** y un **panel de administración** para ver qué citas están pendientes y cuáles confirmadas.

Hecha con **React** y **IndexedDB** (la base de datos que lleva incorporada el navegador). No envía ningún correo electrónico.

---

## ⚠️ Lo más importante que debes saber (léelo antes de publicar)

**IndexedDB guarda los datos en el navegador de cada persona, no en un servidor.**

Eso significa que:

- Si una paciente pide cita desde **su móvil**, esa cita se guarda **en su móvil**. El panel del centro, abierto en **el ordenador del centro**, **no la verá**.
- El panel solo muestra lo que se haya guardado **en el mismo navegador** donde se abre.

Para una demostración o para probar el flujo completo, funciona perfectamente (pedir cita y verla en el panel desde el mismo navegador). Para **usarlo de verdad con pacientes** hace falta añadir un pequeño servidor o servicio de base de datos (por ejemplo Supabase o Firebase).

La web está preparada para ese paso: **todo el acceso a datos está en un solo archivo, `src/lib/db.js`**. Cambiar de IndexedDB a un servidor consiste en reescribir ese archivo; el resto de la web no se toca.

Otras limitaciones del panel por la misma razón:

- La contraseña del panel protege de miradas casuales en ese navegador, **no es seguridad real** (cualquiera con acceso al navegador podría borrar los datos del sitio).
- Si se borran los datos del navegador, se pierden las citas. El botón **Exportar CSV** del panel permite sacar una copia.

---

## Cómo ponerla en marcha (paso a paso)

Necesitas tener instalado [Node.js](https://nodejs.org) (versión 20 o superior).

1. Abre una terminal dentro de esta carpeta.
2. Instala lo necesario (solo la primera vez):
   ```
   npm install
   ```
3. Para verla mientras trabajas:
   ```
   npm run dev
   ```
   Abre la dirección que aparece (normalmente http://localhost:5173).
4. Para generar la versión final que se sube a internet:
   ```
   npm run build
   ```
   Se crea la carpeta `dist/`: **es lo que hay que subir al alojamiento**.
5. Para probar esa versión final en tu ordenador:
   ```
   npm run preview
   ```

## El panel de administración

- Dirección: `/admin/`
- **La primera vez** que se abre en un navegador, pide crear una contraseña (mínimo 8 caracteres). No hay ninguna contraseña "de fábrica".
- Muestra contadores de citas **pendientes**, **confirmadas**, de **hoy** y mensajes sin leer.
- Cada cita se puede **confirmar**, **cancelar**, **volver a pendiente** o **eliminar** (pide confirmar antes de borrar).
- Se puede buscar, filtrar por estado y **exportar a CSV** (se abre en Excel).
- Cuando se confirma o cancela una cita, el hueco se actualiza en la página de reserva.
- Si no hay citas, aparece un botón para cargar **citas de ejemplo** y ver cómo funciona.

## Cómo cambiar cosas

| Quiero cambiar… | Archivo |
|---|---|
| Teléfono, dirección, correo, enlace de Facebook | `src/data/site.js` |
| **Poner el logo oficial** | Copiar el archivo a `public/images/logo.webp` y en `src/data/site.js` poner `logoSrc: '/images/logo.webp'` |
| Textos, precios, servicios, packs, reseñas | `src/data/content.js` |
| Fotos | `src/data/images.js` (identificador de Unsplash o una ruta propia como `/images/foto.webp`) |
| Títulos y descripciones para Google | `src/seo.js` |
| Colores y tipografías | Variables al principio de `src/styles.css` |
| Horarios de las citas | `src/lib/slots.js` |

## Cómo está cuidado el SEO

- Cada página tiene su propio **título, descripción, URL canónica** y datos para redes sociales, con los textos de la web actual.
- `npm run build` genera **un HTML completo por página** (Google lee el contenido sin ejecutar JavaScript), además de `sitemap.xml`, `robots.txt` y `404.html`.
- Se mantienen las **mismas direcciones** que la web actual (`/osteopatia/`, `/agudo-cronico/`, `/tarifas/`, `/contacto/`…).
- Datos estructurados (`MedicalClinic` y migas de pan), un único `h1` por página y texto alternativo en todas las imágenes.
- `/admin/` está marcado como `noindex` y excluido del mapa del sitio.

## Móvil y rendimiento

- Diseño pensado primero para móvil, comprobado en anchos de **320, 360 y 390 px** en todas las páginas sin desbordamientos horizontales.
- Barra fija inferior con **Llamar** y **Pedir cita** en móvil.
- Imágenes con tamaño reservado, carga diferida y varias resoluciones; sin librerías pesadas (enrutador propio, sin dependencias extra).
- Botones y campos de tamaño táctil, campos a 16 px (evita el zoom en iPhone) y contraste de color accesible. El color de marca es un rojo granate (`#7F1D2D`) con texto blanco, que cumple el contraste recomendado.

## Publicar en un alojamiento

- **Netlify / Cloudflare Pages**: subir la carpeta `dist/` (ya incluye `_redirects`).
- **GitHub Pages**: construir con `VITE_BASE=/Prueba-DIMA/ npm run build` y publicar `dist/`.
- Con un dominio propio (`osteopatiaatlas.com`) no hace falta `VITE_BASE`. Si el dominio cambia, actualizar `url` en `src/data/site.js` y `SITE_URL` en `scripts/prerender.mjs`.

---

## Pendiente de completar

Cosas que no se han podido hacer o que necesitan decisión del centro:

1. **Logo oficial**: no se pudo descargar al repositorio. Ahora se muestra una versión en SVG con la "A" blanca sobre granate. Seguir el paso de la tabla de arriba.
2. **Subpáginas de la web actual** (unas 25: cada zona del cuerpo, tipos de osteopatía, cada deporte, cólicos del lactante, artículos, curso de oligoterapia…). Están migradas las páginas principales; las subpáginas hay que traerlas y, **mientras tanto, configurar redirecciones 301** desde las direcciones antiguas para no perder posicionamiento en Google.
3. **Horarios de citas**: se han supuesto de lunes a domingo, de 9:00 a 20:00, en huecos de una hora (las sesiones de 90 min ocupan dos). Confirmar los reales.
4. **Política de privacidad**: es un texto base. Sustituirlo por el vigente de la web actual (revisado por quien corresponda).
5. **Fotos**: son de banco gratuitas (Unsplash) enlazadas desde su servidor. Para máxima velocidad y control, descargarlas a `public/images/` y cambiar las rutas en `src/data/images.js`.
6. **Reseñas de Google**: son 5 textos copiados de la web actual; si se quiere el widget en vivo hay que integrarlo.
7. **Servidor para las citas** (ver el aviso del principio).
