# Estructura de la ficha de componente

Leído de `Librería` el 9 de diciembre de 2026 (fichas de Buttons, Link, Text fields, Tabs, List items, Focus y Calendario de citas). La ficha de **Buttons** es la referencia principal.

Notación de color: `var:Nombre` = relleno enlazado a esa variable (casi siempre una primitiva). Los textos de la ficha usan **Inter sin estilo de texto** (así están todas; no se cambia). Dentro del componente, en cambio, siempre estilos locales.

## Jerarquía

```
SECTION  <Familia>                                  (Buttons, Link, Text fields, Tabs, List items…)
└─ FRAME Specifications <familia>                   auto layout H, gap 40, padding 0, radius 40, sin relleno
   ├─ FRAME Anatomy        (columna 1: documentación)
   ├─ FRAME Anatomy        (columna 2: variantes)
   ├─ [FRAME Anatomy …]    (columnas extra si es compleja)
   └─ FRAME Documentation  (columna 3: component sets)
```

- Las secciones están en la fila `y = -6763` de `Librería`, una al lado de otra. La sección mide el frame + ~100 px de margen por lado.
- El component set **vive dentro de la ficha** (`Documentation > Component > ❖ Nombre > COMPONENT_SET`), no suelto en la página.
- Los componentes no tienen `description` ni `documentationLinks`: toda la documentación está en la ficha.

## Tipografía y colores de la ficha

| Uso | Fuente | Color |
|---|---|---|
| Título de ficha (nombre del componente) | Inter Bold 48 | `var:Brand/Blue SURA/500` |
| Título de columna 3 («Button type components») | Inter Bold 48 | `var:Brand/Blue SURA/500` |
| Título de apartado («Estructura del componente») | Inter Bold 36 | `var:Alerts/Info/500` |
| Subtítulo de variante («❖ Primary»), número de pauta («01.») | Inter Bold 24 | `var:Alerts/Info/500` |
| Texto descriptivo | Inter Medium 20 (negritas puntuales en Bold) | `var:Brand/Dark gray/700` |
| Etiqueta de estado (pastilla) | Inter Bold 16, lh 150% | `var:Brand/Dark gray/700` |
| Nombre del set en columna 3 («❖ Primary button») | FS Joey Medium 24 | `var:Brand/Blue SURA/700` |
| Etiquetas de la rejilla de la columna 3 | Inter Medium 12 | `#9747ff` |

Los títulos de apartado van dentro de un frame `Title` (H, gap 16) con el texto llamado `Label`. Los textos descriptivos se llaman `Section Title` (así están; en lo nuevo puedes usar `Descripción`).

## Columna 1 · `Anatomy` (documentación)

Frame: ancho 1500 (contenido 1372), relleno blanco, radius 40, auto layout V, padding 64, gap 40.

### 1. Encabezado
Frame V gap 16: título (Inter Bold 48) + descripción de propósito (Inter Medium 20, ancho 1372, *fill*).

### 2. Anatomía
Frame H gap 47:
- **Grupo `Componente`**: instancia del componente en estado `Focused` + rectángulos de contorno (stroke 1.5 enlazado, radius 4) sobre cada parte + líneas verticales (stroke 1) hasta marcadores `Number` (1, 2, 3…) + rectángulo discontinuo (2,2, radius 8) para el área de toque.
- **Frame `Info`** (H gap 24–40): una instancia de `Info` por parte, con `Titulo`, `Descripción` y, si `Show Attributes`, instancias de `Attribute` en el slot (`Text` = clave, `Text tag` = tipo, `Value` = valor).

Partes estándar de Buttons: 1 Contenedor · 2 Etiqueta (Font Size, Font, Font Style, Line Height, Letter Spacing) · 3 Icono (Color) · 4 Área de toque · 5 Foco (Corner radius 4, Strokes, Stroke weight 2).

### 3. Estructura del componente
Frame V gap 16: `Title` «Estructura del componente» + texto (qué instancias internas lleva, p. ej. «El botón incluye una instancia del componente **Icons**, configurada con el ícono **Arrow left**, dentro de una caja de **26 × 26 px**…») + tabla:

| Propiedad | Tipo | Opciones / Valor inicial |
|---|---|---|
| (una fila por propiedad del set) | Texto / Booleano / Variante | valores y efecto |

