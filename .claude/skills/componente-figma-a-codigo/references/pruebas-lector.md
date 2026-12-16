# Pruebas de lector de pantalla

Cada componente interactiva se prueba también con el **lector de pantalla simulado** de Storybook (panel *Lector de pantalla*, `.storybook/lector/`, `@guidepup/virtual-screen-reader`). Comprueba lo que una persona oiría: lo que la APG llama roles, estados y propiedades, y lo que WCAG 2.2 pide en 1.3.1, 2.4.3, 3.3.1, 4.1.2 y 4.1.3.

Es una **simulación**: construye el árbol de accesibilidad del DOM y lo lee con un cursor virtual. No sustituye a NVDA, JAWS ni VoiceOver (cada uno anuncia a su manera y con su verbosidad). Por eso hay un nivel manual al final.

Las frases de las tablas dicen **qué debe haber** (rol, nombre, estado); las exactas se leen en el panel de la story, porque cambian con la verbosidad de la librería.

## Cómo funciona

- El panel funciona solo en toda story con `play`: apunta la frase de cada elemento que recibe el foco, los avisos de regiones en vivo (`role="status"`, `role="alert"`, `aria-live`) y la lectura de arriba abajo del estado final. Con un `<dialog>` modal abierto lee solo el diálogo.
- Las aserciones están en `src/components/pruebas.ts`:

| Función | Falla si… | Úsala para |
|---|---|---|
| `esperarFoco(frase)` | la frase del último elemento enfocado es distinta | rol + nombre + estado de cada control al llegar con `Tab` o tras cambiar de estado |
| `esperarAviso(texto, prioridad?)` | no surgió ese aviso de región en vivo **en el paso actual** | mensajes dinámicos: errores, «actualizando…», resultados, contadores |
| `esperarLectura(frase)` | la lectura de arriba abajo no contiene la frase | orden y contenido que se lee sin foco: ayuda, descripciones, listas |

- Se llaman **dentro del `step()`** donde ocurre el comportamiento, después del `expect` del DOM. `parameters.lectorPantalla: false` apaga el panel en una story (solo con motivo anotado).
- La frase tiene la forma `rol, nombre, estado…`, en inglés (la dicen así la librería y la ARIA): `button, Agregar`, `checkbox, Acepto, not checked`, `textbox, abc, Ingresa solo números, invalid, required`.

## Buenas prácticas

1. **Prueba el contrato, no la verbosidad.** Fija rol, nombre y estado; no las palabras de relleno de la librería (`1 control`, `position 2, set size 7`, `orientated horizontally`) porque cambian de un lector a otro. Con eso, usa una expresión regular: `esperarFoco(/^tab, Cancelación, selected/)`.
2. **Un `esperarFoco` por cada llegada con foco que importa**: al entrar con `Tab`, tras cada tecla que mueve o cambia de estado (`↓` en una lista, `Espacio` en una casilla). No uno por cada `expect`.
3. **El nombre sale de la etiqueta visible** (`<label>`, `aria-labelledby`, el texto del botón), nunca solo del `placeholder`. Si la frase no lleva el nombre, es un fallo de la componente, no de la prueba.
4. **Lo decorativo no se oye.** Iconos con `aria-hidden="true"`: `esperarLectura` no debe encontrarlos (`expect` de que ninguna frase contiene el nombre del icono). Un nombre repetido dos veces seguidas (icono + texto) también es un fallo.
5. **Los cambios dinámicos se anuncian sin mover el foco.** Con `esperarAviso`: `role="status"` / `aria-live="polite"` para información; `role="alert"` / `assertive` solo para errores que interrumpen. Lo que ya está al cargar no se anuncia: solo el cambio (WCAG 4.1.3). Comprueba también la prioridad.
6. **El orden de lectura es el del DOM** (1.3.2, 2.4.3). Si el orden visual difiere del orden de lectura, es un fallo.
7. **Errores:** el error va en `aria-describedby` y el campo en `aria-invalid="true"`; la frase del campo lo incluye (`…, invalid`). Si el error aparece al enviar o al salir del campo, además se anuncia con un aviso (3.3.1).
8. **Un estado, una frase.** Deshabilitado (`disabled`), seleccionado (`selected`), marcado (`checked`), expandido (`expanded`), obligatorio (`required`): el estado debe estar en la frase; si solo cambia el color, no lo oye nadie (1.4.1).
9. **Que la story diga qué se prueba.** El nombre del `step()` es una frase en español: «El lector anuncia la casilla como no marcada».
10. **No escribas la prueba para que pase.** Si la frase real no es la que pide el patrón, parar y consultar a July (misma regla que en `pruebas-apg.md`).

## Qué debe oírse en cada patrón

Las filas salen de los roles, estados y propiedades de cada patrón de la APG. «Aviso» = `esperarAviso`; «Foco» = `esperarFoco`; «Lectura» = `esperarLectura`.

### Button · https://www.w3.org/WAI/ARIA/apg/patterns/button/

| Situación | Debe oírse | Con |
|---|---|---|
| `Tab` llega al botón | `button, <nombre>` | Foco |
| Solo con icono | el nombre accesible, no el nombre del icono | Foco |
| Botón de alternar (`aria-pressed`) | `toggle button, <nombre>, pressed` / `not pressed` | Foco |
| Botón que despliega (`aria-expanded`) | `…, expanded` / `collapsed` (`has popup` si lo tiene) | Foco |
| Deshabilitado | `button, <nombre>, disabled` (no recibe el foco: se lee con `esperarLectura`) | Lectura |

