import type { ReactNode } from 'react';
import { textClass } from '../tokens/names.js';
import type { VisualState } from '.';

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
          '**Foco:** indicador global `color-focus`, `stroke-focus` (2px), separación 2px. Contraste 8.25:1 sobre blanco.',
          `**WCAG 2.2:** ${d.wcag}`,
          d.extra ?? '',
        ].join('\n\n'),
      },
    },
  };
}

type State = { name: string; force?: VisualState; disabled?: boolean };
const STATES: State[] = [{ name: 'Enabled' }, { name: 'Hovered', force: 'Hovered' }, { name: 'Focused', force: 'Focused' }, { name: 'Pressed', force: 'Pressed' }, { name: 'Disabled', disabled: true }];

export function States({ title, render, states = STATES }: { title: string; render: (s: State) => ReactNode; states?: State[] }) {
  return (
    <section className="sb-states" style={{ marginBottom: 'var(--size-size-24)' }}>
      <h3 className={textClass('Headings/H - 18')}>{title}</h3>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--size-size-24)', alignItems: 'flex-start' }}>
        {states.map((s) => (
          <figure key={s.name} style={{ margin: 0 }}>
            {render(s)}
            <figcaption className={textClass('Paragraphs/P - 14')} style={{ marginTop: 'var(--size-size-8)' }}>{s.name}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
