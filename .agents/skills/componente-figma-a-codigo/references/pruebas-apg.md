# Pruebas de interacción según la APG

Cada componente interactiva tiene pruebas `play` que recorren su patrón de la [WAI-ARIA Authoring Practices Guide](https://www.w3.org/WAI/ARIA/apg/patterns/). Se ven en el panel *Interactions* de Storybook. Vale para componentes nuevas y para cambios en las que ya existen.

## Cómo se escriben

- **Ninguna story queda sin `play` con `step()`**, tampoco las de variantes y estados: ahí se prueba lo que se puede usar (`Tab` recorre lo habilitado, activar, lo deshabilitado no responde). Pruebas compartidas en `src/components/pruebas.ts` (`probarBoton`, `recorrerConTab`).
- Un `step()` por comportamiento, con el nombre en español que diga la tecla y el resultado. El panel se lee como la lista de lo que cumple la componente.
- Cada paso termina comprobando algo con `expect`: foco, `aria-*`, texto visible o llamada a un `fn()`.
- Se llega a la componente con `userEvent.tab()`, como una persona con teclado, no con `element.focus()`.
- Las pruebas largas van en una story propia `Teclado · …`, para no ensuciar las de variantes y estados.
- **Lector de pantalla (simulado):** el panel *Lector de pantalla* de Storybook (`.storybook/lector/`) apunta solo, en toda story, lo que se oiría: la frase de cada elemento al recibir el foco, los avisos de regiones en vivo y la lectura de arriba abajo. Para fijar lo que importa usa `esperarFoco`, `esperarAviso` y `esperarLectura` de `src/components/pruebas.ts`, dentro del `step()` donde ocurre. Es una simulación: no sustituye a NVDA, JAWS ni VoiceOver. Qué debe oírse en cada patrón y las buenas prácticas: `references/pruebas-lector.md`.

```tsx
export const Teclado = meta.story({
  name: 'Teclado · patrón Tabs',
  play: async ({ canvas, userEvent, step }) => {
    const tab = (name: string) => canvas.getByRole('tab', { name });
    await step('Tab entra a la pestaña activa', async () => {
      await userEvent.tab();
      await expect(tab('Asignación de cita')).toHaveFocus();
    });
    await step('Flecha derecha pasa a la siguiente y la activa', async () => {
      await userEvent.keyboard('{ArrowRight}');
      await expect(tab('Cancelación')).toHaveAttribute('aria-selected', 'true');
    });
  },
});
```

## Lo que la prueba no puede comprobar

`userEvent` simula los eventos desde JavaScript, así que no dispara lo que el navegador hace por sí solo. En un `<dialog>` modal: cerrar con `Escape` y retener el foco con `Tab` / `Shift+Tab`. Si `Escape` lo maneja el código (como el calendario desplegable), sí se prueba. No se escribe una prueba que lo aparente: se anota en un comentario de la story, en la documentación y en `memory.md` como **prueba manual**.

## Si la componente no cumple

No se cambia la componente ni se escribe la prueba para que pase igual: **parar y consultar** a July, diciendo qué pide la APG, qué hace la componente y si es obligatorio u opcional. Las diferencias ya conocidas están al final.

## Qué probar en cada patrón

«Opcional» = la APG no lo exige; se prueba si la componente lo implementa.

### Button · `Button`, `IconButton`, `ButtonLink`

https://www.w3.org/WAI/ARIA/apg/patterns/button/

| Comportamiento | Comprobar |
|---|---|
| `Tab` llega al botón | `toHaveFocus()` |
| `Enter` activa | `fn()` llamado |
| `Espacio` activa | `fn()` llamado otra vez |
| Nombre accesible (también si solo tiene icono) | `getByRole('button', { name })` |
| No disponible | `toBeDisabled()` o `aria-disabled="true"` |

### Link · `Link`, `LinkMenu`

https://www.w3.org/WAI/ARIA/apg/patterns/link/

| Comportamiento | Comprobar |
|---|---|
| `Tab` llega al enlace | `toHaveFocus()` |
| `Enter` activa | `onClick: fn()` llamado (con `preventDefault` para no salir de la story) |
| Es un enlace con destino | `getByRole('link', { name })` y `href` |

Un enlace no tiene estado deshabilitado (HTML no lo contempla): sin destino, no se muestra o va como texto.

### Checkbox · `Checkbox`

https://www.w3.org/WAI/ARIA/apg/patterns/checkbox/

| Comportamiento | Comprobar |
|---|---|
| `Tab` llega a la casilla | `toHaveFocus()` |
| `Espacio` marca y desmarca | `toBeChecked()` / `not.toBeChecked()` |
| Nombre desde la etiqueta visible | `getByRole('checkbox', { name })` |
| Casilla mixta (`indeterminate`) | `toBePartiallyChecked()`; `Espacio` la marca y deja de ser parcial |
| Deshabilitada | `toBeDisabled()` y `Tab` salta a la siguiente casilla enfocable (no basta `not.toHaveFocus()` sobre otra casilla) |
| Foco visible real | tras `Tab`, `getComputedStyle(...).outlineWidth` es `2px` (los estados forzados con `data-state` no lo prueban) |

### Tabs · `Tabs` (activación automática), `AppointmentCalendar` (manual)

https://www.w3.org/WAI/ARIA/apg/patterns/tabs/

| Comportamiento | Comprobar |
|---|---|
| `Tab` entra por la pestaña activa | `toHaveFocus()` |
| `→` / `←` pasan a la siguiente / anterior | foco; en automática, `aria-selected="true"` |
| Del último al primero y al revés (da la vuelta) | foco |
| Manual: mover no selecciona; `Enter` o `Espacio` sí | `aria-selected` antes y después |
| `Inicio` / `Fin` (opcional) | foco en la primera / última |
| Deshabilitadas se omiten (decisión del proyecto) | el foco salta por encima |
| `Tab` sale del grupo hacia el panel | foco en el panel o en su primer control |
| Relaciones | `tablist` con nombre, `aria-controls`, panel con `aria-labelledby` |

### Dialog (Modal) · `Modal`

https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/

| Comportamiento | Comprobar |
|---|---|
| Al abrir, el foco entra al diálogo y queda en el botón principal (regla del proyecto) | `toHaveFocus()` en el botón principal |
| Acción destructiva (`destructive`): el foco queda en la menos destructiva, «Cancelar»; `Enter` no ejecuta la acción | `toHaveFocus()` en «Cancelar»; `onPrimary` sin llamar |
| La story arranca cerrada, con un botón que abre | el diálogo no existe antes del clic |
| Al cerrar, el foco vuelve a quien lo abrió | `toHaveFocus()` en el botón |
| Nombre desde el título visible | `toHaveAccessibleName()` |
| Botón visible para cerrar | `getByRole('button', { name: 'Cerrar' })` |
| `Escape` cierra | **manual** (`<dialog>` nativo) |
| `Tab` y `Shift+Tab` no salen del diálogo | **manual** (`<dialog>` nativo) |

### Listbox · `ListBox`

https://www.w3.org/WAI/ARIA/apg/patterns/listbox/

| Comportamiento | Comprobar |
|---|---|
| `Tab` entra por la opción elegida, o la primera | `toHaveFocus()` |
| `↓` / `↑` mueven el foco (la APG no dice si dan la vuelta) | `toHaveFocus()` |
| `Inicio` / `Fin` (opcional; muy recomendado con más de 5) | `toHaveFocus()` |
| `Espacio` o `Enter` eligen | `aria-selected="true"` solo en una |
| Escribir letras va a la opción (recomendado) | `toHaveFocus()` |
| Nombre de la lista | `getByRole('listbox', { name })` |

### Combobox de solo selección · `Select`

https://www.w3.org/WAI/ARIA/apg/patterns/combobox/examples/combobox-select-only/

El foco del DOM se queda en el campo; la opción activa es `aria-activedescendant`.

| Lista | Teclas | Resultado |
|---|---|---|
| Cerrada | `↓`, `Alt+↓`, `Enter`, `Espacio` | Abre sin cambiar el valor |
| Cerrada | `↑`, `Inicio` / `Fin` | Abre en la primera / última |
| Cerrada o abierta | letras | Va a la opción que empieza así; repetir una letra recorre |
| Abierta | `↓` / `↑` | Siguiente / anterior, **sin** dar la vuelta |
| Abierta | `Inicio` / `Fin`, `RePág` / `AvPág` | Primera / última, salta 10 |
| Abierta | `Enter`, `Espacio`, `Alt+↑` | Elige, cierra, foco en el campo |
| Abierta | `Escape` | Cierra sin cambiar el valor |
| Abierta | `Tab` | Elige, cierra y pasa al siguiente |

### Date Picker Dialog · `DateField`, `Calendar`

https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/examples/datepicker-dialog/

| Comportamiento | Comprobar |
|---|---|
| `Enter` o `Espacio` en el botón abren; foco en la fecha elegida u hoy | `toHaveFocus()` en el día |
| `←` `→` día, `↑` `↓` semana | foco |
| `Inicio` / `Fin`: principio y fin de la semana | foco |
| `RePág` / `AvPág`: mes; con `Shift`, año | título del mes y foco |
| `Enter` o `Espacio` eligen, cierran y devuelven el foco | valor del campo, foco en el botón |
| El botón dice la fecha elegida | nombre «Cambiar fecha, …» |
| Solo un día en el orden de `Tab` | un único `tabindex="0"` en la cuadrícula |
| `Escape` cierra y devuelve el foco | foco en el botón |
| Clic fuera o salir con `Tab` cierra (desplegable) | `aria-expanded="false"` |

## Diferencias conocidas con la APG

Mientras July no decida, no se «arreglan»:

- `AppointmentCalendar`: las flechas sobre los días dan la vuelta (decidido por July el 22 de diciembre de 2026); entre las tarjetas no, y `↓` solo baja desde la fecha seleccionada.
- `ListBox`: no busca al escribir letras (recomendado, no obligatorio).
- `Select`: `aria-selected` marca la opción elegida; en el ejemplo de la APG acompaña a la opción activa.
- `DateField`: el calendario es un desplegable no modal, como en Figma (`2384:6308`, decidido por July); el ejemplo de la APG es modal y retiene el foco.
- `Calendar`: usa una lista de meses en vez de los botones de año anterior y siguiente, y no tiene botones «Aceptar» y «Cancelar» (el ejemplo de la APG sí).
