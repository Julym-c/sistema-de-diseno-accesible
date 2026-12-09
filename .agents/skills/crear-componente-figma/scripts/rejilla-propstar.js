// Rejilla de propiedades al estilo Propstar (ESCRIBE en Figma: solo tras la aprobación de la fase 2).
// Reproduce lo que genera el plugin Propstar en las fichas (Buttons, Link menu, Button Icon):
//   - frame «❖ <set>» con layout GRID; fila 0 = cabeceras (25 px), columna 0 = estados;
//   - filas = valores de FILA (normalmente `State`), en el orden del set;
//   - columnas = valores de COLUMNA (segundo eje de variante, p. ej. `Mode`) × valores de cada propiedad BOOLEAN
//     (primero el valor por defecto);
//   - celdas «Instance» (padding 24, borde #9747ff discontinuo 10,5). Las que cubre el set quedan vacías y el set
//     se coloca encima en posición absoluta, con cada variante centrada en su celda; las combinaciones con un booleano
//     distinto del valor por defecto llevan una instancia real (fondo #9747ff al 3 %);
//   - etiquetas «Label» en Inter Medium 12 #9747ff (cabecera «Prop: Valor» para booleanos y variantes True/False,
//     «Valor» para el resto de variantes, como «Dark» / «Light» en Link menu).
// Probado en Select (State × Open, 8 × 2, 6 celdas vacías).
// Si el set ya está dentro de un frame «❖ <set>», lo sustituye. Pegar como `code` de figma_execute (timeout 90000).
// Los plugins no se pueden ejecutar desde la API: este script es el equivalente para no depender de Propstar.
const SET = 'Select';        // nombre del component set
const FILA = 'State';        // propiedad VARIANT de las filas
const COLUMNA = 'Open';      // segunda propiedad VARIANT para las columnas, o null
const BOOLEANOS = 'auto';    // 'auto' = todas las BOOLEAN del set; o una lista de nombres; o [] para ninguna

const PAD = 24, CAB = 25, MORADO = { r: 0x97 / 255, g: 0x47 / 255, b: 1 };
const lib = figma.root.children.find(p => p.name === 'Librería');
await lib.loadAsync();
const set = lib.findOne(n => n.type === 'COMPONENT_SET' && n.name.trim() === SET.trim());
if (!set) return { error: 'No existe el component set ' + SET };
const defs = set.componentPropertyDefinitions;
if (!defs[FILA]) return { error: 'El set no tiene la propiedad ' + FILA };
if (COLUMNA && !defs[COLUMNA]) return { error: 'El set no tiene la propiedad ' + COLUMNA };
await figma.loadFontAsync({ family: 'Inter', style: 'Medium' });

const filas = defs[FILA].variantOptions;
const valoresCol = COLUMNA ? defs[COLUMNA].variantOptions : [null];
const bools = Object.entries(defs).filter(([k, d]) => d.type === 'BOOLEAN' && (BOOLEANOS === 'auto' || BOOLEANOS.includes(k.split('#')[0])))
  .map(([k, d]) => ({ clave: k, nombre: k.split('#')[0], def: d.defaultValue }));
// Combinaciones de booleanos, la de valores por defecto primero
let combos = [[]];
for (const b of bools) combos = combos.flatMap(c => [[...c, b.def], [...c, !b.def]]);
const columnas = combos.flatMap((bc, i) => valoresCol.map(cv => ({ cv, bc, porDefecto: i === 0 })));
const nombreValor = v => v === true ? 'True' : v === false ? 'False' : v;
// Una variante con valores True/False se etiqueta «Prop: Valor» para que no quede ambigua
const cabecera = col => [col.cv != null && /^(true|false)$/i.test(col.cv) ? `${COLUMNA}: ${col.cv}` : col.cv, ...bools.map((b, i) => `${b.nombre}: ${nombreValor(col.bc[i])}`)].filter(x => x != null).join(', ');
const variante = (fila, col) => set.children.find(v => v.variantProperties[FILA] === fila && (!COLUMNA || v.variantProperties[COLUMNA] === col.cv));

// Medidas: cada celda = variante + 24 por lado
const altoMin = Math.min(...set.children.map(v => v.height));
const altoFila = filas.map(f => Math.max(altoMin, ...columnas.map(c => (variante(f, c) || {}).height || 0)) + PAD * 2);
const anchoCol = columnas.map(c => Math.max(...filas.map(f => (variante(f, c) || {}).width || 0)) + PAD * 2);

// Sustituir la rejilla anterior si existe
let contenedor = set.parent, indice = contenedor.children.indexOf(set);
if (contenedor.type === 'FRAME' && contenedor.name.trim() === ('❖ ' + SET).trim()) {
  const viejo = contenedor; contenedor = viejo.parent; indice = contenedor.children.indexOf(viejo);
  contenedor.insertChild(indice, set); viejo.remove();
}