### Link · https://www.w3.org/WAI/ARIA/apg/patterns/link/

| Situación | Debe oírse | Con |
|---|---|---|
| `Tab` llega al enlace | `link, <nombre>` | Foco |
| Es un botón con aspecto de enlace (`Card agenda`) | `button, <nombre>` (+ `has popup dialog` si abre un diálogo) | Foco |

### Text field (sin patrón APG; `<input>` + `<label>`)

| Situación | Debe oírse | Con |
|---|---|---|
| `Tab` llega al campo | `textbox, <valor>, <ayuda>, required` | Foco |
| Con error | `…, invalid` y el texto del error como descripción | Foco |
| Error que aparece al salir del campo o al enviar | el texto del error, en región `role="alert"` | Aviso (`assertive`) |
| Solo lectura | `…, read only` | Foco |

### Checkbox · https://www.w3.org/WAI/ARIA/apg/patterns/checkbox/

| Situación | Debe oírse | Con |
|---|---|---|
| `Tab` llega | `checkbox, <etiqueta>, not checked` | Foco |
| `Espacio` marca | `checkbox, <etiqueta>, checked` | Foco |
| Casilla sola (`hideLabel`) | la etiqueta como nombre, aunque no se vea | Foco |
| Deshabilitada | `…, disabled` | Lectura |

### Tabs · https://www.w3.org/WAI/ARIA/apg/patterns/tabs/

| Situación | Debe oírse | Con |
|---|---|---|
| `Tab` entra | `tab, <nombre>, selected` (la activa) | Foco |
| `→` / `←` | `tab, <nombre>, selected` (automática) o `not selected` (manual) | Foco |
| El grupo | `tablist, <nombre del grupo>` | Lectura |
| El panel | `tabpanel, <nombre de la pestaña>` | Lectura |
| Deshabilitada | `…, disabled` | Lectura |
| Cambio de contenido sin mover el foco (calendario de citas: «Actualizando los horarios del …») | el aviso, `polite` | Aviso |

### Dialog (Modal) · https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/

| Situación | Debe oírse | Con |
|---|---|---|
| Se abre | `dialog, <título>, <descripción>` y el foco en el botón principal (o «Cancelar» si `destructive`) | Lectura + Foco |
| Contenido tras abrir | solo el del diálogo: el fondo no se lee (el lector virtual lo omite con un modal abierto) | Lectura |
| Icono de estado (`Type=Yes` / `No`) | decorativo: no se oye | Lectura |
| Se cierra | el foco vuelve a quien lo abrió: `button, <nombre>` | Foco |

### Listbox · https://www.w3.org/WAI/ARIA/apg/patterns/listbox/

| Situación | Debe oírse | Con |
|---|---|---|
| El grupo | `listbox, <nombre>` | Lectura |
| `↓` / `↑` | `option, <nombre>, not selected` (o `selected`) | Foco |
| `Espacio` / `Enter` eligen | `option, <nombre>, selected` | Foco |
| Opción deshabilitada | `…, disabled` | Lectura |

### Combobox de solo selección · `Select` · https://www.w3.org/WAI/ARIA/apg/patterns/combobox/examples/combobox-select-only/

El foco queda en el campo; la opción activa va en `aria-activedescendant`.

| Situación | Debe oírse | Con |
|---|---|---|
| `Tab` llega, cerrada | `combobox, <nombre>, has popup listbox, not expanded` | Foco |
| Abierta | `…, expanded, active descendant <opción>` | Foco |
| La lista | `listbox, <nombre>` y `option, …` (con `selected` en la elegida) | Lectura |
| Elige y cierra | `…, not expanded` con el valor elegido como contenido | Foco |
| Obligatorio / error | `…, required` / `…, invalid` | Foco |

### Date Picker Dialog · `DateField`, `Calendar` · https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/examples/datepicker-dialog/

| Situación | Debe oírse | Con |
|---|---|---|
| El botón | `button, Cambiar fecha, <fecha>` (o «Elegir fecha» sin valor) | Foco |
| Día enfocado | `gridcell, <día completo>, selected` si es el elegido | Foco |
| Cambio de mes (`RePág` / `AvPág`) | el título del mes, en `aria-live="polite"` | Aviso |
| Fecha no válida o no disponible | el error asociado al campo | Foco / Aviso |

## Lo que la simulación no cubre (prueba manual)

Anotar en `memory.md` como **pendiente de prueba manual** hasta que July la haga. Mínimo recomendado por componente, con NVDA en Windows (Firefox y Chrome); VoiceOver y TalkBack si el componente se usa en móvil:

1. Navegar con `Tab` y con las flechas de lectura: ¿cada control dice rol, nombre y estado?
2. Operar con el teclado: ¿cada cambio se anuncia (selección, error, carga)?
3. Modales: ¿al abrir se oye el título y qué hay? ¿`Escape` cierra y el foco vuelve? (**manual**, `<dialog>` nativo)
4. Modo de exploración (flechas) y listas de elementos del lector (botones, encabezados, formularios): ¿los nombres son únicos y comprensibles?
5. Zoom 200 % y 400 %, y contraste forzado: ¿se sigue leyendo en el mismo orden?

## Recursos

- APG, patrones: https://www.w3.org/WAI/ARIA/apg/patterns/
- Nombre accesible (accname): https://www.w3.org/TR/accname-1.2/
- WCAG 2.2, 4.1.3 Mensajes de estado: https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html
- Lector virtual de Guidepup: https://github.com/guidepup/virtual-screen-reader
