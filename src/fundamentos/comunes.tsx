import type { ReactNode } from 'react';
import { textClass } from '../tokens/names.js';
import './fundamentos.css';

/** Marco común de las páginas de fundamentos: título y una frase de para qué sirve. */
export function Page({ title, intro, children }: { title: string; intro: string; children: ReactNode }) {
  return (
    <div className={`fx ${textClass('Paragraphs/P - 14')}`}>
      <h2 className={textClass('Headings/H - 32')}>{title}</h2>
      <p className={textClass('Paragraphs/P - 16')}>{intro}</p>
      {children}
    </div>
  );
}

export function Section({ title, intro, children }: { title: string; intro?: string; children: ReactNode }) {
  return (
    <section className="fx-section">
      <h3 className={textClass('Headings/H - 28')}>{title}</h3>
      {intro && <p>{intro}</p>}
      {children}
    </section>
  );
}

/** Ficha técnica de un token: pares rótulo / valor. */
export function Datos({ items }: { items: [string, ReactNode][] }) {
  return (
    <dl className="fx-data">
      {items.map(([label, value]) => (
        <div key={label}>
          <dt>{label}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  );
}
