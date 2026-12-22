# Auditoría de lectura del Design System (Figma)

Archivo: [Curso intensivo de diseño accesible - weAAAre](https://www.figma.com/design/56LUi2QUIC0NhGhR6J2ZuZ/) · Lectura del 7 de diciembre de 2026. No se modificó nada en Figma ni en el código.

Los nombres se copian tal cual están en Figma, incluidos dobles espacios y erratas.

> **Actualización tras la auditoría (Figma releído al implementar).** Aprobado trabajar con Figma actual: `Brand/Blue  SURA` pasó a `Brand/Blue SURA`; `Presed` → `Pressed`; `Rigth` → `Right`; `Press`/`Hover` de `Arrow icons` → `Pressed`/`Hovered`; `Tittle` → `Title`; `Property 1` → `Type` (`Modal`), `State` (`Card agenda`, `Numbers calendar`, `Arrow icons`), `Interaction` (`Checkbox + text`); `state` → `State` (`Checkbox`, `Icons state`); `Icons Sura` usa `Icon`; queda un solo `Paragraphs/P - 18` (145%), 12 estilos de texto. Las tablas de abajo conservan la lectura original.

> **Actualización del 9 de diciembre de 2026.** Figma añadió 6 variables a `Semantic`, ya sincronizadas: `Select/list-gap`, `Select/list/radius` y `Select/scrollbar/width` (`Size/Size/8`), `Select/scrollbar/radius` (`Size/Size/12`), `Select/list/surface` (`Brand/Light gray/0`) y `Select/scrollbar/color` (`Brand/Light gray/500`). Total: 317 variables. También un estilo de efecto nuevo, `Shadow List` (0/4/8 y 0/1/3, `#00000040`), usado por `Select`; sincronizado.

## 0. Resumen y organización

| Recurso | Cantidad | Ubicación |
|---|---|---|
| Páginas | 3 | `-> Brief` [0:1](https://www.figma.com/design/56LUi2QUIC0NhGhR6J2ZuZ/?node-id=0-1), `Fundamentos` [2001:2](https://www.figma.com/design/56LUi2QUIC0NhGhR6J2ZuZ/?node-id=2001-2), `Librería` [2105:64](https://www.figma.com/design/56LUi2QUIC0NhGhR6J2ZuZ/?node-id=2105-64) |
| Colecciones de variables | 2 (`Primitive`, `Semantic`) | Panel de variables |
| Variables `Primitive` | 119 (89 COLOR, 23 FLOAT, 7 STRING) | Colores documentados en `Fundamentos` > `Colors` |
| Variables `Semantic` | 191 (150 COLOR, 41 FLOAT) | Colores documentados en `Fundamentos` > `Colors` |
| Modos | 1 por colección (`Mode 1`) | - |
| Estilos de texto | 13 | Estilos locales |
| Otros estilos | 1 de color, 2 de efecto, 1 de rejilla | Estilos locales |

**Nomenclatura**

- Primitivas: `Categoría/Familia/Paso` (`Brand/Blue  SURA/900`, `Alerts/Error/600`, `Size/Size/16`, `Font/Weight/Bold`).
- Semánticas de componente: `Componente/[variante]/propiedad/estado` (`Button/primary/background/hover`).
- Semánticas transversales: sin grupo y en kebab-case (`color-focus`, `stroke-focus`).
- Estilos de texto: `Categoría/Nombre - tamaño` (`Headings/H - 32`, `Paragraphs/P - 16 Bold`).
- Componentes: mezcla de inglés y español; variantes como `Propiedad=Valor`.

**Organización de `Librería`:** secciones `Buttons`, `Focus`, `Link`, `Text fields`, `Tabs`, `List items` y `Componente complejo - Calendario de citas`. Otros componentes están sueltos en la página.

**`Fundamentos`:** un único frame, `Colors`, con `Primitive` y `Semantic`. Sus 150 referencias de color escritas coinciden con las variables. No documenta tipografía, tamaños, sombras ni rejilla.

**`-> Brief`:** secciones `Módulo 1`, `Módulo 2` y `Sitio Web`, un componente `Header`, el brief de ejemplo (Mercado de Artistas de Alemania) y el tuyo: *Solicitar cita con especialista en SURA*.

## 1. Variables primitivas (colección `Primitive`, modo `Mode 1`)

Tipo de recurso: variable. Referencia: ninguna (son valores directos). Alcance en todas: `ALL_SCOPES`.

### Alerts/Success

| Nombre | Tipo | Valor |
|---|---|---|
| `Alerts/Success/50` | COLOR | `#ecfdf2` |
| `Alerts/Success/100` | COLOR | `#d1fadf` |
| `Alerts/Success/200` | COLOR | `#a8f2c5` |
| `Alerts/Success/300` | COLOR | `#6fe6a5` |
| `Alerts/Success/400` | COLOR | `#36d181` |
| `Alerts/Success/500` | COLOR | `#12b768` |
| `Alerts/Success/600` | COLOR | `#079453` |
| `Alerts/Success/700` | COLOR | `#057745` |
| `Alerts/Success/800` | COLOR | `#075e39` |
| `Alerts/Success/900` | COLOR | `#074d31` |
| `Alerts/Success/950` | COLOR | `#022c1c` |

### Brand/Blue  SURA

| Nombre | Tipo | Valor |
|---|---|---|
| `Brand/Blue  SURA/50` | COLOR | `#ebf6ff` |
| `Brand/Blue  SURA/100` | COLOR | `#d1ecff` |
| `Brand/Blue  SURA/200` | COLOR | `#aedeff` |
| `Brand/Blue  SURA/300` | COLOR | `#76cbff` |
| `Brand/Blue  SURA/400` | COLOR | `#35adff` |
| `Brand/Blue  SURA/500` | COLOR | `#0784ff` |
| `Brand/Blue  SURA/600` | COLOR | `#005dff` |
| `Brand/Blue  SURA/700` | COLOR | `#0044ff` |
| `Brand/Blue  SURA/800` | COLOR | `#0038d7` |
| `Brand/Blue  SURA/900` | COLOR | `#0033a0` |
| `Brand/Blue  SURA/950` | COLOR | `#062265` |

### Brand/Aqua

| Nombre | Tipo | Valor |
|---|---|---|
| `Brand/Aqua/50` | COLOR | `#ebfffe` |
| `Brand/Aqua/100` | COLOR | `#cdffff` |
| `Brand/Aqua/200` | COLOR | `#a1fcff` |
| `Brand/Aqua/300` | COLOR | `#60f8ff` |
| `Brand/Aqua/400` | COLOR | `#18e9f8` |
| `Brand/Aqua/500` | COLOR | `#00ccde` |
| `Brand/Aqua/600` | COLOR | `#00aec7` |
| `Brand/Aqua/700` | COLOR | `#088196` |
| `Brand/Aqua/800` | COLOR | `#10677a` |
| `Brand/Aqua/900` | COLOR | `#125667` |
| `Brand/Aqua/950` | COLOR | `#053947` |

### Brand/Light gray

| Nombre | Tipo | Valor |
|---|---|---|
| `Brand/Light gray/0` | COLOR | `#ffffff` |
| `Brand/Light gray/50` | COLOR | `#f5f7f9` |
| `Brand/Light gray/100` | COLOR | `#e8ecf1` |
| `Brand/Light gray/200` | COLOR | `#dae0e8` |
| `Brand/Light gray/300` | COLOR | `#bbc7d5` |
| `Brand/Light gray/400` | COLOR | `#9aaac0` |
| `Brand/Light gray/500` | COLOR | `#8292af` |
| `Brand/Light gray/600` | COLOR | `#707ea0` |
| `Brand/Light gray/700` | COLOR | `#646f91` |
| `Brand/Light gray/800` | COLOR | `#555c78` |
| `Brand/Light gray/900` | COLOR | `#474e61` |
| `Brand/Light gray/950` | COLOR | `#2e323d` |

### Brand/Dark gray

| Nombre | Tipo | Valor |
|---|---|---|
| `Brand/Dark gray/50` | COLOR | `#f5f6f6` |
| `Brand/Dark gray/100` | COLOR | `#e6e7e7` |
| `Brand/Dark gray/200` | COLOR | `#d0d1d1` |
| `Brand/Dark gray/300` | COLOR | `#afb1b1` |
| `Brand/Dark gray/400` | COLOR | `#878989` |
| `Brand/Dark gray/500` | COLOR | `#6c6e6e` |
| `Brand/Dark gray/600` | COLOR | `#5c5e5e` |
| `Brand/Dark gray/700` | COLOR | `#4e4f50` |
| `Brand/Dark gray/800` | COLOR | `#484949` |
| `Brand/Dark gray/900` | COLOR | `#3c3d3d` |
| `Brand/Dark gray/950` | COLOR | `#262626` |

### Size/Size

| Nombre | Tipo | Valor |
|---|---|---|
| `Size/Size/0` | FLOAT | `0` |
| `Size/Size/1` | FLOAT | `1` |
| `Size/Size/2` | FLOAT | `2` |
| `Size/Size/4` | FLOAT | `4` |
| `Size/Size/6` | FLOAT | `6` |
| `Size/Size/8` | FLOAT | `8` |
| `Size/Size/12` | FLOAT | `12` |
| `Size/Size/14` | FLOAT | `14` |
| `Size/Size/16` | FLOAT | `16` |
| `Size/Size/18` | FLOAT | `18` |
| `Size/Size/20` | FLOAT | `20` |
| `Size/Size/24` | FLOAT | `24` |
| `Size/Size/26` | FLOAT | `26` |
| `Size/Size/28` | FLOAT | `28` |
| `Size/Size/32` | FLOAT | `32` |
| `Size/Size/36` | FLOAT | `36` |
| `Size/Size/40` | FLOAT | `40` |
| `Size/Size/44` | FLOAT | `44` |
| `Size/Size/48` | FLOAT | `48` |
| `Size/Size/52` | FLOAT | `52` |
| `Size/Size/60` | FLOAT | `60` |
| `Size/Size/80` | FLOAT | `80` |
| `Size/Size/100` | FLOAT | `100` |

### Font/Family

| Nombre | Tipo | Valor |
|---|---|---|
| `Font/Family/Family` | STRING | `"FS Joey"` |

### Font/Weight

| Nombre | Tipo | Valor |
|---|---|---|
| `Font/Weight/Bold` | STRING | `"Bold"` |
| `Font/Weight/Heavy` | STRING | `"Heavy"` |
| `Font/Weight/Italic` | STRING | `"Italic"` |
| `Font/Weight/Light` | STRING | `"Light"` |
| `Font/Weight/Medium` | STRING | `"Medium"` |
| `Font/Weight/Regular` | STRING | `"Regular"` |

### Alerts/Error

| Nombre | Tipo | Valor |
|---|---|---|
| `Alerts/Error/50` | COLOR | `#fef3f2` |
| `Alerts/Error/100` | COLOR | `#fee4e2` |
| `Alerts/Error/200` | COLOR | `#fececa` |
| `Alerts/Error/300` | COLOR | `#fcaba5` |
| `Alerts/Error/400` | COLOR | `#f97a70` |
| `Alerts/Error/500` | COLOR | `#ef4437` |
| `Alerts/Error/600` | COLOR | `#dd3225` |
| `Alerts/Error/700` | COLOR | `#ba261b` |
| `Alerts/Error/800` | COLOR | `#9a231a` |
| `Alerts/Error/900` | COLOR | `#80231c` |
| `Alerts/Error/950` | COLOR | `#450e0a` |

### Alerts/Info

| Nombre | Tipo | Valor |
|---|---|---|
| `Alerts/Info/50` | COLOR | `#eef7ff` |
| `Alerts/Info/100` | COLOR | `#d9ebff` |
| `Alerts/Info/200` | COLOR | `#bcdeff` |
| `Alerts/Info/300` | COLOR | `#8ec9ff` |
| `Alerts/Info/400` | COLOR | `#58abff` |
| `Alerts/Info/500` | COLOR | `#3288ff` |
| `Alerts/Info/600` | COLOR | `#206bf5` |
| `Alerts/Info/700` | COLOR | `#1452e1` |
| `Alerts/Info/800` | COLOR | `#1742b6` |
| `Alerts/Info/900` | COLOR | `#193c8f` |
| `Alerts/Info/950` | COLOR | `#142657` |

### Alerts/Warning

| Nombre | Tipo | Valor |
|---|---|---|
| `Alerts/Warning/50` | COLOR | `#fffaeb` |
| `Alerts/Warning/100` | COLOR | `#fef0c7` |
| `Alerts/Warning/200` | COLOR | `#fee189` |
| `Alerts/Warning/300` | COLOR | `#fdcb4c` |
| `Alerts/Warning/400` | COLOR | `#fdb422` |
| `Alerts/Warning/500` | COLOR | `#f69108` |
| `Alerts/Warning/600` | COLOR | `#db6c04` |
| `Alerts/Warning/700` | COLOR | `#b54a08` |
| `Alerts/Warning/800` | COLOR | `#93390d` |
| `Alerts/Warning/900` | COLOR | `#792f0e` |
| `Alerts/Warning/950` | COLOR | `#461602` |

## 2. Variables semánticas transversales (colección `Semantic`, modo `Mode 1`)

| Nombre | Tipo | Valor resuelto | Referencia a primitiva |
|---|---|---|---|
| `color-focus` | COLOR | `#0038d7` | `Brand/Blue  SURA/800` |
| `color-focusDark` | COLOR | `#ffffff` | `Brand/Light gray/0` |
| `stroke-focus` | FLOAT | `2` | `Size/Size/2` |
| `focus-radius` | FLOAT | `4` | `Size/Size/4` |

## 3. Variables de componente (colección `Semantic`, modo `Mode 1`)

No hay una colección aparte: las 187 variables de componente viven en `Semantic`. Todas referencian una primitiva.

### Arrow (10)

| Nombre | Tipo | Valor resuelto | Referencia a primitiva |
|---|---|---|---|
| `Arrow/default/icon` | COLOR | `#0033a0` | `Brand/Blue  SURA/900` |
| `Arrow/default/surface` | COLOR | `#ffffff` | `Brand/Light gray/0` |
| `Arrow/disabled/icon` | COLOR | `#878989` | `Brand/Dark gray/400` |
| `Arrow/disabled/surface` | COLOR | `#f5f7f9` | `Brand/Light gray/50` |
| `Arrow/hover/icon` | COLOR | `#0033a0` | `Brand/Blue  SURA/900` |
| `Arrow/hover/surface` | COLOR | `#d1ecff` | `Brand/Blue  SURA/100` |
| `Arrow/press/icon` | COLOR | `#ffffff` | `Brand/Light gray/0` |
| `Arrow/press/surface` | COLOR | `#0033a0` | `Brand/Blue  SURA/900` |
| `Arrow/radius` | FLOAT | `40` | `Size/Size/40` |
| `Arrow/stroke` | FLOAT | `1` | `Size/Size/1` |

### Button (74)

| Nombre | Tipo | Valor resuelto | Referencia a primitiva |
|---|---|---|---|
| `Button/ghost/background/disabled` | COLOR | `#ebf6ff` | `Brand/Blue  SURA/50` |
| `Button/ghost/background/hover` | COLOR | `#aedeff` | `Brand/Blue  SURA/200` |
| `Button/ghost/background/press` | COLOR | `#aedeff` | `Brand/Blue  SURA/200` |
| `Button/ghost/border/press` | COLOR | `#0033a0` | `Brand/Blue  SURA/900` |
| `Button/ghost/icon/default` | COLOR | `#0033a0` | `Brand/Blue  SURA/900` |
| `Button/ghost/icon/disabled` | COLOR | `#8292af` | `Brand/Light gray/500` |
| `Button/ghost/icon/hover` | COLOR | `#0033a0` | `Brand/Blue  SURA/900` |
| `Button/ghost/icon/press` | COLOR | `#0033a0` | `Brand/Blue  SURA/900` |
| `Button/ghost/stroke/default` | FLOAT | `1` | `Size/Size/1` |
| `Button/ghost/text/default` | COLOR | `#0033a0` | `Brand/Blue  SURA/900` |
| `Button/ghost/text/disabled` | COLOR | `#8292af` | `Brand/Light gray/500` |
| `Button/ghost/text/hover` | COLOR | `#0033a0` | `Brand/Blue  SURA/900` |
| `Button/ghost/text/press` | COLOR | `#0033a0` | `Brand/Blue  SURA/900` |
| `Button/icon-gap` | FLOAT | `8` | `Size/Size/8` |
| `Button/icon/color/default` | COLOR | `#4e4f50` | `Brand/Dark gray/700` |
| `Button/icon/color/disabled` | COLOR | `#878989` | `Brand/Dark gray/400` |
| `Button/icon/color/hover` | COLOR | `#005dff` | `Brand/Blue  SURA/600` |
| `Button/icon/color/press` | COLOR | `#4e4f50` | `Brand/Dark gray/700` |
| `Button/link/icon/default` | COLOR | `#4e4f50` | `Brand/Dark gray/700` |
| `Button/link/icon/disabled` | COLOR | `#878989` | `Brand/Dark gray/400` |
| `Button/link/icon/hover` | COLOR | `#005dff` | `Brand/Blue  SURA/600` |
| `Button/link/icon/press` | COLOR | `#4e4f50` | `Brand/Dark gray/700` |
| `Button/link/text/default` | COLOR | `#4e4f50` | `Brand/Dark gray/700` |
| `Button/link/text/disabled` | COLOR | `#878989` | `Brand/Dark gray/400` |
| `Button/link/text/hover` | COLOR | `#005dff` | `Brand/Blue  SURA/600` |
| `Button/link/text/press` | COLOR | `#4e4f50` | `Brand/Dark gray/700` |
| `Button/outline/background/default` | COLOR | `#ffffff` | `Brand/Light gray/0` |
| `Button/outline/background/disabled` | COLOR | `#ebf6ff` | `Brand/Blue  SURA/50` |
| `Button/outline/background/hover` | COLOR | `#aedeff` | `Brand/Blue  SURA/200` |
| `Button/outline/background/press` | COLOR | `#aedeff` | `Brand/Blue  SURA/200` |
| `Button/outline/border/default` | COLOR | `#0033a0` | `Brand/Blue  SURA/900` |
| `Button/outline/border/disabled` | COLOR | `#9aaac0` | `Brand/Light gray/400` |
| `Button/outline/border/hover` | COLOR | `#0033a0` | `Brand/Blue  SURA/900` |
| `Button/outline/border/press` | COLOR | `#0033a0` | `Brand/Blue  SURA/900` |
| `Button/outline/icon/default` | COLOR | `#0033a0` | `Brand/Blue  SURA/900` |
| `Button/outline/icon/disabled` | COLOR | `#8292af` | `Brand/Light gray/500` |
| `Button/outline/icon/hover` | COLOR | `#0033a0` | `Brand/Blue  SURA/900` |
| `Button/outline/icon/press` | COLOR | `#0033a0` | `Brand/Blue  SURA/900` |
| `Button/outline/stroke/default` | FLOAT | `1` | `Size/Size/1` |
| `Button/outline/stroke/press` | FLOAT | `2` | `Size/Size/2` |
| `Button/outline/text/default` | COLOR | `#0033a0` | `Brand/Blue  SURA/900` |
| `Button/outline/text/disabled` | COLOR | `#8292af` | `Brand/Light gray/500` |
| `Button/outline/text/hover` | COLOR | `#0033a0` | `Brand/Blue  SURA/900` |
| `Button/outline/text/press` | COLOR | `#0033a0` | `Brand/Blue  SURA/900` |
| `Button/padding-x` | FLOAT | `24` | `Size/Size/24` |
| `Button/padding-y` | FLOAT | `12` | `Size/Size/12` |
| `Button/primary/background/default` | COLOR | `#0033a0` | `Brand/Blue  SURA/900` |
| `Button/primary/background/disabled` | COLOR | `#bbc7d5` | `Brand/Light gray/300` |
| `Button/primary/background/hover` | COLOR | `#062265` | `Brand/Blue  SURA/950` |
| `Button/primary/background/press` | COLOR | `#062265` | `Brand/Blue  SURA/950` |
| `Button/primary/border/press` | COLOR | `#0784ff` | `Brand/Blue  SURA/500` |
| `Button/primary/icon/default` | COLOR | `#ffffff` | `Brand/Light gray/0` |
| `Button/primary/icon/disabled` | COLOR | `#707ea0` | `Brand/Light gray/600` |
| `Button/primary/icon/hover` | COLOR | `#ffffff` | `Brand/Light gray/0` |
| `Button/primary/icon/press` | COLOR | `#ffffff` | `Brand/Light gray/0` |
| `Button/primary/text/default` | COLOR | `#ffffff` | `Brand/Light gray/0` |
| `Button/primary/text/disabled` | COLOR | `#707ea0` | `Brand/Light gray/600` |
| `Button/primary/text/hover` | COLOR | `#ffffff` | `Brand/Light gray/0` |
| `Button/primary/text/press` | COLOR | `#ffffff` | `Brand/Light gray/0` |
| `Button/radius` | FLOAT | `24` | `Size/Size/24` |
| `Button/secondary/background/default` | COLOR | `#005dff` | `Brand/Blue  SURA/600` |
| `Button/secondary/background/disabled` | COLOR | `#dae0e8` | `Brand/Light gray/200` |
| `Button/secondary/background/hover` | COLOR | `#0038d7` | `Brand/Blue  SURA/800` |
| `Button/secondary/background/press` | COLOR | `#0038d7` | `Brand/Blue  SURA/800` |
| `Button/secondary/border/press` | COLOR | `#35adff` | `Brand/Blue  SURA/400` |
| `Button/secondary/icon/default` | COLOR | `#ffffff` | `Brand/Light gray/0` |
| `Button/secondary/icon/disabled` | COLOR | `#8292af` | `Brand/Light gray/500` |
| `Button/secondary/icon/hover` | COLOR | `#ffffff` | `Brand/Light gray/0` |
| `Button/secondary/icon/press` | COLOR | `#ffffff` | `Brand/Light gray/0` |
| `Button/secondary/text/default` | COLOR | `#ffffff` | `Brand/Light gray/0` |
| `Button/secondary/text/disabled` | COLOR | `#8292af` | `Brand/Light gray/500` |
| `Button/secondary/text/hover` | COLOR | `#ffffff` | `Brand/Light gray/0` |
| `Button/secondary/text/press` | COLOR | `#ffffff` | `Brand/Light gray/0` |
| `Button/stroke-press` | FLOAT | `1` | `Size/Size/1` |

### CalendarCard (14)

| Nombre | Tipo | Valor resuelto | Referencia a primitiva |
|---|---|---|---|
| `CalendarCard/gap/card` | FLOAT | `16` | `Size/Size/16` |
| `CalendarCard/gap/icon` | FLOAT | `8` | `Size/Size/8` |
| `CalendarCard/icon` | COLOR | `#005dff` | `Brand/Blue  SURA/600` |
| `CalendarCard/padding-x` | FLOAT | `16` | `Size/Size/16` |
| `CalendarCard/padding-y` | FLOAT | `16` | `Size/Size/16` |
| `CalendarCard/radius` | FLOAT | `12` | `Size/Size/12` |
| `CalendarCard/stroke/color` | COLOR | `#878989` | `Brand/Dark gray/400` |
| `CalendarCard/stroke/color-decorative` | COLOR | `#bbc7d5` | `Brand/Light gray/300` |
| `CalendarCard/stroke/decorative` | FLOAT | `2` | `Size/Size/2` |
| `CalendarCard/stroke/default` | FLOAT | `1` | `Size/Size/1` |
| `CalendarCard/stroke/hover` | FLOAT | `2` | `Size/Size/2` |
| `CalendarCard/surface` | COLOR | `#ffffff` | `Brand/Light gray/0` |
| `CalendarCard/text/default` | COLOR | `#4e4f50` | `Brand/Dark gray/700` |
| `CalendarCard/text/description` | COLOR | `#5c5e5e` | `Brand/Dark gray/600` |

### Link (14)

| Nombre | Tipo | Valor resuelto | Referencia a primitiva |
|---|---|---|---|
| `Link/gap` | FLOAT | `8` | `Size/Size/8` |
| `Link/icon-gap` | FLOAT | `8` | `Size/Size/8` |
| `Link/icon/default` | COLOR | `#0033a0` | `Brand/Blue  SURA/900` |
| `Link/icon/disabled` | COLOR | `#6c6e6e` | `Brand/Dark gray/500` |
| `Link/icon/hover` | COLOR | `#0038d7` | `Brand/Blue  SURA/800` |
| `Link/icon/press` | COLOR | `#0033a0` | `Brand/Blue  SURA/900` |
| `Link/icon/visited` | COLOR | `#005dff` | `Brand/Blue  SURA/600` |
| `Link/padding-x` | FLOAT | `8` | `Size/Size/8` |
| `Link/padding-y` | FLOAT | `8` | `Size/Size/8` |
| `Link/text/default` | COLOR | `#0033a0` | `Brand/Blue  SURA/900` |
| `Link/text/disabled` | COLOR | `#6c6e6e` | `Brand/Dark gray/500` |
| `Link/text/hover` | COLOR | `#0038d7` | `Brand/Blue  SURA/800` |
| `Link/text/press` | COLOR | `#0033a0` | `Brand/Blue  SURA/900` |
| `Link/text/visited` | COLOR | `#005dff` | `Brand/Blue  SURA/600` |

### LinkMenu (11)

| Nombre | Tipo | Valor resuelto | Referencia a primitiva |
|---|---|---|---|
| `LinkMenu/dark/border/focus` | COLOR | `#ffffff` | `Brand/Light gray/0` |
| `LinkMenu/dark/text/default` | COLOR | `#ffffff` | `Brand/Light gray/0` |
| `LinkMenu/dark/text/disabled` | COLOR | `#e8ecf1` | `Brand/Light gray/100` |
| `LinkMenu/dark/text/hover` | COLOR | `#aedeff` | `Brand/Blue  SURA/200` |
| `LinkMenu/dark/text/press` | COLOR | `#35adff` | `Brand/Blue  SURA/400` |
| `LinkMenu/light/border/focus` | COLOR | `#0038d7` | `Brand/Blue  SURA/800` |
| `LinkMenu/light/text/default` | COLOR | `#4e4f50` | `Brand/Dark gray/700` |
| `LinkMenu/light/text/disabled` | COLOR | `#6c6e6e` | `Brand/Dark gray/500` |
| `LinkMenu/light/text/hover` | COLOR | `#005dff` | `Brand/Blue  SURA/600` |
| `LinkMenu/light/text/press` | COLOR | `#0033a0` | `Brand/Blue  SURA/900` |
| `LinkMenu/padding-x` | FLOAT | `6` | `Size/Size/6` |

### ListItem (11)

| Nombre | Tipo | Valor resuelto | Referencia a primitiva |
|---|---|---|---|
| `ListItem/disabled/default` | COLOR | `#f5f7f9` | `Brand/Light gray/50` |
| `ListItem/enabled/default` | COLOR | `#ffffff` | `Brand/Light gray/0` |
| `ListItem/enabled/hover` | COLOR | `#d1ecff` | `Brand/Blue  SURA/100` |
| `ListItem/icon-gap` | FLOAT | `8` | `Size/Size/8` |
| `ListItem/padding-x` | FLOAT | `12` | `Size/Size/12` |
| `ListItem/padding-y` | FLOAT | `8` | `Size/Size/8` |
| `ListItem/selected/default` | COLOR | `#aedeff` | `Brand/Blue  SURA/200` |
| `ListItem/selected/hover` | COLOR | `#76cbff` | `Brand/Blue  SURA/300` |
| `ListItem/text/disabled` | COLOR | `#6c6e6e` | `Brand/Dark gray/500` |
| `ListItem/text/enabled` | COLOR | `#4e4f50` | `Brand/Dark gray/700` |
| `ListItem/text/selected` | COLOR | `#484949` | `Brand/Dark gray/800` |

### Tab (20)

| Nombre | Tipo | Valor resuelto | Referencia a primitiva |
|---|---|---|---|
| `Tab/base/disabled/default` | COLOR | `#ffffff` | `Brand/Light gray/0` |
| `Tab/base/disabled/stroke` | COLOR | `#878989` | `Brand/Dark gray/400` |
| `Tab/base/radius-up` | FLOAT | `8` | `Size/Size/8` |
| `Tab/base/selected/default` | COLOR | `#005dff` | `Brand/Blue  SURA/600` |
| `Tab/base/selected/hover` | COLOR | `#0038d7` | `Brand/Blue  SURA/800` |
| `Tab/base/stroke` | FLOAT | `1` | `Size/Size/1` |
| `Tab/base/text-disabled` | COLOR | `#878989` | `Brand/Dark gray/400` |
| `Tab/base/text-selected` | COLOR | `#ffffff` | `Brand/Light gray/0` |
| `Tab/base/text-unselected` | COLOR | `#005dff` | `Brand/Blue  SURA/600` |
| `Tab/base/unselected/default` | COLOR | `#ffffff` | `Brand/Light gray/0` |
| `Tab/base/unselected/hover` | COLOR | `#ebf6ff` | `Brand/Blue  SURA/50` |
| `Tab/base/unselected/stroke` | COLOR | `#005dff` | `Brand/Blue  SURA/600` |
| `Tab/padding-x` | FLOAT | `24` | `Size/Size/24` |
| `Tab/padding-y` | FLOAT | `16` | `Size/Size/16` |
| `Tab/subtab/disabled/default` | COLOR | `#878989` | `Brand/Dark gray/400` |
| `Tab/subtab/selected/default` | COLOR | `#0033a0` | `Brand/Blue  SURA/900` |
| `Tab/subtab/selected/hover` | COLOR | `#062265` | `Brand/Blue  SURA/950` |
| `Tab/subtab/stroke` | FLOAT | `1` | `Size/Size/1` |
| `Tab/subtab/stroke-selected` | FLOAT | `4` | `Size/Size/4` |
| `Tab/subtab/unselected/default` | COLOR | `#4e4f50` | `Brand/Dark gray/700` |
| `Tab/subtab/unselected/hover` | COLOR | `#005dff` | `Brand/Blue  SURA/600` |

### TextFields (33)

| Nombre | Tipo | Valor resuelto | Referencia a primitiva |
|---|---|---|---|
| `TextFields/border/default` | COLOR | `#5c5e5e` | `Brand/Dark gray/600` |
| `TextFields/border/disabled` | COLOR | `#878989` | `Brand/Dark gray/400` |
| `TextFields/border/error` | COLOR | `#dd3225` | `Alerts/Error/600` |
| `TextFields/border/fill` | COLOR | `#005dff` | `Brand/Blue  SURA/600` |
| `TextFields/border/hover` | COLOR | `#005dff` | `Brand/Blue  SURA/600` |
| `TextFields/border/press` | COLOR | `#005dff` | `Brand/Blue  SURA/600` |
| `TextFields/border/readOnly` | COLOR | `#878989` | `Brand/Dark gray/400` |
| `TextFields/icon-gap` | FLOAT | `8` | `Size/Size/8` |
| `TextFields/icon/active` | COLOR | `#005dff` | `Brand/Blue  SURA/600` |
| `TextFields/icon/default` | COLOR | `#5c5e5e` | `Brand/Dark gray/600` |
| `TextFields/icon/disabled` | COLOR | `#6c6e6e` | `Brand/Dark gray/500` |
| `TextFields/icon/error` | COLOR | `#dd3225` | `Alerts/Error/600` |
| `TextFields/icon/readOnly` | COLOR | `#6c6e6e` | `Brand/Dark gray/500` |
| `TextFields/input-radius` | FLOAT | `8` | `Size/Size/8` |
| `TextFields/padding-placeholder` | FLOAT | `4` | `Size/Size/4` |
| `TextFields/padding-x` | FLOAT | `12` | `Size/Size/12` |
| `TextFields/padding-y` | FLOAT | `12` | `Size/Size/12` |
| `TextFields/Placeholder-gap` | FLOAT | `2` | `Size/Size/2` |
| `TextFields/placeholder/active` | COLOR | `#005dff` | `Brand/Blue  SURA/600` |
| `TextFields/placeholder/default` | COLOR | `#5c5e5e` | `Brand/Dark gray/600` |
| `TextFields/placeholder/disabled` | COLOR | `#6c6e6e` | `Brand/Dark gray/500` |
| `TextFields/placeholder/error` | COLOR | `#dd3225` | `Alerts/Error/600` |
| `TextFields/placeholder/readOnly` | COLOR | `#6c6e6e` | `Brand/Dark gray/500` |
| `TextFields/Stroke/default` | FLOAT | `1` | `Size/Size/1` |
| `TextFields/Stroke/highlight` | FLOAT | `2` | `Size/Size/2` |
| `TextFields/surface/default` | COLOR | `#ffffff` | `Brand/Light gray/0` |
| `TextFields/surface/disabled` | COLOR | `#f5f7f9` | `Brand/Light gray/50` |
| `TextFields/surface/readOnly` | COLOR | `#f5f7f9` | `Brand/Light gray/50` |
| `TextFields/text/active` | COLOR | `#262626` | `Brand/Dark gray/950` |
| `TextFields/text/disabled` | COLOR | `#6c6e6e` | `Brand/Dark gray/500` |
| `TextFields/text/error` | COLOR | `#dd3225` | `Alerts/Error/600` |
| `TextFields/text/helper` | COLOR | `#6c6e6e` | `Brand/Dark gray/500` |
| `TextFields/text/readOnly` | COLOR | `#6c6e6e` | `Brand/Dark gray/500` |

### Select (6) · añadidas el 9 de diciembre de 2026

Creadas con la skill `crear-componente-figma`. Ámbitos concretos en lugar de `ALL_SCOPES`. Pendientes de sincronizar con `src/tokens/figma-tokens.json`.

| Nombre | Tipo | Valor resuelto | Referencia a primitiva |
|---|---|---|---|
| `Select/list-gap` | FLOAT | `8` | `Size/Size/8` |
| `Select/list/surface` | COLOR | `#ffffff` | `Brand/Light gray/0` |
| `Select/list/radius` | FLOAT | `8` | `Size/Size/8` |
| `Select/scrollbar/color` | COLOR | `#8292af` | `Brand/Light gray/500` |
| `Select/scrollbar/radius` | FLOAT | `12` | `Size/Size/12` |
| `Select/scrollbar/width` | FLOAT | `8` | `Size/Size/8` |

### Modal (11) · añadidas el 14 de diciembre de 2026

Creadas al tokenizar el set `Modal` con la skill `crear-componente-figma`. Ámbitos concretos. Pendientes de sincronizar con `src/tokens/figma-tokens.json`.

| Nombre | Tipo | Valor resuelto | Referencia a primitiva |
|---|---|---|---|
| `Modal/surface` | COLOR | `#ffffff` | `Brand/Light gray/0` |
| `Modal/text/title` | COLOR | `#4e4f50` | `Brand/Dark gray/700` |
| `Modal/text/description` | COLOR | `#5c5e5e` | `Brand/Dark gray/600` |
| `Modal/icon/error` | COLOR | `#dd3225` | `Alerts/Error/600` |
| `Modal/icon/success` | COLOR | `#079453` | `Alerts/Success/600` |
| `Modal/padding` | FLOAT | `24` | `Size/Size/24` |
| `Modal/gap` | FLOAT | `24` | `Size/Size/24` |
| `Modal/radius` | FLOAT | `12` | `Size/Size/12` |
| `Modal/text-gap` | FLOAT | `8` | `Size/Size/8` |
| `Modal/actions-gap` | FLOAT | `16` | `Size/Size/16` |
| `Modal/fields-gap` | FLOAT | `16` | `Size/Size/16` |

### CalendarCard (5) · añadidas el 14 de diciembre de 2026

Creadas al tokenizar el set `Card agenda`. Ámbito `GAP`. Sincronizadas con `src/tokens/figma-tokens.json`.

| Nombre | Tipo | Valor resuelto | Referencia a primitiva |
|---|---|---|---|
| `CalendarCard/gap/content` | FLOAT | `60` | `Size/Size/60` |
| `CalendarCard/padding-content` | FLOAT | `8` | `Size/Size/8` |
| `CalendarCard/padding-detail` | FLOAT | `24` | `Size/Size/24` |
| `CalendarCard/gap/text` | FLOAT | `4` | `Size/Size/4` |
| `CalendarCard/gap/label` | FLOAT | `2` | `Size/Size/2` |

### Checkbox (10) · añadidas el 14 de diciembre de 2026, renombradas el 18 de diciembre de 2026

Creadas al tokenizar `Checkbox` y `Checkbox + text`. El 18 de diciembre de 2026 July las renombró en Figma (`icon` → `border` o directo) y añadió `indeterminate/*`. Sincronizadas con `src/tokens/figma-tokens.json`.

| Nombre | Tipo | Valor resuelto | Referencia a primitiva |
|---|---|---|---|
| `Checkbox/unselected/border` | COLOR | `#878989` | `Brand/Dark gray/400` |
| `Checkbox/unselected/surface` | COLOR | `#d0d1d1` | `Brand/Dark gray/200` |
| `Checkbox/selected/default` | COLOR | `#005dff` | `Brand/Blue SURA/600` |
| `Checkbox/selected/hover` | COLOR | `#0038d7` | `Brand/Blue SURA/800` |
| `Checkbox/selected/disabled` | COLOR | `#878989` | `Brand/Dark gray/400` |
| `Checkbox/text/default` | COLOR | `#4e4f50` | `Brand/Dark gray/700` |
| `Checkbox/gap` | FLOAT | `8` | `Size/Size/8` |
| `Checkbox/indeterminate/default` | COLOR | `#005dff` | `Brand/Blue SURA/600` |
| `Checkbox/indeterminate/hover` | COLOR | `#0038d7` | `Brand/Blue SURA/800` |
| `Checkbox/indeterminate/disabled` | COLOR | `#878989` | `Brand/Dark gray/400` |

### Card (8) · añadidas el 14 de diciembre de 2026

Creadas al tokenizar `Card`. Sincronizadas con `src/tokens/figma-tokens.json`.

| Nombre | Tipo | Valor resuelto | Referencia a primitiva |
|---|---|---|---|
| `Card/surface` | COLOR | `#ffffff` | `Brand/Light gray/0` |
| `Card/stroke/color` | COLOR | `#6c6e6e` | `Brand/Dark gray/500` |
| `Card/stroke/default` | FLOAT | `1` | `Size/Size/1` |
| `Card/stroke/hover` | FLOAT | `2` | `Size/Size/2` |
| `Card/radius` | FLOAT | `12` | `Size/Size/12` |
| `Card/padding` | FLOAT | `16` | `Size/Size/16` |
| `Card/gap` | FLOAT | `12` | `Size/Size/12` |
| `Card/text/default` | COLOR | `#4e4f50` | `Brand/Dark gray/700` |

### Tooltip (8) · añadidas el 16 de diciembre de 2026

| Variable | Tipo | Valor | Alias |
|---|---|---|---|
| `Tooltip/surface` | COLOR | `#484949` | `Brand/Dark gray/800` |
| `Tooltip/text` | COLOR | `#ffffff` | `Brand/Light gray/0` |
| `Tooltip/radius` | FLOAT | `8` | `Size/Size/8` |
| `Tooltip/padding-y` | FLOAT | `8` | `Size/Size/8` |
| `Tooltip/padding-x` | FLOAT | `12` | `Size/Size/12` |
| `Tooltip/gap` | FLOAT | `8` | `Size/Size/8` |
| `Tooltip/arrow-width` | FLOAT | `12` | `Size/Size/12` |
| `Tooltip/arrow-height` | FLOAT | `6` | `Size/Size/6` |

### DatePicker (21) · añadidas el 16 de diciembre de 2026

Enlazadas a `Numbers calendar selector` (`2134:1384`) y `Calendario selector` (`2144:1117`), sin cambios visuales. Ficha: sección `Selector de fecha` (`2463:13260`). Sincronizadas con el código el mismo día.

| Variable | Tipo | Valor | Alias |
|---|---|---|---|
| `DatePicker/day/text/default` | COLOR | `#4e4f50` | `Brand/Dark gray/700` |
| `DatePicker/day/text/disabled` | COLOR | `#878989` | `Brand/Dark gray/400` |
| `DatePicker/day/text/selected` | COLOR | `#ffffff` | `Brand/Light gray/0` |
| `DatePicker/day/surface/hover` | COLOR | (el de la primitiva) | `Brand/Blue SURA/100` |
| `DatePicker/day/surface/selected` | COLOR | (el de la primitiva) | `Brand/Blue SURA/900` |
| `DatePicker/day/stroke/color-today` | COLOR | `#005dff` | `Brand/Blue SURA/600` |
| `DatePicker/day/stroke/today` | FLOAT | `1` | `Size/Size/1` |
| `DatePicker/day/radius` | FLOAT | `40` | `Size/Size/40` |
| `DatePicker/day/padding-x` | FLOAT | `4` | `Size/Size/4` |
| `DatePicker/surface` | COLOR | `#ffffff` | `Brand/Light gray/0` |
| `DatePicker/padding` | FLOAT | `16` | `Size/Size/16` |
| `DatePicker/gap` | FLOAT | `16` | `Size/Size/16` |
| `DatePicker/radius` | FLOAT | `12` | `Size/Size/12` |
| `DatePicker/actions-gap` | FLOAT | `8` | `Size/Size/8` |
| `DatePicker/grid-gap` | FLOAT | `8` | `Size/Size/8` |
| `DatePicker/weekday/stroke/color-divider` | COLOR | `#878989` | `Brand/Dark gray/400` |
| `DatePicker/weekday/stroke/divider` | FLOAT | `1` | `Size/Size/1` |
| `DatePicker/weekday/stroke/color-active` | COLOR | `#005dff` | `Brand/Blue SURA/600` |
| `DatePicker/weekday/stroke/active` | FLOAT | `2` | `Size/Size/2` |
| `DatePicker/weekday/text/active` | COLOR | (el de la primitiva) | `Brand/Blue SURA/700` |
| `DatePicker/weekday/text/unavailable` | COLOR | `#6c6e6e` | `Brand/Dark gray/500` |

### Icon (1) · añadida el 18 de diciembre de 2026

Enlazada a los 22 rellenos de `Icons` y `Icons state` (antes `Brand/Blue SURA/600` directo), sin cambios visuales. Ficha: sección `Iconos` (`2477:14094`). `Icons Sura` conserva sus colores a mano. Sincronizada con el código el mismo día (379 variables).

| `Icon/default` | COLOR | `#005dff` | `Brand/Blue SURA/600` |

## 4. Modos

Cada colección tiene un solo modo, `Mode 1`; los valores de las tablas anteriores son los de ese modo. No hay modo oscuro como modo de Figma: se resuelve con nombres (`LinkMenu/dark/...`, `LinkMenu/light/...`, `color-focusDark`) y con la propiedad de variante `Mode` de `Link menu`.

## 5. Estilos locales

### Estilos de texto

Familia, tamaño y peso están enlazados a variables (`Font/Family/Family`, `Size/Size/N`, `Font/Weight/X`). Interlineado y espaciado son valores directos. No existe categoría de `Labels`.

| Nombre | Categoría | Fuente | Tamaño | Interlineado | Espaciado | Decoración | Referencias |
|---|---|---|---|---|---|---|---|
| `Headings/H - 32` | Headings | FS Joey Medium | 32px | 100% | 0% | - | `Size/Size/32`, `Font/Weight/Medium`, `Font/Family/Family` |
| `Headings/H - 28` | Headings | FS Joey Bold | 28px | 100% | 2% | - | `Size/Size/28`, `Font/Weight/Bold`, `Font/Family/Family` |
| `Headings/H - 20 Bold` | Headings | FS Joey Bold | 20px | 150% | 2% | - | `Size/Size/20`, `Font/Weight/Bold`, `Font/Family/Family` |
| `Headings/H - 18` | Headings | FS Joey Medium | 18px | 150% | 2% | - | `Size/Size/18`, `Font/Weight/Medium`, `Font/Family/Family` |
| `Paragraphs/P - 20` | Paragraphs | FS Joey Medium | 20px | 150% | 0% | - | `Size/Size/20`, `Font/Weight/Medium`, `Font/Family/Family` |
| `Paragraphs/P - 18` | Paragraphs | FS Joey Medium | 18px | 100% | 1.5% | - | `Size/Size/18`, `Font/Weight/Medium`, `Font/Family/Family` |
| `Paragraphs/P - 18` | Paragraphs | FS Joey Medium | 18px | 145% | 1.5% | - | `Size/Size/18`, `Font/Weight/Medium`, `Font/Family/Family` |
| `Paragraphs/P - 16` | Paragraphs | FS Joey Medium | 16px | 150% | 2% | - | `Size/Size/16`, `Font/Weight/Medium`, `Font/Family/Family` |
| `Paragraphs/P - 16 Bold` | Paragraphs | FS Joey Bold | 16px | 150% | 1.5% | - | `Size/Size/16`, `Font/Weight/Bold`, `Font/Family/Family` |
| `Paragraphs/P - 16 B-Underline` | Paragraphs | FS Joey Bold | 16px | 150% | 1.5% | UNDERLINE | `Size/Size/16`, `Font/Weight/Bold`, `Font/Family/Family` |
| `Paragraphs/P - 14` | Paragraphs | FS Joey Medium | 14px | 120% | 0% | - | `Size/Size/14`, `Font/Weight/Medium`, `Font/Family/Family` |
| `Paragraphs/P - 14 Underline` | Paragraphs | FS Joey Bold | 14px | 120% | 0% | UNDERLINE | `Size/Size/14`, `Font/Weight/Bold`, `Font/Family/Family` |
| `Paragraphs/P - 14 R Underline` | Paragraphs | FS Joey Regular | 14px | 120% | 0% | UNDERLINE | `Size/Size/14`, `Font/Weight/Regular`, `Font/Family/Family` |

### Color, efecto y rejilla

| Nombre | Tipo | Valor | Referencia |
|---|---|---|---|
| `Linear` | Estilo de color (degradado lineal) | #ed8225 0%, #ddd055 22%, #8980bb 59%, #77b073 100% | - |
| `Shadow` | Estilo de efecto | DROP_SHADOW x2 y2 blur 4 #00000040 | - |
| `Shadow Number` | Estilo de efecto | DROP_SHADOW x0 y2 blur 6 #0000004d | - |
| `Shadow List` | Estilo de efecto (añadido el 9 de diciembre de 2026) | DROP_SHADOW x0 y4 blur 8 #00000040 + DROP_SHADOW x0 y1 blur 3 #00000040 | - |
| `Desktop` | Estilo de rejilla | 12 columnas, margen 40, medianil 24 (oculta) | margen y medianil enlazados a variables |

## 6. Componentes, variantes, propiedades y estados

Ningún componente principal tiene descripción ni enlaces de documentación en sus campos de Figma; las especificaciones están escritas en las secciones de `Librería`.

### `Primary button`

- **Tipo:** conjunto de variantes
- **Ubicación:** Buttons · nodo [2106:261](https://www.figma.com/design/56LUi2QUIC0NhGhR6J2ZuZ/?node-id=2106-261)
- **Propiedades:** 
  - `Text:TEXT · por defecto: Iniciar sesión`
  - `Leading icon:BOOLEAN · por defecto: false`
  - `State:VARIANT[Enabled,Hovered,Disabled,Pressed,Focused] · por defecto: Enabled`
- **Variantes (5):** `State=Enabled (146x50)`, `State=Hovered (146x50)`, `State=Focused (146x50)`, `State=Pressed (146x50)`, `State=Disabled (146x50)`
- **Variables semánticas:** Button: icon-gap, padding-x, padding-y, radius, stroke-press · Button/primary: background/default, background/disabled, background/hover, background/press, border/press, icon/default, icon/disabled, icon/hover, icon/press, text/default, text/disabled, text/hover, text/press · (global): color-focus, focus-radius, stroke-focus
- **Primitivas aplicadas directamente:** `Size/Size/18`, `Font/Weight/Medium`, `Font/Family/Family`
- **Estilos de texto:** `Paragraphs/P - 18`

### `Secondary button`

- **Tipo:** conjunto de variantes
- **Ubicación:** Buttons · nodo [2236:2642](https://www.figma.com/design/56LUi2QUIC0NhGhR6J2ZuZ/?node-id=2236-2642)
- **Propiedades:** 
  - `Text:TEXT · por defecto: Agregar`
  - `Leading icon:BOOLEAN · por defecto: false`
  - `State:VARIANT[Enabled,Hovered,Disabled,Pressed,Focused] · por defecto: Enabled`
- **Variantes (5):** `State=Enabled (106x50)`, `State=Hovered (106x50)`, `State=Focused (106x50)`, `State=Pressed (106x50)`, `State=Disabled (106x50)`
- **Variables semánticas:** Button: icon-gap, padding-x, padding-y, radius, stroke-press · Button/secondary: background/default, background/disabled, background/hover, background/press, border/press, icon/default, icon/disabled, icon/hover, icon/press, text/default, text/disabled, text/hover, text/press · (global): color-focus, focus-radius, stroke-focus
- **Primitivas aplicadas directamente:** `Size/Size/18`, `Font/Weight/Medium`, `Font/Family/Family`
- **Estilos de texto:** `Paragraphs/P - 18`

### `Outline Button`

- **Tipo:** conjunto de variantes
- **Ubicación:** Buttons · nodo [2156:7430](https://www.figma.com/design/56LUi2QUIC0NhGhR6J2ZuZ/?node-id=2156-7430)
- **Propiedades:** 
  - `Text:TEXT · por defecto: Cancelar`
  - `Leading icon:BOOLEAN · por defecto: false`
  - `State:VARIANT[Enabled,Hovered,Disabled,Pressed,Focused] · por defecto: Enabled`
- **Variantes (5):** `State=Enabled (113x50)`, `State=Hovered (113x50)`, `State=Focused (113x50)`, `State=Pressed (113x50)`, `State=Disabled (113x50)`
- **Variables semánticas:** Button: icon-gap, padding-x, padding-y, radius · Button/outline: background/default, background/disabled, background/hover, border/default, border/disabled, border/hover, border/press, icon/default, icon/disabled, icon/hover, icon/press, stroke/default, stroke/press, text/default, text/disabled, text/hover · (global): color-focus, focus-radius, stroke-focus
- **Primitivas aplicadas directamente:** `Size/Size/18`, `Font/Weight/Medium`, `Font/Family/Family`, `Brand/Blue  SURA/200`, `Brand/Blue  SURA/900`
- **Estilos de texto:** `Paragraphs/P - 18`

### `Ghost button`

- **Tipo:** conjunto de variantes
- **Ubicación:** Buttons · nodo [2133:1195](https://www.figma.com/design/56LUi2QUIC0NhGhR6J2ZuZ/?node-id=2133-1195)
- **Propiedades:** 
  - `Text:TEXT · por defecto: Filtros`
  - `Leading icon:BOOLEAN · por defecto: false`
  - `State:VARIANT[Enabled,Hovered,Disabled,Pressed,Focused] · por defecto: Enabled`
- **Variantes (5):** `State=Enabled (95x50)`, `State=Hovered (95x50)`, `State=Focused (95x50)`, `State=Pressed (95x50)`, `State=Disabled (95x50)`
- **Variables semánticas:** Button: icon-gap, padding-x, padding-y, radius · Button/ghost: background/disabled, background/hover, background/press, border/press, icon/default, icon/disabled, icon/hover, icon/press, text/default, text/disabled, text/press · (global): color-focus, focus-radius, stroke-focus
- **Primitivas aplicadas directamente:** `Size/Size/18`, `Font/Weight/Medium`, `Font/Family/Family`
- **Estilos de texto:** `Paragraphs/P - 18`

### `Button Icon`

- **Tipo:** conjunto de variantes
- **Ubicación:** Buttons · nodo [2159:196](https://www.figma.com/design/56LUi2QUIC0NhGhR6J2ZuZ/?node-id=2159-196)
- **Propiedades:** 
  - `Trailing icon:BOOLEAN · por defecto: true`
  - `State:VARIANT[Enabled,Hovered,Disabled,Presed,Focused] · por defecto: Enabled`
- **Variantes (5):** `State=Enabled (50x24)`, `State=Hovered (50x24)`, `State=Focused (50x24)`, `State=Presed (50x24)`, `State=Disabled (50x24)`
- **Variables semánticas:** Button/icon: color/default, color/disabled, color/hover, color/press · (global): color-focus, focus-radius, stroke-focus
- **Primitivas aplicadas directamente:** `Size/Size/2`

### `Button Link`

- **Tipo:** conjunto de variantes
- **Ubicación:** Buttons · nodo [2108:384](https://www.figma.com/design/56LUi2QUIC0NhGhR6J2ZuZ/?node-id=2108-384)
- **Propiedades:** 
  - `Text:TEXT · por defecto: Inicio`
  - `Icon:BOOLEAN · por defecto: true`
  - `State:VARIANT[Hovered,Enabled,Disabled,Presed,Focused] · por defecto: Hovered`
- **Variantes (5):** `State=Presed (58x29)`, `State=Disabled (57x29)`, `State=Hovered (58x29)`, `State=Focused (58x29)`, `State=Enabled (57x29)`
- **Variables semánticas:** Button/link: icon/default, icon/disabled, icon/hover, icon/press, text/default, text/disabled, text/hover, text/press · (global): color-focus, focus-radius, stroke-focus
- **Primitivas aplicadas directamente:** `Size/Size/2`, `Size/Size/6`, `Size/Size/14`, `Font/Weight/Bold`, `Font/Family/Family`, `Font/Weight/Medium`
- **Estilos de texto:** `Paragraphs/P - 14 Underline`, `Paragraphs/P - 14`

### `Link `

- **Tipo:** conjunto de variantes
- **Ubicación:** Link · nodo [2106:242](https://www.figma.com/design/56LUi2QUIC0NhGhR6J2ZuZ/?node-id=2106-242)
- **Propiedades:** 
  - `Text:TEXT · por defecto: ¿Has olvidado tu contraseña?`
  - `Leading icon:BOOLEAN · por defecto: false`
  - `State:VARIANT[Enabled,Hovered,Disabled,Pressed,Visited,Focused] · por defecto: Enabled`
- **Variantes (6):** `State=Enabled (216x40)`, `State=Hovered (216x40)`, `State=Focused (216x40)`, `State=Pressed (216x40)`, `State=Visited (216x40)`, `State=Disabled (216x40)`
- **Variables semánticas:** Link: gap, padding-x, padding-y · Link/icon: default · Link/text: default, disabled, hover, press, visited · (global): color-focus, focus-radius, stroke-focus
- **Primitivas aplicadas directamente:** `Size/Size/16`, `Font/Weight/Bold`, `Font/Family/Family`
- **Estilos de texto:** `Paragraphs/P - 16 Bold`, `Paragraphs/P - 16 B-Underline`

### `Link menu`

- **Tipo:** conjunto de variantes
- **Ubicación:** Link · nodo [2109:546](https://www.figma.com/design/56LUi2QUIC0NhGhR6J2ZuZ/?node-id=2109-546)
- **Propiedades:** 
  - `Text:TEXT · por defecto: Inicio`
  - `State:VARIANT[Enabled,Hovered,Pressed,Disabled,Enabled-underline,Focused] · por defecto: Enabled`
  - `Mode:VARIANT[Dark,Light] · por defecto: Dark`
- **Variantes (12):** `State=Enabled, Mode=Dark (31x29)`, `State=Enabled, Mode=Light (31x29)`, `State=Enabled-underline, Mode=Dark (32x29)`, `State=Enabled-underline, Mode=Light (32x29)`, `State=Hovered, Mode=Dark (32x29)`, `State=Focused, Mode=Dark (32x29)`, `State=Hovered, Mode=Light (32x29)`, `State=Focused, Mode=Light (32x29)`, `State=Pressed, Mode=Dark (32x29)`, `State=Pressed, Mode=Light (32x29)`, `State=Disabled, Mode=Dark (31x29)`, `State=Disabled, Mode=Light (31x29)`
- **Variables semánticas:** LinkMenu: padding-x · LinkMenu/dark: text/default, text/disabled, text/hover, text/press · LinkMenu/light: text/default, text/disabled, text/hover, text/press · (global): color-focus, color-focusDark, focus-radius, stroke-focus
- **Primitivas aplicadas directamente:** `Size/Size/0`, `Size/Size/14`, `Font/Weight/Medium`, `Font/Family/Family`, `Font/Weight/Bold`
- **Estilos de texto:** `Paragraphs/P - 14`, `Paragraphs/P - 14 Underline`

### `Text fields`

- **Tipo:** conjunto de variantes
- **Ubicación:** Text fields · nodo [2162:722](https://www.figma.com/design/56LUi2QUIC0NhGhR6J2ZuZ/?node-id=2162-722)
- **Propiedades:** 
  - `Label:TEXT · por defecto: Placeholder`
  - `Input:TEXT · por defecto: Texto prueba`
  - `Input Hover:TEXT · por defecto: \|`
  - `Trailing icon:BOOLEAN · por defecto: true`
  - `Required:TEXT · por defecto: *`
  - `Show Required:BOOLEAN · por defecto: true`
  - `State:VARIANT[Error,Enabled,Filled,Read-only,Hovered,Disabled,Pressed,Focused] · por defecto: Enabled`
- **Variantes (8):** `State=Enabled (474x58)`, `State=Error (474x60)`, `State=Filled (474x58)`, `State=Read-only (474x58)`, `State=Hovered (474x58)`, `State=Focused (474x58)`, `State=Disabled (474x58)`, `State=Pressed (474x58)`
- **Variables semánticas:** TextFields: Placeholder-gap, icon-gap, input-radius, padding-placeholder, padding-x, padding-y · TextFields/Stroke: default, highlight · TextFields/surface: default, disabled, readOnly · TextFields/border: default, disabled, error, fill, hover, press, readOnly · TextFields/placeholder: active, default, disabled, readOnly · TextFields/icon: active, default, disabled, error, readOnly · TextFields/text: active, readOnly · (global): color-focus, focus-radius, stroke-focus
- **Primitivas aplicadas directamente:** `Size/Size/4`, `Size/Size/16`, `Font/Weight/Medium`, `Font/Family/Family`, `Alerts/Error/600`, `Size/Size/14`
- **Estilos de texto:** `Paragraphs/P - 16`, `Paragraphs/P - 14`
- **Capas de texto sin estilo:** 14 (FS Joey Medium 16, Inter Regular 16, FS Joey Medium 14, Inter Regular 12)
- **Colores sin variable:** `#000000`

### `Input Complete`

- **Tipo:** componente
- **Ubicación:** Text fields · nodo [2099:589](https://www.figma.com/design/56LUi2QUIC0NhGhR6J2ZuZ/?node-id=2099-589)
- **Propiedades:** 
  - `Helper:BOOLEAN · por defecto: true`
  - `Error:BOOLEAN · por defecto: true`
  - `Helper text:TEXT · por defecto: Texto de ayuda`
  - `Error Text:TEXT · por defecto: Texto de error`
- **Variables semánticas:** TextFields: icon-gap, input-radius, padding-x, padding-y · TextFields/Stroke: default · TextFields/surface: default · TextFields/border: default · TextFields/placeholder: default · TextFields/icon: default, error · TextFields/text: error, helper
- **Primitivas aplicadas directamente:** `Size/Size/0`, `Size/Size/4`, `Size/Size/16`, `Font/Weight/Medium`, `Font/Family/Family`, `Alerts/Error/600`, `Size/Size/12`, `Size/Size/14`
- **Estilos de texto:** `Paragraphs/P - 16`, `Paragraphs/P - 14`
- **Capas de texto sin estilo:** 1 (FS Joey Medium 16, FS Joey Medium 14)

### `Tabs`

- **Tipo:** conjunto de variantes
- **Ubicación:** Tabs · nodo [2126:580](https://www.figma.com/design/56LUi2QUIC0NhGhR6J2ZuZ/?node-id=2126-580)
- **Propiedades:** 
  - `Text:TEXT · por defecto: Asignación de cita`
  - `Selection:VARIANT[Selected,Unselected,Disabled] · por defecto: Selected`
  - `State:VARIANT[Default,Hovered,Focused] · por defecto: Default`
- **Variantes (7):** `Selection=Selected, State=Default (184x50)`, `Selection=Selected, State=Hovered (184x50)`, `Selection=Selected, State=Focused (184x50)`, `Selection=Unselected, State=Default (186x52)`, `Selection=Unselected, State=Hovered (186x52)`, `Selection=Unselected, State=Focused (186x52)`, `Selection=Disabled, State=Default (186x52)`
- **Variables semánticas:** Tab: padding-x, padding-y · Tab/base: disabled/default, disabled/stroke, radius-up, selected/default, selected/hover, stroke, text-disabled, text-selected, text-unselected, unselected/default, unselected/hover, unselected/stroke · (global): color-focus, focus-radius, stroke-focus
- **Primitivas aplicadas directamente:** `Size/Size/0`, `Size/Size/18`, `Font/Weight/Medium`, `Font/Family/Family`
- **Capas de texto sin estilo:** 7 (FS Joey Medium 18)

### `Subtab`

- **Tipo:** conjunto de variantes
- **Ubicación:** Tabs · nodo [2131:1009](https://www.figma.com/design/56LUi2QUIC0NhGhR6J2ZuZ/?node-id=2131-1009)
- **Propiedades:** 
  - `Text:TEXT · por defecto: Miércoles ↵ 4 de noviembre`
  - `Selection:VARIANT[Disabled,Unselected,Selected] · por defecto: Unselected`
  - `State:VARIANT[Default,Focused,Hovered] · por defecto: Default`
- **Variantes (7):** `Selection=Unselected, State=Default (163x69)`, `Selection=Unselected, State=Hovered (163x69)`, `Selection=Unselected, State=Focused (163x69)`, `Selection=Selected, State=Default (163x69)`, `Selection=Selected, State=Hovered (163x69)`, `Selection=Selected, State=Focused (163x69)`, `Selection=Disabled, State=Default (163x69)`
- **Variables semánticas:** Tab/subtab: disabled/default, selected/default, selected/hover, stroke, unselected/default, unselected/hover · (global): color-focus, focus-radius, stroke-focus
- **Primitivas aplicadas directamente:** `Size/Size/16`, `Size/Size/8`, `Size/Size/20`, `Font/Weight/Bold`, `Font/Family/Family`
- **Estilos de texto:** `Headings/H - 20 Bold`

### `List item`

- **Tipo:** conjunto de variantes
- **Ubicación:** List items · nodo [2126:9783](https://www.figma.com/design/56LUi2QUIC0NhGhR6J2ZuZ/?node-id=2126-9783)
- **Propiedades:** 
  - `Text:TEXT · por defecto: Lista`
  - `State:VARIANT[Enabled,Selected,Disabled] · por defecto: Enabled`
  - `Interaction:VARIANT[Default,Hovered,Focused] · por defecto: Default`
- **Variantes (7):** `State=Enabled, Interaction=Default (296x40)`, `State=Selected, Interaction=Default (296x40)`, `State=Disabled, Interaction=Default (296x40)`, `State=Enabled, Interaction=Hovered (296x40)`, `State=Selected, Interaction=Hovered (296x40)`, `State=Enabled, Interaction=Focused (296x40)`, `State=Selected, Interaction=Focused (296x40)`
- **Variables semánticas:** ListItem/enabled: default, hover · ListItem/text: disabled, enabled, selected · (global): color-focus, focus-radius, stroke-focus · ListItem/selected: default, hover · ListItem/disabled: default
- **Primitivas aplicadas directamente:** `Size/Size/12`, `Size/Size/8`, `Size/Size/16`, `Font/Weight/Medium`, `Font/Family/Family`
- **Estilos de texto:** `Paragraphs/P - 16`

### `Checkbox`

- **Tipo:** conjunto de variantes
- **Ubicación:** Suelto en la página · nodo [2327:4714](https://www.figma.com/design/56LUi2QUIC0NhGhR6J2ZuZ/?node-id=2327-4714)
- **Propiedades:** 
  - `Selection:VARIANT[Checked,Unchecked,Indeterminate]`
  - `State:VARIANT[Default,Focused,Disabled,Hovered] · por defecto: Default`
- **Variantes (12):** `Selection` (`Checked`, `Unchecked`, `Indeterminate`) × `State` (`Default`, `Focused`, `Disabled`, `Hovered`), todas de 24x24. `Indeterminate` usa `indeterminate_check_box` en Default y `indeterminate_check_box_:fill` en los demás estados.
- **Variables semánticas:** (global): color-focus, focus-radius, stroke-focus
- **Primitivas aplicadas directamente:** ninguna (el 18 de diciembre de 2026 todas las capas del estado `Indeterminate` quedaron enlazadas a `Checkbox/indeterminate/*`)
- **Tokenizado (14 de diciembre de 2026):** colores y separación enlazados a `Checkbox/*`; texto con `Paragraphs/P - 20`, sin tachado. Ficha `Checkbox` ([2411:11618](https://www.figma.com/design/56LUi2QUIC0NhGhR6J2ZuZ/?node-id=2411-11618)), con el set en la columna `Documentation`.

### `Checkbox + text`

- **Tipo:** conjunto de variantes
- **Ubicación:** Suelto en la página · nodo [2328:4754](https://www.figma.com/design/56LUi2QUIC0NhGhR6J2ZuZ/?node-id=2328-4754)
- **Propiedades:** 
  - `Text:TEXT · por defecto: Compo`
  - `Property 1:VARIANT[Unchecked,Checked] · por defecto: Unchecked`
- **Variantes (2):** `Property 1=Unchecked (101x30)`, `Property 1=Checked (101x30)`
- **Primitivas aplicadas directamente:** `Size/Size/8`, `Brand/Dark gray/400`, `Brand/Dark gray/700`, `Size/Size/20`, `Font/Weight/Medium`, `Brand/Blue  SURA/600`, `Brand/Dark gray/500`
- **Capas de texto sin estilo:** 2 (Inter Medium 20)
- **Tokenizado (14 de diciembre de 2026):** colores y separación enlazados a `Checkbox/*`; texto con `Paragraphs/P - 20`, sin tachado. Ficha `Checkbox` ([2411:11618](https://www.figma.com/design/56LUi2QUIC0NhGhR6J2ZuZ/?node-id=2411-11618)), con el set en la columna `Documentation`.

### `Modal`

- **Tipo:** conjunto de variantes
- **Ubicación:** En su ficha, columna `Documentation` · nodo [2199:1919](https://www.figma.com/design/56LUi2QUIC0NhGhR6J2ZuZ/?node-id=2199-1919) · ficha en la sección `Modal` ([2405:5491](https://www.figma.com/design/56LUi2QUIC0NhGhR6J2ZuZ/?node-id=2405-5491))
- **Propiedades:** 
  - `Tittle:TEXT · por defecto: No se encuentra disponibilidad`
  - `Description:TEXT · por defecto: En este momento no se encuentra atención disponible para Acceso directo con Dermatólogo en Medellín en la sede Ips Sura los Molinos. ↵  ↵ Lo invitamos a consultar nuevamente o si prefiere comunicarse a la línea de atención gratuita nacional 01 8000 519519 de Lunes a Viernes de 7:00 am a 8:00pm y Sábados de 7:00 am a 12:00 pm.`
  - `Show Ghost:BOOLEAN · por defecto: true`
  - `Show Primary:BOOLEAN · por defecto: true`
  - `Property 1:VARIANT[Filter,No,Yes] · por defecto: No`
- **Variantes (3):** `Property 1=No (500x424)`, `Property 1=Filter (500x433)`, `Property 1=Yes (500x444)`
- **Tokenizado (14 de diciembre de 2026):** las capas propias usan `Modal/*` (ver apartado 3); en `Yes`, el espacio icono–título pasó de 4 a 8 y la variante mide 500x448. La propiedad de variante hoy se llama `Type` y la de título `Title`. Las listas de variables de abajo son de la auditoría original.
- **Variables semánticas:** Button: icon-gap, padding-x, padding-y, radius · Button/ghost: text/default · Button/primary: background/default, text/default · TextFields: Placeholder-gap, icon-gap, input-radius, padding-placeholder, padding-x, padding-y · TextFields/Stroke: default · TextFields/surface: default · TextFields/border: fill · TextFields/placeholder: active · TextFields/text: active, helper · TextFields/icon: active
- **Primitivas aplicadas directamente:** `Size/Size/24`, `Size/Size/12`, `Brand/Light gray/0`, `Brand/Blue  SURA/600`, `Size/Size/8`, `Alerts/Error/600`, `Brand/Dark gray/700`, `Size/Size/20`, `Font/Weight/Bold`, `Font/Family/Family`, `Brand/Dark gray/600`, `Size/Size/16`, `Font/Weight/Medium`, `Size/Size/18`, `Size/Size/0`, `Size/Size/14`, `Size/Size/4`, `Alerts/Success/600`
- **Estilos de texto:** `Headings/H - 20 Bold`, `Paragraphs/P - 16`, `Paragraphs/P - 18`, `Paragraphs/P - 14`
- **Colores sin variable:** `#d9d9d9`

### `Card`

- **Tipo:** conjunto de variantes
- **Ubicación:** Suelto en la página · nodo [2114:3268](https://www.figma.com/design/56LUi2QUIC0NhGhR6J2ZuZ/?node-id=2114-3268)
- **Propiedades:** 
  - `Text:TEXT · por defecto: Solicitud y cancelación citas médico general`
  - `State:VARIANT[Default,Hovered,Focused] · por defecto: Default`
- **Variantes (3):** `State=Default (310x82)`, `State=Hovered (310x84)`, `State=Focused (310x84)`
- **Variables semánticas:** (global): color-focus, focus-radius, stroke-focus
- **Primitivas aplicadas directamente:** `Size/Size/16`, `Size/Size/12`, `Brand/Dark gray/500`, `Brand/Blue  SURA/600`, `Brand/Dark gray/700`, `Font/Weight/Bold`, `Font/Family/Family`
- **Estilos de texto:** `Paragraphs/P - 16 Bold`, `Paragraphs/P - 16 B-Underline`
- **Colores sin variable:** `#606164`, `#3f71a2`, `#53626b`, `#a35b28`, `#ffdf9a`, `#dc7923`, `#845951`, `#d6fafe`
- **Tokenizado (14 de diciembre de 2026):** fondo, borde, radio, padding, separación y texto enlazados a `Card/*`. Ficha `Card` ([2415:12677](https://www.figma.com/design/56LUi2QUIC0NhGhR6J2ZuZ/?node-id=2415-12677)), con el set en la columna `Documentation`.

### `Card agenda`

- **Tipo:** conjunto de variantes
- **Ubicación:** Suelto en la página · nodo [2133:927](https://www.figma.com/design/56LUi2QUIC0NhGhR6J2ZuZ/?node-id=2133-927)
- **Propiedades:** 
  - `Hora:TEXT · por defecto: 6:20 am`
  - `Acceso:TEXT · por defecto: Acceso directo Dermatologo`
  - `Profesional:TEXT · por defecto: Leidy Marcela Buitrago Perez`
  - `Sede:TEXT · por defecto: Ips Sura los Molinos`
  - `Property 1:VARIANT[Default,Hover] · por defecto: Default`
- **Variantes (2):** `Property 1=Default (908x136)`, `Property 1=Hover (908x138)`
- **Tokenizado (14 de diciembre de 2026):** medidas y grosores enlazados a `CalendarCard/*`, sin cambios visuales. El set está en la columna `Documentation` de la ficha `Card agenda` ([2409:10001](https://www.figma.com/design/56LUi2QUIC0NhGhR6J2ZuZ/?node-id=2409-10001)).
- **«Agendar cita»:** instancia de `Link` solo en el aspecto; funcionalmente es un botón que abre `Modal` `Type=Yes`.
- **Variables semánticas:** CalendarCard: icon, surface · CalendarCard/stroke: color, color-decorative · CalendarCard/text: default, description · Link: gap, padding-x, padding-y · Link/icon: default · Link/text: default
- **Primitivas aplicadas directamente:** `Size/Size/16`, `Size/Size/12`, `Size/Size/60`, `Size/Size/8`, `Size/Size/20`, `Font/Weight/Bold`, `Font/Family/Family`, `Size/Size/4`, `Size/Size/24`, `Size/Size/2`, `Font/Weight/Medium`
- **Estilos de texto:** `Headings/H - 20 Bold`, `Paragraphs/P - 16 Bold`, `Paragraphs/P - 16`

### `Attribute`

- **Tipo:** componente
- **Ubicación:** Suelto en la página · nodo [2156:6798](https://www.figma.com/design/56LUi2QUIC0NhGhR6J2ZuZ/?node-id=2156-6798)
- **Propiedades:** 
  - `Text:TEXT · por defecto: Text color:`
  - `Value:TEXT · por defecto: #FFFFFFFF`
  - `Tag:BOOLEAN · por defecto: true`
  - `Show Value:BOOLEAN · por defecto: true`
  - `Text tag:TEXT · por defecto: Text`
- **Primitivas aplicadas directamente:** `Brand/Dark gray/950`, `Font/Family/Family`, `Brand/Light gray/50`, `Brand/Light gray/100`, `Brand/Blue  SURA/500`, `Size/Size/12`, `Font/Weight/Medium`, `Brand/Dark gray/700`
- **Capas de texto sin estilo:** 3 (FS Joey Medium 12, FS Joey Regular 12)

### `Numbers calendar`

- **Tipo:** conjunto de variantes
- **Ubicación:** Suelto en la página · nodo [2134:1384](https://www.figma.com/design/56LUi2QUIC0NhGhR6J2ZuZ/?node-id=2134-1384)
- **Propiedades:** 
  - `Number:TEXT · por defecto: 1`
  - `Number disabled:TEXT · por defecto: 1`
  - `Property 1:VARIANT[Default,Disabled,Selected,Here,Hovered,Focused] · por defecto: Default`
- **Variantes (6):** `Property 1=Default (32x32)`, `Property 1=Here (32x32)`, `Property 1=Hovered (32x32)`, `Property 1=Focused (32x32)`, `Property 1=Disabled (32x32)`, `Property 1=Selected (32x32)`
- **Variables semánticas:** (global): color-focus, focus-radius, stroke-focus
- **Primitivas aplicadas directamente:** `Size/Size/4`, `Brand/Dark gray/700`, `Size/Size/16`, `Font/Weight/Medium`, `Font/Family/Family`, `Size/Size/40`, `Brand/Blue  SURA/600`, `Brand/Blue  SURA/100`, `Brand/Dark gray/400`, `Brand/Blue  SURA/900`, `Brand/Light gray/0`
- **Estilos de texto:** `Paragraphs/P - 16`

### `Calendario`

- **Tipo:** componente
- **Ubicación:** Suelto en la página · nodo [2144:1117](https://www.figma.com/design/56LUi2QUIC0NhGhR6J2ZuZ/?node-id=2144-1117)
- **Propiedades:** ninguna
- **Variables semánticas:** Arrow: radius, stroke · Arrow/disabled: icon, surface · Arrow/default: icon, surface
- **Primitivas aplicadas directamente:** `Size/Size/16`, `Size/Size/12`, `Brand/Light gray/0`, `Size/Size/2`, `Size/Size/6`, `Brand/Dark gray/700`, `Font/Weight/Medium`, `Font/Family/Family`, `Size/Size/8`, `Size/Size/32`, `Brand/Dark gray/400`, `Size/Size/4`, `Brand/Blue  SURA/600`, `Brand/Blue  SURA/700`, `Size/Size/40`, `Brand/Blue  SURA/900`
- **Estilos de texto:** `Paragraphs/P - 16`
- **Capas de texto sin estilo:** 1 (FS Joey Medium 16)

### `Calendario`

- **Tipo:** componente
- **Ubicación:** Componente complejo - Calendario de citas · nodo [2329:5222](https://www.figma.com/design/56LUi2QUIC0NhGhR6J2ZuZ/?node-id=2329-5222)
- **Propiedades:** ninguna

### `Navegación de dias`

- **Tipo:** componente
- **Ubicación:** Componente complejo - Calendario de citas · nodo [2329:5224](https://www.figma.com/design/56LUi2QUIC0NhGhR6J2ZuZ/?node-id=2329-5224)
- **Propiedades:** ninguna

### `Lista agenda`

- **Tipo:** componente
- **Ubicación:** Componente complejo - Calendario de citas · nodo [2329:5239](https://www.figma.com/design/56LUi2QUIC0NhGhR6J2ZuZ/?node-id=2329-5239)
- **Propiedades:** ninguna

### `Calendario citas`

- **Tipo:** componente
- **Ubicación:** Componente complejo - Calendario de citas · nodo [2329:5242](https://www.figma.com/design/56LUi2QUIC0NhGhR6J2ZuZ/?node-id=2329-5242)
- **Propiedades:** ninguna
- **Variables semánticas:** Arrow: radius, stroke · Arrow/disabled: icon, surface · Tab/subtab: disabled/default, selected/default, stroke, unselected/default · Arrow/default: icon, surface · CalendarCard: icon, surface · CalendarCard/stroke: color, color-decorative · CalendarCard/text: default, description · Link: gap, padding-x, padding-y · Link/icon: default · Link/text: default
- **Primitivas aplicadas directamente:** `Size/Size/0`, `Size/Size/16`, `Brand/Light gray/0`, `Size/Size/12`, `Size/Size/32`, `Size/Size/8`, `Size/Size/20`, `Font/Weight/Bold`, `Font/Family/Family`, `Size/Size/24`, `Brand/Dark gray/500`, `Size/Size/18`, `Font/Weight/Medium`, `Brand/Blue  SURA/600`, `Size/Size/60`, `Size/Size/4`, `Size/Size/2`
- **Estilos de texto:** `Headings/H - 20 Bold`, `Headings/H - 18`, `Paragraphs/P - 16 Bold`, `Paragraphs/P - 16`

### `Arrow icons`

- **Tipo:** conjunto de variantes
- **Ubicación:** ❖ Arrow icons · nodo [2132:1089](https://www.figma.com/design/56LUi2QUIC0NhGhR6J2ZuZ/?node-id=2132-1089)
- **Propiedades:** 
  - `Property 1:VARIANT[Default,Press,Disabled,Hover,Focused] · por defecto: Press`
  - `Arrow:VARIANT[Rigth,Left] · por defecto: Rigth`
- **Variantes (10):** `Property 1=Press, Arrow=Rigth (32x32)`, `Property 1=Default, Arrow=Rigth (32x32)`, `Property 1=Hover, Arrow=Rigth (32x32)`, `Property 1=Focused, Arrow=Rigth (32x32)`, `Property 1=Disabled, Arrow=Rigth (32x32)`, `Property 1=Press, Arrow=Left (32x32)`, `Property 1=Default, Arrow=Left (32x32)`, `Property 1=Hover, Arrow=Left (32x32)`, `Property 1=Focused, Arrow=Left (32x32)`, `Property 1=Disabled, Arrow=Left (32x32)`
- **Variables semánticas:** Arrow: radius, stroke · Arrow/press: icon, surface · Arrow/default: icon, surface · Arrow/hover: icon, surface · (global): color-focus, focus-radius, stroke-focus · Arrow/disabled: icon, surface
- **Primitivas aplicadas directamente:** `Size/Size/32`, `Brand/Blue  SURA/100`, `Brand/Blue  SURA/900`

### `Icons state`

- **Tipo:** conjunto de variantes
- **Ubicación:** Suelto en la página · nodo [2263:2266](https://www.figma.com/design/56LUi2QUIC0NhGhR6J2ZuZ/?node-id=2263-2266)
- **Propiedades:** 
  - `State:VARIANT[Enabled,Focused] · por defecto: Focused` (nombres actuales en Figma)
- **Variables semánticas:** Icon: default · (global): color-focus, focus-radius, stroke-focus
- **Variantes (2):** `state=enabled (24x24)`, `state=focus (24x24)`

### `Icons`

- **Tipo:** conjunto de variantes
- **Ubicación:** Suelto en la página · nodo [2090:2669](https://www.figma.com/design/56LUi2QUIC0NhGhR6J2ZuZ/?node-id=2090-2669)
- **Propiedades:** 
  - `Icon:VARIANT[Arrow Up,Arrow down,Arrow right,Arrow left,Warning,Drop down,Drop up,Profile,Check,Visibility,Visibility_off,Calendar,Clock,Close,Add,arrow_right_alt,Checkbox blank,Checkbox fill,indeterminate_check_box,indeterminate_check_box_:fill] · por defecto: Arrow Up` (20 variantes; actualizado el 18 de diciembre de 2026)
- **Ubicación actual:** ficha `Iconos`, columna `Documentation` (movido desde la página)
- **Variables semánticas:** Icon: default

### `Icons Sura`

- **Tipo:** conjunto de variantes
- **Ubicación:** Suelto en la página · nodo [2114:2608](https://www.figma.com/design/56LUi2QUIC0NhGhR6J2ZuZ/?node-id=2114-2608)
- **Propiedades:** 
  - `Property 1:VARIANT[Medico,Profile,Maletin,IPS,Calendar,Calendar Check,Library,Credit,List] · por defecto: Medico`

### `Logo Sura`

- **Tipo:** componente
- **Ubicación:** Suelto en la página · nodo [2106:137](https://www.figma.com/design/56LUi2QUIC0NhGhR6J2ZuZ/?node-id=2106-137)
- **Propiedades:** ninguna

### `Table`

- **Tipo:** conjunto de variantes
- **Ubicación:** Suelto en la página · nodo [2236:1338](https://www.figma.com/design/56LUi2QUIC0NhGhR6J2ZuZ/?node-id=2236-1338)
- **Propiedades:** 
  - `Text:TEXT · por defecto: Propiedad`
  - `Property:BOOLEAN · por defecto: false`
  - `Show text:BOOLEAN · por defecto: true`
  - `Var:TEXT · por defecto: Button/primary/surface/default`
  - `Color:BOOLEAN · por defecto: true`
  - `Number:TEXT · por defecto: 1px`
  - `Show number:BOOLEAN · por defecto: false`
  - `Property 1:VARIANT[Titulo,Row] · por defecto: Titulo`
- **Variantes (2):** `Property 1=Titulo (133x46)`, `Property 1=Row (221x48)`
- **Primitivas aplicadas directamente:** `Size/Size/16`, `Size/Size/8`, `Brand/Light gray/100`, `Brand/Light gray/400`, `Brand/Dark gray/900`, `Size/Size/20`, `Font/Weight/Medium`, `Size/Size/12`, `Brand/Light gray/0`, `Brand/Dark gray/200`, `Brand/Dark gray/950`, `Font/Weight/Regular`, `Size/Size/4`, `Brand/Light gray/50`, `Brand/Dark gray/700`
- **Capas de texto sin estilo:** 4 (Inter Medium 20, Inter Regular 20, Inter Bold 14, Inter Medium 14)
- **Colores sin variable:** `#e5e5eb`, `#0033a0`

### `Number`

- **Tipo:** componente
- **Ubicación:** Buttons · nodo [2148:3179](https://www.figma.com/design/56LUi2QUIC0NhGhR6J2ZuZ/?node-id=2148-3179)
- **Propiedades:** 
  - `Number:TEXT · por defecto: 4`

### `Info`

- **Tipo:** componente
- **Ubicación:** Buttons · nodo [2148:3208](https://www.figma.com/design/56LUi2QUIC0NhGhR6J2ZuZ/?node-id=2148-3208)
- **Propiedades:** 
  - `Titulo:TEXT · por defecto: Contenedor`
  - `Descripción:TEXT · por defecto: Dice que se pulsa`
  - `Attributes:SLOT · por defecto: undefined`
  - `Show Attributes:BOOLEAN · por defecto: false`

### `Select` · añadido el 9 de diciembre de 2026

- **Tipo:** conjunto de variantes
- **Ubicación:** Select · nodo [2376:8233](https://www.figma.com/design/56LUi2QUIC0NhGhR6J2ZuZ/?node-id=2376-8233) · sección [2376:7933](https://www.figma.com/design/56LUi2QUIC0NhGhR6J2ZuZ/?node-id=2376-7933)
- **Propiedades:** 
  - `State:VARIANT[Enabled,Hovered,Disabled,Pressed,Focused,Filled,Error,Read-only] · por defecto: Enabled`
  - `Open:VARIANT[False,True] · por defecto: False`
  - Instancia expuesta `Campo` (`Input Complete` › `Text fields`): `Label`, `Input`, `Show Required`, `Helper`, `Error`, `Error Text`
- **Variantes (10):** las 8 de `State` con `Open=False` (452x58; `Error` 452x78), `State=Focused, Open=True` y `State=Filled, Open=True` (452x306)
- **Composición:** `Input Complete` (icono `Arrow down`; `Arrow Up` con `Open=True`; `Input Hover` vacío) + `Select list` con `Open=True`
- **Variables semánticas:** Select: list-gap · heredadas de `TextFields/*`, `ListItem/*` y foco global
- **Primitivas aplicadas directamente:** ninguna

### `Select list` · añadido el 9 de diciembre de 2026

- **Tipo:** componente
- **Ubicación:** Select · nodo [2376:7934](https://www.figma.com/design/56LUi2QUIC0NhGhR6J2ZuZ/?node-id=2376-7934)
- **Composición:** 6 `List item` (`State=Enabled, Interaction=Default`, tipos de documento) + barra de desplazamiento (absoluta). 452x240, recorta contenido.
- **Variables semánticas:** Select/list: surface, radius · Select/scrollbar: color, radius, width
- **Estilos de efecto:** `Shadow List`

### `Tooltip` · añadido el 16 de diciembre de 2026

- **Tipo:** component set
- **Ubicación:** Tooltip · nodo [2444:12552](https://www.figma.com/design/56LUi2QUIC0NhGhR6J2ZuZ/?node-id=2444-12552) · sección [2444:12542](https://www.figma.com/design/56LUi2QUIC0NhGhR6J2ZuZ/?node-id=2444-12542)
- **Propiedades:** `Text:TEXT` · `Position:VARIANT[Top,Bottom,Left,Right] · por defecto: Top`
- **Variantes (4):** `Position=Top (300x56)`, `Position=Bottom (300x56)`, `Position=Left (306x50)`, `Position=Right (306x50)`
- **Composición:** `Container` con el texto + vector `Punta`. Sin estados: no es interactivo
- **Variables semánticas:** Tooltip: surface, text, radius, padding-y, padding-x, gap, arrow-width, arrow-height
- **Estilos de texto:** `Paragraphs/P - 14`

## 7. Hallazgos que conviene revisar antes de implementar

### Variables y estilos

- **Referencias a variables que ya no están en las colecciones (18):** `Button/focus-radius`, `Button/primary/stroke/focus`, `Button/primary/border/focus`, `Button/secondary/border/focus`, `Button/secondary/stroke/press`, `Button/outline/border/focus`, `Button/ghost/stroke/focus`, `Button/ghost/border/focus`, `Button/icon/border/focus`, `Button/link/border/focus`, `Link/focus-radius`, `Link/color-focus`, `LinkMenu/focus-radius`, `TextFields/focus-radius`, `TextFields/Stroke/focus`, `TextFields/border/focus`, `Button/stroke-focus`, `Button/color-focus`. Siguen enlazadas a capas de `Librería`.
- **Dos estilos se llaman igual, `Paragraphs/P - 18`:** uno con interlineado 100% (32 usos en `Librería`) y otro con 145% (69 usos).
- **Variables semánticas sin uso en `Librería` (14):** `LinkMenu/dark/border/focus`, `Button/ghost/stroke/default`, `Link/icon-gap`, `ListItem/padding-y`, `ListItem/padding-x`, `ListItem/icon-gap`, `CalendarCard/padding-y`, `CalendarCard/padding-x`, `CalendarCard/gap/icon`, `CalendarCard/gap/card`, `CalendarCard/radius`, `CalendarCard/stroke/default`, `CalendarCard/stroke/hover`, `CalendarCard/stroke/decorative`.
- Todas las variables tienen `ALL_SCOPES` y ninguna tiene descripción ni sintaxis de código.

### Accesibilidad (observaciones puntuales, no es una auditoría WCAG)

- La sección `Focus` [2276:3736](https://www.figma.com/design/56LUi2QUIC0NhGhR6J2ZuZ/?node-id=2276-3736) indica contraste **14.74:1** sobre blanco, pero `color-focus` (#0038d7) da **8.25:1**. Sigue siendo un contraste alto, pero la cifra no corresponde.
- La misma sección indica grosor **1px**, pero `stroke-focus` vale **2**.
- `LinkMenu/dark/text/disabled` (#e8ecf1) es casi igual a `LinkMenu/dark/text/default` (#ffffff): el estado deshabilitado apenas se distingue por color.

### Nomenclatura y consistencia

- `Presed` en `Button Icon` y `Button Link`; `Pressed` en otros; `Press` y `Hover` en `Arrow icons`.
- Erratas: `Rigth` (`Arrow icons`), `Tittle` (`Modal`), `Navegación de dias`.
- Espacios: `Link ` termina en espacio; `Brand/Blue  SURA` tiene doble espacio.
- `Property 1` sin nombre descriptivo en `Card`, `Card agenda`, `Modal`, `Checkbox + text`, `Numbers calendar`, `Arrow icons`, `Table` e `Icons Sura`.
- El estado se llama `State`, `state`, `Interaction` o `Property 1` según el componente.
- Hay dos componentes llamados `Calendario`.
- La variante por defecto de `Button Link` es `Hovered` y la de `Arrow icons` es `Press`.
- `Checkbox`, `Checkbox + text`, `Card` y `Numbers calendar` no tienen variables de componente propias; `Checkbox + text` usa Inter en lugar de FS Joey.
- `Table`, `Attribute`, `Number` e `Info` parecen piezas auxiliares de documentación y no de producto (interpretación mía).

## 8. Qué se recuperó y qué no

| Información | Estado |
|---|---|
| Colecciones, variables, modos, valores y referencias | Completo |
| Estilos de texto, color, efecto y rejilla | Completo |
| Componentes, variantes y propiedades de `Librería` | Completo (los iconos, como valores de la propiedad) |
| Variables aplicadas por componente | Componentes principales; no iconos ni piezas internas |
| Especificaciones escritas en `Librería` (anatomía, teclado, ARIA, WCAG) | Accesibles; revisadas solo por muestras |
| Texto de `-> Brief` | Accesible; revisada solo la primera parte (unos 12.000 de 88.000 caracteres) |
| Archivos de la fuente `FS Joey` | No disponibles desde Figma; hacen falta los archivos y su licencia web |
| SVG de logo e iconos | No descargados (se pueden exportar) |
| Prototipos, animaciones y comentarios | No revisados |
| Puntos de quiebre y comportamiento responsive | No hay variables ni modos; solo la rejilla `Desktop` |

## 9. ¿Basta para documentar en Storybook?

**Sí, el acceso es suficiente** para documentar tokens, tipografía y componentes con sus variantes y especificaciones. Antes de implementar hace falta: los archivos de `FS Joey`, decidir cómo tratar las inconsistencias de la sección 7 y leer completas las especificaciones de cada componente.
