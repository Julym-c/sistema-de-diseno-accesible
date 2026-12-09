# Memoria del proyecto

Estado al 9 de diciembre de 2026. Las reglas permanentes están en `AGENTS.md`; aquí va lo hecho y lo pendiente. Se responde en español.

## Contexto
- Design System para el curso de diseño accesible (proyecto: solicitar cita con especialista en SURA).
- Figma: `56LUi2QUIC0NhGhR6J2ZuZ` (páginas `-> Brief` `0:1`, `Fundamentos` `2001:2`, `Librería` `2105:64`). No se modifica.
- La carpeta no es un repositorio Git.
- Node 22.16, React 19, Vite, TypeScript 6 (la 7 no sirve para Storybook), Storybook 11.

## Hecho
- Proyecto y Storybook creados (`npm run storybook`, puerto 6006; `.claude/launch.json`).
- Auditoría de Figma: `auditoria/inventario-design-system.md` (aprobada; incluye nota de cambios posteriores).
- Tokens: `src/tokens/figma-tokens.json` → `npm run tokens` genera `tokens.css`; `npm run tokens -- --check` valida. 317 variables, 12 estilos de texto.
- Colores en Storybook como en `Fundamentos`: tarjetas (`src/fundamentos/ColorTokens.tsx`) con nombre en Figma, valor, variable CSS, contraste y descripción de uso. Los textos se editan en `src/fundamentos/descripciones-color.ts` (un token semántico nuevo necesita el suyo; la prueba falla si falta).
- Sincronizadas las 6 variables `Select/*` y la sombra `Shadow List` (el componente sigue pendiente).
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
- Figma añadió `Tab/padding-down` (sincronizado). Documentación de campos de texto y pestañas, y `Modal` `Type=Filter`.
- `Modal` ajustado a Figma (icono de estado, título y acciones centrados; `cancel.svg` y `check_circle.svg`).
- Última verificación: 53 pruebas pasan (1 aviso conocido de contraste), 317 variables, tipos y builds correctos.

## Decisiones tomadas
- Subrayado según el lugar (Brief, «Servicios a un clic»): cabecera, menú y migas sin subrayado (`Link menu` `Enabled`); enlaces en el contenido con `Enabled-underline` (prop `underline`). `Link` se subraya al interactuar. Seguir Figma, no forzar subrayado.
- Se trabaja con el Figma actual (nombres corregidos).
- Foco según variables: 2px y 8.25:1 (el texto de Figma dice 1px y 14.74:1).
- Un solo `Paragraphs/P - 18`, con interlineado 145%.
- Capas enlazadas a variables borradas: usar `color-focus`, `stroke-focus`, `focus-radius` y `Button/stroke-press`.

## Pendiente
1. `Select` / `Combobox` / `Dropdown Menu`: documentados, sin implementar (el campo de profesional del modal de filtro es texto simple).
2. Comparación visual con Figma hecha y diferencias corregidas; queda la casilla nativa (ver «Por decidir»).
3. Pruebas manuales: lector de pantalla, teclado y zoom 200% / 400%.

## Por decidir
- La inicial de columna sin atención del calendario mensual (`Brand/Dark gray/400` sobre blanco) no llega a 4.5:1; la prueba automática no lo detecta.
- Anotaciones de `Librería` que aún dicen `Tab/padding-y` 12px y padding-placeholder 2px (July confirmó 4; mandan las variables).
- `LinkMenu/dark/text/press` da 4.32:1 sobre `Brand/Blue SURA/900` (fondo elegido para el ejemplo); la story está en modo aviso (`a11y: todo`).
- `Subtab` seleccionado se distingue sobre todo por color.
- `Checkbox` usa el control nativo, no el dibujo de Figma (los iconos `Checkbox blank` / `fill` ya están).
- `Checkbox`: el control se encoge si la etiqueta ocupa dos líneas (falta `flex: none` en `components.css`; corregido solo en la lista de verificación).
- Confirmar la licencia de FS Joey antes de publicar (el zip venía con un enlace a una web de descargas gratuitas).

## Acceso a Figma
Usar Figma Console MCP (plugin Desktop Bridge abierto en Figma Desktop): lee sin gastar el cupo del asiento View (20 lecturas al mes del MCP oficial). Solo lectura.
