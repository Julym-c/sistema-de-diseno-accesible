// Lee de Figma las variables y estilos locales en el formato de src/tokens/figma-tokens.json (SOLO LECTURA).
// Pegar como `code` de figma_execute (timeout 60000). Guarda el `result` en un archivo del scratchpad y compáralo con
// `node .claude/skills/componente-figma-a-codigo/scripts/comparar-tokens.mjs <archivo>`.
// Formato (igual que figma-tokens.json):
//   collections.<Colección>: [{ name, type, value | alias }]  · COLOR en hex minúsculas (#rrggbb, #rrggbbaa si hay alfa)
//   textStyles: [{ name, weight, size, lineHeight (%), letterSpacing (%), decoration }]
//   effectStyles: [{ name, x, y, blur, color }]  · con varias sombras: { name, layers: [{ x, y, blur, color }] }
//   paintStyles: [{ name, stops: [[hex, %]] }] · gridStyles: [{ name, columns, margin, gutter }]
const hex = c => '#' + [c.r, c.g, c.b].map(v => Math.round(v * 255).toString(16).padStart(2, '0')).join('')
  + (c.a !== undefined && c.a < 1 ? Math.round(c.a * 255).toString(16).padStart(2, '0') : '');
const avisos = [];
const colecciones = await figma.variables.getLocalVariableCollectionsAsync();
const porId = new Map((await figma.variables.getLocalVariablesAsync()).map(v => [v.id, v]));
const collections = {};
for (const col of colecciones) {
  if (col.modes.length > 1) avisos.push(`${col.name}: ${col.modes.length} modos; se lee solo «${col.modes[0].name}»`);
  const modo = col.defaultModeId;
  collections[col.name] = col.variableIds.map(id => porId.get(id)).filter(Boolean).map(v => {
    const val = v.valuesByMode[modo];
    if (val && val.type === 'VARIABLE_ALIAS') {
      const destino = porId.get(val.id);
      if (!destino) avisos.push(`${v.name}: alias a una variable que no es local (${val.id})`);
      return { name: v.name, type: v.resolvedType, alias: destino ? destino.name : val.id };
    }
    return { name: v.name, type: v.resolvedType, value: v.resolvedType === 'COLOR' ? hex(val) : val };
  });
}
const pct = (u) => u.unit === 'PERCENT' ? Math.round(u.value * 100) / 100 : u.unit === 'AUTO' ? 'AUTO' : u.value + 'px';
const textStyles = (await figma.getLocalTextStylesAsync()).map(s => ({
  name: s.name, weight: s.fontName.style, size: s.fontSize,
  lineHeight: pct(s.lineHeight), letterSpacing: pct(s.letterSpacing), decoration: s.textDecoration,
}));
const effectStyles = (await figma.getLocalEffectStylesAsync()).map(s => {
  const capas = s.effects.filter(e => e.type === 'DROP_SHADOW' && e.visible !== false)
    .map(e => ({ x: e.offset.x, y: e.offset.y, blur: e.radius, color: hex(e.color), ...(e.spread ? { spread: e.spread } : {}) }));
  if (capas.length !== s.effects.length) avisos.push(`${s.name}: tiene efectos que no son sombra exterior visibles; no se exportan`);
  return capas.length === 1 ? { name: s.name, ...capas[0] } : { name: s.name, layers: capas };
});
const paintStyles = (await figma.getLocalPaintStylesAsync()).map(s => {
  const p = s.paints[0];
  if (p.type === 'SOLID') return { name: s.name, color: hex({ ...p.color, a: p.opacity ?? 1 }) };
  return { name: s.name, stops: p.gradientStops.map(g => [hex(g.color).slice(0, 7), Math.round(g.position * 100)]) };
});
const gridStyles = (await figma.getLocalGridStylesAsync()).map(s => {
  const c = s.layoutGrids.find(g => g.pattern === 'COLUMNS') || s.layoutGrids[0];
  return { name: s.name, columns: c.count, margin: c.offset, gutter: c.gutterSize };
});
const nombres = [...Object.values(collections).flat(), ...textStyles, ...effectStyles].map(x => x.name);
const repetidos = [...new Set(nombres.filter((n, i) => nombres.indexOf(n) !== i))];
if (repetidos.length) avisos.push('Nombres repetidos en Figma: ' + repetidos.join(', '));
return {
  source: 'https://www.figma.com/design/' + (figma.fileKey || '56LUi2QUIC0NhGhR6J2ZuZ') + '/',
  readAt: new Date().toISOString().slice(0, 10),
  collections, textStyles, effectStyles, paintStyles, gridStyles, avisos,
};
