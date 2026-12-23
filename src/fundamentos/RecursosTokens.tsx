import { useId, type ReactNode } from 'react';
import data from '../tokens/figma-tokens.json';
import { Link } from '../components';
import { cssName, textClass } from '../tokens/names.js';
import { Datos, Page, Section } from './comunes';
import { degradado, rejilla, sombras } from './descripciones-tokens';

type Layer = { x: number; y: number; blur: number; color: string };
const layersOf = (e: (typeof data.effectStyles)[number]) => (('layers' in e && e.layers) || [e]) as Layer[];

function Recurso({ name, preview, uso, donde, datos }: { name: string; preview: ReactNode; uso: string; donde: string; datos: [string, ReactNode][] }) {
  const id = useId();
  return (
    <article className="fx-card" aria-labelledby={id}>
      {preview}
      <div className="fx-body">
        <h4 id={id} className={`fx-name ${textClass('Paragraphs/P - 16 Bold')}`}>{name}</h4>
        <p className="fx-use"><strong>Úsalo para:</strong> {uso}</p>
        <p><strong>Dónde aparece:</strong> {donde}</p>
        <Datos items={datos} />
      </div>
    </article>
  );
}

/** Sombras, degradado y rejilla (estilos locales de Figma). */
export function RecursosTokens() {
  return (
    <Page title="Sombras, degradado, rejilla e iconos" intro="Recursos que dan profundidad, identidad y orden. Ninguno debe ser la única forma de comunicar algo.">
      <Section title="Sombras" intro="Indican que un elemento está por encima del fondo. Acompáñalas de borde o espacio: en modo de alto contraste no se ven.">
        <div className="fx-grid">
          {data.effectStyles.map((e) => (
            <Recurso key={e.name} name={e.name} {...sombras[e.name]}
              preview={<div className="fx-drawing fx-drawing--tall" aria-hidden="true"><span className="fx-shadow" style={{ boxShadow: `var(${cssName(e.name)})` }} /></div>}
              datos={[
                ['Valor', layersOf(e).map((l) => `x ${l.x} · y ${l.y} · desenfoque ${l.blur} · ${l.color.toUpperCase()}`).join('  +  ')],
                ['Variable', <code>{cssName(e.name)}</code>],
              ]} />
          ))}
        </div>
      </Section>
      <Section title="Degradado">
        <div className="fx-grid fx-grid--wide">
          {data.paintStyles.map((p) => (
            <Recurso key={p.name} name={p.name} {...degradado}
              preview={<div className="fx-gradient" aria-hidden="true" style={{ background: `var(${cssName(p.name)})` }} />}
              datos={[
                ['Paradas', p.stops.map(([color, at]) => `${String(color).toUpperCase()} ${at}%`).join(' → ')],
                ['Variable', <code>{cssName(p.name)}</code>],
              ]} />
          ))}
        </div>
      </Section>
      <Section title="Rejilla">
        <div className="fx-grid fx-grid--wide">
          {data.gridStyles.map((g) => (
            <Recurso key={g.name} name={g.name} {...rejilla}
              preview={(
                <div className="fx-columns" aria-hidden="true" style={{ gridTemplateColumns: `repeat(${g.columns}, 1fr)` }}>
                  {Array.from({ length: g.columns }, (_, i) => <span key={i}>{i + 1}</span>)}
                </div>
              )}
              datos={[
                ['Columnas', `${g.columns} · ${cssName(g.name)}-columns`],
                ['Margen', `${g.margin}px · ${cssName(g.name)}-margin`],
                ['Medianil', `${g.gutter}px · ${cssName(g.name)}-gutter`],
              ]} />
          ))}
        </div>
      </Section>
      <Section title="Iconos" intro="Los iconos y el logo tienen su propia página.">
        <p><Link href="?path=/story/fundamentos-iconos-y-logo--catalogo" target="_top">Ver iconos y logo</Link></p>
      </Section>
    </Page>
  );
}
