# Mapeo de Figma a código

## Propiedades

| En Figma | En React |
|---|---|
| `TEXT` (`Text`, `Label`, `Helper`) | prop de texto con el mismo nombre en minúscula (`label`, `helperText`) o `children` si es el contenido principal |
| `BOOLEAN` de icono (`Leading icon`) | prop opcional con el nombre del icono (`leadingIcon?: string`): sin valor, sin icono |
| `BOOLEAN` de otra cosa (`Show Required`) | prop booleana (`required`) |
| `VARIANT` de tipo (`Type`, `Mode`, variante de botón) | prop de unión (`variant: 'primary' \| 'secondary'`, `mode: 'Light' \| 'Dark'`) con los valores de Figma |
| `VARIANT` `State` | **no es prop**: cada estado sale de la interacción real o de un atributo (tabla siguiente) |
| Instancia expuesta (`Campo` en Select) | reutilizar el componente que ya existe en código (`TextField`), no copiarlo |

Si el control no es un `<input>` (p. ej. el `role="combobox"` de `Select`), **no** reutilices la clase `ds-field__input`: sus reglas usan `:placeholder-shown`, que en un `div` siempre cuenta como «con valor» y hace flotar la etiqueta. Usa una clase propia y marca el valor con `data-filled`.

Las props nativas del elemento (`disabled`, `name`, `id`, `onChange`) se pasan con `...rest`, como en `Button` y `TextField`.

## Estados

| Estado de Figma | CSS | Origen |
|---|---|---|
| Enabled | base | — |
| Hovered | `:is(:hover, [data-state='Hovered'])` | ratón |
| Pressed | `:is(:active, [data-state='Pressed'])` | ratón / `Enter`, `Espacio` |
| Focused | `.ds:is(:focus-visible, [data-state='Focused'])` | teclado (foco global ya definido en `components.css`) |
| Disabled | `:disabled` / `[aria-disabled='true']` | prop `disabled` |
| Filled | `:not(:placeholder-shown)` o clase según valor | valor elegido |
| Error | `[aria-invalid='true']` | prop `errorText` |
| Read-only | `:read-only` / `[aria-readonly='true']` | prop `readOnly` |
| Open / Selected / Visited | `[aria-expanded='true']`, `[aria-selected='true']`, `:visited` | estado ARIA real |

`data-state` solo se usa para forzar un estado en la documentación (`VisualState` en `index.tsx`).

## Tokens

- Variable de Figma → propiedad CSS con `cssName` (`src/tokens/names.js`): `TextFields/border/hover` → `var(--textfields-border-hover)`. Confirmar el nombre exacto en `tokens.css`.
- Estilo de texto → clase con `textClass` (`Paragraphs/P - 18` → la clase que devuelve `textClass`).
- Estilo de efecto → `var(--<nombre>)` (sombra completa).
- Usar la variable de componente (`Select/list/surface`), no la primitiva a la que apunta: así un cambio en Figma se propaga.
- Si la ficha usa un valor sin variable, **no inventar** una: consultar a July o usar la variable más cercana que ya use la ficha y anotarlo.

## Formatos especiales

- **Estilos de efecto con varias sombras** (`Shadow List`): `leer-tokens.js` los da como `{ name, layers: [...] }` y `scripts/build-tokens.mjs` une las capas con coma (`--shadow-list: 0px 4px 8px #00000040, 0px 1px 3px #00000040`). Admitido desde el 9 de diciembre de 2026.
- **Variables con varios modos**: hoy cada colección tiene uno (`Mode 1`). Si aparece otro, parar y consultar.
- **Alias a bibliotecas externas**: `leer-tokens.js` lo avisa; consultar.
