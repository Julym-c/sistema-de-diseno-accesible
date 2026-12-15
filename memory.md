# Memoria del proyecto

Estado al 9 de diciembre de 2026. Las reglas permanentes están en `AGENTS.md`; aquí va lo hecho y lo pendiente. Se responde en español.

## Contexto
- Design System para el curso de diseño accesible (proyecto: solicitar cita con especialista en SURA).
- Figma: `56LUi2QUIC0NhGhR6J2ZuZ` (páginas `-> Brief` `0:1`, `Fundamentos` `2001:2`, `Librería` `2105:64`). No se modifica.
- Repositorio Git: `Julym-c/sistema-de-diseno-accesible` (GitHub).
- Node 22.16, React 19, Vite, TypeScript 6 (la 7 no sirve para Storybook), Storybook 11.

## Hecho
- Proyecto y Storybook creados (`npm run storybook`, puerto 6006; `.claude/launch.json`).
- Auditoría de Figma: `auditoria/inventario-design-system.md` (aprobada; incluye nota de cambios posteriores).
- Tokens: `src/tokens/figma-tokens.json` → `npm run tokens` genera `tokens.css`; `npm run tokens -- --check` valida. 333 variables, 12 estilos de texto.
- Colores en Storybook como en `Fundamentos`: tarjetas (`src/fundamentos/ColorTokens.tsx`) con nombre en Figma, valor, variable CSS, contraste y descripción de uso. Los textos se editan en `src/fundamentos/descripciones-color.ts` (un token semántico nuevo necesita el suyo; la prueba falla si falta).
- Tipografía, espaciado y sombras como fichas con descripción de uso (`src/fundamentos/descripciones-tokens.ts`).
- Sección `Fundamentos/Accesibilidad` (`Accesibilidad.stories.tsx`): contraste con comprobador, foco y teclado, lectores de pantalla y lista de verificación. Textos en `descripciones-accesibilidad.ts`; si cambia el teclado o ARIA de un componente, actualizar también ahí.
- Componentes: `src/components/index.tsx` y `components.css` (botones, enlaces, campo de texto, lista, casilla, pestañas, modal, tarjetas, flechas, día, calendario de citas).
- Stories: `src/components/*.stories.tsx` y `src/fundamentos/` (tokens, iconos y logo).
- Fuente FS Joey en `src/assets/fonts/` (fuera de Git).
- 27 iconos y logo en `src/assets/icons/` (`Sura-` para `Icons Sura`).
- Ejemplos por defecto de Storybook eliminados.
- Calendario de citas ajustado a Figma: activación manual, flechas de rango (bloques de 7), contador, `role="status"`, estados de actualización / error / sin disponibilidad, nombre «Agendar cita a las <hora> con <profesional>».
- Documentación de `Button`, `Link`, selección y calendario de citas completada desde `Librería`.
- Hay dos calendarios: el de citas (`AppointmentCalendar`) y el mensual que abre un campo de texto (`Calendar` + `DateField`, `Calendario selector` en Figma).
- Calendario de citas: `↓` baja del día a las tarjetas y `↑` `↓` / `Home` / `End` las recorren (`↑` en la primera vuelve a la fecha); `Tab` sigue funcionando. Pedido por July, no está escrito en Figma. Story `Teclado · tarjetas de horarios`.
- Figma añadió `Tab/padding-down` (sincronizado). Documentación de campos de texto y pestañas, y `Modal` `Type=Filter`.
- `Modal` ajustado a Figma (icono de estado, título y acciones centrados; `cancel.svg` y `check_circle.svg`).
- Skill `crear-componente-figma` (`.claude/skills/` y copia en `.agents/skills/`), 9 de diciembre de 2026: receta para crear una componente nueva en `Librería` con su ficha (3 columnas: documentación, variantes, component sets). Solo Figma; copia el estilo actual de las fichas (Inter sin estilo, título como texto). Es la única excepción a «no modificar Figma» y pide aprobación antes de escribir. Scripts de preflight, lectura de fichas y verificación probados en solo lectura. `.claude/skills/crear-componente-figma/scripts/rejilla-propstar.js` reproduce la rejilla del plugin Propstar (columna 3), probado en `Select`.
- Skill `componente-figma-a-codigo` (9 de diciembre de 2026): paso de Figma a código y Storybook (solo lee Figma). `.claude/skills/componente-figma-a-codigo/scripts/leer-tokens.js` exporta variables y estilos de Figma en el formato de `figma-tokens.json` (probado: coincide exactamente y detecta las 6 `Select/*` y `Shadow List` como nuevas); `.claude/skills/componente-figma-a-codigo/scripts/comparar-tokens.mjs` muestra la diferencia y con `--escribir` añade solo lo nuevo.- `Select` creado en Figma con la skill (9 de diciembre de 2026): sección `Select` (`2376:7933`), set `Select` (`2376:8233`, `State` × `Open`, 10 variantes) y `Select list` (`2376:7934`). Compuesto de `Input Complete` + `List item`; base: el ejemplo `Lista desplegada` (`2376:7882`). Brief: `auditoria/brief-select.md`.
- `Select` en código con la skill `componente-figma-a-codigo` (9 de diciembre de 2026): combobox de solo selección de la APG (elegido por July frente al `<select>` nativo, para que la lista abierta sea como Figma). Reutiliza el campo de `TextField` y las opciones de `ListBox`; tokens `Select/*` y `Shadow List` sincronizados (317 variables; el generador ya admite sombras de varias capas). Stories en `Componentes/Formularios/Select`: estados, abiertos, error, read-only, disabled y pruebas de teclado y ratón.
- Pruebas de interacción según la APG de la W3C (10 de diciembre de 2026): guía por patrón en `.claude/skills/componente-figma-a-codigo/references/pruebas-apg.md` (copia en `.agents/`), enlazada desde la skill y `AGENTS.md`. Cada comportamiento es un `step()` visible en el panel *Interactions*; stories nuevas `Teclado · patrón …` en Tabs, Modal, Listbox, Select, calendario de citas y selector de fecha. `Escape` y retención del foco en los `<dialog>` no se pueden automatizar: comprobados a mano con teclado real en el modal y el selector de fecha.
- Selector de fecha como desplegable bajo el campo (`Calendario desplegado`, `2384:6308`), ya no es un modal (10 de diciembre de 2026): `<dialog>` no modal; `Escape`, clic fuera o salir con `Tab` lo cierran; dentro del modal de filtro sobresale (en pantallas bajas el modal se desplaza).
- Todas las stories (componentes y Fundamentos) tienen `play` con `step()`; regla añadida a la skill. Pruebas compartidas en `src/components/pruebas.ts`.
- En el panel de Storybook, si la ventana no tiene el foco, el navegador no dispara `blur` y pruebas como `Error de formato` pueden salir en rojo; al hacer clic en la vista y repetir, pasan.
- Modales separados de las tarjetas (10 de diciembre de 2026): `Componentes/Contenedores/Modal` y `…/Tarjetas`. Las stories del modal arrancan cerradas (`Type=Filter` abierto de entrada bloqueaba la página *Docs*). Regla de foco pedida por July: al abrir, botón principal; con `destructive`, «Cancelar». El ejemplo `Acción destructiva` solo existe en código, no en Figma.
- Última verificación (10 de diciembre de 2026): 72 pruebas pasan (1 aviso conocido de contraste), tipos y build de Storybook correctos.
- Reglas deterministas (10 de diciembre de 2026): `npm run check` revisa `src/components/` y `src/fundamentos/` (color, texto, espaciado y radios a mano, variables inexistentes, foco oculto, stories sin `play` y, en componentes, primitivas nuevas; los usos que ya había están en `scripts/primitivas-permitidas.json`). Hook `PostToolUse` en `.claude/settings.json`. La story `Contraste` falla si un par baja de su mínimo, salvo la inicial de un día sin atención. GitHub Actions (`.github/workflows/revision.yml`) corre reglas, tipos y stories en cada PR; no bloquea el merge.

