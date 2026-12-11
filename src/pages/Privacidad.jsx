import { SITE } from '../data/site.js';
import { PageHero, Section } from '../components/ui.jsx';

// TEXTO BASE: debe revisarlo el centro (o su asesor legal) y sustituirlo por la política vigente
// de https://osteopatiaatlas.com/politica-de-privacidad/ antes de publicar.
export default function Privacidad() {
  return (
    <>
      <PageHero title="Política de privacidad" />
      <Section>
        <div className="prose prose--narrow">
          <h2>Responsable del tratamiento</h2>
          <p>
            {SITE.legalName}. {SITE.address.street}, {SITE.address.postalCode} {SITE.address.city}, {SITE.address.region}.
            Correo electrónico: <a href={`mailto:${SITE.email}`}>{SITE.email}</a>. Teléfono: {SITE.phone}.
          </p>
          <h2>Finalidad</h2>
          <p>
            Gestionar las solicitudes de cita y atender las consultas que nos envías a través de los formularios de
            esta web.
          </p>
          <h2>Datos que tratamos</h2>
          <p>
            Los que nos facilitas en los formularios: nombre, teléfono, correo electrónico, servicio y fecha
            solicitados, y el texto de tu mensaje o de tus comentarios.
          </p>
          <h2>Derechos</h2>
          <p>
            Puedes ejercer tus derechos de acceso, rectificación, supresión, oposición, limitación y portabilidad
            escribiendo a <a href={`mailto:${SITE.email}`}>{SITE.email}</a>.
          </p>
        </div>
      </Section>
    </>
  );
}
