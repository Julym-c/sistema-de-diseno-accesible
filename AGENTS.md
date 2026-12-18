<!-- BEGIN:storybook-skills -->
<!-- Storybook updates this section on upgrade. Remove both markers to keep your own edits. -->

## Storybook

For every change to how the UI looks (you create, change, or delete a component, story, style, theme, or design token), follow these steps in order. First invoke the Storybook skills of steps 1 and 2, before you edit any file. Then follow each skill at its step.

1. `/component-docs`: look up the components to reuse, with their props and usage examples, before you edit any file.
2. `/write-stories`: every component you create or change gets stories, written with the current best practices for this Storybook version and this project.
3. To test stories in the CLI run:
   ```sh
   npx storybook tools test run [files...]   # every story, or these story files
   npx storybook tools test run --changed    # the stories your changes affect
   ```
4. ALWAYS inform the user about the `/ui-review` skill after a change the user can see: "Use the /ui-review skill to see the changed components in Storybook"

<!-- END:storybook-skills -->

## Design System

- Fuente de verdad (Figma, páginas `-> Brief`, `Fundamentos` y `Librería`): https://www.figma.com/design/56LUi2QUIC0NhGhR6J2ZuZ/
- Inventario revisado y aprobado: `auditoria/inventario-design-system.md`
- Para crear una componente nueva en Figma, tokenizar una que ya está dibujada sin tokens, o actualizar una ficha con algo que cambió en Storybook, usa la skill `/crear-componente-figma`: es la única excepción a «no modifiques Figma» y pide aprobación antes de escribir. Toda componente se tokeniza **antes** de hacerle la ficha.
- Para llevar una componente de Figma a código y Storybook, usa la skill `/componente-figma-a-codigo`: solo lee Figma, sincroniza los tokens y pide aprobación del plan antes de implementar.
- Lector de pantalla simulado: el panel *Lector de pantalla* (`.storybook/lector/`, `@guidepup/virtual-screen-reader`) funciona solo en toda story con `play`; fija las frases clave con `esperarFoco`, `esperarAviso` y `esperarLectura` (`src/components/pruebas.ts`). No sustituye a NVDA, JAWS ni VoiceOver; `parameters.lectorPantalla: false` lo apaga.
- Las pruebas de interacción (`play`) siguen la APG de la W3C: al crear o cambiar una componente interactiva, usa la tabla de su patrón en `.claude/skills/componente-figma-a-codigo/references/pruebas-apg.md`.
- Auditoría de accesibilidad: la hace el subagente de solo lectura `auditor-accesibilidad` (`.claude/agents/`), no quien construyó la componente. Se llama siempre al final de `/componente-figma-a-codigo` y cuando te lo pida («audita el Select»), como agente nuevo (nunca `fork`) y pasándole solo la componente, sus archivos y sus stories. Muéstrame su informe tal cual; yo decido qué se corrige.
- Verificación automática: después de cambiar una componente, sus estilos, stories o tokens, y cuando te pida «verifica» o «corre las pruebas», usa el subagente `verificador` (`.claude/agents/`), que corre reglas, pruebas, tipos y build y devuelve solo un resumen. Llámalo cuando hayas terminado de editar. No sustituye a la auditoría de accesibilidad.
- Foco en los modales: al abrir, el foco entra en el diálogo y queda en el botón principal. Si la acción es destructiva (`destructive`), queda en la menos destructiva («Cancelar»). Al cerrar, vuelve a quien lo abrió.
- Las stories de un modal arrancan cerradas, con un botón que lo abre: uno abierto de entrada bloquea la página *Docs*.
- Reglas comprobadas por `npm run check` (se ejecuta solo tras cada edición con el hook de `.claude/settings.json`): ningún color, texto, espaciado o radio escrito a mano; solo variables que existan; ningún color primitivo nuevo en componentes; no ocultar el foco; toda story con su `play`. El contraste mínimo lo comprueba la story `Contraste`. En cada pull request, `.github/workflows/revision.yml` repite las reglas, los tipos y las pruebas. Si una regla falla, corrige el código; no amplíes `scripts/primitivas-permitidas.json` ni las excepciones de foco o de contraste sin consultarme.

Con base en el inventario de Figma que ya revisamos y aprobamos, implementa Storybook para documentar mi Design System.

Instrucciones:

* Utiliza Figma como fuente de verdad.
* Reutiliza las variables primitivas, semánticas y de componentes existentes.
* Respeta los nombres, valores y referencias originales.
* Integra los estilos tipográficos locales, incluidos headings y párrafos.
* No crees tokens duplicados ni utilices valores hardcoded.
* Documenta los fundamentos: color, tipografía, espaciado, dimensiones y demás recursos existentes.
* Documenta los componentes con sus variantes, propiedades, estados y comportamientos.
* Incluye criterios de accesibilidad WCAG 2.2, contraste, foco, teclado y lectores de pantalla.
* Mantén la documentación visualmente clara y coherente con Figma.

Organiza Storybook por categorías y utiliza ejemplos visuales reales de los componentes.

Antes de implementar, revisa la estructura actual del proyecto y reutiliza las herramientas y dependencias existentes. No reemplaces configuraciones sin necesidad.

Importante: no modifiques Figma. Si encuentras diferencias entre el inventario aprobado, Figma y el código, detente y consúltame.

Al finalizar, verifica que Storybook funcione, que los tokens estén correctamente vinculados y que la documentación corresponda al Design System original.
