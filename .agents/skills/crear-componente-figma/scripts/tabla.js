// Crea una tabla de la ficha con instancias de `Table` (ESCRIBE en Figma: solo tras la aprobación de la fase 2).
// Pegar como `code` de figma_execute (timeout 60000). Devuelve el id del frame creado.
//
// PADRE_ID: frame donde se añade la tabla (p. ej. el apartado «Estructura»).
// ANCHOS: ancho de cada columna. Referencias: Estructura 400/400/400 · Accesibilidad 280/890/200 · Tokens por estado 120 + 240×N.
// CABECERA: textos de la cabecera.
// FILAS: cada celda es un texto o un objeto:
//   { text: 'Background', var: 'Button/primary/background/default' }   → píldora de token de color
//   { text: 'N/A', var: 'stroke-focus', number: '2px' }                 → píldora de token numérico
const PADRE_ID = 'ID_DEL_PADRE';
const NOMBRE = 'Tabla';
const ANCHOS = [400, 400, 400];
const CABECERA = ['Propiedad', 'Tipo', 'Opciones / Valor inicial'];
const FILAS = [
  ['State', 'Variante', 'Enabled, Hovered, Disabled, Pressed, Focused'],
];

const padre = await figma.getNodeByIdAsync(PADRE_ID);
if (!padre) return { error: 'No existe el padre ' + PADRE_ID };
const lib = figma.root.children.find(p => p.name === 'Librería');
await lib.loadAsync();
const set = lib.findOne(n => n.type === 'COMPONENT_SET' && n.name === 'Table');
if (!set) return { error: 'No encuentro el componente Table' };
const vTitulo = set.children.find(c => c.name === 'Property 1=Titulo');
const vFila = set.children.find(c => c.name === 'Property 1=Row');
const clave = nombre => Object.keys(set.componentPropertyDefinitions).find(k => k.split('#')[0] === nombre);

// Las fuentes de los textos de Table deben estar cargadas para cambiar propiedades de texto
for (const t of set.findAll(n => n.type === 'TEXT')) {
  if (t.fontName !== figma.mixed) await figma.loadFontAsync(t.fontName);
}

const tabla = figma.createFrame();
tabla.name = NOMBRE;
tabla.layoutMode = 'VERTICAL';
tabla.itemSpacing = 0;
tabla.paddingTop = tabla.paddingBottom = tabla.paddingLeft = tabla.paddingRight = 1;
tabla.primaryAxisSizingMode = 'AUTO';
tabla.counterAxisSizingMode = 'AUTO';
tabla.fills = [];
padre.appendChild(tabla);

const fila = (nombre, celdas, variante) => {
  const f = figma.createFrame();
  f.name = nombre;
  f.layoutMode = 'HORIZONTAL';
  f.itemSpacing = 0;
  f.primaryAxisSizingMode = 'AUTO';
  f.counterAxisSizingMode = 'AUTO';
  f.counterAxisAlignItems = 'MIN';
  f.fills = [];
  tabla.appendChild(f);
  celdas.forEach((celda, i) => {
    const c = typeof celda === 'string' ? { text: celda } : celda;
    const inst = variante.createInstance();
    f.appendChild(inst);
    // En las celdas de token el texto va oculto: solo se ve la píldora (así están en Buttons)
    const props = { [clave('Text')]: c.text ?? '', [clave('Property')]: !!c.var, [clave('Show text')]: !c.var };
    if (c.var) { props[clave('Var')] = c.var; props[clave('Color')] = !c.number; }
    props[clave('Show number')] = !!c.number;
    if (c.number) props[clave('Number')] = c.number;
    inst.setProperties(props);
    if (c.var && !c.number) pendientes.push({ inst, var: c.var });
    inst.resize(ANCHOS[i] ?? ANCHOS[ANCHOS.length - 1], inst.height);
    inst.layoutSizingVertical = 'FILL';
  });
  return f;
};

const pendientes = [];
fila('Titulo', CABECERA, vTitulo);
FILAS.forEach((celdas, i) => fila('Fila ' + (i + 1), celdas, vFila));

// La muestra `color-dot` no se enlaza sola: se enlaza a la variable de `Var` en cada celda
const vars = await figma.variables.getLocalVariablesAsync('COLOR');
const sinVariable = [];
for (const p of pendientes) {
  const v = vars.find(x => x.name === p.var);
  const dot = p.inst.findOne(n => n.name === 'color-dot');
  if (!v || !dot) { sinVariable.push(p.var); continue; }
  dot.fills = [figma.variables.setBoundVariableForPaint(dot.fills[0], 'color', v)];
}
return { id: tabla.id, filas: FILAS.length, variablesNoEncontradas: sinVariable };
