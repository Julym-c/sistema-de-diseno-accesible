// Compara lo leído de Figma (resultado de leer-tokens.js guardado en JSON) con src/tokens/figma-tokens.json.
// Uso: node .claude/skills/componente-figma-a-codigo/scripts/comparar-tokens.mjs <lectura.json> [--escribir]
//   sin --escribir: solo muestra la diferencia (no toca nada).
//   --escribir: añade las variables y estilos NUEVOS a figma-tokens.json (nunca cambia ni borra los existentes;
//   cambios y borrados se aplican a mano tras consultar a July).
import { readFileSync, writeFileSync } from 'node:fs';

const [lecturaRuta] = process.argv.slice(2).filter(a => !a.startsWith('--'));
if (!lecturaRuta) { console.error('Falta la ruta de la lectura de Figma'); process.exit(2); }
let figma = JSON.parse(readFileSync(lecturaRuta, 'utf8'));
if (figma.result) figma = figma.result; // por si se guardó la respuesta completa de figma_execute
const ruta = new URL('../../../../src/tokens/figma-tokens.json', import.meta.url);
const actual = JSON.parse(readFileSync(ruta, 'utf8'));

const igual = (a, b) => JSON.stringify(a) === JSON.stringify(b);

// Modo huella (leer-tokens.js con MODO = 'huella'): compara una huella por grupo, sin leer todo.
if (figma.modo === 'huella') {
  const huella = (items) => {
    const s = JSON.stringify([...items].sort((a, b) => (a.name < b.name ? -1 : a.name > b.name ? 1 : 0)));
    let h = 0x811c9dc5;
    for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 0x01000193); }
    return (h >>> 0).toString(16).padStart(8, '0');
  };
  const enCodigo = { ...actual.collections };
  for (const k of ['textStyles', 'effectStyles', 'paintStyles', 'gridStyles']) enCodigo[k] = actual[k] || [];
  const distintos = [];
  for (const g of new Set([...Object.keys(figma.huellas), ...Object.keys(enCodigo)])) {
    const f = figma.huellas[g], c = enCodigo[g];
    if (!f || !c) distintos.push(`${g}: ${f ? 'solo en Figma' : 'solo en código'}`);
    else if (f.n !== c.length || f.h !== huella(c)) distintos.push(`${g}: Figma ${f.n} · código ${c.length}`);
  }
  if (figma.avisos?.length) { console.log('Avisos de la lectura:'); figma.avisos.forEach(a => console.log('  ' + a)); }
  if (!distintos.length) { console.log(`Sin diferencias: ${Object.keys(figma.huellas).length} grupos idénticos a figma-tokens.json. Fase 1 terminada.`); process.exit(0); }
  console.log('Grupos que difieren (lee solo estos con leer-tokens.js, MODO = \'completo\', SOLO = [...]):');
  distintos.forEach(d => console.log('  ' + d));
  process.exit(1);
}

const informe = { nuevas: [], cambiadas: [], soloEnCodigo: [] };
const comparar = (etiqueta, enFigma, enCodigo) => {
  const mapa = new Map(enCodigo.map(x => [x.name, x]));
  const vistos = new Set();
  for (const f of enFigma) {
    if (vistos.has(f.name)) continue; // nombre repetido en Figma: lo avisa leer-tokens.js
    vistos.add(f.name);
    const c = mapa.get(f.name);
    if (!c) informe.nuevas.push({ etiqueta, ...f });
    else if (!igual(f, c)) informe.cambiadas.push({ etiqueta, name: f.name, figma: f, codigo: c });
  }
  for (const c of enCodigo) if (!vistos.has(c.name)) informe.soloEnCodigo.push({ etiqueta, name: c.name });
};
// Lectura parcial (SOLO = [...]): solo se comparan los grupos leídos.
const cols = figma.parcial ? Object.keys(figma.collections) : [...new Set([...Object.keys(figma.collections), ...Object.keys(actual.collections)])];
for (const col of cols) comparar(col, figma.collections[col] || [], actual.collections[col] || []);
for (const k of ['textStyles', 'effectStyles', 'paintStyles', 'gridStyles'])
  if (!figma.parcial || figma.soloGrupos?.includes(k)) comparar(k, figma[k] || [], actual[k] || []);

const linea = x => `  [${x.etiqueta}] ${x.name}`;
console.log(`Nuevas en Figma (${informe.nuevas.length}):`); informe.nuevas.forEach(x => console.log(linea(x), JSON.stringify(x.alias ?? x.value ?? x.layers ?? '')));
console.log(`Distintas (${informe.cambiadas.length}):`); informe.cambiadas.forEach(x => console.log(linea(x), '\n    Figma: ', JSON.stringify(x.figma), '\n    código:', JSON.stringify(x.codigo)));
console.log(`Solo en código (${informe.soloEnCodigo.length}):`); informe.soloEnCodigo.forEach(x => console.log(linea(x)));
if (figma.avisos?.length) { console.log('Avisos de la lectura:'); figma.avisos.forEach(a => console.log('  ' + a)); }

if (process.argv.includes('--escribir')) {
  for (const n of informe.nuevas) {
    const { etiqueta, ...item } = n;
    const destino = actual.collections[etiqueta] ?? actual[etiqueta];
    if (!destino) { console.error(`No sé dónde añadir ${n.name} (${etiqueta})`); process.exit(1); }
    destino.push(item);
  }
  actual.readAt = figma.readAt;
  writeFileSync(ruta, JSON.stringify(actual, null, 2) + '\n');
  console.log(`figma-tokens.json: añadidas ${informe.nuevas.length}. Ejecuta npm run tokens y npm run tokens -- --check.`);
}
