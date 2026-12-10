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

// Texto, espaciado y radios salen de tokens. Se revisan en CSS (`font-size`) y en estilos .tsx (`fontSize`).
const styleRules = [
  { tipo: 'texto', props: /^(font|font-?(size|weight|family)|line-?height|letter-?spacing)$/i, valid: (v) => /^(inherit)?$/.test(v.replace(/[\s,]/g, '')) },
  { tipo: 'espaciado', props: /^((padding|margin)(-?(top|right|bottom|left|inline|block)(-?(start|end))?)?|(row-?|column-?)?gap)$/i, valid: (v) => !/\d(px|rem|em|pt|ch|ex|vh|vw)\b/.test(v) },
  { tipo: 'radio', props: /^border(-?(top|bottom|start|end)-?(left|right|start|end))?-?radius$/i, valid: (v) => !/\d(px|rem|em|pt|ch|ex|vh|vw)\b/.test(v) },
];
// Quita var(...), incluidas las anidadas: lo que queda es lo escrito a mano.
const withoutVars = (v) => {
  let out = v.replace(/\$\{[^}]*\}/g, '');
  while (/var\([^()]*\)/.test(out)) out = out.replace(/var\([^()]*\)/g, '');
  return out;
};
const checkStyles = (path, text, errors) => {
  const css = path.endsWith('.css');
  const declaration = css
    ? /(?<![-\w])([a-z-]+)\s*:\s*([^;{}]+)/g
    : /(?<![-\w])([a-zA-Z]+)\s*:\s*('[^'\n]*'|"[^"\n]*"|`[^`\n]*`|-?[\d.]+)/g;
  for (const [, prop, raw] of text.matchAll(declaration)) {
    const rule = styleRules.find((r) => r.props.test(prop));
    if (!rule) continue;
    const quoted = /^['"`]/.test(raw);
    // En .tsx un número suelto son píxeles (`padding: 16`); el 0 vale.
    const ok = !css && !quoted ? rule.tipo !== 'texto' && Number(raw) === 0 : rule.valid(withoutVars(quoted ? raw.slice(1, -1) : raw).trim());
    if (!ok) errors.push(`${path}: ${rule.tipo} escrito a mano en ${prop}: ${raw.trim()} (usa una variable de tokens.css)`);
  }
};

// Foco visible (WCAG 2.4.7): solo estos controles quitan su contorno, porque su caja ya dibuja el foco.
const focusElsewhere = ['.ds-field__input', '.ds .ds-field__input:focus-visible', '.ds-select__control', '.ds .ds-select__control:focus-visible'];
const noOutline = /(?<![-\w])outline(-?(style|width))?\s*:\s*['"]?(none|0)(?![\w.])/i;
const checkFocus = (path, text, errors) => {
  const message = (where) => `${path}: ${where} oculta el indicador de foco (WCAG 2.4.7)`;
  if (!path.endsWith('.css')) {
    if (noOutline.test(text)) errors.push(message('un estilo'));
    return;
  }
  for (const [, selector, body] of text.replace(/\/\*[\s\S]*?\*\//g, '').matchAll(/([^{}]+)\{([^{}]*)\}/g)) {
    if (noOutline.test(body) && !focusElsewhere.includes(selector.trim())) errors.push(message(selector.trim()));
  }
};

// Cada story lleva su prueba de interacción.
const checkStories = (path, text, errors) => {
  for (const block of text.split(/(?=export const \w+ = meta\.story\()/)) {
    const name = block.match(/^export const (\w+) = meta\.story\(/)?.[1];
    if (name && !/\bplay\s*[:(,}]/.test(block)) errors.push(`${path}: la story ${name} no tiene prueba (play)`);
  }
};

if (process.argv.includes('--check')) {
  const errors = [];
  // Git en Windows puede sacar el archivo con CRLF: se compara ignorando el tipo de salto de línea
  if (readFileSync(target, 'utf8').replace(/\r\n/g, '\n') !== css) errors.push('tokens.css no coincide con figma-tokens.json');
  const defined = new Set([...css.matchAll(/(--[\w-]+):/g)].map((m) => m[1]));
  if (new Set(all.map((v) => cssName(v.name))).size !== all.length) errors.push('Hay nombres CSS duplicados');
  // Las stories pueden escribir valores: sus pruebas comparan el estilo pintado.
  const literal = /(?<!href=["'{])#(?:[0-9a-fA-F]{8}|[0-9a-fA-F]{6}|[0-9a-fA-F]{3,4})\b|\b(?:rgba?|hsla?|hwb|lab|lch|oklab|oklch)\(/g;
  const named = /(?:color|background|border[\w-]*|outline[\w-]*|fill|stroke|shadow)\s*:\s*['"]?[^;'"{}\n]*?(?<![-\w/])(white|black|red|green|blue|yellow|orange|purple|pink|gray|grey)(?![-\w/])/gi;
  const primitives = new Set(data.collections.Primitive.filter((v) => v.type === 'COLOR').map((v) => cssName(v.name)));
  const allowed = JSON.parse(readFileSync(new URL('scripts/primitivas-permitidas.json', root), 'utf8'));
  for (const folder of ['src/components/', 'src/fundamentos/']) {
    const dir = new URL(folder, root);
    for (const file of readdirSync(dir)) {
      if (!/\.(css|tsx?)$/.test(file)) continue;
      const path = `${folder}${file}`;
      const text = readFileSync(new URL(file, dir), 'utf8');
      const used = [...text.matchAll(/var\((--[\w-]+)/g)].map((m) => m[1]);
      for (const name of used) if (!defined.has(name) && !name.startsWith('--_') && name !== '--icon') errors.push(`${path}: variable inexistente ${name}`);
      if (file.endsWith('.stories.tsx')) checkStories(path, text, errors);
      if (/\.stories\.tsx$|^pruebas\.ts$/.test(file)) continue;
      checkStyles(path, text, errors);
      checkFocus(path, text, errors);
      for (const m of text.matchAll(literal)) errors.push(`${path}: color escrito a mano ${m[0]} (usa una variable de tokens.css)`);
      for (const m of text.matchAll(named)) errors.push(`${path}: color escrito a mano ${m[1]} (usa una variable de tokens.css)`);
      if (folder !== 'src/components/') continue;
      if (file.endsWith('.css')) for (const m of text.matchAll(/\b\d+px\b/g)) errors.push(`${path}: valor hardcoded ${m[0]}`);
      // Colores primitivos: solo los que ya se usaban. Lo nuevo va con un token semántico.
      for (const name of new Set(used.filter((n) => primitives.has(n)))) {
        const count = used.filter((n) => n === name).length;
        const max = allowed[path]?.[name] ?? 0;
        if (count > max) errors.push(`${path}: ${name} es un color primitivo (${count} usos, permitidos ${max}). Usa un token semántico; si no existe, consulta antes.`);
      }
    }
  }
  if (errors.length) { console.error([...new Set(errors)].join('\n')); process.exit(1); }
  console.log(`OK: ${all.length} variables, ${data.textStyles.length} estilos de texto, sin referencias rotas ni incumplimientos de las reglas.`);
} else {
  writeFileSync(target, css);
  console.log(`tokens.css generado (${all.length} variables).`);
}
