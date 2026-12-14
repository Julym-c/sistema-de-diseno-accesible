// ESCRIBE EN FIGMA. Solo con la tabla aprobada por July (references/tokenizar-existente.md, fase 3).
// Pegar como `code` de figma_execute (timeout 90000).
// NODO: id de la componente (de diagnosticar.js). TABLA: una fila por enlace, con `nodo`, `propiedad` e `indice`
// tal como salen en `casos[].capas`, más `variable` (color o número) o `estilo` (textStyle / effectStyle).
// `cambiaValor: true` solo si July aprobó que esa fila cambie el aspecto.
const NODO = '';
const TABLA = [
  // { nodo: '1:2', propiedad: 'fills', indice: 0, variable: 'Button/primary/background/default' },
  // { nodo: '1:3', propiedad: 'paddingLeft', variable: 'Button/padding-x' },
  // { nodo: '1:4', propiedad: 'textStyle', estilo: 'Paragraphs/P - 18' },
];

await figma.loadAllPagesAsync();
const raiz = await figma.getNodeByIdAsync(NODO);
if (!raiz) return { error: 'No existe el nodo ' + NODO };
if (!TABLA.length) return { error: 'TABLA vacía' };

const colecciones = await figma.variables.getLocalVariableCollectionsAsync();
const variables = await figma.variables.getLocalVariablesAsync();
const porId = new Map(variables.map(v => [v.id, v]));
const modoDe = new Map(colecciones.map(c => [c.id, c.defaultModeId]));
const resolver = v => {
  let x = v.valuesByMode[modoDe.get(v.variableCollectionId)];
  while (x && x.type === 'VARIABLE_ALIAS') { const d = porId.get(x.id); x = d && d.valuesByMode[modoDe.get(d.variableCollectionId)]; }
  return x;
};
const igualColor = (a, alfaA, b) => ['r', 'g', 'b'].every(k => Math.round(a[k] * 255) === Math.round(b[k] * 255))
  && Math.round(alfaA * 255) === Math.round((b.a === undefined ? 1 : b.a) * 255);
const textStyles = await figma.getLocalTextStylesAsync();
const effectStyles = await figma.getLocalEffectStylesAsync();
const dentro = n => { let x = n; while (x) { if (x === raiz) return true; x = x.parent; } return false; };
const NUMERICAS = ['paddingLeft', 'paddingRight', 'paddingTop', 'paddingBottom', 'itemSpacing', 'counterAxisSpacing',
  'topLeftRadius', 'topRightRadius', 'bottomLeftRadius', 'bottomRightRadius',
  'strokeWeight', 'strokeTopWeight', 'strokeBottomWeight', 'strokeLeftWeight', 'strokeRightWeight'];
const json = x => JSON.stringify(x);

// 1. Validar toda la tabla antes de tocar nada
const errores = [], plan = [];
for (const [i, f] of TABLA.entries()) {
  const mal = m => errores.push(`fila ${i + 1} (${f.nodo} ${f.propiedad}): ${m}`);
  const n = await figma.getNodeByIdAsync(f.nodo);
  if (!n || !dentro(n)) { mal('el nodo no está dentro de la componente'); continue; }
  if (f.propiedad === 'fills' || f.propiedad === 'strokes') {
    const v = variables.find(x => x.name === f.variable && x.resolvedType === 'COLOR');
    const p = Array.isArray(n[f.propiedad]) && n[f.propiedad][f.indice];
    if (!v) { mal('no existe la variable de color ' + f.variable); continue; }
    if (!p || p.type !== 'SOLID') { mal('no hay un color sólido en ese índice'); continue; }
    if (!f.cambiaValor && !igualColor(p.color, p.opacity === undefined ? 1 : p.opacity, resolver(v))) mal(f.variable + ' cambiaría el color');
    plan.push({ f, n, v });
  } else if (NUMERICAS.includes(f.propiedad)) {
    const v = variables.find(x => x.name === f.variable && x.resolvedType === 'FLOAT');
    if (!v) { mal('no existe la variable numérica ' + f.variable); continue; }
    if (!f.cambiaValor && n[f.propiedad] !== resolver(v)) mal(`${f.variable} cambiaría ${n[f.propiedad]} por ${resolver(v)}`);
    plan.push({ f, n, v });
  } else if (f.propiedad === 'textStyle') {
    const s = textStyles.find(x => x.name === f.estilo);
    if (!s || n.type !== 'TEXT') { mal('no existe el estilo de texto ' + f.estilo + ' o el nodo no es texto'); continue; }
    const distinto = ['fontName', 'fontSize', 'lineHeight', 'letterSpacing', 'textDecoration', 'textCase', 'paragraphSpacing']
      .filter(k => json(n[k]) !== json(s[k]));
    if (!f.cambiaValor && distinto.length) mal(`${f.estilo} cambiaría ${distinto.join(', ')}`);
    plan.push({ f, n, s });
  } else if (f.propiedad === 'effectStyle') {
    const s = effectStyles.find(x => x.name === f.estilo);
    if (!s) { mal('no existe el estilo de efecto ' + f.estilo); continue; }
    if (!f.cambiaValor && json(n.effects) !== json(s.effects)) mal(f.estilo + ' cambiaría el efecto');
    plan.push({ f, n, s });
  } else mal('propiedad no admitida');
}
if (errores.length) return { error: 'No se ha cambiado nada', errores };

// 2. Cargar fuentes y aplicar, guardando lo anterior
for (const { f, n, s } of plan) if (f.propiedad === 'textStyle') {
  await figma.loadFontAsync(s.fontName);
  for (const fuente of n.getRangeAllFontNames(0, n.characters.length)) await figma.loadFontAsync(fuente);
}
const cambios = [];
for (const { f, n, v, s } of plan) {
  const antes = {};
  try {
    if (f.propiedad === 'fills' || f.propiedad === 'strokes') {
      const estilo = f.propiedad === 'fills' ? 'fillStyleId' : 'strokeStyleId';
      antes.paints = JSON.parse(json(n[f.propiedad]));
      if (n[estilo] && typeof n[estilo] === 'string') antes.estiloId = n[estilo];
      const paints = [...n[f.propiedad]];
      paints[f.indice] = figma.variables.setBoundVariableForPaint(paints[f.indice], 'color', v);
      n[f.propiedad] = paints;
    } else if (f.propiedad === 'textStyle') {
      antes.estiloId = n.textStyleId;
      antes.fuente = { fontName: n.fontName, fontSize: n.fontSize, lineHeight: n.lineHeight, letterSpacing: n.letterSpacing };
      await n.setTextStyleIdAsync(s.id);
    } else if (f.propiedad === 'effectStyle') {
      antes.effects = JSON.parse(json(n.effects));
      await n.setEffectStyleIdAsync(s.id);
    } else {
      antes.valor = n[f.propiedad];
      antes.variableId = n.boundVariables && n.boundVariables[f.propiedad] && n.boundVariables[f.propiedad].id;
      n.setBoundVariable(f.propiedad, v);
    }
    cambios.push({ ...f, antes });
  } catch (e) {
    return { error: `Falló ${f.nodo} ${f.propiedad}: ${e.message}. Lo anterior de la lista sí se aplicó.`, cambios };
  }
}
return { aplicados: cambios.length, cambios };
