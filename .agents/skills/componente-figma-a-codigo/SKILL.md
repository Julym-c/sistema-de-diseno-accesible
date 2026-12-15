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

### 5 · Verificar

1. `npx storybook tools test run --changed` (incluye el addon de a11y). Repasar la tabla de `references/pruebas-apg.md`: cada fila tiene su paso o está anotada como prueba manual.
2. `npm run tokens -- --check`, `npm run build` y tipos.
3. Comparación visual: captura de la story (preview de Storybook, `.claude/launch.json` → `storybook`) junto a la ficha de Figma (`figma_capture_screenshot`). Corregir diferencias o consultarlas.

### 6 · Cerrar

- `memory.md`: lo hecho, decisiones y avisos (`a11y: todo` si queda alguno, con motivo).
- Inventario solo si cambió algo de Figma.
- Avisar a July: «Usa la skill /ui-review para ver los componentes cambiados en Storybook».

## Scripts

| Script | Dónde se ejecuta | Qué hace |
|---|---|---|
| `scripts/leer-tokens.js` | `figma_execute` (solo lectura) | `MODO = 'huella'`: una huella por grupo (~1 KB). `MODO = 'completo'`: variables y estilos en el formato de `figma-tokens.json` (con `SOLO`, solo los grupos que difieren), con avisos (modos, alias externos, nombres repetidos) |
| `scripts/comparar-tokens.mjs` | Node, en la raíz del proyecto | Con una huella: dice si algo difiere y dónde. Con una lectura completa: diferencia con `figma-tokens.json`; con `--escribir` añade solo lo nuevo |
