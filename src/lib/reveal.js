// Aparición suave al hacer scroll.
// Solo toca los elementos que están POR DEBAJO de la pantalla al cargar la página:
// el contenido visible desde el principio no se oculta nunca (no hay parpadeos)
// y, sin JavaScript, todo se ve normal (el HTML prerenderizado no cambia).

const SELECTOR = '.section__head, .card, .reviews, .split, .notice, .cta-band__inner';
const MAX_STAGGER = 4; // como mucho 4 escalones de retraso
const STEP_MS = 60;

export function setupReveal() {
  if (typeof IntersectionObserver === 'undefined') return () => {};

  const io = new IntersectionObserver(
    (entries) => {
      let n = 0; // escalón dentro de este grupo: solo se escalonan los que entran a la vez
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const el = entry.target;
        io.unobserve(el);
        el.style.setProperty('--reveal-delay', `${Math.min(n++, MAX_STAGGER) * STEP_MS}ms`);
        el.setAttribute('data-reveal', 'in');
        // Al terminar se quita el atributo para que las transiciones propias del elemento (hover...) vuelvan a funcionar.
        const done = () => {
          el.removeAttribute('data-reveal');
          el.style.removeProperty('--reveal-delay');
        };
        el.addEventListener('transitionend', done, { once: true });
        setTimeout(done, 1200); // red de seguridad
      }
    },
    { threshold: 0.01 } // sin margen negativo: así un elemento pegado al final de la página siempre llega a revelarse
  );

  document.querySelectorAll(`main ${SELECTOR.split(', ').join(', main ')}`).forEach((el) => {
    // Si ya está en pantalla (o por encima), se deja tal cual.
    if (el.getBoundingClientRect().top < window.innerHeight) return;
    el.setAttribute('data-reveal', '');
    io.observe(el);
  });

  return () => io.disconnect();
}
