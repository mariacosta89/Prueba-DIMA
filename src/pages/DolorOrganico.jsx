import { PageHero, Photo, Section, CtaBand } from '../components/ui.jsx';

export default function DolorOrganico() {
  return (
    <>
      <PageHero
        kicker="¡No te resignes a vivir con dolor!"
        title="Dolor orgánico en Pozuelo"
        lead="Dolor orgánico complejo, crónico y de larga duración. Generalmente causado por múltiples factores, también requiere diversos enfoques."
      />

      <Section title="Qué tratamos">
        <div className="split split--center">
          <div className="prose">
            <p>
              Trastornos viscerales como la <strong>dismenorrea</strong> o el{' '}
              <strong>síndrome del intestino irritable</strong>, así como <strong>asma</strong> y{' '}
              <strong>cefaleas</strong>.
            </p>
            <p>
              Ofrecemos soluciones para pacientes que llevan años sufriendo dolor. ¡Infórmate sin compromiso!
            </p>
          </div>
          <Photo name="organico" ratio="3 / 2" />
        </div>
      </Section>

      <CtaBand title="¿Llevas años conviviendo con el dolor?" text="Cuéntanos tu caso y valoramos juntos cómo abordarlo." />
    </>
  );
}
