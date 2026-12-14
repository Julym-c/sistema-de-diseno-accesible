// Verificación de solo lectura. Pegar como `code` de figma_execute (timeout 60000).
// MODO 'componente': NODO = nombre del component set. Busca valores sin variable, textos sin estilo, estados y foco.
// MODO 'ficha':      NODO = nombre de la sección. Comprueba que estén los apartados de references/ficha.md.
const MODO = 'componente';
const NODO = 'Primary button';

const ESTADOS_BASE = ['Enabled', 'Hovered', 'Disabled', 'Pressed', 'Focused'];
await figma.loadAllPagesAsync();
const lib = figma.root.children.find(p => p.name === 'Librería');
await lib.loadAsync();

if (MODO === 'ficha') {
  const sec = lib.children.find(n => n.type === 'SECTION' && n.name === NODO);
  if (!sec) return { error: 'No existe la sección ' + NODO };
  const specs = sec.children.find(n => n.type === 'FRAME');
  const todo = specs ? specs.findAll(n => n.type === 'TEXT').map(t => t.characters.trim()) : [];
  const tiene = re => todo.some(t => re.test(t));
  const cols = specs ? specs.children.map(c => c.name) : [];
  const checks = {
    'Frame Specifications': !!specs && /^Specifications/.test(specs.name),
    'Auto layout horizontal gap 40': !!specs && specs.layoutMode === 'HORIZONTAL' && specs.itemSpacing === 40,
    'Al menos 3 columnas': cols.length >= 3,
    'Columna Documentation al final': cols[cols.length - 1] === 'Documentation',
    'Estructura / Cuándo usar / Versiones': tiene(/^(Estructura del componente|Cuándo usar|Versiones)/i),
    'Guía de Accesibilidad': tiene(/^Guía de Accesibilidad/i),
    'Tabla Área | Requisito | WCAG': tiene(/^Área$/) && tiene(/^Requisito$/) && tiene(/^WCAG$/),
    'Doc largo (01.)': tiene(/^01\.$/),
    'Variantes / Usos': tiene(/^(Variantes|Usos)/i),
    'Título «type components» o similar en Documentation': !!specs && specs.children[specs.children.length - 1].findAll(n => n.type === 'TEXT').length > 0,
    'Component set dentro de Documentation': !!specs && specs.children[specs.children.length - 1].findAll(n => n.type === 'COMPONENT_SET').length > 0,
  };
  return { seccion: sec.id, columnas: cols, checks, faltan: Object.entries(checks).filter(([, v]) => !v).map(([k]) => k) };
}

// Acepta un component set o un componente suelto (p. ej. un subcomponente como `Select list`)
const encontrado = lib.findOne(n => (n.type === 'COMPONENT_SET' || (n.type === 'COMPONENT' && n.parent.type !== 'COMPONENT_SET')) && n.name.trim() === NODO.trim());
if (!encontrado) return { error: 'No existe el componente ' + NODO };
const set = encontrado.type === 'COMPONENT_SET' ? encontrado : { id: encontrado.id, children: [encontrado], componentPropertyDefinitions: encontrado.componentPropertyDefinitions };
const problemas = [];
const avisos = [];
const ruta = (n, raiz) => { const r = []; let x = n; while (x && x !== raiz) { r.unshift(x.name); x = x.parent; } return r.join(' > '); };
const bv = (n, k) => n.boundVariables && n.boundVariables[k];

// Propiedades y estados
const defs = set.componentPropertyDefinitions;
for (const k of Object.keys(defs)) if (/^Property \d/.test(k)) problemas.push(`Propiedad con nombre por defecto: ${k}`);
const estado = defs.State;
if (!estado) avisos.push('El set no tiene propiedad State');
else {
  const faltan = ESTADOS_BASE.filter(e => !estado.variantOptions.includes(e));
  if (faltan.length) avisos.push('Estados base que faltan: ' + faltan.join(', ') + ' (justifícalo en la ficha si es a propósito)');
}

for (const v of set.children) {
  // Foco
  if (/State=Focused/.test(v.name)) {
    const foco = v.findOne(n => n.name === 'Foco');
    if (!foco) problemas.push(`${v.name}: sin rectángulo Foco`);
    else {
      if (!bv(foco, 'strokes')) problemas.push(`${v.name} > Foco: trazo sin variable (color-focus)`);
      if (!bv(foco, 'strokeTopWeight')) problemas.push(`${v.name} > Foco: grosor sin variable (stroke-focus)`);
      if (!bv(foco, 'topLeftRadius')) problemas.push(`${v.name} > Foco: radio sin variable (focus-radius)`);
      if (foco.layoutPositioning !== 'ABSOLUTE') avisos.push(`${v.name} > Foco: no está en posición absoluta`);
    }
  }
  // Recorre sin entrar en instancias: su interior lo valida su propio componente
  const nodos = [];
  const recorrer = n => { nodos.push(n); if ('children' in n && (n === v || n.type !== 'INSTANCE')) n.children.forEach(recorrer); };
  recorrer(v);
  for (const n of nodos) {
    if (n.type === 'INSTANCE' || n.isMask) continue;
    const r = n === v ? v.name : v.name + ' > ' + ruta(n, v);
    if (n.effects && n.effects.some(e => e.visible !== false) && !n.effectStyleId) problemas.push(`${r}: efecto sin estilo`);
    if (Array.isArray(n.fills) && n.fills.some(f => f.type === 'SOLID' && f.visible !== false) && !bv(n, 'fills') && n.type !== 'COMPONENT_SET')
      problemas.push(`${r}: relleno sin variable`);
    if (Array.isArray(n.strokes) && n.strokes.some(s => s.visible !== false) && !bv(n, 'strokes'))
      problemas.push(`${r}: trazo sin variable`);
    if (n.layoutMode && n.layoutMode !== 'NONE') {
      for (const k of ['paddingLeft', 'paddingRight', 'paddingTop', 'paddingBottom', 'itemSpacing'])
        if (n[k] > 0 && !bv(n, k)) problemas.push(`${r}: ${k}=${n[k]} sin variable`);
    }
    if (typeof n.cornerRadius === 'number' && n.cornerRadius > 0 && !bv(n, 'topLeftRadius'))
      problemas.push(`${r}: radio ${n.cornerRadius} sin variable`);
    if (n.type === 'TEXT') {
      if (!n.textStyleId || typeof n.textStyleId !== 'string') problemas.push(`${r}: texto sin estilo local`);
      else { const s = await figma.getStyleByIdAsync(n.textStyleId); if (!s || s.remote) problemas.push(`${r}: estilo de texto no local`); }
    }
    if (/^(Frame|Rectangle|Group|Vector) \d+$/.test(n.name)) avisos.push(`${r}: capa con nombre genérico`);
  }
}
return { set: { id: set.id, variantes: set.children.length, propiedades: Object.keys(defs).map(k => k.split('#')[0]) },
  ok: problemas.length === 0, problemas: problemas.slice(0, 60), totalProblemas: problemas.length, avisos: avisos.slice(0, 30) };
