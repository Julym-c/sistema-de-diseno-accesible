# Guía de Accesibilidad de la ficha

Cada ficha lleva una tabla `Área | Requisito | WCAG` y un bloque `Doc largo` de pautas numeradas. Se escribe en español, con criterios WCAG 2.2 citados como en las fichas existentes («2.1.1 – Teclado (A)», «4.1.2 Name, Role, Value (A)»).

## Filas base (todas las componentes interactivas)

Tomadas de la ficha de Buttons; adapta el requisito a la componente.

| Área | Requisito (qué escribir) | WCAG |
|---|---|---|
| Navegación por teclado | Qué teclas la activan o la recorren (Enter, Space, flechas, Home/End, Escape) y que el foco sea visible y no quede oculto. | 2.1.1 Teclado (A) · 2.1.2 Sin trampas de teclado (A) |
| Lector de pantalla | Rol, nombre y estado que comunica. Elemento HTML nativo recomendado y qué evitar (`div` con `role`, enlaces que ejecutan acciones…). | 4.1.2 Name, Role, Value (A) |
| Nombre accesible | De dónde sale (texto visible, `<label>`, `aria-label`) y que coincida con la etiqueta visible. | 4.1.2 (A) · 2.5.3 Label in Name (A) |
| Orden de lectura | Secuencia lógica de navegación y lectura. | 1.3.2 Meaningful Sequence (A) · 2.4.3 Focus Order (A) |
| Área interactiva | Tamaño mínimo y cómo se calcula (área base + indicador de foco + área adicional). | 2.5.8 Target Size (Minimum) (AA) |
| Foco visible | Usa el indicador de foco global (`color-focus`, `stroke-focus` 2px, `focus-radius` 4, separación 4px). | 2.4.7 Focus Visible (AA) · 2.4.11 Focus Not Obscured (Minimum) (AA) |
| Contraste | Ratios de texto y de elementos no textuales en todos los estados (incluido `Disabled` si transmite información). | 1.4.3 (AA) · 1.4.11 (AA) |
| Iconos decorativos | `aria-hidden="true"`, SVG con `focusable="false"`; excepción: si el icono es el único contenido, necesita nombre accesible. | 1.1.1 Non-text Content (A) |

## Filas según el tipo de componente

| Tipo | Filas extra |
|---|---|
| Campo de formulario (Text fields, Select, Combobox, Checkbox) | Etiqueta visible y asociada (3.3.2 Labels or Instructions); obligatorio comunicado sin depender solo del asterisco; error identificado en texto y asociado con `aria-describedby` (3.3.1 Error Identification, 3.3.3 Error Suggestion); `aria-invalid`; `autocomplete` (1.3.5 Identify Input Purpose); no solo color (1.4.1). |
| Navegación (Link, Link menu, Tabs) | Diferencia enlace / botón; subrayado según contexto (decisión del proyecto: cabecera, menú y migas sin subrayado, contenido con `Enabled-underline`); `aria-current`; estado seleccionado no solo por color (1.4.1). |
| Patrón ARIA compuesto (Tabs, Listbox, Combobox, Calendario) | Patrón APG que sigue, roving tabindex, activación manual o automática, `aria-selected`/`aria-expanded`/`aria-controls`, anuncio de cambios con `role="status"` (4.1.3 Status Messages). |
| Superpuesto (Modal, Dropdown) | Foco atrapado dentro y devuelto al cerrar, Escape cierra, `aria-modal`, título asociado (`aria-labelledby`). |
| Contenido dinámico | Mensajes de carga, error y vacío anunciados (4.1.3); sin límites de tiempo (2.2.1). |

## Doc largo

Pautas numeradas `01.`–`05.` (o más), en prosa, una idea por pauta. Las de Buttons cubren:

1. Indicador de foco visible y su construcción.
2. Semántica: comunicar correctamente la función a las tecnologías de apoyo.
3. Nombre accesible que identifique propósito y función.
4. Iconos que acompañan al texto: decorativos y ocultos.
5. Uso sin ratón: todo operable con teclado.

Para una componente nueva, escribe pautas equivalentes centradas en sus riesgos reales (p. ej. en un `Select`: apertura con teclado, anuncio de la opción activa, error asociado).

## Validaciones (solo componentes complejos)

Lista de comprobaciones que se pueden marcar al probar, una frase por comportamiento. Ejemplo del Calendario de citas: «Es posible ingresar al componente utilizando únicamente Tab.», «Las pestañas se recorren mediante las flechas izquierda y derecha.», «Mover el foco no modifica los horarios disponibles.».

## Decisiones del proyecto que hay que respetar

- Foco según variables: **2px** y `color-focus` (`Brand/Blue SURA/800`, 8.25:1 sobre blanco). Algún texto antiguo de Figma dice 1px / 14.74:1: mandan las variables.
- No forzar subrayado en enlaces de navegación; sí en enlaces dentro del contenido.
- Lo que no cumpla contraste se documenta como aviso y se consulta con July; no se cambia el color por cuenta propia.