Anchos: 3 × 400. Si la familia tiene varias versiones (Link, Tabs), en su lugar:
- **«Cuándo usar cada versión»**: texto + tabla `Versión | Uso recomendado | Configuración`.
- **«Versiones»**: un `Title` por versión (p. ej. «Base - Filled», «Subtab - Outline») con tabla `Propiedades | Valores | Predeterminado`.

Los componentes complejos añaden aquí subapartados propios (Calendario: «Navegación de días», «Arrows laterales», «Listado de horarios»), cada uno con texto y tabla.

### 4. Guía de Accesibilidad
Frame V gap 16: `Title` «Guía de Accesibilidad» + tabla `Área | Requisito | WCAG` (anchos 280 / 890 / 200) + grupo `Doc largo`.

`Doc largo`: pautas numeradas, cada una un frame H gap 16 con `01.` (Inter Bold 24, `Alerts/Info/500`) y texto (Inter 20, ancho ~1320). Contenido en `references/accesibilidad.md`.

## Columna 2 · `Anatomy` (variantes)

Mismo frame que la columna 1 (1500, blanco, radius 40, padding 64). Dentro, un frame V gap 16:

1. `Title` «Variantes de <componente>» + texto.
2. **Medidas** (`Frame 13`): relleno `var:Brand/Light gray/50`, stroke 1 enlazado, radius 16, padding 40/16. Dentro, **una sola instancia** (la del estado inicial, o `Focused` si la componente lo tiene) con las zonas pintadas encima. Nunca una segunda copia para repartir cotas. El color dice de qué tipo es cada token:

   | Tipo | Color | Zona sobre la componente | Etiqueta |
   |---|---|---|---|
   | Padding | azul `#0d99ff` | rectángulo del área exacta, relleno 20 %, stroke discontinuo 2,1 (`fill-pad-*`) | azul |
   | Gap | naranja `#ff8a00` | rectángulo del hueco exacto, relleno 30 %, mismo stroke (`gap-*`) | naranja |
   | Radio | morado `#9747ff` | arco grueso (3) en cada esquina y cuadro discontinuo del tamaño del radio | morado |
   | Tamaño (`24px`, `Hug`, `Fill`) | rojo `#ed2e2e` | `element-border` discontinuo alrededor del elemento | `bubble` roja |

   Además, `fill-element` (`#6196fa` al 8 %) sobre toda la componente. Cada zona se señala con una línea de 1px de su color que **termina en un punto** dentro de la zona; un padding a dos lados lleva las dos líneas a la misma etiqueta. Etiquetas `Note` clonadas de Buttons (radius 4, padding 4/8, texto blanco Inter 20), con el fondo del color del tipo y el formato **`<valor>px - <Componente/>`** en negrita y el resto del token en normal. Las etiquetas no se tocan entre sí ni tapan la componente. El grosor de borde va en la tabla (`stroke`), no en las cotas. Los marcos que envuelven ejemplos van con `clipsContent = false`: si no, se cortan la etiqueta flotante, el foco y la sombra.
3. Frame `Buttons` (V gap 40, padding 16/0) con una **tarjeta por variante** (`Component`: blanco `var:Brand/Light gray/0`, stroke 1, radius 8, padding 24, gap 24):
   - `Frame 11` (V gap 16): `Title` «❖ <Variante>» (Inter Bold 24) + texto «Se utiliza para…» y, en negrita, **Uso:** ejemplos.
   - **Fila de estados** (`Frame 13`: blanco, stroke 1, radius 16, H gap 40, padding 40/16): por estado un frame V con la instancia y debajo `Frame 20` = línea discontinua vertical (stroke 2, 4,4) + pastilla (`Frame 14`: stroke 1, radius 20, padding 8/16) con el nombre del estado.
   - **Tabla de tokens por estado** (`Frame 3`): `Estado | Background | Text | Border | Icon | stroke` (120 + 5 × 240). Una fila por estado. Celdas de token con `Property = true` y `Var = <variable>`; valores numéricos con `Show number = true`, `Number = <n>px`; lo que no aplica, `N/A`. En `Focused` el borde es `color-focus` y el trazo `stroke-focus` (2px). Las columnas se adaptan a lo que tenga la componente (Text fields: Surface, Border, Placeholder, Text, Icon).

**Los estados no se separan.** Una tarjeta es un tipo o uso distinto (`Primary` / `Secondary`, `Link` / `Link menu`), nunca un valor de `State`. Si la componente solo cambia de estado, aunque sean dos (`Default`, `Hover`), hay **una sola** tarjeta: todos los estados en el mismo recuadro de ejemplo (apilados si no caben en fila) y una sola tabla con una fila por estado. Las medidas van en las cotas del bloque de medidas, no en la tabla.

