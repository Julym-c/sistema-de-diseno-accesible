---
name: crear-componente-figma
description: Receta para crear una componente nueva en la Librería de Figma del Design System (archivo 56LUi2QUIC0NhGhR6J2ZuZ), tokenizar una ya dibujada con colores, estilos o medidas sin token, o actualizar una ficha existente con lo que cambió en Storybook o en código, con su ficha de documentación completa (anatomía, estructura, guía de accesibilidad, variantes con tokens por estado y component set). Úsala cuando July pida crear, añadir o dibujar una componente en Figma, tokenizar o pasar a variables una componente existente, hacer una ficha de componente o una nueva familia en Librería, o pasar a Figma, actualizar o sincronizar la ficha con un cambio hecho en Storybook. Es la única skill autorizada a escribir en Figma y siempre pide confirmación antes de hacerlo. No sirve para pasar componentes a código (eso es la skill componente-figma-a-codigo).
---

# Crear una componente nueva en Figma

Esta skill reproduce el patrón con el que ya están hechas las componentes de `Librería` (Buttons, Link, Text fields, Tabs, List items, Calendario de citas). No inventa estructura: copia la de las fichas existentes.

Responde siempre en español. Los nombres de Figma (variables, estilos, propiedades) se copian tal cual.

## Permiso para escribir en Figma

`AGENTS.md` dice «no modifiques Figma». Esta skill es la **única excepción** y solo cuando July lo pide en el chat. Aun así:

- No escribas nada hasta que July apruebe el brief y el plan de tokens (fase 2).
- Nunca modifiques componentes, variables ni fichas existentes. Solo añades: variables nuevas, un component set nuevo y su sección. Única excepción: al **tokenizar** una componente que July nombre, y tras aprobar la tabla, puedes cambiar sus enlaces a variables y estilos, y nada más; y al **actualizar la ficha** de una componente que July nombre, puedes cambiar solo los textos y ejemplos de la tabla que apruebe.
- Si el inventario (`auditoria/inventario-design-system.md`), Figma y el código no coinciden, **para y pregunta**.

## Herramientas

Usa **Figma Console MCP** (`mcp__figma-console__*`, plugin Desktop Bridge abierto en Figma Desktop). No gasta el cupo del MCP oficial. Los scripts de `scripts/` se pegan como `code` de `figma_execute` (con `timeout` 30000–90000).

- Los IDs de nodo cambian entre sesiones: busca siempre por nombre (`scripts/preflight.js`).
- Las instancias usan `getMainComponentAsync()` (el archivo usa `documentAccess: dynamic-page`).
- Haz llamadas pequeñas que devuelvan los IDs creados. Si una falla, borra lo parcial (`node.remove()`) antes de reintentar.

## Referencias

Lee antes de construir:

| Archivo | Para qué |
|---|---|
| `plantilla-brief.md` | Lo que hay que saber de la componente antes de dibujar |
| `references/ficha.md` | Estructura exacta de la ficha: columnas, apartados, medidas, colores, tipos |
| `references/construccion-componente.md` | Cómo se arma el component set: auto layout, variables, estados, foco, propiedades |
| `references/tokens.md` | Convención de variables y cómo proponer nuevas sin duplicar |
| `references/accesibilidad.md` | Filas de la Guía de Accesibilidad, Doc largo y validaciones por tipo |
| `references/auxiliares.md` | Componentes de documentación (`Table`, `Info`, `Number`, `Attribute`) y piezas que se clonan |

## Flujo

**Regla: primero se tokeniza, después se hace la ficha.** Ninguna ficha se empieza (ni nueva, ni clonando otra) sin pasar antes `scripts/diagnosticar.js` por cada component set y componente que vaya a documentar. Si salen colores, paddings, gaps, radios o grosores sin token semántico, se sigue `references/tokenizar-existente.md`: tabla a July, su «sí», enlazar, y solo entonces la ficha, con los tokens ya puestos. Que July pida «crea la ficha» no se salta este paso: díselo y tráele la tabla. (Se saltó en `Selector de fecha` el 16 de diciembre de 2026.)

**Si la componente ya está dibujada** y hay que pasarla a tokens, sigue `references/tokenizar-existente.md` (usa `scripts/diagnosticar.js` y `scripts/enlazar.js`) en vez de las fases 1 a 3. Las fases de abajo son para una componente nueva.

**Si la componente ya tiene ficha** y hay que llevarle algo que cambió en Storybook o en código, sigue `references/actualizar-ficha.md` en vez de las fases de abajo.

### Fase 0 · Preflight (solo lectura)

1. `figma_get_status` con `probe: true`. El archivo activo debe ser `56LUi2QUIC0NhGhR6J2ZuZ`. Si no, `figma_navigate`.
2. Ejecuta `scripts/preflight.js`. Devuelve: página `Librería`, secciones y su posición, IDs de `Table`/`Info`/`Number`/`Attribute`/`Icons`, ficha de referencia (Buttons), colecciones y número de variables, estilos de texto, y si ya existe algo con el nombre pedido.
3. Si ya existe un componente o sección con ese nombre, para y pregunta.

