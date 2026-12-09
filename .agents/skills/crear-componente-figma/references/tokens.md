# Variables (tokens)

Fuente: inventario aprobado (`auditoria/inventario-design-system.md`) y Figma. Leer siempre las variables actuales en el preflight: el inventario puede ir por detrás.

## Colecciones

| Colección | Modo | Contenido |
|---|---|---|
| `Primitive` | `Mode 1` | Valores directos: `Brand/Blue SURA/50…950`, `Brand/Aqua/…`, `Brand/Light gray/0…950`, `Brand/Dark gray/50…950`, `Alerts/Success|Error|Info|Warning/50…950`, `Size/Size/0…100`, `Font/Family/Family`, `Font/Weight/*` |
| `Semantic` | `Mode 1` | Transversales (`color-focus`, `color-focusDark`, `stroke-focus`, `focus-radius`) y **de componente** (`Button/…`, `Link/…`, `TextFields/…`, `Tab/…`, `ListItem/…`, `CalendarCard/…`, `Arrow/…`, `LinkMenu/…`) |

No hay modo oscuro como modo de Figma: se resuelve con nombres (`LinkMenu/dark/…`) y con el eje de variante `Mode`.

## Convención de nombres de componente

`<Componente>/[<variante>/]<propiedad>/<estado>` — PascalCase sin espacios para el componente (`TextFields`, `ListItem`, `CalendarCard`), minúsculas para el resto.

| Tipo | Ejemplos |
|---|---|
| Color por estado | `Button/primary/background/hover`, `Button/primary/text/disabled`, `Link/icon/visited` |
| Superficie | `TextFields/surface/readOnly`, `CalendarCard/surface` |
| Espaciado | `Button/padding-x`, `Button/padding-y`, `Button/icon-gap`, `Link/gap` |
| Radio | `Button/radius`, `TextFields/input-radius`, `Tab/base/radius-up` |
| Trazo | `Button/outline/stroke/default`, `Button/stroke-press`, `TextFields/Stroke/highlight` |

Estados en tokens: `default`, `hover`, `press`, `disabled`, `visited`, `error`, `readOnly`, `active`, `selected`. (Los nombres de variante de Figma son otros: `Enabled`, `Hovered`, `Pressed`…). El foco no tiene token por componente: usa los transversales.

## Reglas

1. **Reutiliza antes de crear.** Si la componente comparte comportamiento con otra (un `Select` se parece a `TextFields`), propón reutilizar sus variables. Solo se crea una variable nueva cuando la componente necesita un valor propio que pueda cambiar independientemente.
2. **Toda variable de componente es un alias** de una primitiva (`{ type: 'VARIABLE_ALIAS', id }`). Nunca un valor directo. Nunca alias a otra semántica.
3. **Sin primitivas nuevas** salvo que July lo pida: si falta un color o tamaño en la escala, para y pregunta.
4. **Ámbitos** (`scopes`): color de fondo `FRAME_FILL, SHAPE_FILL`; texto `TEXT_FILL`; trazo `STROKE_COLOR`; espaciado `GAP`; padding `GAP`; radio `CORNER_RADIUS`; grosor `STROKE_FLOAT`. (Las existentes usan `ALL_SCOPES`; para las nuevas, ámbitos concretos son mejor práctica — pregúntalo la primera vez y anota la decisión en `memory.md`.)
5. **Contraste** antes de proponer: texto ≥ 4.5:1 sobre su fondo, iconos/bordes de control y foco ≥ 3:1 (WCAG 1.4.3, 1.4.11, 2.4.13 como referencia). Calcula con los hex resueltos de la primitiva.
6. **Crear en lote** en una sola llamada `figma_execute` (o `figma_batch_create_variables` del toolset de variables) y devolver los IDs.

## Plantilla de la tabla de la fase 2

| Propiedad | Estado | Variable | ¿Nueva? | Primitiva | Hex | Contraste con | Ratio |
|---|---|---|---|---|---|---|---|
| background | default | `Select/background/default` | sí | `Brand/Light gray/0` | `#ffffff` | — | — |
| text | default | `TextFields/text/active` | no | `Brand/Dark gray/950` | `#262626` | background default | 15.9:1 |

## Después de crear variables

El código toma los tokens de `src/tokens/figma-tokens.json` (`npm run tokens` genera `tokens.css`; `npm run tokens -- --check` valida). Esta skill no toca código: avisa a July de que hay variables nuevas por sincronizar.
