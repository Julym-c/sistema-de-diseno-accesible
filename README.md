# Sistema de diseño accesible

Design System documentado en **Storybook**, con componentes React y criterios de accesibilidad **WCAG 2.2**. Se creó para el proyecto «Solicitar cita con especialista en SURA» del curso de diseño accesible.

**Ver publicado:** [sistema-de-diseno-accesible.vercel.app](https://sistema-de-diseno-accesible.vercel.app)

La fuente de verdad es el archivo de Figma [Curso intensivo de diseño accesible - weAAAre](https://www.figma.com/design/56LUi2QUIC0NhGhR6J2ZuZ/) (páginas `-> Brief`, `Fundamentos` y `Librería`). Figma solo se modifica con la skill `crear-componente-figma` y con aprobación previa.

## Qué incluye

- **Introducción:** por qué se creó, el antes y el después, por qué un sistema de diseño, y el alcance y los pendientes.
- **Fundamentos:**
  - Accesibilidad: contraste (con comprobador), foco y teclado, lectores de pantalla y lista de verificación.
  - Tokens: colores, tipografía, espaciado, dimensiones y sombras, con 380 variables y 12 estilos de texto tomados de Figma.
  - Iconos y logo.
- **Componentes**, con variantes, estados, teclado y lector de pantalla:
  - Acciones: botones (`primary`, `secondary`, `outline`, `ghost`), botón de icono y botón de enlace.
  - Formularios: campo de texto, `Select`, lista de selección y casilla (incluye estado indeterminado).
  - Calendario: calendario de citas y selector de fecha.
  - Navegación: enlaces, menú de enlaces y pestañas.
  - Contenedores: modal, tarjetas y `Tooltip`.

## Cómo se comprueba la accesibilidad

- Cada story tiene una prueba de interacción que sigue los patrones de la [APG de la W3C](https://www.w3.org/WAI/ARIA/apg/) y corre con Vitest en un navegador real.
- El panel *Accessibility* de Storybook revisa cada story, y una story de contraste falla si un par de colores baja de su mínimo.
- El panel *Lector de pantalla* (`.storybook/lector/`) simula lo que oiría una persona. **No sustituye** la prueba manual con NVDA, JAWS o VoiceOver.
- `npm run check` rechaza colores, textos, espaciados o radios escritos a mano, variables que no existen, el foco oculto y las stories sin prueba.
- En cada pull request, GitHub Actions repite las reglas, los tipos y las pruebas.

## Cómo usarlo

Requiere Node 22 o superior.

```sh
npm install
npx playwright install chromium   # navegador de las pruebas, solo la primera vez
npm run storybook                 # abre Storybook en http://localhost:6006
```

Otros comandos:

```sh
npm run check                  # reglas del Design System y tokens
npx storybook tools test run   # pruebas de todas las stories
npm run tokens                 # genera tokens.css a partir de figma-tokens.json
npm run build                  # tipos y build
npm run build-storybook        # Storybook estático
```

## Estructura

| Ruta | Contenido |
|---|---|
| `src/tokens/figma-tokens.json` | Variables y estilos leídos de Figma. `npm run tokens` genera `tokens.css`. |
| `src/components/` | Componentes (`index.tsx`, `components.css`), sus stories y los datos de ejemplo de citas. |
| `src/fundamentos/` | Stories de accesibilidad, tokens, iconos y logo. |
| `src/introduccion/` | Páginas de introducción al proyecto. |
| `src/assets/` | Iconos y logo exportados de Figma, capturas del caso y carpeta de la fuente. |
| `.storybook/` | Configuración, panel de lector de pantalla y marca de la interfaz. |
| `scripts/` | Generador de tokens y reglas de `npm run check`. |
| `.claude/` | Skills y subagentes para trabajar el proyecto con Claude Code. |
| `auditoria/` | Inventario revisado del Design System. |
| `memory.md` | Estado del proyecto, decisiones y pendientes. |

Los componentes no usan valores fijos: todo sale de las variables de Figma convertidas en tokens CSS. La excepción es la marca «DS - SURA» de la barra de Storybook (`.storybook/tema.ts`), que no forma parte del Design System.

## Flujo de trabajo

| Paso | Con qué |
|---|---|
| Crear, tokenizar o actualizar la ficha de una componente en Figma | Skill `crear-componente-figma` |
| Llevar una componente de Figma a código y Storybook | Skill `componente-figma-a-codigo` |
| Correr reglas, pruebas, tipos y build | Subagente `verificador` |
| Auditar la accesibilidad, por alguien distinto de quien construyó | Subagente `auditor-accesibilidad` |

## Fuente tipográfica

El Design System usa **FS Joey**, una fuente comercial. **No está incluida en este repositorio** porque su licencia no está confirmada para publicarla. Sin ella, Storybook usa una fuente de respaldo del navegador. Para verla como en Figma, copia tus archivos `.otf` con licencia en `src/assets/fonts/fs-joey/` (`FSJoey-Light.otf`, `FSJoey-Regular.otf`, `FSJoey-Medium.otf`, `FSJoey-Bold.otf`, `FSJoey-Heavy.otf`, `FSJoey-Italic.otf`).

La marca de la barra usa [Quicksand](https://fonts.google.com/specimen/Quicksand) (licencia OFL) y el icono `accessibility_new` de [Material Symbols](https://fonts.google.com/icons) (licencia Apache 2.0).

## Estado

Pendiente:

- `Combobox` y `Dropdown Menu` (documentados, sin crear).
- Pruebas manuales con NVDA y zoom al 200 % y 400 %.
- Volver a auditar el calendario de citas después de sus correcciones.
- Los pendientes del flujo de citas (página *Introducción → Alcance y pendientes*) y las decisiones abiertas de `memory.md`.
