# Brief y plan de tokens: `Select`

Fases 1 y 2 de la skill `crear-componente-figma` · 9 de diciembre de 2026 · **Aprobado y creado en Figma** (sección [Select](https://www.figma.com/design/56LUi2QUIC0NhGhR6J2ZuZ/?node-id=2376-7933)). Cambio respecto al plan: se vació `Input Hover` en las instancias para quitar el cursor de escritura «|» en Hovered, Pressed y Focused.

Referencia: `Lista desplegada` ([2376:7882](https://www.figma.com/design/56LUi2QUIC0NhGhR6J2ZuZ/?node-id=2376-7882)), montada con `Input Complete` + `List item`.

## 1. Identidad y uso

| Campo | Valor |
|---|---|
| Component set | `Select` (+ subcomponente `Select list`) |
| Sección | Nueva sección `Select` en `Librería`, a la derecha de lo que hay en la fila de fichas (x ≈ −2676, y = −6763) |
| Tipo | Simple (compuesta de componentes que ya existen) |
| Propósito | Permite elegir un valor de una lista cerrada de opciones predefinidas, mostrando la opción elegida en el campo. |
| Cuándo usarlo | Listas cerradas y cortas: tipo de documento, ciudad, sede. |
| Cuándo no | Listas largas o en las que se busca escribiendo → `Combobox` (profesionales, municipios). Acciones → `Dropdown Menu`. Texto libre → `Text fields`. |
| Contenido de ejemplo | «Tipo de documento»: Cédula de ciudadanía, Cédula de extranjería, Certificado nacido vivo, Pasaporte, Registro civil, Tarjeta de identidad |

## 2. Propiedades de Figma

| Propiedad | Tipo | Opciones | Por defecto |
|---|---|---|---|
| `State` | VARIANT | `Enabled, Hovered, Disabled, Pressed, Focused, Filled, Error, Read-only` (los de `Text fields`) | `Enabled` |
| `Open` | VARIANT | `False, True` | `False` |
| `Label`, `Input`, `Show Required`, `Helper`, `Error` | Expuestas de las instancias anidadas (`Input Complete` › `Text fields`) | | |

Variantes (10): las 8 de `State` con `Open=False`, más `Open=True, State=Focused` (abierto sin selección) y `Open=True, State=Filled` (abierto con opción seleccionada).

Con `Open=True` el icono final cambia de `Arrow down` a `Arrow Up` (sobrescritura de la instancia, no se toca `Text fields`).

`Select list` (componente): panel con 6 `List item` (6 × 40 = 240 px de alto, recorta contenido) y barra de desplazamiento.

## 3. Anatomía

1 Etiqueta · 2 Campo · 3 Icono final (Arrow down / Arrow Up) · 4 Lista (panel) · 5 Opción seleccionada (check + fondo) · 6 Barra de desplazamiento · 7 Foco.

## 4. Tokens

### Variables nuevas (colección `Semantic`, alias de primitivas; mismo aspecto que `Lista desplegada`)

| Variable | Tipo | Primitiva | Valor |
|---|---|---|---|
| `Select/list-gap` | FLOAT | `Size/Size/8` | 8 |
| `Select/list/surface` | COLOR | `Brand/Light gray/0` | `#ffffff` |
| `Select/list/radius` | FLOAT | `Size/Size/8` | 8 |
| `Select/scrollbar/color` | COLOR | `Brand/Light gray/500` | `#8292af` |
| `Select/scrollbar/radius` | FLOAT | `Size/Size/12` | 12 |
| `Select/scrollbar/width` | FLOAT | `Size/Size/8` | 8 |

Ámbitos concretos (gap → `GAP`, surface → `FRAME_FILL`, radios → `CORNER_RADIUS`, scrollbar color → `SHAPE_FILL`, ancho → `WIDTH_HEIGHT`), salvo que prefieras `ALL_SCOPES` como las existentes.

### Estilo nuevo

| Estilo | Tipo | Valor |
|---|---|---|
| `Shadow List` | Efecto | DROP_SHADOW 0/4 blur 8 `#00000040` + DROP_SHADOW 0/1 blur 3 `#00000040` (la sombra actual de `Lista desplegada`) |

### Variables que se reutilizan (sin cambios)

- Campo: todas las de `TextFields/*` (vienen dentro de `Text fields`).
- Opciones: `ListItem/*` (vienen dentro de `List item`).
- Foco: `color-focus`, `stroke-focus`, `focus-radius`.

## 5. Contraste (valores resueltos de Figma)

| Pareja | Ratio | Mínimo | ✔ |
|---|---|---|---|
| Valor `TextFields/text/active` / `surface/default` | 15.13 | 4.5 | ✔ |
| Etiqueta `placeholder/default` / `surface/default` | 6.53 | 4.5 | ✔ |
| Etiqueta activa `placeholder/active` / `surface/default` | 5.24 | 4.5 | ✔ |
| Borde `border/default` / `surface/default` | 6.53 | 3 | ✔ |
| Icono `icon/active` / `surface/default` | 5.24 | 3 | ✔ |
| Error `text/error` / `surface/default` | 4.61 | 4.5 | ✔ (justo) |
| Ayuda `text/helper` / `surface/default` | 5.13 | 4.5 | ✔ |
| Read-only `text/readOnly` / `surface/readOnly` | 4.78 | 4.5 | ✔ |
| Opción `ListItem/text/enabled` / `enabled/default` | 8.21 | 4.5 | ✔ |
| Opción hover `text/enabled` / `enabled/hover` | 6.71 | 4.5 | ✔ |
| Opción seleccionada `text/selected` / `selected/default` | 6.32 | 4.5 | ✔ |
| Seleccionada hover `text/selected` / `selected/hover` | 5.06 | 4.5 | ✔ |
| Barra `Select/scrollbar/color` / `Select/list/surface` | 3.14 | 3 | ✔ |
| Foco `color-focus` / blanco · / seleccionada · / hover | 8.25 · 5.77 · 6.73 | 3 | ✔ |

La opción seleccionada no depende solo del color: lleva el icono check.

## 6. Accesibilidad

- **Patrón:** APG *Select-Only Combobox*. Campo con `role="combobox"`, `aria-expanded`, `aria-controls`, `aria-activedescendant`; lista `role="listbox"`; opciones `role="option"` con `aria-selected`. El foco del DOM se queda en el campo. Alternativa válida: `<select>` nativo.
- **Teclado:** Enter / Espacio / Alt+↓ abren; ↑ ↓ recorren; Home / End van a la primera / última; escribir una letra salta a la opción; Enter selecciona y cierra; Escape cierra sin cambiar; Tab selecciona la opción activa y sale.
- **WCAG:** 2.1.1, 2.1.2, 4.1.2, 2.5.3, 1.3.1, 1.3.2, 2.4.3, 2.4.7, 2.4.11, 1.4.3, 1.4.11, 1.4.1, 3.3.1, 3.3.2, 2.5.8.
- **Riesgos:** no usar `role="menu"`; anunciar el número de opciones; mantener visible la opción activa al desplazar; el error se asocia con `aria-describedby`.

## 7. Ficha

| Columna | Apartados |
|---|---|
| 1 · Documentación | Encabezado · Anatomía (7 partes) · Cuándo usar cada versión (Select / Combobox / Text fields / Dropdown Menu) · Estructura del componente (tabla de propiedades) · Guía de Accesibilidad (tabla + 5 pautas) |
| 2 · Variantes | Variantes de Select · Medidas (list-gap, list radius, scrollbar width/radius, alto de opción 40) · ❖ Cerrado (8 estados + tabla Estado/Surface/Border/Label/Text/Icon) · ❖ Abierto (2 estados + tabla Lista/Opción/Barra/Sombra) · ❖ Opciones (estados de `List item` dentro de la lista) |
| 3 · Documentation | «Select type components» · ❖ Select (rejilla State × Open) · ❖ Select list |

## 8. Al terminar

Verificación con `verificar.js`, comparación con la ficha de Buttons, entrada en el inventario y en `memory.md`. Las 6 variables nuevas quedarán pendientes de sincronizar con el código (`src/tokens/figma-tokens.json`).
