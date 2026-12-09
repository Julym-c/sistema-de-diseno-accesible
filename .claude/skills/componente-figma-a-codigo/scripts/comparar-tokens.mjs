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
for (const col of new Set([...Object.keys(figma.collections), ...Object.keys(actual.collections)]))
  comparar(col, figma.collections[col] || [], actual.collections[col] || []);
for (const k of ['textStyles', 'effectStyles', 'paintStyles', 'gridStyles']) comparar(k, figma[k] || [], actual[k] || []);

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
