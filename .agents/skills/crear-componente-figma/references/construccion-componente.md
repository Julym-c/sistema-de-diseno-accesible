# Cómo se construye el component set

Referencia: `Primary button` (`Buttons > Specifications buttons > Documentation > Component > ❖ Primary button`).

## Propiedades

| Propiedad | Tipo | Notas |
|---|---|---|
| `Text` (o `Label`, `Input`) | TEXT | Ligada a `characters` del texto principal. Valor por defecto realista y en español («Iniciar sesión», «Agregar»). |
| `Leading icon` / `Trailing icon` / `Icon` | BOOLEAN | Ligada a `visible` de la instancia de `Icons`. |
| `Show Required`, `Helper`, `Error` | BOOLEAN | Para partes opcionales. |
| `State` | VARIANT | Siempre en este orden: `Enabled, Hovered, Disabled, Pressed, Focused`, y después los propios (`Error`, `Filled`, `Read-only`, `Visited`, `Selected`, `Enabled-underline`). Por defecto `Enabled`. |
| Otros ejes | VARIANT | `Mode` (`Dark`/`Light`), `Type`, `Selection` (`Active`/`Inactive`). Nunca `Property 1`. |

Nombres de variante: `State=Enabled`, `State=Enabled, Mode=Dark`. Ortografía revisada (en el pasado hubo `Presed`, `Rigth`, `Tittle`).

## Estructura de cada variante

- `COMPONENT` con **auto layout** (H o V), `primaryAxisSizingMode` y `counterAxisSizingMode` en `AUTO` (Hug) salvo que el componente deba rellenar (campos de texto: ancho fijo 474 o Fill).
- Alineación centrada si es un control de una línea.
- **Todo enlazado a variables** con `setBoundVariable`:
  - `paddingLeft/Right` → `<Comp>/padding-x`, `paddingTop/Bottom` → `<Comp>/padding-y`
  - `itemSpacing` → `<Comp>/icon-gap` (o `gap`)
  - `topLeftRadius`… `bottomRightRadius` → `<Comp>/radius`
  - rellenos → `<Comp>/<variante>/background/<estado>` (con `figma.variables.setBoundVariableForPaint`)
  - trazos → `<Comp>/<variante>/border/<estado>` y su grosor (`strokeTopWeight`… ) → `<Comp>/<variante>/stroke/<estado>` o `<Comp>/stroke-press`
- **Texto**: estilo de texto local (`setTextStyleIdAsync`), p. ej. `Paragraphs/P - 18`; relleno → `<Comp>/<variante>/text/<estado>`. Los estilos ya llevan enlazadas familia, tamaño y peso (`Font/Family/Family`, `Size/Size/N`, `Font/Weight/X`). Carga la fuente antes (`figma.loadFontAsync({family:'FS Joey', style:'Medium'})`).
- **Iconos**: instancia del set `Icons` (o `Icons Sura`) con el icono elegido, tamaño fijo (caja 26 × 26 en botones; 24 en otros), relleno del vector → `<Comp>/<variante>/icon/<estado>`. Nunca vectores sueltos.
- Nombres de capas descriptivos: `Icons`, `Label`, `Foco`, `Container`.

## Foco

Solo en la variante `Focused` (y en las combinaciones de foco de otros ejes):

- `RECTANGLE` llamado `Foco`, `layoutPositioning = 'ABSOLUTE'`, en `x = -4, y = -4`, tamaño = componente + 8, `constraints = { horizontal: 'STRETCH', vertical: 'STRETCH' }`.
- Sin relleno; trazo `INSIDE` enlazado a `color-focus` (o `color-focusDark` sobre fondo oscuro), grosor → `stroke-focus` (2), radios → `focus-radius` (4).
- El fondo del estado `Focused` repite el de `Hovered` (así está en Buttons).

## Combinar y colocar

1. Crea las variantes, `figma.combineAsVariants(componentes, contenedor)`, ponle el nombre del set.
2. Set sin auto layout, sin relleno, `dashPattern [10, 5]`, radius 5 (lo que hace Figma por defecto con el borde morado). Coloca las variantes en una rejilla: filas = estados, columnas = combinaciones de booleanos, con 24 px de margen; así coinciden con las celdas `Instance` de la columna 3.
3. Comprueba con `scripts/verificar.js`.

## Componentes compuestos (ejemplo: `Select`)

Cuando la componente nueva se monta con otras que ya existen (`Select` = `Input Complete` + `List item`):

- Busca primero si en `Librería` hay un ejemplo de uso suelto (en `Select` era el frame `Lista desplegada`) y pregunta a July si es la referencia.
- Cada variante es un `COMPONENT` con auto layout que contiene **instancias**; marca la instancia principal con `isExposedInstance = true` para que sus propiedades (`Label`, `Input`…) aparezcan en el set.
- Los estados del set nuevo se mapean a los de la instancia (`State` del `Select` → `State` de `Text fields`). Las partes nuevas (panel, separación) llevan variables propias `<Comp>/…`.
- Revisa qué hereda la instancia y no aplica: `Text fields` muestra un cursor «|» (`Input Hover`) en Hovered / Pressed / Focused, que en un control de solo selección se vacía.
- Los cambios de la instancia (icono, opción activa) se hacen con sobrescrituras (`swapComponent`, `setProperties`), nunca editando el componente original.
- Un subcomponente reutilizable (`Select list`) se crea como `COMPONENT` aparte y se documenta en su propio bloque de la columna 3.

## Lo que nunca se hace

- Colores, tamaños o radios sueltos (hex o números sin variable).
- Duplicar una variable existente con otro nombre.
- Redibujar un icono o un subcomponente que ya existe.
- Tocar los componentes existentes (ni siquiera «arreglar» erratas): se anota y se pregunta.
