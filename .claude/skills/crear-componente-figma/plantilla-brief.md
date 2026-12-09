# Brief de componente

Rellénalo con July antes de dibujar nada. Lo que falte, propónlo a partir de componentes parecidas de `Librería` y del patrón ARIA (APG) que corresponda, y márcalo como propuesta.

## 1. Identidad

| Campo | Valor |
|---|---|
| Nombre del component set (inglés, como el resto: `Primary button`, `Text fields`, `List item`) | |
| Familia / sección de `Librería` (nueva o existente) | |
| ¿Simple o compleja? (compleja = compuesta de varias componentes, como el Calendario de citas) | |
| Descripción de propósito (1–2 frases, va en el encabezado de la ficha) | |

## 2. Uso

| Campo | Valor |
|---|---|
| Cuándo usarla | |
| Cuándo no usarla y qué usar en su lugar | |
| Ejemplos de uso en el proyecto (cita con especialista SURA) | |
| Versiones (si hay más de una, p. ej. `Link` / `Link menu`, `Base` / `Subtab`) y cuándo usar cada una | |

## 3. Propiedades de Figma

| Propiedad | Tipo (`VARIANT`, `TEXT`, `BOOLEAN`, `INSTANCE_SWAP`) | Opciones | Por defecto |
|---|---|---|---|
| `State` | VARIANT | `Enabled, Hovered, Disabled, Pressed, Focused` (+ `Error`, `Filled`, `Read-only`, `Visited`, `Selected`…) | `Enabled` |
| `Text` / `Label` | TEXT | | |
| `Leading icon` / `Trailing icon` | BOOLEAN | | |

Otros ejes de variante que ya se usan: `Mode` (`Dark`/`Light`), `Type`, `Selection` (`Active`/`Inactive`), `Interaction`.

## 4. Anatomía

Partes numeradas (van en los marcadores `Number` + `Info` de la ficha). Típicas: Contenedor, Etiqueta, Icono, Área de toque, Foco. Para cada parte: nombre, descripción corta y atributos (color, tipografía, radio, trazo).

## 5. Componentes que reutiliza

`Icons` (qué icono), `Icons Sura`, `Arrow icons`, `Checkbox`, `List item`, botones… Nunca se redibuja algo que ya existe: se instancia.

## 6. Accesibilidad

| Campo | Valor |
|---|---|
| Elemento HTML nativo o patrón ARIA (APG) | |
| Rol, nombre accesible y estados que comunica (`aria-selected`, `aria-expanded`, `aria-invalid`…) | |
| Teclado: teclas y comportamiento | |
| Orden de foco | |
| Área interactiva mínima (2.5.8: 24×24) | |
| Criterios WCAG 2.2 que aplican | |
| Riesgos conocidos (solo color, contraste justo, texto truncado…) | |

## 7. Si es compleja

Subcomponentes (cada uno es un component set propio), estados de carga / error / vacío, validaciones de accesibilidad verificables y anotaciones de orden de foco y nombre accesible.