const etiqueta = (texto, vertical) => {
  const f = figma.createFrame(); f.name = 'Label'; f.fills = [];
  f.layoutMode = vertical ? 'VERTICAL' : 'HORIZONTAL'; f.itemSpacing = 13;
  if (vertical) { f.paddingTop = 0; f.paddingRight = f.paddingBottom = f.paddingLeft = 10; }
  else { f.paddingTop = f.paddingRight = f.paddingBottom = 10; f.paddingLeft = 0; }
  f.primaryAxisAlignItems = 'MAX'; f.counterAxisAlignItems = 'CENTER';
  const t = figma.createText(); t.name = 'Text'; t.fontName = { family: 'Inter', style: 'Medium' }; t.fontSize = 12;
  t.characters = String(texto); t.fills = [{ type: 'SOLID', color: MORADO }]; f.appendChild(t);
  return { f, ancho: t.width };
};
const celda = conRelleno => {
  const f = figma.createFrame(); f.name = 'Instance';
  f.layoutMode = 'HORIZONTAL'; f.paddingTop = f.paddingRight = f.paddingBottom = f.paddingLeft = PAD;
  f.primaryAxisAlignItems = 'CENTER'; f.counterAxisAlignItems = 'CENTER';
  f.fills = conRelleno ? [{ type: 'SOLID', color: MORADO, opacity: 0.03 }] : [];
  f.strokes = [{ type: 'SOLID', color: MORADO }]; f.strokeWeight = 1; f.strokeAlign = 'CENTER'; f.dashPattern = [10, 5];
  return f;
};

const rejilla = figma.createFrame(); rejilla.name = '❖ ' + SET; rejilla.fills = [];
contenedor.insertChild(indice, rejilla);
const etiqFilas = filas.map(f => etiqueta(f, false));
const etiqCols = columnas.map(c => etiqueta(cabecera(c), true));
const anchoEtiq = Math.ceil(Math.max(...etiqFilas.map(e => e.ancho))) + 10;
rejilla.layoutMode = 'GRID';
rejilla.gridRowCount = filas.length + 1; rejilla.gridColumnCount = columnas.length + 1;
rejilla.gridRowGap = 0; rejilla.gridColumnGap = 0;
rejilla.gridRowSizes = [CAB, ...altoFila].map(v => ({ type: 'FIXED', value: v }));
rejilla.gridColumnSizes = [anchoEtiq, ...anchoCol].map(v => ({ type: 'FIXED', value: v }));
rejilla.primaryAxisSizingMode = 'AUTO'; rejilla.counterAxisSizingMode = 'AUTO';
const colocar = (nodo, r, c) => { rejilla.appendChild(nodo); nodo.setGridChildPosition(r, c); nodo.layoutSizingHorizontal = 'FILL'; nodo.layoutSizingVertical = 'FILL'; };

const instancias = [];
filas.forEach((f, r) => columnas.forEach((col, c) => {
  const v = variante(f, col);
  const cel = celda(!col.porDefecto && !!v);
  colocar(cel, r + 1, c + 1);
  if (v && !col.porDefecto) {
    const i = v.createInstance(); cel.appendChild(i);
    i.setProperties(Object.fromEntries(bools.map((b, k) => [b.clave, col.bc[k]])));
    instancias.push(i.id);
  }
}));
etiqFilas.forEach((e, r) => colocar(e.f, r + 1, 0));
etiqCols.forEach((e, c) => colocar(e.f, 0, c + 1));

// El set encima de las columnas por defecto, cada variante centrada en su celda
rejilla.appendChild(set); set.layoutPositioning = 'ABSOLUTE';
set.x = anchoEtiq; set.y = CAB;
const colsDef = columnas.map((c, i) => [c, i]).filter(([c]) => c.porDefecto);
const x0 = i => anchoCol.slice(0, i).reduce((a, b) => a + b, 0);
const y0 = r => altoFila.slice(0, r).reduce((a, b) => a + b, 0);
filas.forEach((f, r) => colsDef.forEach(([col, i]) => {
  const v = variante(f, col); if (!v) return;
  v.x = Math.round(x0(i) + (anchoCol[i] - v.width) / 2); v.y = Math.round(y0(r) + (altoFila[r] - v.height) / 2);
}));
set.resizeWithoutConstraints(colsDef.reduce((a, [, i]) => a + anchoCol[i], 0), altoFila.reduce((a, b) => a + b, 0));
set.cornerRadius = 5; set.dashPattern = [10, 5];

return { rejilla: rejilla.id, filas, columnas: columnas.map(cabecera), tamaño: [Math.round(rejilla.width), Math.round(rejilla.height)],
  celdasVacias: filas.flatMap(f => columnas.filter(c => !variante(f, c)).map(c => f + ' × ' + cabecera(c))), instancias: instancias.length };
