import type { ReactNode } from 'react';
import { textClass } from '../tokens/names.js';
import type { VisualState } from '.';
import './docs.css';

export const VARIANTS = ['primary', 'secondary', 'outline', 'ghost'] as const;

/** Bloque de documentación común para cada componente. */
export function a11y(d: { figma: string; uso: string; teclado: string; lector: string; wcag: string; extra?: string }) {
  return {
    docs: {
      description: {
        component: [
          d.uso,
          `[Ver en Figma](https://www.figma.com/design/56LUi2QUIC0NhGhR6J2ZuZ/?node-id=${d.figma})`,
          '### Accesibilidad',
          `**Teclado:** ${d.teclado}`,
          `**Lectores de pantalla:** ${d.lector}`,
          '**Foco:** indicador global `color-focus`, `stroke-focus` (2px), separación 4px por cada lado. Contraste 8.25:1 sobre blanco.',
          `**WCAG 2.2:** ${d.wcag}`,
          d.extra ?? '',
        ].join('\n\n'),
      },
    },
  };
}

type State = { name: string; force?: VisualState; disabled?: boolean };
const STATES: State[] = [{ name: 'Enabled' }, { name: 'Hovered', force: 'Hovered' }, { name: 'Focused', force: 'Focused' }, { name: 'Pressed', force: 'Pressed' }, { name: 'Disabled', disabled: true }];

/** Un estado por tarjeta, repartidas a lo ancho. `ancho` es el mínimo de la tarjeta, en múltiplos de `Size/100`. */
export function States({ title, render, states = STATES, ancho = 1.6 }: { title: string; render: (s: State) => ReactNode; states?: State[]; ancho?: number }) {
  return (
    <section className="sb-states" style={{ '--_ancho': ancho } as React.CSSProperties}>
      <h3>{title}</h3>
      <div className="sb-states__grid">
        {states.map((s) => (
          <figure key={s.name} className="sb-states__card">
            <div className="sb-states__stage">{render(s)}</div>
            <figcaption className={`sb-states__name ${textClass('Paragraphs/P - 14')}`}>{s.name}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
