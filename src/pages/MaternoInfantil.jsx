import { MATERNAL } from '../data/content.js';
import { PageHero, Photo, Section, CtaBand } from '../components/ui.jsx';

export default function MaternoInfantil() {
  return (
    <>
      <PageHero
        kicker="Disfruta de este momento único"
        title="Osteopatía materno-infantil en Pozuelo"
        lead="En Osteopatía Atlas acompañamos a la madre durante el embarazo para ayudarla a mantener su equilibrio físico y emocional, con técnicas naturales y seguras."
      />

      <Section title="Embarazo y maternidad">
        <div className="split split--center">
          <div className="prose">
            <p>
              Aliviamos molestias frecuentes como {MATERNAL.pregnancyIssues}.
            </p>
            <p>
              Si estás <strong>embarazada</strong> y te preocupa alguna molestia o síntoma, nuestro equipo de{' '}
              <strong>matronas y osteópatas especializados</strong> te puede ayudar con un enfoque respetuoso y
              personalizado.
            </p>
          </div>
          <Photo name="materno" ratio="3 / 2" />
        </div>
        <ul className="chips chips--lg">
          {MATERNAL.mujer.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </Section>

      <Section tone="cream" title="Bebés y niños">
        <div className="split split--center">
          <Photo name="bebe" ratio="3 / 2" />
          <div className="prose">
            <p>
              También tratamos a bebés y niños con <strong>osteopatía pediátrica</strong> (osteopatía infantil) de
              forma segura, natural y adaptada a cada etapa de desarrollo. Atendemos consultas habituales como:
            </p>
            <ul className="ticks">
              {MATERNAL.childIssues.map((i) => (
                <li key={i}>{i}</li>
              ))}
            </ul>
          </div>
        </div>
        <ul className="chips chips--lg">
          {MATERNAL.ninos.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <p>
          Confía en la experiencia de nuestro centro en Pozuelo para cuidar de ti y de tu hijo desde un enfoque
          integral y preventivo.
        </p>
      </Section>

      <CtaBand
        title="¿Dudas sobre cómo puede ayudarte la osteopatía?"
        text="Contáctanos sin compromiso: te orientamos durante el embarazo o con tu bebé."
      />
    </>
  );
}