- Modo «tokenizar una componente existente» en `crear-componente-figma` (14 de diciembre de 2026): `.claude/skills/crear-componente-figma/references/tokenizar-existente.md`, `.claude/skills/crear-componente-figma/scripts/diagnosticar.js` (solo lectura) y `.claude/skills/crear-componente-figma/scripts/enlazar.js` (escribe los enlaces aprobados, sin cambiar el aspecto). `.claude/skills/crear-componente-figma/scripts/diagnosticar.js` probado en el set `Modal` (no entra en las instancias; ignora las máscaras). Antes de enlazar, guardar versión en Figma y comparar capturas.
- Set `Modal` (`2199:1919`) tokenizado en Figma (14 de diciembre de 2026): 11 variables `Modal/*`, 47 enlaces, instancias intactas; versión previa guardada en el historial («Antes de tokenizar Modal»). Único cambio visual, aprobado por July: icono–título de `Type=Yes` de 4 a 8px. Primer uso real de los enlaces (con el código de `.claude/skills/crear-componente-figma/scripts/enlazar.js`): sin errores. Ficha creada en la sección `Modal` (`2405:5491`): el set original está en la columna `Documentation`, con la rejilla de `Show Ghost` × `Show Primary`. En código (mismo día): `.ds-modal` usa `Modal/*` (328 variables), con descripciones en Fundamentos; 72 pruebas, tipos y build correctos. La sombra del modal se conserva en código aunque el set de Figma no la tiene (decidido por July).
- Set `Card agenda` (`2133:927`) tokenizado (14 de diciembre de 2026): 48 enlaces, 5 variables nuevas `CalendarCard/*`, sin cambios visuales; ficha en la sección `Card agenda` (`2409:10001`) con el set en la columna `Documentation`. Sincronizado con el código el mismo día (5 variables más, 333 en total; `gap/label` separa «Profesional:» y «Sede:» de su valor).
- `Checkbox` (`2327:4714`) y `Checkbox + text` (`2328:4754`) tokenizados (14 de diciembre de 2026): 9 variables `Checkbox/*`, 13 enlaces; ficha en la sección `Checkbox` (`2411:11618`). Antes, July cambió el texto a `Paragraphs/P - 20`, sin tachado y con el mismo color marcado o sin marcar. En código (mismo día): casilla real con el dibujo de Figma, `hideLabel` para el `Checkbox` solo y contraste forzado cubierto; 342 variables. Los demás iconos también se pintan en contraste forzado (antes desaparecían): toman el color del texto que los rodea y `GrayText` si están deshabilitados.
- Set `Card` (`2114:3268`, opciones de servicio) tokenizado (14 de diciembre de 2026): 8 variables `Card/*`, 48 enlaces; ficha en la sección `Card` (`2415:12677`). July renombró antes `Property 1` a `State` (`Default`, `Hovered`, `Focused`) y aprobó el fondo blanco (`Card/surface`), como en código. En código (mismo día): `.ds-card` usa `Card/*` (350 variables), sin cambios visuales.

