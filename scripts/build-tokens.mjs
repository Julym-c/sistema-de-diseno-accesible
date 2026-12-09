// Genera src/tokens/tokens.css a partir de figma-tokens.json (lectura de Figma).
// Uso: npm run tokens          escribe el CSS
//      npm run tokens -- --check  comprueba que CSS, referencias y componentes cuadran
import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
import { cssName, textClass } from '../src/tokens/names.js';

const root = new URL('../', import.meta.url);
const data = JSON.parse(readFileSync(new URL('src/tokens/figma-tokens.json', root), 'utf8'));
const all = [...data.collections.Primitive, ...data.collections.Semantic];
const byName = new Map(all.map((v) => [v.name, v]));
const weights = { Light: 300, Regular: 400, Medium: 500, Bold: 700, Heavy: 900, Italic: 400 };

const value = (v) => {
  if (v.alias) {
    if (!byName.has(v.alias)) throw new Error(`Referencia rota: ${v.name} -> ${v.alias}`);
    return `var(${cssName(v.alias)})`;
  }
  if (v.type === 'FLOAT') return `${v.value}px`;
  if (v.name.startsWith('Font/Weight/')) return String(weights[v.value]);
  if (v.type === 'STRING') return `'${v.value}', system-ui, sans-serif`;
  return v.value;
};

const lines = ['/* Archivo generado por scripts/build-tokens.mjs. No editar a mano. */', ''];
for (const [file, weight] of [['Light', 300], ['Regular', 400], ['Medium', 500], ['Bold', 700], ['Heavy', 900], ['Italic', 400]]) {
  lines.push(`@font-face { font-family: 'FS Joey'; src: url('../assets/fonts/fs-joey/FSJoey-${file}.otf') format('opentype'); font-weight: ${weight}; font-style: ${file === 'Italic' ? 'italic' : 'normal'}; font-display: swap; }`);
}
lines.push('', ':root {');
for (const v of all) lines.push(`  ${cssName(v.name)}: ${value(v)};`);
// Un estilo de efecto puede tener varias sombras (`layers`), como `Shadow List`
const shadow = (s) => `${s.x}px ${s.y}px ${s.blur}px ${s.spread ? `${s.spread}px ` : ''}${s.color}`;
for (const e of data.effectStyles) lines.push(`  ${cssName(e.name)}: ${(e.layers ?? [e]).map(shadow).join(', ')};`);
for (const p of data.paintStyles) lines.push(`  ${cssName(p.name)}: linear-gradient(90deg, ${p.stops.map(([c, s]) => `${c} ${s}%`).join(', ')});`);
for (const g of data.gridStyles) lines.push(`  ${cssName(g.name)}-columns: ${g.columns};`, `  ${cssName(g.name)}-margin: ${g.margin}px;`, `  ${cssName(g.name)}-gutter: ${g.gutter}px;`);
lines.push('}', '');
for (const s of data.textStyles) {
  lines.push(`.${textClass(s.name)} {`,
    `  font-family: var(${cssName('Font/Family/Family')});`,
    `  font-size: var(${cssName(`Size/Size/${s.size}`)});`,
    `  font-weight: var(${cssName(`Font/Weight/${s.weight}`)});`,
    `  line-height: ${s.lineHeight / 100};`,
    `  letter-spacing: ${s.letterSpacing / 100}em;`,
    ...(s.decoration === 'UNDERLINE' ? ['  text-decoration: underline;'] : []),
    '}', '');
}
const css = lines.join('\n');
const target = new URL('src/tokens/tokens.css', root);

if (process.argv.includes('--check')) {
  const errors = [];
  // Git en Windows puede sacar el archivo con CRLF: se compara ignorando el tipo de salto de línea
  if (readFileSync(target, 'utf8').replace(/\r\n/g, '\n') !== css) errors.push('tokens.css no coincide con figma-tokens.json');
  const defined = new Set([...css.matchAll(/(--[\w-]+):/g)].map((m) => m[1]));
  if (new Set(all.map((v) => cssName(v.name))).size !== all.length) errors.push('Hay nombres CSS duplicados');
  const dir = new URL('src/components/', root);
  for (const file of readdirSync(dir)) {
    if (!/\.(css|tsx)$/.test(file)) continue;
    const text = readFileSync(new URL(file, dir), 'utf8');
    for (const m of text.matchAll(/var\((--[\w-]+)/g)) if (!defined.has(m[1]) && !m[1].startsWith('--_') && m[1] !== '--icon') errors.push(`${file}: variable inexistente ${m[1]}`);
    if (file.endsWith('.css')) for (const m of text.matchAll(/#[0-9a-fA-F]{3,8}\b|rgba?\(|\b\d+px\b/g)) errors.push(`${file}: valor hardcoded ${m[0]}`);
  }
  if (errors.length) { console.error([...new Set(errors)].join('\n')); process.exit(1); }
  console.log(`OK: ${all.length} variables, ${data.textStyles.length} estilos de texto, sin referencias rotas ni valores hardcoded.`);
} else {
  writeFileSync(target, css);
  console.log(`tokens.css generado (${all.length} variables).`);
}
