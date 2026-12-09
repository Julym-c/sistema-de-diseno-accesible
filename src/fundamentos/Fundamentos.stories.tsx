import preview from '../../.storybook/preview';
import data from '../tokens/figma-tokens.json';
import { cssName, textClass } from '../tokens/names.js';

type Variable = { name: string; type: string; value?: string | number; alias?: string };
const primitive: Variable[] = data.collections.Primitive;
const semantic: Variable[] = data.collections.Semantic;
const byName = new Map([...primitive, ...semantic].map((v) => [v.name, v]));
const resolve = (v: Variable): string => (v.alias ? resolve(byName.get(v.alias)!) : String(v.value));

const luminance = (hex: string) => {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const contrast = (a: string, b: string) => {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
};
const white = resolve(byName.get('Brand/Light gray/0')!);

function Table({ title, head, rows }: { title: string; head: string[]; rows: React.ReactNode[][] }) {
  return (
    <section>
      <h2 className={textClass('Headings/H - 20 Bold')}>{title}</h2>
      <table className={textClass('Paragraphs/P - 14')} style={{ borderCollapse: 'collapse', width: '100%' }}>
        <thead><tr>{head.map((h) => <th key={h} scope="col" style={{ textAlign: 'left', padding: 'var(--size-size-8)' }}>{h}</th>)}</tr></thead>
        <tbody>{rows.map((r, i) => <tr key={i}>{r.map((c, j) => <td key={j} style={{ padding: 'var(--size-size-8)', borderTop: 'var(--size-size-1) solid var(--brand-light-gray-200)' }}>{c}</td>)}</tr>)}</tbody>
      </table>
    </section>
  );
}

const Swatch = ({ name }: { name: string }) => <span aria-hidden="true" style={{ display: 'inline-block', width: 'var(--size-size-40)', height: 'var(--size-size-24)', background: `var(${cssName(name)})`, border: 'var(--size-size-1) solid var(--brand-light-gray-300)' }} />;

const colorRows = (list: Variable[]) => list.filter((v) => v.type === 'COLOR').map((v) => {
  const hex = resolve(v);
  return [<Swatch name={v.name} />, v.name, v.alias ?? '—', hex, <code>{cssName(v.name)}</code>, `${contrast(hex, white).toFixed(2)}:1`];
});
const colorHead = ['Muestra', 'Nombre en Figma', 'Referencia', 'Valor', 'Variable CSS', 'Contraste con blanco'];

function Page({ children }: { children: React.ReactNode }) {
  return <div style={{ fontFamily: 'var(--font-family-family)', color: 'var(--brand-dark-gray-950)' }}>{children}</div>;
}

const meta = preview.meta({ title: 'Fundamentos/Tokens', component: Page, parameters: { controls: { disable: true } } });

export const ColorPrimitivo = meta.story({ name: 'Color primitivo', args: { children: <Table title="Colección Primitive" head={colorHead} rows={colorRows(primitive)} /> } });
export const ColorSemantico = meta.story({ name: 'Color semántico y de componente', args: { children: <Table title="Colección Semantic" head={colorHead} rows={colorRows(semantic)} /> } });

export const Tipografia = meta.story({
  name: 'Tipografía',
  args: {
    children: <Table title="Estilos de texto locales (FS Joey)" head={['Nombre en Figma', 'Ejemplo', 'Peso', 'Tamaño', 'Interlineado', 'Espaciado']}
      rows={data.textStyles.map((s) => [s.name, <span className={textClass(s.name)}>Solicitar cita con especialista</span>, s.weight, `Size/Size/${s.size}`, `${s.lineHeight}%`, `${s.letterSpacing}%`])} />,
  },
});

export const Dimensiones = meta.story({
  name: 'Espaciado y dimensiones',
  args: {
    children: (
      <>
        <Table title="Size/Size" head={['Nombre', 'Valor', 'Muestra']} rows={primitive.filter((v) => v.type === 'FLOAT').map((v) => [v.name, `${v.value}px`, <div aria-hidden="true" style={{ width: `var(${cssName(v.name)})`, height: 'var(--size-size-12)', background: 'var(--brand-blue-sura-600)' }} />])} />
        <Table title="Espaciado, radios y bordes por componente" head={['Nombre', 'Referencia', 'Valor']} rows={semantic.filter((v) => v.type === 'FLOAT').map((v) => [v.name, v.alias, `${resolve(v)}px`])} />
      </>
    ),
  },
});

export const Recursos = meta.story({
  name: 'Sombras, degradado y rejilla',
  args: {
    children: (
      <>
        {data.effectStyles.map((e) => <div key={e.name} style={{ boxShadow: `var(${cssName(e.name)})`, padding: 'var(--size-size-24)', marginBottom: 'var(--size-size-24)' }}>{e.name}</div>)}
        {data.paintStyles.map((p) => <figure key={p.name}><div style={{ background: `var(${cssName(p.name)})`, height: 'var(--size-size-60)' }} /><figcaption>{p.name}</figcaption></figure>)}
        <Table title="Rejilla" head={['Nombre', 'Columnas', 'Margen', 'Medianil']} rows={data.gridStyles.map((g) => [g.name, g.columns, g.margin, g.gutter])} />
      </>
    ),
  },
});

export const Accesibilidad = meta.story({
  args: {
    children: (
      <>
        <Table title="Contraste de pares texto / fondo" head={['Texto', 'Fondo', 'Contraste', 'Texto normal AA (4.5:1)']}
          rows={[
            ...['primary', 'secondary', 'outline'].map((v) => [`Button/${v}/text/default`, `Button/${v}/background/default`]),
            ['Link/text/default', 'Brand/Light gray/0'], ['TextFields/text/helper', 'TextFields/surface/default'], ['TextFields/text/error', 'TextFields/surface/default'],
            ['Tab/base/text-selected', 'Tab/base/selected/default'], ['ListItem/text/enabled', 'ListItem/enabled/hover'], ['CalendarCard/text/description', 'CalendarCard/surface'],
          ].map(([t, b]) => {
            const ratio = contrast(resolve(byName.get(t)!), resolve(byName.get(b)!));
            return [t, b, `${ratio.toFixed(2)}:1`, ratio >= 4.5 ? 'Cumple' : 'No cumple'];
          })} />
        <Table title="Criterios WCAG 2.2 transversales" head={['Tema', 'Regla del sistema', 'Criterios']}
          rows={[
            ['Foco', 'color-focus (color-focusDark sobre fondo oscuro), stroke-focus 2px, focus-radius. Contraste 8.25:1 sobre blanco. El texto de la sección Focus de Figma dice 1px y 14.74:1: no coincide con las variables.', '2.4.7, 2.4.11, 2.4.13'],
            ['Teclado', 'Todo se opera sin ratón; el orden del foco sigue el visual.', '2.1.1, 2.1.2, 2.4.3'],
            ['Lectores de pantalla', 'HTML nativo primero; ARIA solo en pestañas y listas.', '1.3.1, 4.1.2'],
            ['Contraste', 'Texto 4.5:1; texto grande, bordes e indicadores 3:1. Los controles deshabilitados están exentos.', '1.4.3, 1.4.11'],
            ['Ampliación', 'Pendiente de verificar manualmente a 200% y 400%.', '1.4.4, 1.4.10'],
          ]} />
      </>
    ),
  },
});