- Evaluación de la skill `componente-figma-a-codigo` (15 de diciembre de 2026): Sonnet rehizo Select y Calendario de citas con tres versiones de la skill (completa, sin accesibilidad, accesibilidad resumida); las pruebas ocultas de teclado dieron 4, 4 y 3 fallos finos y July revisó a ciegas. **Decisión de July: se mantiene la skill completa** (la versión completa le pareció la más clara, con tablas de tokens y estados, decisiones y diferencias). Hallazgos: la comparación de tokens se saltaba porque pedía copiar ~45 KB; en una versión los subtabs del calendario se rompían en dos líneas (comprobar diseño a varios anchos); la regla de ↑ ↓ del calendario de citas está solo en este archivo, no en Figma.
- Comparación de tokens simplificada (15 de diciembre de 2026): `leer-tokens.js` devuelve por defecto una huella (~1 KB) por grupo (`MODO = 'huella'`); `comparar-tokens.mjs` dice «sin diferencias» o qué grupos difieren, y solo entonces se lee completo con `MODO = 'completo'` y `SOLO = [...]`. Probado con Figma real: 6 grupos idénticos.
- Páginas Docs (15 de diciembre de 2026): `.storybook/DocsFrame.tsx` envuelve todos los ejemplos con 16px de aire y los hace crecer mientras haya una lista o un calendario desplegado (antes el recuadro medía 79 px y recortaba la lista del Select); al cerrar vuelve a su tamaño. Los modales quedan fuera.