### Fase 1 · Brief

Rellena `plantilla-brief.md` con July. Lo que ella no sepa, propónlo basándote en las componentes parecidas que ya existen y en el patrón ARIA correspondiente. Si la componente ya está documentada en Storybook o en el inventario (p. ej. `Select`, `Combobox`), parte de ahí.

Para ver cómo está resuelta una componente parecida, ejecuta `scripts/leer-ficha.js` sobre su sección.

### Fase 2 · Plan de tokens y estructura → PARADA

Presenta a July, en una tabla:

1. **Propiedades de Figma** (nombre, tipo, opciones, valor por defecto) y **variantes** (`State=...`, otros ejes).
2. **Tokens por estado**: cada propiedad visual → variable existente o **nueva** (`Componente/variante/propiedad/estado`) → primitiva a la que apunta. Ver `references/tokens.md`.
3. **Contraste** de cada pareja texto/fondo, icono/fondo, borde/fondo y foco/fondo: ≥ 4.5:1 texto, ≥ 3:1 no texto y foco. Marca lo que no cumpla.
4. **Apartados de la ficha** que tendrá (los fijos más los extra si es compleja).

No sigas sin un «sí» explícito.

### Fase 3 · Construir el componente

Sigue `references/construccion-componente.md`:

1. Crea las variables nuevas en lote en la colección `Semantic` (modo `Mode 1`), cada una como alias de una primitiva. Nunca valores sueltos.
2. Crea un componente por variante, con auto layout, variables y estilo de texto enlazados, rectángulo `Foco` en el estado `Focused`, y propiedades con los nombres estándar.
3. `figma.combineAsVariants` → component set. Ordena los estados: `Enabled, Hovered, Disabled, Pressed, Focused` (+ los propios).
4. Crea el set dentro de un frame temporal en la sección nueva; en la fase 4 se mueve a su sitio en la columna `Documentation`.
5. Captura (`figma_capture_screenshot`) y revisa. Máximo 3 iteraciones.

### Fase 4 · Construir la ficha

Sigue `references/ficha.md` en este orden:

1. Sección nueva (`figma.createSection`) con el nombre de la familia, en la fila de las fichas (`y = -6763`) y en espacio libre a la derecha de la última sección (preflight te da el borde derecho; deja 400 px).
2. Frame `Specifications <familia>` dentro de la sección.
3. Columna 1 `Anatomy`: Encabezado → Anatomía → Estructura del componente (o Cuándo usar / Versiones) → Guía de Accesibilidad + Doc largo.
4. Columna 2 `Anatomy`: Variantes → bloque de medidas → una tarjeta por tipo o uso, con todos sus estados juntos y una tabla de tokens (nunca una tarjeta por estado).
5. Columna 3 `Documentation`: título → un bloque `Component` por component set con su rejilla de propiedades, generada con `scripts/rejilla-propstar.js` (reproduce el plugin Propstar; no hace falta abrirlo).
6. Si es compleja: columnas extra (ver `references/ficha.md`, «Componentes complejos»).

Para las tablas usa `scripts/tabla.js`. Para etiquetas de estado, notas de medidas y pautas numeradas, **clona** las piezas de la ficha de Buttons (`references/auxiliares.md`) y cambia su texto: así quedan idénticas.

Usa nombres descriptivos en los frames nuevos (`Encabezado`, `Anatomía`, `Estructura`, `Guía de accesibilidad`, `Variantes`, `Medidas`), no `Frame 4`.

### Fase 5 · Verificar

1. `scripts/verificar.js` sobre el component set: cero rellenos, trazos, paddings, gaps o radios sin variable; textos con estilo local; estados con los nombres estándar; `Foco` con `color-focus`, `stroke-focus` y `focus-radius`. Corrige lo que salga.
2. `scripts/verificar.js` en modo ficha sobre la sección: comprueba que están todos los apartados de `references/ficha.md`.
3. Captura la sección completa y compárala con la de Buttons (`figma_capture_screenshot` de ambas, `scale 0.5`). Revisa alineación, espaciado, columnas que no rellenan, textos cortados.
4. Si `figma_lint_design` está disponible, ejecútalo sobre la sección.

### Fase 6 · Cerrar

1. Añade la componente a `auditoria/inventario-design-system.md`, apartado 6, con el mismo formato que las demás (tipo, ubicación con enlace al nodo, propiedades, variantes, variables semánticas, primitivas aplicadas, estilos de texto). Si hay variables nuevas, añádelas en el apartado 3.
2. Anota en `memory.md` (sección «Hecho») la componente creada y las decisiones tomadas; lo que quede abierto, en «Pendiente» o «Por decidir».
3. Recuerda a July que pasarla a código es otro paso, con la skill `/componente-figma-a-codigo` (sincroniza las variables nuevas, implementa y documenta en Storybook).
4. Da el enlace a la sección: `https://www.figma.com/design/56LUi2QUIC0NhGhR6J2ZuZ/?node-id=<id con guion>`.
