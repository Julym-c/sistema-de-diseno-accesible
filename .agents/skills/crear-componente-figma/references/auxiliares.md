# Componentes y piezas auxiliares de la ficha

Se **reutilizan**: nunca se crean otros iguales. Búscalos por nombre en `Librería` (los IDs entre paréntesis son los del 9 de diciembre de 2026 y pueden cambiar).

## `Table` (component set, `2236:1338`)

Celda de tabla. Las tablas se arman con frames H (`Titulo` para la cabecera, `Fila`/`Row` para cada fila) dentro de un frame V (`Frame 3`, padding 1, gap 0), con una instancia de `Table` por celda y ancho fijo por columna. Ver `scripts/tabla.js`.

| Propiedad | Tipo | Uso |
|---|---|---|
| `Property 1` | VARIANT `Titulo` / `Row` | Cabecera (relleno `Brand/Light gray/100`, padding 8/16, alto 46) o fila (relleno `Brand/Light gray/0`, padding 12/8) |
| `Text` | TEXT | Contenido de la celda |
| `Show text` | BOOLEAN | Mostrar el texto |
| `Property` | BOOLEAN | Mostrar la «píldora» de token (muestra de color + nombre de variable) |
| `Var` | TEXT | Nombre de la variable que aparece en la píldora |
| `Color` | BOOLEAN | Mostrar la muestra de color de la píldora (apágalo para tokens numéricos) |
| `Show number` | BOOLEAN | Mostrar un valor numérico |
| `Number` | TEXT | Valor numérico, p. ej. `2px` |

Celda de token de color: `Property=true, Show text=false, Color=true, Var='Button/primary/background/default'` (el `Text` queda oculto).
Celda de token numérico: `Property=true, Show text=false, Color=false, Show number=true, Number='2px', Var='stroke-focus'`.
Celda de texto o vacía: `Text='N/A', Property=false, Show text=true`.

Partes internas: `Propiedad` (texto), `var-chip` (píldora), `color-dot` (muestra de 20 px), `1px` (número) y el texto del nombre de variable.

> La muestra `color-dot` **no se enlaza sola**: en Buttons cada celda tiene su `color-dot` enlazado a mano a la variable de `Var`. `scripts/tabla.js` lo hace y devuelve las variables que no encontró.

## `Info` (`2148:3208`, dentro de la ficha de Buttons)

Descripción de una parte de la anatomía: marcador `Number` + título (FS Joey Medium 18, `Brand/Blue SURA/600`) + descripción (FS Joey Medium 14, `Brand/Dark gray/700`) + slot `Attributes`.

| Propiedad | Tipo |
|---|---|
| `Titulo` | TEXT («Contenedor») |
| `Descripción` | TEXT («Dice que se pulsa») |
| `Show Attributes` | BOOLEAN |
| `Attributes` | SLOT (admite instancias de `Attribute`) |

El número del marcador está dentro: cambia el texto de la instancia `Number` anidada.

Rellenar el slot `Attributes` por API no es fiable: en `Select` se usó `Show Attributes = false` y los atributos clave (tokens, medidas) van en `Descripción`. Si July quiere los atributos como en Buttons, añádelos a mano en Figma.

## `Number` (`2148:3179`)

Círculo de 22 × 22 (relleno `Brand/Blue SURA/500`, borde 3 enlazado, radius 16) con el número en FS Joey Medium 14 blanco. Se usa suelto en la anatomía y dentro de `Info`.

## `Attribute` (`2156:6798`)

Fila clave / etiqueta / valor dentro de `Info`.

| Propiedad | Tipo | Ejemplo |
|---|---|---|
| `Text` | TEXT | `Font Size:` |
| `Tag` | BOOLEAN | mostrar la etiqueta |
| `Text tag` | TEXT | `Text` |
| `Show Value` | BOOLEAN | |
| `Value` | TEXT | `18`, `Aqua/500 - #00CCDE` |

## `Icons`, `Icons Sura`, `Arrow icons`

Sets de iconos (`Icon=Arrow left`, `Icon=Calendar`…). Se instancian dentro de los componentes; los nombres exactos están en el inventario.

## Piezas que se clonan de la ficha de Buttons

No son componentes; se copian con `node.clone()`, se mueven al sitio nuevo y se cambia el texto (cargando antes la fuente del texto con `loadFontAsync`).

| Pieza | Dónde está (Buttons > Specifications buttons) | Uso |
|---|---|---|
| Etiqueta de estado `Frame 20` | columna 2 > `Frame 6` > `Buttons` > tarjeta `Component` > `Frame 13` > `Botón` > `Frame 20` | Pastilla con el nombre del estado bajo cada instancia |
| `Note` | columna 2 > `Frame 6` > `Frame 13` > `Group 13` | Cota morada «24px - Button/radius» |
| `bubble` | idem | Cota roja «Hug», «26px» |
| `fill-pad-*`, `element-border`, `radius-arc-*` | idem | Cotas de padding, borde y radio |
| Pauta numerada (`Frame 14`… dentro de `Doc largo`) | columna 1 > `Frame 7` > `Doc largo` | «01.» + texto |
| Tarjeta de variante `Component` | columna 2 > `Frame 6` > `Buttons` | Plantilla de tarjeta (vacía la fila de estados y la tabla antes de rellenar) |
| `Label` / `Instance` de la rejilla | columna 3 > `Component` > `❖ Primary button` | Referencia de la rejilla; no se clonan, las crea `scripts/rejilla-propstar.js` |

Después de clonar, renombra las capas genéricas (`Frame 20` → `Etiqueta de estado`, `Frame 14` → `Pastilla`, `Vector 22` → `Conector`).

Si al clonar una pieza el resultado no coincide (p. ej. la pieza cambió en Figma), dímelo en vez de improvisar otra.