En componentes de un solo tipo (Text fields, List items) el título es «Variantes de …» o «Usos de …» y hay una tarjeta por uso.

## Columna 3 · `Documentation` (component sets)

Frame: ancho 623, relleno `var:Brand/Light gray/0`, radius 40, auto layout V, padding 40, gap 40.

1. Título «<Familia> type components» (Inter Bold 48, ancho 543).
2. Por cada component set, un `Component` (relleno `#f5f7f9`, stroke 1, radius 8, V gap 24–48, padding 40/16):
   - texto `❖ <Nombre del set>` (FS Joey Medium 24, `var:Brand/Blue SURA/700`);
   - frame `❖ <Nombre del set>`: la **rejilla de propiedades de Propstar**. Se genera con `scripts/rejilla-propstar.js` (ver abajo).

### Rejilla de propiedades (Propstar)

En las fichas actuales la rejilla la dibujó el plugin **Propstar**. Los plugins no se pueden ejecutar desde la API, así que `scripts/rejilla-propstar.js` reproduce lo mismo que genera (medido en Buttons, Link menu y Button Icon):

- frame `❖ <set>` con **layout GRID**, gaps 0, tamaño *Hug*;
- fila 0 de cabeceras (alto 25) y columna 0 de estados (ancho = etiqueta más larga + 10);
- filas = valores de `State` (u otra variante elegida como `FILA`), en el orden del set;
- columnas = valores del segundo eje (`COLUMNA`, p. ej. `Mode`, `Open`) × combinaciones de propiedades BOOLEAN, primero la de valores por defecto;
- frames `Label` (Inter Medium 12, `#9747ff`): estados a la izquierda (H, alineados a la derecha, padding 10/10/10/0); cabeceras arriba (V, padding 0/10/10/10). Booleanos y variantes True/False como «Prop: Valor» («Leading icon: True», «Open: False»); el resto, solo el valor («Dark»);
- frames `Instance` (padding 24, stroke 1 `#9747ff` centrado, discontinuo 10,5), uno por celda, con tamaño = variante + 24 por lado;
- las celdas que cubre el set quedan vacías: el `COMPONENT_SET` va encima en **posición absoluta** (radius 5, discontinuo 10,5), con cada variante centrada en su celda;
- las combinaciones con un booleano distinto del valor por defecto llevan una **instancia real** con esa propiedad cambiada, y la celda lleva relleno `#9747ff` al 3 %;
- las combinaciones que no existen quedan como celda vacía (en `Select`, `Open=True` solo en Focused y Filled).

Uso: ajusta `SET`, `FILA`, `COLUMNA` y `BOOLEANOS` al principio del script. Si el set ya está en un `❖ <set>`, lo sustituye (sirve también para regenerarla tras añadir variantes). Después reajusta la sección al tamaño del frame `Specifications`. Si la rejilla es más ancha que 543, `Documentation` pasa a ancho *Hug*.

## Componentes complejos (referencia: Calendario de citas)

Columnas extra entre la 2 y la `Documentation`, mismo estilo (`Anatomy`, padding 64 o 40):
- **«Validaciones de accesibilidad»**: checklist de comprobaciones verificables (frame `Check`), una frase por comportamiento («Es posible ingresar al componente utilizando únicamente Tab.»).
- **«Consideraciones»**: patrón ARIA y decisiones de implementación.
- **«Componentes»**: los subcomponentes (cada uno su propio set) y la componente montada.
- **«Orden de foco»** y **«Nombre accesible»**: instancia real con anotaciones (Stark: `Focus Order`, `Accessible Name`). Si no hay plugin Stark, usa marcadores `Number` y notas `Note` con el mismo contenido.

Además, en la columna 1 la Anatomía usa la componente completa y el apartado de estructura se divide por subcomponente.

## Inconsistencias que se respetan

- Textos de ficha sin estilo de texto (Inter), como en todas las fichas.
- Text fields, Tabs y List items usan una instancia `Titulo` cuyo componente ya no existe: en lo nuevo, el título es un texto, como en Buttons y Link.
- Frames internos con nombres genéricos (`Frame 4`, `Frame 7`). En lo nuevo, nombres descriptivos.
