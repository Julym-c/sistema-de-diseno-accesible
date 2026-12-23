import { useId } from 'react';
import { cssName, textClass } from '../tokens/names.js';
import { Page } from './comunes';
import { combinaciones, type Combinacion } from './combinaciones-datos';

const niveles = [
  { id: 'texto', title: 'Texto normal y todo lo demás', rule: '4.5:1 o más', sample: 'Aa', entra: (r: number) => r >= 4.5 },
  { id: 'grande', title: 'Solo texto grande, iconos y bordes', rule: 'de 3:1 a 4.49:1', sample: 'Aa', entra: (r: number) => r >= 3 && r < 4.5 },
] as const;

function Muestra({ color, fondo, grande }: { color: string; fondo: string; grande: boolean }) {
  return (
    <span className={`fx-sample fx-combo__sample ${textClass(grande ? 'Headings/H - 28' : 'Paragraphs/P - 16')}`} aria-hidden="true" style={{ color: `var(${cssName(color)})`, background: `var(${cssName(fondo)})` }}>
      Aa
    </span>
  );
}

function Fondo({ nombre, fondo, colores }: Combinacion) {
  const id = useId();
  const malos = colores.filter((c) => c.ratio < 3);
  return (
    <article className="fx-combo" aria-labelledby={id}>
      <h3 id={id} className={textClass('Headings/H - 20 Bold')}>Sobre {nombre}</h3>
      <p><code>{fondo}</code></p>
      {niveles.map((nivel) => (
        <section key={nivel.id} data-nivel={nivel.id}>
          <h4 className={textClass('Paragraphs/P - 16 Bold')}>{nivel.title} ({nivel.rule})</h4>
          <ul className="fx-combo__list">
            {colores.filter((c) => nivel.entra(c.ratio)).map((c) => (
              <li key={c.color}>
                <Muestra color={c.color} fondo={fondo} grande={nivel.id === 'grande'} />
                <span><code>{c.color}</code><br />{c.ratio.toFixed(2)}:1</span>
              </li>
            ))}
          </ul>
        </section>
      ))}
      <div className="fx-combo__no" data-nivel="no" role="note" aria-labelledby={`${id}-no`}>
        <h4 id={`${id}-no`} className={textClass('Paragraphs/P - 16 Bold')}>✕ No usar sobre {nombre}</h4>
        <p>Estos colores no llegan a 3:1 sobre este fondo: no sirven para texto, iconos ni bordes que haya que ver.</p>
        <ul className="fx-combo__list">
          {malos.map((c) => (
            <li key={c.color}>
              <Muestra color={c.color} fondo={fondo} grande={false} />
              <span><code>{c.color}</code><br />✕ {c.ratio.toFixed(2)}:1</span>
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}

/** Qué colores del sistema se pueden usar juntos, calculado desde los tokens. */
export function CombinacionesAccesibles() {
  return (
    <Page title="Combinaciones accesibles" intro="Elige primero el fondo y después un color de su lista. Solo aparecen los colores que el sistema ya usa; el contraste se calcula desde los tokens (WCAG 1.4.3 y 1.4.11).">
      <p className="fx-note"><strong>Texto grande:</strong> desde 24px, o desde 18.66px en negrilla. El color nunca debe ser la única señal: acompáñalo de texto, icono o forma.</p>
      {combinaciones.map((c) => <Fondo key={c.fondo} {...c} />)}
    </Page>
  );
}
