# Accesibilidad al pasar a código

La ficha de Figma trae la «Guía de accesibilidad» (tabla Área | Requisito | WCAG y pautas `01.`–`05.`). Cada fila se convierte en código y, si se puede, en una prueba.

## Elegir elemento y patrón

1. **HTML nativo primero** si cumple la ficha: `<button>`, `<a href>`, `<input>`, `<select>`, `<input type="checkbox">`, `<dialog>`.
2. Si el diseño necesita algo que el nativo no permite, seguir el patrón de la **WAI-ARIA Authoring Practices Guide** (https://www.w3.org/WAI/ARIA/apg/patterns/). Leer la página del patrón (agente `web-fetch`), no de memoria, y aplicar su tabla de teclado y sus roles, estados y propiedades.

| Tipo de componente | Nativo | Patrón APG | En el proyecto |
|---|---|---|---|
| Botón | `<button>` | Button | `Button`, `IconButton` |
| Enlace | `<a href>` | Link | `Link`, `LinkMenu` |
| Campo de texto | `<input>` + `<label>` | — | `TextField` |
| Casilla | `<input type="checkbox">` | Checkbox | `Checkbox` |
| Pestañas | — | Tabs | `Tabs` |
| Modal | `<dialog>` | Dialog (Modal) | `Modal` |
| Lista de selección | — | Listbox | `ListBox` |
| Select | `<select>` | Combobox (select-only) | pendiente |
| Combobox con texto | — | Combobox | pendiente |
| Menú de acciones | — | Menu Button | pendiente |
| Calendario | — | Grid / Date Picker Dialog | `Calendar`, `AppointmentCalendar` |

## Caso Select: decisión de la fase 2

| | `<select>` nativo con estilo | Combobox de solo selección (APG) |
|---|---|---|
| Campo cerrado | igual a Figma con CSS (`appearance: none`, icono `Arrow down`) | igual a Figma |
| Lista abierta | la dibuja el navegador o el sistema: **no** se ve como Figma (sin `Shadow List`, sin check, sin barra propia) | igual a Figma (reutiliza `ListBox` y los tokens `Select/*`) |
| Teclado y lector | completo y probado por el navegador, también en móvil | hay que implementarlo: `Alt+↓`, flechas, `Home`/`End`, letras, `Enter`, `Escape`, `Tab`; `aria-expanded`, `aria-controls`, `aria-activedescendant` |
| Riesgo | bajo | medio: más código y más pruebas |

Presentar las dos y que July elija. Si se elige el nativo, documentar en la story que la lista abierta depende del sistema.

## Siempre

- Nombre accesible desde la etiqueta visible (`<label>` o `aria-labelledby`), nunca solo `placeholder`.
- Error y ayuda con `aria-describedby`; error con `aria-invalid="true"`; obligatorio con `required` (el asterisco es decorativo).
- Foco visible global (`color-focus`, `stroke-focus`); el foco no debe quedar tapado (2.4.11).
- Área de toque ≥ 24×24 (2.5.8).
- Iconos decorativos con `aria-hidden="true"`.
- Contraste: texto 4.5:1 y elementos no textuales 3:1 con los tokens reales; los casos conocidos que no llegan están en `memory.md` («Por decidir»).

## Pruebas

- Automáticas: addon de a11y en cada story; `play` para cada comportamiento del patrón APG (ver `pruebas-apg.md`); lector de pantalla simulado con `esperarFoco`, `esperarAviso` y `esperarLectura` (ver `pruebas-lector.md`).
- A mano, en cada componente nueva: solo teclado, zoom 200 % y 400 %, y lector de pantalla real (NVDA en Windows; la simulación no lo sustituye). Anotar el resultado en `memory.md`.
