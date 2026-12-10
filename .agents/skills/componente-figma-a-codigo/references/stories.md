# Stories y documentación

Antes de escribir: `npx storybook skills write-stories` (reglas de esta versión de Storybook y del proyecto). Esto completa esas reglas con las convenciones del proyecto.

## Archivo

- Si la componente encaja en una categoría existente, va en su archivo (`Select` → `Seleccion.stories.tsx` o archivo propio en `Componentes/Formularios/…`). Si es una familia nueva, archivo nuevo `src/components/<Nombre>.stories.tsx`.
- Formato CSF Next del proyecto: `preview.meta({...})` y `meta.story({...})`, `tags: ['autodocs']`.
- `title`: `Componentes/<Categoría>/<Nombre como en Figma>`.

## Qué stories lleva

1. **Por defecto**: la componente con `args` reales del proyecto (contenido de la ficha, p. ej. «Tipo de documento»), con controles.
2. **Una por variante** de Figma (`Type`, `Mode`, `Open`…), con el nombre de Figma en `name`.
3. **Estados**: una story con `States` (`docs.tsx`) que muestra todos los estados de la ficha en fila, forzados con `data-state` o con su atributo real (`disabled`, `aria-invalid`). Los nombres de estado, iguales a Figma.
4. **Interacción** con `play`: todos los comportamientos del patrón APG de la componente (`pruebas-apg.md`), cada uno en un `step()`, comprobando foco, rol, `aria-*` y valor con `expect`.
5. **Uso real**: la componente dentro de su contexto del proyecto (formulario de cita, modal de filtro), si aporta.

Todas llevan `play` con `step()`, para que el panel *Interactions* nunca salga vacío.

No duplicar stories que solo cambian un texto.

## Documentación (autodocs)

`parameters: a11y({ figma, uso, teclado, lector, wcag, extra })`:

- `figma`: id del nodo de la sección (`2376-7933`), para el enlace «Ver en Figma».
- `uso`: propósito y cuándo usar cada versión (tabla «Cuándo usar» de la ficha); qué no hacer.
- `teclado` y `lector`: de la guía de accesibilidad de la ficha, ajustados a lo implementado.
- `wcag`: criterios de la ficha, con nivel.
- `extra`: anatomía, tokens por estado (tabla) y decisiones (p. ej. nativo frente a lista dibujada).

Mantener el mismo tono y orden que las páginas existentes (`Acciones`, `TextField`, `Seleccion`).

## Avisos de a11y

Las stories deben pasar el addon de a11y. Una excepción conocida solo con `parameters: { a11y: { test: 'todo' } }`, comentario con el motivo y nota en `memory.md`.