## Decisiones tomadas
- «Agendar cita» (`Card agenda`) tiene aspecto de `Link` pero es un **botón**: abre `Modal` `Type=Yes` (July, 14 de diciembre de 2026). En código lleva `aria-haspopup="dialog"`; las stories usan `src/components/asignacion.tsx` para abrir el modal y devolver el foco.
- `Link menu` `Dark` va sobre `Brand/Dark gray/800` (barra «EPS» de «Servicios a un clic»). July cambió en Figma `LinkMenu/dark/text/press` a `Brand/Blue SURA/300` para que cumpla contraste; sincronizado el 10 de diciembre de 2026.
- Subrayado según el lugar (Brief, «Servicios a un clic»): cabecera, menú y migas sin subrayado (`Link menu` `Enabled`); enlaces en el contenido con `Enabled-underline` (prop `underline`). `Link` se subraya al interactuar. Seguir Figma, no forzar subrayado.
- Se trabaja con el Figma actual (nombres corregidos).
- Foco según variables: 2px y 8.25:1 (el texto de Figma dice 1px y 14.74:1).
- Un solo `Paragraphs/P - 18`, con interlineado 145%.
- Capas enlazadas a variables borradas: usar `color-focus`, `stroke-focus`, `focus-radius` y `Button/stroke-press`.
- Select: variables propias `Select/*` (alias de primitivas, ámbitos concretos), estilo de efecto `Shadow List`, contenido «Tipo de documento» (profesionales = Combobox), icono `Arrow Up` al abrir.

## Pendiente
1. `Select`: hecho en Figma y en código. `Combobox` / `Dropdown Menu`: documentados, sin crear (el campo de profesional del modal de filtro es texto simple).
2. Comparación visual con Figma hecha y diferencias corregidas.
3. Pruebas manuales: lector de pantalla, teclado y zoom 200% / 400%.

## Por decidir
- Calendario de citas: las flechas no dan la vuelta en el primer y último día; la APG de Tabs sí lo pide. Sin prueba de ese caso hasta decidirlo. Otras diferencias menores (opcionales o del ejemplo de la APG) al final de `pruebas-apg.md`.
- `Select` Hovered / Pressed: en Figma la etiqueta flota; en código sigue a `TextField`, que no la hace flotar hasta tener foco o valor.
- La inicial de columna sin atención del calendario mensual (`Brand/Dark gray/400` sobre blanco) no llega a 4.5:1; la prueba automática no lo detecta.
- Anotaciones de `Librería` que aún dicen `Tab/padding-y` 12px y padding-placeholder 2px (July confirmó 4; mandan las variables).
- `Subtab` seleccionado se distingue sobre todo por color.
- Confirmar la licencia de FS Joey antes de publicar (el zip venía con un enlace a una web de descargas gratuitas).

## Acceso a Figma
Usar Figma Console MCP (plugin Desktop Bridge abierto en Figma Desktop): lee sin gastar el cupo del asiento View (20 lecturas al mes del MCP oficial). Solo lectura, salvo con la skill `crear-componente-figma` y aprobación de July.
