import { useId } from 'react';
import { cssName, textClass } from '../tokens/names.js';
import { byName, contrast, primitive, resolve, semantic, type Variable } from './datos';
import { grupos, usos, usosDirectos } from './descripciones-color';
import './color.css';

const white = resolve(byName.get('Brand/Light gray/0')!);

const level = (ratio: number) => {
  if (ratio >= 4.5) return 'AA texto';
  if (ratio >= 3) return 'Solo texto grande, bordes e iconos';
  return 'No usar como texto sobre blanco';
};

const compare = (a: string, b: string) => a.localeCompare(b, 'es', { numeric: true });
// Los subgrupos van en orden alfabético, como en Figma, salvo los botones (por jerarquía).
const buttonOrder = ['primary', 'secondary', 'outline', 'ghost', 'link', 'icon'];

type Token = { variable: Variable; group: string; sub: string; label: string };

/** Divide el nombre de Figma en grupo, subgrupo y nombre corto de la tarjeta. */
const place = (variable: Variable): Token => {
  const parts = variable.name.split('/');
  if (parts.length === 1) return { variable, group: 'Foco', sub: '', label: variable.name };
  if (parts.length === 2) return { variable, group: parts[0], sub: '', label: parts[1] };
  return { variable, group: parts[0], sub: parts[1], label: parts.slice(2).join('/') };
};

const groupBy = (tokens: Token[], key: 'group' | 'sub') => {
  const map = new Map<string, Token[]>();
  for (const t of tokens) map.set(t[key], [...(map.get(t[key]) ?? []), t]);
  return [...map];
};

const list = new Intl.ListFormat('es');

function Use({ name, collection }: { name: string; collection: 'Primitive' | 'Semantic' }) {
  if (collection === 'Semantic') return <p className="color-card__use">{usos[name]}</p>;

  const users = semantic.filter((v) => v.alias === name).map((v) => v.name).sort(compare);
  const components = [...new Set(users.map((u) => (u.includes('/') ? u.split('/')[0] : 'Foco')))];
  const direct = usosDirectos[name];
  return (
    <div className="color-card__use">
      {users.length > 0 && <p>Lo usan {list.format(components)}.</p>}
      {direct && <p>En componentes: {direct}.</p>}
      {!users.length && !direct && <p>Sin uso asignado en los componentes actuales.</p>}
      {users.length > 0 && (
        <details>
          <summary>{users.length === 1 ? 'Ver 1 token' : `Ver ${users.length} tokens`}</summary>
          <ul>{users.map((u) => <li key={u}>{u}</li>)}</ul>
        </details>
      )}
    </div>
  );
}

function Card({ token: { variable, label }, collection }: { token: Token; collection: 'Primitive' | 'Semantic' }) {
  const id = useId();
  const hex = resolve(variable).toUpperCase();
  const ratio = contrast(hex, white);
  return (
    <article className="color-card" aria-labelledby={id}>
      <div className="color-card__swatch" aria-hidden="true" style={{ background: `var(${cssName(variable.name)})` }} />
      <div className="color-card__body">
        <p className={`color-card__name ${textClass('Paragraphs/P - 16 Bold')}`}>{label}</p>
        <Use name={variable.name} collection={collection} />
        <dl className="color-card__data">
          <dt>Figma</dt>
          <dd id={id}>{variable.name}</dd>
          <dt>Valor</dt>
          <dd>{variable.alias ? `${variable.alias} → ${hex}` : hex}</dd>
          <dt>Variable</dt>
          <dd><code>{cssName(variable.name)}</code></dd>
          <dt>Contraste</dt>
          <dd>{ratio.toFixed(2)}:1 con blanco · {level(ratio)}</dd>
        </dl>
      </div>
    </article>
  );
}

/** Colores de una colección de Figma, agrupados como en la página `Fundamentos`. */
export function ColorTokens({ collection }: { collection: 'Primitive' | 'Semantic' }) {
  const tokens = (collection === 'Primitive' ? primitive : semantic).filter((v) => v.type === 'COLOR').map(place);
  const groups = groupBy(tokens, 'group').sort(([a], [b]) => Number(a === 'Foco') - Number(b === 'Foco') || compare(a, b));

  return (
    <div className={`color-tokens ${textClass('Paragraphs/P - 14')}`}>
      <h2 className={textClass('Headings/H - 32')}>{collection}</h2>
      <p>El contraste se calcula sobre blanco. WCAG 2.2 pide 4.5:1 para texto normal y 3:1 para texto grande, bordes e iconos.</p>
      {groups.map(([group, inGroup]) => (
        <section key={group} className="color-group">
          <h3 className={textClass('Headings/H - 28')}>{group}</h3>
          {grupos[group] && <p>{grupos[group]}</p>}
          {groupBy(inGroup, 'sub')
            .sort(([a], [b]) => (group === 'Button' ? buttonOrder.indexOf(a) - buttonOrder.indexOf(b) : compare(a, b)))
            .map(([sub, inSub]) => (
              <div key={sub} className="color-subgroup">
                {sub && <h4 className={textClass('Headings/H - 20 Bold')}>{sub}</h4>}
                {sub && grupos[`${group}/${sub}`] && <p>{grupos[`${group}/${sub}`]}</p>}
                <div className="color-grid">
                  {inSub.sort((a, b) => compare(a.label, b.label)).map((t) => <Card key={t.variable.name} token={t} collection={collection} />)}
                </div>
              </div>
            ))}
        </section>
      ))}
    </div>
  );
}
