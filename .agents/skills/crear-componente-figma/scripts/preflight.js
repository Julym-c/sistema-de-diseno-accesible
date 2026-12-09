// Preflight de solo lectura. Pegar como `code` de figma_execute (timeout 60000).
// Cambia NOMBRE por el nombre del component set que se quiere crear.
const NOMBRE = 'Select';

const FILE_KEY = '56LUi2QUIC0NhGhR6J2ZuZ';
const out = { archivo: figma.root.name, fileKey: figma.fileKey };
if (figma.fileKey && figma.fileKey !== FILE_KEY) return { error: 'Archivo activo incorrecto', ...out };

await figma.loadAllPagesAsync();
const lib = figma.root.children.find(p => p.name === 'Librería');
if (!lib) return { error: 'No encuentro la página Librería', ...out };
await lib.loadAsync();
out.pagina = { id: lib.id, name: lib.name };

// Secciones (fichas) y borde derecho de la fila de fichas
const secciones = lib.children.filter(n => n.type === 'SECTION');
out.secciones = secciones.map(s => ({ id: s.id, name: s.name, x: Math.round(s.x), y: Math.round(s.y), w: Math.round(s.width), h: Math.round(s.height) }));
// Cualquier nodo de primer nivel que ocupe la franja de la fila (no solo secciones: hay grupos y textos sueltos)
const Y = -6763, ALTO = 6000;
const enFila = lib.children.filter(n => n.y < Y + ALTO && n.y + n.height > Y);
const bordeSecciones = Math.max(...secciones.filter(s => Math.round(s.y) === Y).map(s => s.x + s.width));
const sueltos = enFila.filter(n => n.type !== 'SECTION' && n.x + n.width > bordeSecciones);
const bordeDerecho = Math.max(bordeSecciones, ...sueltos.map(n => n.x + n.width));
out.filaFichas = { y: Y, bordeSecciones: Math.round(bordeSecciones), bordeDerecho: Math.round(bordeDerecho),
  nodosSueltosALaDerecha: sueltos.map(n => ({ id: n.id, type: n.type, name: n.name.slice(0, 40), x: Math.round(n.x), w: Math.round(n.width) })) };
out.sugerenciaPosicion = { x: Math.round(bordeDerecho + 400), y: Y };

// Componentes auxiliares y sets de iconos
const buscar = nombre => lib.findOne(n => (n.type === 'COMPONENT' || n.type === 'COMPONENT_SET') && n.name === nombre);
out.auxiliares = {};
for (const n of ['Table', 'Info', 'Number', 'Attribute', 'Icons', 'Icons Sura', 'Arrow icons']) {
  const c = buscar(n);
  out.auxiliares[n] = c ? { id: c.id, type: c.type } : null;
}

// Ficha de referencia
const buttons = secciones.find(s => s.name === 'Buttons');
out.referencia = buttons ? { seccion: buttons.id, specs: buttons.children[0] && buttons.children[0].id } : null;

// ¿Ya existe algo con ese nombre?
const existe = lib.findAll(n => n.name.trim().toLowerCase() === NOMBRE.trim().toLowerCase());
out.conflictos = existe.map(n => ({ id: n.id, type: n.type, name: n.name }));

// Variables y estilos
const cols = await figma.variables.getLocalVariableCollectionsAsync();
const vars = await figma.variables.getLocalVariablesAsync();
out.colecciones = cols.map(c => ({ id: c.id, name: c.name, modos: c.modes.map(m => m.name), variables: c.variableIds.length }));
out.variablesTotal = vars.length;
const prefijo = NOMBRE.replace(/\s+/g, '');
out.variablesConPrefijo = vars.filter(v => v.name.toLowerCase().startsWith(prefijo.toLowerCase() + '/')).map(v => v.name);
out.gruposDeComponente = [...new Set(vars.filter(v => v.name.includes('/') && !/^(Brand|Alerts|Size|Font)\//.test(v.name)).map(v => v.name.split('/')[0]))];
out.estilosTexto = (await figma.getLocalTextStylesAsync()).map(s => s.name);
return out;
