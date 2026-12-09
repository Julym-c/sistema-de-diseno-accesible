// Vuelca la estructura de una ficha existente (solo lectura). Pegar como `code` de figma_execute (timeout 60000).
// SECCION: nombre de la sección en Librería ('Buttons', 'Link', 'Text fields', 'Tabs', 'List items'…).
// DETALLE: 'resumen' (columnas y apartados) o 'completo' (además tablas y component sets).
const SECCION = 'Buttons';
const DETALLE = 'resumen';

await figma.loadAllPagesAsync();
const lib = figma.root.children.find(p => p.name === 'Librería');
await lib.loadAsync();
const sec = lib.children.find(n => n.type === 'SECTION' && n.name === SECCION);
if (!sec) return { error: 'No existe la sección ' + SECCION, secciones: lib.children.filter(n => n.type === 'SECTION').map(n => n.name) };
const specs = sec.children.find(n => n.type === 'FRAME');

const hex = c => '#' + [c.r, c.g, c.b].map(v => Math.round(v * 255).toString(16).padStart(2, '0')).join('');
const relleno = async n => {
  if (!Array.isArray(n.fills) || !n.fills.length || n.fills[0].type !== 'SOLID') return null;
  const bv = n.boundVariables && n.boundVariables.fills;
  if (bv && bv[0]) { const v = await figma.variables.getVariableByIdAsync(bv[0].id); return 'var:' + (v && v.name); }
  return hex(n.fills[0].color);
};
const layout = n => n.layoutMode && n.layoutMode !== 'NONE'
  ? `${n.layoutMode} gap ${n.itemSpacing} padding ${[n.paddingTop, n.paddingRight, n.paddingBottom, n.paddingLeft].join('/')}` : n.layoutMode;
const textos = n => ('findAll' in n ? n.findAll(t => t.type === 'TEXT') : []);
const titulos = n => {
  const res = [];
  const walk = (x, d) => {
    if (x.name === 'Title' && 'findAll' in x) res.push(textos(x).map(t => t.characters).join(' | '));
    else if ('children' in x && x.type !== 'INSTANCE' && d < 3) x.children.forEach(c => walk(c, d + 1));
  };
  walk(n, 0);
  return res;
};
// Una tabla = frame cuyos hijos son filas de instancias de Table
const tablas = async n => {
  const res = [];
  const marcos = n.findAll(f => f.type === 'FRAME' && f.children && f.children.length && f.children.every(r => r.type === 'FRAME' && r.children.length && r.children.every(c => c.type === 'INSTANCE')));
  for (const t of marcos) {
    const filas = [];
    for (const r of t.children) {
      const celdas = [];
      for (const c of r.children) {
        const m = await c.getMainComponentAsync();
        if (!m || !m.parent || m.parent.name !== 'Table') { celdas.length = 0; break; }
        const p = {}; for (const [k, v] of Object.entries(c.componentProperties || {})) p[k.split('#')[0]] = v.value;
        celdas.push(p.Property ? `${p.Text} [${p.Var}${p['Show number'] ? ' ' + p.Number : ''}]` : p.Text || textos(c).map(x => x.characters).join(' '));
      }
      if (celdas.length) filas.push(celdas.map(s => String(s).slice(0, 70)).join(' | '));
    }
    if (filas.length) res.push({ tabla: t.name, anchos: t.children[0].children.map(c => Math.round(c.width)), filas: DETALLE === 'completo' ? filas : filas.slice(0, 2) });
  }
  return res;
};

const out = { seccion: { id: sec.id, x: Math.round(sec.x), y: Math.round(sec.y), w: Math.round(sec.width), h: Math.round(sec.height) },
  specs: { id: specs.id, name: specs.name, layout: layout(specs), w: Math.round(specs.width), h: Math.round(specs.height) }, columnas: [] };
for (const col of specs.children) {
  const c = { name: col.name, type: col.type, w: Math.round(col.width), h: Math.round(col.height), layout: layout(col), relleno: await relleno(col), radio: col.cornerRadius, apartados: [] };
  if ('children' in col) for (const b of col.children) {
    const a = { name: b.name, type: b.type, titulos: titulos(b) };
    if (b.type === 'TEXT') a.texto = b.characters.slice(0, 80);
    else {
      const primero = textos(b)[0];
      if (primero && !a.titulos.length) a.texto = primero.characters.slice(0, 80);
      if ('findAll' in b) {
        a.sets = b.findAll(x => x.type === 'COMPONENT_SET').map(s => `${s.name} (${s.children.length} variantes)`);
        a.tablas = await tablas(b);
      }
    }
    c.apartados.push(a);
  }
  out.columnas.push(c);
}
if (DETALLE === 'completo') {
  out.sets = specs.findAll(x => x.type === 'COMPONENT_SET').map(s => ({ id: s.id, name: s.name,
    propiedades: Object.fromEntries(Object.entries(s.componentPropertyDefinitions).map(([k, v]) => [k.split('#')[0], v.type + (v.variantOptions ? ' [' + v.variantOptions.join(', ') + ']' : '') + ' = ' + v.defaultValue])) }));
}
return out;
