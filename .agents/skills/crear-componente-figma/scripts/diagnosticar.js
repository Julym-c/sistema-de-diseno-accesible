// Diagnóstico de tokenización (SOLO LECTURA). Pegar como `code` de figma_execute (timeout 60000).
// NODO: nombre (component set, componente o frame) o id ('123:45') de lo que se quiere tokenizar.
const NODO = 'Primary button';

await figma.loadAllPagesAsync();
let raiz = /^\d+:\d+$/.test(NODO) ? await figma.getNodeByIdAsync(NODO) : null;
if (!raiz) {
  const tipos = ['COMPONENT_SET', 'COMPONENT', 'FRAME'];
  const hallados = figma.root.findAll(n => tipos.includes(n.type) && n.name.trim() === NODO.trim() && n.parent.type !== 'COMPONENT_SET');
  const conjuntos = hallados.filter(n => n.type !== 'FRAME');
  const lista = conjuntos.length ? conjuntos : hallados;
  if (lista.length !== 1) return { error: lista.length ? 'Hay varios con ese nombre: usa el id' : 'No existe ' + NODO, hallados: lista.map(n => ({ id: n.id, type: n.type })) };
  raiz = lista[0];
}

const colecciones = await figma.variables.getLocalVariableCollectionsAsync();
const variables = await figma.variables.getLocalVariablesAsync();
const porId = new Map(variables.map(v => [v.id, v]));
const primitiva = colecciones.find(c => c.name === 'Primitive');
const esPrimitiva = v => v.variableCollectionId === primitiva.id;
const modoDe = new Map(colecciones.map(c => [c.id, c.defaultModeId]));
const resolver = v => {
  let x = v.valuesByMode[modoDe.get(v.variableCollectionId)];
  while (x && x.type === 'VARIABLE_ALIAS') { const d = porId.get(x.id); if (!d) return undefined; x = d.valuesByMode[modoDe.get(d.variableCollectionId)]; }
  return x;
};
const hex = (c, a = c.a === undefined ? 1 : c.a) => '#' + [c.r, c.g, c.b].map(v => Math.round(v * 255).toString(16).padStart(2, '0')).join('')
  + (a < 1 ? Math.round(a * 255).toString(16).padStart(2, '0') : '');
const clave = v => (v && typeof v === 'object' ? hex(v) : v);

// Para cada valor: primitivas que lo tienen y semánticas que apuntan a ellas
const candidatas = (tipo, valor) => {
  const prim = variables.filter(v => esPrimitiva(v) && v.resolvedType === tipo && clave(resolver(v)) === valor && !v.name.startsWith('Font/'));
  const ids = new Set(prim.map(v => v.id));
  const semanticas = variables.filter(v => { const x = v.valuesByMode[modoDe.get(v.variableCollectionId)]; return !esPrimitiva(v) && x && ids.has(x.id); });
  return { primitivas: prim.map(v => v.name), semanticas: semanticas.map(v => v.name) };
};

const casos = new Map();
const manual = [], instancias = [];
let conToken = 0;
const ruta = n => { const r = []; let x = n; while (x && x !== raiz) { r.unshift(x.name); x = x.parent; } return r.join(' > ') || n.name; };
const anotar = (estado, familia, valor, tipo, n, propiedad, indice, actual) => {
  const k = [estado, familia, valor, actual].join('|');
  if (!casos.has(k)) casos.set(k, { estado, propiedad: familia, valor, ...(actual ? { actual } : {}), ...(tipo ? candidatas(tipo, valor) : {}), capas: [] });
  casos.get(k).capas.push({ nodo: n.id, ruta: ruta(n), propiedad, ...(indice !== undefined ? { indice } : {}) });
};
// Clasifica un enlace; `id` es la variable enlazada (o nada)
const revisar = (id, valor, tipo, familia, n, propiedad, indice) => {
  const v = id && porId.get(id);
  if (id && !v) return manual.push(`${ruta(n)}: ${propiedad} usa una variable de otra librería`);
  if (v && !esPrimitiva(v)) return conToken++;
  anotar(v ? 'primitiva' : 'a-mano', familia, valor, tipo, n, propiedad, indice, v && v.name);
};

