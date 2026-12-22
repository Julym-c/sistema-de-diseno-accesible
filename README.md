# Sistema de diseño accesible

Design System documentado en **Storybook**, con componentes React y criterios de accesibilidad **WCAG 2.2**. Se creó para el proyecto «Solicitar cita con especialista en SURA» del curso de diseño accesible.

La fuente de verdad es el archivo de Figma [Curso intensivo de diseño accesible - weAAAre](https://www.figma.com/design/56LUi2QUIC0NhGhR6J2ZuZ/) (páginas `-> Brief`, `Fundamentos` y `Librería`). Figma solo se modifica con la skill `crear-componente-figma` y con aprobación previa.

## Qué incluye

- **Fundamentos:** colores, tipografía, espaciado y dimensiones, con 380 variables y 12 estilos de texto tomados de Figma, además de iconos y logo.
- **Componentes**, con variantes, estados, teclado y lectores de pantalla:
  - Acciones: botones (`primary`, `secondary`, `outline`, `ghost`), botón de icono y botón de enlace.
  - Navegación: enlaces, menú de enlaces y pestañas.
  - Formularios: campo de texto, selector de fecha, `Select`, lista de selección y casilla.
  - Contenedores: modal, tarjetas y `Tooltip`.
  - Calendario: calendario de citas y calendario mensual.
- **Pruebas:** cada story se prueba con Vitest y con las comprobaciones de accesibilidad de Storybook.

## Cómo usarlo

Requiere Node 22 o superior.

```sh
npm install
npm run storybook        # abre Storybook en http://localhost:6006
```

Otros comandos:

```sh
npx storybook tools test run   # pruebas de todas las stories
npm run tokens -- --check      # valida los tokens contra Figma
npm run build                  # tipos y build
npm run build-storybook        # Storybook estático
```

## Estructura

| Ruta | Contenido |
|---|---|
| `src/tokens/figma-tokens.json` | Variables y estilos leídos de Figma. `npm run tokens` genera `tokens.css`. |
| `src/components/` | Componentes (`index.tsx`, `components.css`) y sus stories. |
| `src/fundamentos/` | Stories de tokens, iconos y logo. |
| `src/assets/icons/` | Iconos y logo exportados de Figma. |
| `auditoria/` | Inventario revisado del Design System. |
| `memory.md` | Estado del proyecto, decisiones y pendientes. |

Los componentes no usan valores fijos: todo sale de las variables de Figma convertidas en tokens CSS.

## Fuente tipográfica

El Design System usa **FS Joey**, una fuente comercial. **No está incluida en este repositorio** porque su licencia no está confirmada para publicarla. Sin ella, Storybook usa una fuente de respaldo del navegador. Para verla como en Figma, copia tus archivos `.otf` con licencia en `src/assets/fonts/fs-joey/` (`FSJoey-Light.otf`, `FSJoey-Regular.otf`, `FSJoey-Medium.otf`, `FSJoey-Bold.otf`, `FSJoey-Heavy.otf`, `FSJoey-Italic.otf`).

## Estado

Pendiente: `Combobox` y `Dropdown Menu`, pruebas manuales con lector de pantalla y zoom 200 % y 400 %, y las decisiones abiertas de `memory.md`.
