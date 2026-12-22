import { create } from 'storybook/theming/create';

/**
 * Aspecto de la interfaz de Storybook (barra y páginas Docs). No es parte del Design System:
 * sus colores e icono viven solo aquí y no salen de los tokens ni de `src/assets`.
 */
/* Colores del logo: el azul de las letras y el turquesa de la forma que las acompaña. */
const azulOscuro = '#0033a0';
const turquesa = '#00aec7';

/** «accessibility_new» de Material Symbols (Google, licencia Apache 2.0). */
const icono = `<svg aria-hidden="true" width="36" height="36" viewBox="0 -960 960 960" fill="${turquesa}"><path d="M428.5-755.5Q407-777 407-807t21.5-51.5Q450-880 480-880t51.5 21.5Q553-837 553-807t-21.5 51.5Q510-734 480-734t-51.5-21.5ZM373-80v-533q-68-5-131.5-14T120-650l15-60q85 20 169 28.5t176 8.5q92 0 176-8.5T825-710l15 60q-58 14-121.5 23T587-613v533h-60v-260h-94v260h-60Z"/></svg>`;

export default create({
  base: 'light',
  // Sin `brandImage`, Storybook pinta `brandTitle` como HTML: icono y texto, como «DS - SURA» en Figma (32px), con Quicksand (`manager-head.html`).
  brandTitle: `<span style="display:inline-flex;align-items:center;gap:8px;color:${azulOscuro};font-family:Quicksand,system-ui,sans-serif;font-weight:700;font-size:32px;line-height:40px;white-space:nowrap">${icono}DS - SURA</span>`,
  brandTarget: '_self',
  colorPrimary: azulOscuro,
  colorSecondary: '#0038d7',
  appBg: '#ebf6ff',
  barSelectedColor: azulOscuro,
  barHoverColor: '#0038d7',
  textColor: '#484949',
  fontBase: "'FS Joey', system-ui, sans-serif",
});