const pintura = async (n, propiedad, estilo) => {
  const lista = n[propiedad];
  if (lista === figma.mixed) return manual.push(`${ruta(n)}: ${propiedad} mezclados en el mismo texto`);
  if (!Array.isArray(lista)) return;
  if (estilo && typeof estilo === 'string') {
    const s = await figma.getStyleByIdAsync(estilo);
    const p = lista.find(x => x.visible !== false);
    if (p && p.type === 'SOLID') return anotar('estilo-de-color', 'color', hex(p.color, p.opacity), 'COLOR', n, propiedad, lista.indexOf(p), s && s.name);
    return manual.push(`${ruta(n)}: estilo ${s && s.name} no es un color sólido`);
  }
  lista.forEach((p, i) => {
    if (p.visible === false) return;
    if (p.type !== 'SOLID') return manual.push(`${ruta(n)}: ${propiedad} con ${p.type}`);
    const id = p.boundVariables && p.boundVariables.color && p.boundVariables.color.id;
    revisar(id, hex(p.color, p.opacity), 'COLOR', 'color', n, propiedad, i);
  });
};

const numero = (n, k, familia) => {
  if (typeof n[k] !== 'number' || n[k] <= 0) return;
  const bv = n.boundVariables && n.boundVariables[k];
  revisar(bv && bv.id, n[k], 'FLOAT', familia, n, k);
};

const nodos = [];
const recorrer = n => {
  if (n.type === 'INSTANCE' && n !== raiz) return instancias.push(`${ruta(n)} (${n.id})`);
  if (n.isMask) return; // la máscara de un icono no pinta nada
  if (n.type !== 'COMPONENT_SET') nodos.push(n); // el marco del set es de Figma, no de la componente
  if ('children' in n) n.children.forEach(recorrer);
};
recorrer(raiz);

for (const n of nodos) {
  await pintura(n, 'fills', n.fillStyleId);
  await pintura(n, 'strokes', n.strokeStyleId);
  if (Array.isArray(n.strokes) && n.strokes.some(s => s.visible !== false))
    for (const k of ['strokeTopWeight', 'strokeBottomWeight', 'strokeLeftWeight', 'strokeRightWeight'])
      numero(n, k in n ? k : 'strokeWeight', 'grosor');
  if (n.layoutMode === 'HORIZONTAL' || n.layoutMode === 'VERTICAL') {
    for (const k of ['paddingLeft', 'paddingRight', 'paddingTop', 'paddingBottom']) numero(n, k, 'padding');
    if (n.children.length > 1 && n.primaryAxisAlignItems !== 'SPACE_BETWEEN') numero(n, 'itemSpacing', 'gap');
    if (n.layoutWrap === 'WRAP') numero(n, 'counterAxisSpacing', 'gap');
  }
  for (const k of ['topLeftRadius', 'topRightRadius', 'bottomLeftRadius', 'bottomRightRadius']) numero(n, k, 'radio');
  if (n.effects && n.effects.some(e => e.visible !== false)) {
    if (n.effectStyleId) conToken++; else manual.push(`${ruta(n)}: efecto sin estilo`);
  }
  if (n.type === 'TEXT') {
    const s = typeof n.textStyleId === 'string' && n.textStyleId ? await figma.getStyleByIdAsync(n.textStyleId) : null;
    if (s && !s.remote) conToken++;
    else if (n.fontName === figma.mixed || n.fontSize === figma.mixed) manual.push(`${ruta(n)}: texto con estilos mezclados`);
    else anotar('a-mano', 'texto', `${n.fontName.family} ${n.fontName.style} ${n.fontSize}`, null, n, 'textStyle');
  }
}

// Cada trazo se revisa por lado: quitar repetidos cuando el nodo solo tiene strokeWeight
for (const c of casos.values()) c.capas = [...new Map(c.capas.map(x => [`${x.nodo}|${x.propiedad}|${x.indice}`, x])).values()];

return {
  raiz: { id: raiz.id, type: raiz.type, name: raiz.name, pagina: (() => { let p = raiz; while (p.type !== 'PAGE') p = p.parent; return p.name; })() },
  estilosTexto: (await figma.getLocalTextStylesAsync()).map(s => `${s.name} = ${s.fontName.style} ${s.fontSize}`),
  conToken,
  resumen: [...casos.values()].map(c => `${c.estado} · ${c.propiedad} ${c.valor}${c.actual ? ' (' + c.actual + ')' : ''} × ${c.capas.length}`),
  casos: [...casos.values()], instancias: [...new Set(instancias)], manual: [...new Set(manual)],
};
