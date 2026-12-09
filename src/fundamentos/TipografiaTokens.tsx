import { useId } from 'react';
import data from '../tokens/figma-tokens.json';
import { textClass } from '../tokens/names.js';
import { Datos, Page, Section } from './comunes';
import { tipografia } from './descripciones-tokens';

type TextStyle = (typeof data.textStyles)[number];

function Ficha({ style }: { style: TextStyle }) {
  const id = useId();
  const info = tipografia[style.name];
  return (
    <article className="fx-card" aria-labelledby={id}>
      <div className="fx-specimen">
        <p className={textClass(style.name)}>{info.muestra}</p>
      </div>
      <div className="fx-body">
        <h4 id={id} className={`fx-name ${textClass('Paragraphs/P - 16 Bold')}`}>{style.name}</h4>
        <p className="fx-use"><strong>Úsalo para:</strong> {info.uso}</p>
        <p><strong>Dónde aparece:</strong> {info.donde}</p>
        {info.aviso && <p className="fx-note"><strong>Ojo:</strong> {info.aviso}</p>}
        <Datos items={[
          ['Peso', `${style.weight} · Font/Weight/${style.weight}`],
          ['Tamaño', `${style.size}px · Size/Size/${style.size}`],
          ['Interlineado', `${style.lineHeight}%`],
          ['Espaciado', `${style.letterSpacing}%`],
          ['Clase CSS', <code>.{textClass(style.name)}</code>],
        ]} />
      </div>
    </article>
  );
}

const GROUPS = [
  { prefix: 'Headings/', title: 'Headings', intro: 'Títulos y subtítulos. El estilo visual no define el nivel: usa h1, h2 o h3 según la estructura de la página.' },
  { prefix: 'Paragraphs/', title: 'Paragraphs', intro: 'Texto corrido, etiquetas y enlaces.' },
];

/** Estilos de texto locales de Figma, con muestra y descripción de uso. */
export function TipografiaTokens() {
  return (
    <Page title="Tipografía" intro="Todo el sistema usa FS Joey. Elige el estilo por la función del texto, no por cómo se ve.">
      {GROUPS.map((g) => (
        <Section key={g.title} title={g.title} intro={g.intro}>
          <div className="fx-grid fx-grid--wide">
            {data.textStyles.filter((s) => s.name.startsWith(g.prefix)).map((s) => <Ficha key={s.name} style={s} />)}
          </div>
        </Section>
      ))}
    </Page>
  );
}
