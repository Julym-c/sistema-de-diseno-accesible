---
name: componente-figma-a-codigo
description: Lleva una componente de la página Librería de Figma (con su ficha) a React y Storybook en este Design System. Úsala cuando July pida «pasar a código», «implementar», «llevar a Storybook» o «sincronizar los tokens» de una componente que ya existe en Figma, por ejemplo después de crearla con crear-componente-figma. Solo lee Figma; escribe tokens, componente, estilos y stories, y para antes de implementar para que July apruebe el plan.
---

# Llevar una componente de Figma a código y Storybook

Segundo paso después de `crear-componente-figma`: esa skill escribe en Figma y termina ahí; esta **solo lee Figma** y escribe en el proyecto. Sirve también para componentes que ya existían en Figma.

## Reglas

- **Figma no se modifica.** Lectura con Figma Console MCP (`mcp__figma-console__*`, plugin Desktop Bridge), que no gasta el cupo del MCP oficial.
- Figma es la fuente de verdad: nombres de props, estados y tokens se copian tal cual.
- Si Figma, el inventario aprobado (`auditoria/inventario-design-system.md`) y el código no coinciden: **parar y consultar** a July.
- Sin valores sueltos: todo con `var(--…)` de `tokens.css` (`npm run tokens -- --check` lo comprueba).
- Toda componente interactiva se prueba también con el **lector de pantalla simulado** (`references/pruebas-lector.md`): el plan lo incluye y July lo aprueba con el resto.
- Siguen valiendo los pasos de Storybook de `AGENTS.md`: `/component-docs` y `/write-stories` antes de editar, `npx storybook tools test run`, y avisar de `/ui-review`.
- Responder en español.

## Lo que ya existe (se reutiliza, no se recrea)

| Pieza | Dónde |
|---|---|
| Tokens de Figma | `src/tokens/figma-tokens.json` → `npm run tokens` → `src/tokens/tokens.css`; `npm run tokens -- --check` valida (`scripts/build-tokens.mjs`) |
| Nombres CSS | `cssName` / `textClass` en `src/tokens/names.js` (`Select/list-gap` → `--select-list-gap`) |
| Componentes y estilos | `src/components/index.tsx` y `src/components/components.css` (un archivo cada uno, clases `ds-…`) |
| Ayudas de documentación | `src/components/docs.tsx`: `a11y({ figma, uso, teclado, lector, wcag, extra })` y `States` |
| Stories | `src/components/*.stories.tsx` por categoría (`Componentes/Formularios/…`, `Componentes/Navegación/…`) |
| Ficha y brief | Sección de la componente en `Librería`; `auditoria/brief-<comp>.md` si se creó con `crear-componente-figma` |
| Lectura de fichas | `.claude/skills/crear-componente-figma/scripts/leer-ficha.js` |

## Fases

### 0 · Preflight (solo lectura)

1. `figma_get_status`: archivo `56LUi2QUIC0NhGhR6J2ZuZ` abierto.
   - En una carpeta de trabajo nueva (worktree): si `node_modules` está vacío, `npm ci`; la fuente FS Joey no está en Git, copia `src/assets/fonts/` de la carpeta principal para que la comparación visual sea real.
2. Ejecutar `.claude/skills/crear-componente-figma/scripts/leer-ficha.js` (con `figma_execute`, cambiando `SECCION` y `DETALLE`) sobre la sección de la componente y leer el brief si existe. Apuntar: propiedades y variantes, estados, anatomía, tokens por estado (tablas de la columna 2) y guía de accesibilidad.
3. Invocar `/component-docs`: qué componentes ya hay y cuáles reutiliza la nueva (Select reutiliza el campo de `TextField` y las opciones de `ListBox`).

### 1 · Sincronizar tokens

Dos pasos cortos, sin copiar a mano decenas de KB:

1. **Huella.** Ejecutar `scripts/leer-tokens.js` con `figma_execute` tal cual (`MODO = 'huella'`, timeout 60000): devuelve ~1 KB, una huella por colección y por tipo de estilo. Guardar el `result` en un JSON del scratchpad y ejecutar `node .claude/skills/componente-figma-a-codigo/scripts/comparar-tokens.mjs <huella.json>`.
   - **«Sin diferencias»**: la fase 1 termina aquí. No hay que leer nada más.
2. **Solo si difiere**: el script dice qué grupos. Ejecutar `leer-tokens.js` con `MODO = 'completo'` y `SOLO = ['<grupo>', …]` (solo los que difieren; `null` lee todo), guardar el `result` y volver a ejecutar `comparar-tokens.mjs <lectura.json>`: lista nuevas, distintas y solo en código, más los avisos de la lectura.
   - **Parada** si hay variables distintas o solo en código, o nuevas que no son de esta componente: mostrar la lista y consultar. Las de la componente (las del plan de tokens del brief) se añaden con `--escribir`, que solo añade, nunca cambia ni borra.
3. Tras añadir: `npm run tokens` y `npm run tokens -- --check`.

Ver `references/mapeo.md` para formatos que el generador aún no admite (estilos con varias sombras).

### 2 · Plan de componente → PARADA

Presentar a July, en una tabla:

- **Props** con los nombres de Figma (variante `State` no es prop: los estados salen del HTML y del CSS; ver `references/mapeo.md`).
- **Estados** y cómo se consigue cada uno (`:hover`, `:focus-visible`, `:disabled`, `aria-invalid`, `aria-expanded`…).
- **Elemento HTML y patrón ARIA** (`references/accesibilidad.md`): nativo cuando sirve; si no, el patrón de la APG.
- **Tokens** de cada parte y estado (de las tablas de la ficha).
- **Lector de pantalla** (`references/pruebas-lector.md`), en otra tabla:

  | Situación | Debe oírse (rol, nombre, estado) | Aserción | Manual con NVDA |
  |---|---|---|---|
  | `Tab` llega; cada tecla que cambia el estado; avisos dinámicos; lo que no debe oírse (iconos decorativos, el fondo de un modal) | frase esperada, con el formato `rol, nombre, estado` | `esperarFoco`, `esperarAviso` o `esperarLectura` | lo que queda para probar a mano |

  La tabla sale de los roles, estados y propiedades del patrón APG elegido (su fila en `references/pruebas-lector.md`) y de la «Guía de accesibilidad» de la ficha. Incluir las regiones en vivo con su prioridad (`polite` o `assertive`) y marcar lo que la simulación no cubre.
- **Stories** previstas (`references/stories.md`).
- Decisiones abiertas (p. ej. en Select: `<select>` nativo con estilo o lista dibujada).

No se escribe código hasta que July apruebe.

### 3 · Implementar

- Componente en `src/components/index.tsx`, junto a los demás; reutilizar los existentes antes de crear piezas nuevas.
- Estilos en `components.css` con la convención `ds-<comp>`, estados con `:is(:hover, [data-state='Hovered'])` para poder forzarlos en la documentación (`data-state`, solo para documentar).
- Solo `var(--…)`. Iconos con `Icon` (`src/assets/icons/`).

### 4 · Stories y documentación

Con `/write-stories` (ejecuta `npx storybook skills write-stories` antes) y `references/stories.md`: una story por variante y estado de la ficha, y la documentación con `a11y()` y `States`.

Las pruebas de interacción siguen `references/pruebas-apg.md`: todas las filas de la tabla del patrón, un `step()` por comportamiento. Si la componente no cumple alguna, parar y consultar.

**Lector de pantalla.** Con la tabla aprobada en la fase 2, cada `step()` donde cambia el foco o el estado termina con su `esperarFoco`, `esperarAviso` o `esperarLectura` (`src/components/pruebas.ts`), según las buenas prácticas de `references/pruebas-lector.md`: fijar rol, nombre y estado (con expresión regular si la frase lleva relleno de la librería), no la lectura entera. La frase real se lee en el panel *Lector de pantalla* de la story. Si la frase no lleva el nombre, el estado o el error que pide el patrón, es un fallo de la componente: parar y consultar, no ajustar la prueba.

### 5 · Verificar

1. Con la edición terminada, lanzar el subagente `verificador` (`.claude/agents/`) indicándole solo el alcance (`--changed`): corre `npm run check`, las pruebas de stories (incluye el addon de a11y), tipos y build, y devuelve un resumen. No editar mientras corre. Si hay fallos, corregir y volver a llamarlo. Si la herramienta en uso no tiene subagentes o no encuentra `verificador`, ejecutar aquí `npm run check`, `npx storybook tools test run --changed` y `npm run build`.
2. Repasar la tabla de `references/pruebas-apg.md`: cada fila tiene su paso o está anotada como prueba manual. Esto no se delega.
3. **Lector de pantalla.** Abrir cada story en el panel *Lector de pantalla* y revisar: ninguna frase dice «(sin frase…)»; el nombre sale de la etiqueta y no se repite; lo decorativo no aparece; los avisos llevan la prioridad prevista; el orden de lectura es el del diseño. Todas las filas de la tabla del plan tienen su aserción o están anotadas como manual.
4. Comparación visual: captura de la story (preview de Storybook, `.claude/launch.json` → `storybook`) junto a la ficha de Figma (`figma_capture_screenshot`). Corregir diferencias o consultarlas.

### 6 · Auditoría independiente

Quien construye no decide que cumple. Cuando la fase 5 está en verde:

1. Encender Storybook (`.claude/launch.json` → `storybook`, puerto 6006).
2. Lanzar el subagente `auditor-accesibilidad` (`.claude/agents/`) como **agente nuevo, nunca `fork`**. El mensaje lleva **solo** el nombre de la componente, sus archivos y sus stories: ni resumen de lo hecho, ni decisiones, ni resultados de las pruebas, ni qué se espera que encuentre.
3. Mostrar a July el informe **tal cual**, sin quitar ni suavizar hallazgos. July decide qué se corrige. El auditor no corrige nada.
4. Si se corrige algo, repetir la fase 5 y auditar otra vez con **otro agente nuevo**, sin pasarle el informe anterior.

La componente no se da por terminada con hallazgos bloqueantes abiertos. Si la herramienta en uso no tiene subagentes o no encuentra `auditor-accesibilidad`, decirle a July que la auditoría queda pendiente; no la hace el propio constructor.

### 7 · Cerrar

- `memory.md`: lo hecho, decisiones y avisos (`a11y: todo` si queda alguno, con motivo), y la prueba manual con NVDA como **pendiente** de la componente (lo que no cubre la simulación, según `references/pruebas-lector.md`).
- Inventario solo si cambió algo de Figma.
- Avisar a July: «Usa la skill /ui-review para ver los componentes cambiados en Storybook».

## Scripts

| Script | Dónde se ejecuta | Qué hace |
|---|---|---|
| `scripts/leer-tokens.js` | `figma_execute` (solo lectura) | `MODO = 'huella'`: una huella por grupo (~1 KB). `MODO = 'completo'`: variables y estilos en el formato de `figma-tokens.json` (con `SOLO`, solo los grupos que difieren), con avisos (modos, alias externos, nombres repetidos) |
| `scripts/comparar-tokens.mjs` | Node, en la raíz del proyecto | Con una huella: dice si algo difiere y dónde. Con una lectura completa: diferencia con `figma-tokens.json`; con `--escribir` añade solo lo nuevo |
