import { useId } from 'react';
import data from '../tokens/figma-tokens.json';
import { cssName, textClass } from '../tokens/names.js';
import { Datos, Page, Section } from './comunes';
import { primitive, resolve, semantic, type Variable } from './datos';
import { grupos } from './descripciones-color';
import { medidas } from './descripciones-tokens';
import { FocoDemo } from './FocoDemo';
import { UsoPantallas } from './UsoPantallas';

const list = new Intl.ListFormat('es');
const groupOf = (name: string) => (name.includes('/') ? name.split('/')[0] : 'Foco');
const dimensions = semantic.filter((v) => v.type === 'FLOAT');

type Kind = 'Relleno' | 'Separación' | 'Radio' | 'Ancho' | 'Borde';
const kindOf = (name: string): Kind => {
  if (/radius/.test(name)) return 'Radio';
  if (/width/.test(name)) return 'Ancho';
  if (/stroke/i.test(name)) return 'Borde';
  if (/gap/.test(name)) return 'Separación';
  return 'Relleno';
};

/** Dibujo que enseña qué hace la medida, a tamaño real. */
function Drawing({ name }: { name: string }) {
  const size = `var(${cssName(name)})`;
  const kind = kindOf(name);
  if (kind === 'Relleno') {
    const style = /padding-x/.test(name) ? { paddingInline: size } : /padding-y/.test(name) ? { paddingBlock: size } : /padding-down/.test(name) ? { paddingBottom: size } : { padding: size };
    return <span className="fx-draw-padding" style={style}><span className="fx-block" /></span>;
  }
  if (kind === 'Separación') return <span className="fx-draw-gap" style={{ gap: size }}><span className="fx-block" /><span className="fx-block" /></span>;
  if (kind === 'Radio') return <span className="fx-draw-radius" style={{ borderRadius: size }} />;
  if (kind === 'Ancho') return <span className="fx-draw-width" style={{ width: size }} />;
  return <span className="fx-draw-stroke" style={{ borderWidth: size }} />;
}

function Medida({ variable }: { variable: Variable }) {
  const id = useId();
  const label = variable.name.includes('/') ? variable.name.split('/').slice(1).join('/') : variable.name;
  return (
    <article className="fx-card" aria-labelledby={id}>
      <div className="fx-drawing" aria-hidden="true"><Drawing name={variable.name} /></div>
      <div className="fx-body">
        <p className={`fx-name ${textClass('Paragraphs/P - 16 Bold')}`}>{label}</p>
        <p><span className="fx-tag">{kindOf(variable.name)} · {resolve(variable)}px</span></p>
        <p className="fx-use">{medidas[variable.name]}</p>
        <Datos items={[
          ['Figma', <span id={id}>{variable.name}</span>],
          ['Valor', `${variable.alias} → ${resolve(variable)}px`],
          ['Variable', <code>{cssName(variable.name)}</code>],
        ]} />
      </div>
    </article>
  );
}

function Paso({ variable }: { variable: Variable }) {
  const px = Number(variable.value);
  const users = dimensions.filter((v) => v.alias === variable.name).map((v) => v.name);
  const fonts = data.textStyles.filter((s) => s.size === px).map((s) => s.name);
  const components = [...new Set(users.map(groupOf))];
  const all = [...users, ...fonts];
  return (
    <li className="fx-step">
      <span className="fx-step__name"><strong>{variable.name}</strong><br />{px}px · {px / 16}rem<br /><code>{cssName(variable.name)}</code></span>
      <span className="fx-step__bar" aria-hidden="true"><span style={{ width: `var(${cssName(variable.name)})` }} /></span>
      <div className="fx-step__use">
        {components.length > 0 && <p>Medidas de {list.format(components)}.</p>}
        {fonts.length > 0 && <p>Tamaño de letra en {fonts.length === 1 ? '1 estilo' : `${fonts.length} estilos`} de texto.</p>}
        {all.length === 0 && <p>Disponible: ningún token la referencia.</p>}
        {all.length > 0 && (
          <details>
            <summary>{all.length === 1 ? 'Ver 1 referencia' : `Ver ${all.length} referencias`}</summary>
            <ul>{all.map((u) => <li key={u}>{u}</li>)}</ul>
          </details>
        )}
      </div>
    </li>
  );
}

/** Radios y grosores de línea van en su propia página; el resto son espacios. */
export const esBorde = (name: string) => ['Radio', 'Borde'].includes(kindOf(name));

function Grupos({ variables }: { variables: Variable[] }) {
  const names = [...new Set(variables.map((v) => groupOf(v.name)))].sort((a, b) => Number(a === 'Foco') - Number(b === 'Foco') || a.localeCompare(b, 'es'));
  return (
    <>
      {names.map((group) => (
        <Section key={group} title={group} intro={grupos[group]}>
          <div className="fx-grid">
            {variables.filter((v) => groupOf(v.name) === group).sort((a, b) => kindOf(a.name).localeCompare(kindOf(b.name), 'es') || a.name.localeCompare(b.name, 'es')).map((v) => <Medida key={v.name} variable={v} />)}
          </div>
        </Section>
      ))}
    </>
  );
}

/** Escala de tamaños, medidas de espaciado y cómo se ven en las pantallas. */
export function DimensionTokens() {
  const scale = primitive.filter((v) => v.type === 'FLOAT').sort((a, b) => Number(a.value) - Number(b.value));
  return (
    <Page title="Espaciado" intro="Usa siempre un paso de la escala. En un componente, usa su token propio: así un cambio en Figma llega solo. El brief solo tiene pantallas de escritorio (1280px).">
      <Section title="Escala base" intro="Colección Primitive, grupo Size/Size.">
        <ul className="fx-scale">{scale.map((v) => <Paso key={v.name} variable={v} />)}</ul>
      </Section>
      <Section title="Uso en pantallas" intro="Medidas señaladas sobre dos pantallas del brief.">
        <UsoPantallas />
      </Section>
      <Grupos variables={dimensions.filter((v) => !esBorde(v.name))} />
    </Page>
  );
}

/** Radios, grosores de línea y foco. */
export function BordesTokens() {
  return (
    <Page title="Radios, stroke y foco" intro="El radio redondea las esquinas. Un borde más grueso avisa un estado sin depender solo del color. El foco indica dónde está el teclado y nunca se oculta.">
      <Section title="Foco" intro="Contorno separado 4px del componente (las opciones de lista lo llevan por dentro). Usa color-focus sobre fondo claro y color-focusDark sobre oscuro.">
        <FocoDemo />
      </Section>
      <Grupos variables={dimensions.filter((v) => esBorde(v.name))} />
    </Page>
  );
}
