# Actualizar una ficha existente

Para llevar a la ficha de Figma algo que ya cambió en código o en Storybook (un comportamiento, un estado, una regla de accesibilidad). Objetivo: que la ficha y Storybook **digan lo mismo**, tocando lo mínimo.

## Reglas

- Figma sigue siendo la fuente de verdad. **Storybook no tiene la razón por defecto**: ante cada diferencia, July decide entre `actualizar Figma`, `corregir el código` o `dejar así`.
- Nada se escribe hasta que July apruebe la tabla de la fase 2. Solo se aplican las filas aprobadas.
- Solo se toca la ficha de la componente que July nombre, y dentro de ella solo textos de documentación y ejemplos. **No se tocan** component sets, variantes, propiedades, variables ni estilos. Si el cambio los necesita (un estado o token nuevo), es un pendiente aparte: dilo y para.
- No rehagas ni reordenes la ficha. Edita el texto que ya existe o añade un bloque clonando uno vecino, para que quede con el mismo estilo.
- Los ejemplos nuevos se hacen con instancias de los componentes que ya existen, nunca dibujados a mano.

## Qué va en la ficha

| Va en la ficha | No va (se queda en Storybook o en código) |
|---|---|
| Comportamiento que ve o usa la persona | Pruebas y funciones `play` |
| Cuándo usar, límites, adaptación al ancho | Props, nombres de clases, detalles de implementación |
| Estados y contenido | Herramientas de Storybook (pseudoestados, paneles) |
| Teclado, foco, lector de pantalla | Anchos o marcos puestos solo para que un ejemplo se vea bien |

## Fases

### 0 · Preflight (solo lectura)

`figma_get_status` y `../scripts/preflight.js` con `NOMBRE` = la componente. La sección debe existir; si no tiene ficha o hay varias, pregunta.

### 1 · Comparar (solo lectura)

1. Lee la ficha con `../scripts/leer-ficha.js` y captúrala.
2. Lee lo que dice Storybook: `npx storybook tools docs show --id <id>`, los parámetros `a11y(...)` de sus stories y, si toca teclado o lector, `src/fundamentos/descripciones-accesibilidad.ts`.
3. `git log` de los archivos de la componente ayuda a ver qué cambió, pero compara el estado actual completo: puede haber diferencias más antiguas.

### 2 · Plan → PARADA

Presenta a July:

| # | Tema | Hoy dice la ficha | Hoy hace Storybook | Propuesta | Texto o ejemplo exacto |
|---|---|---|---|---|---|

- Propuesta: `actualizar Figma`, `corregir el código` o `dejar así`, con tu recomendación.
- Separa lo que July pidió de otras diferencias que hayas encontrado de paso. Las segundas no se aplican sin su «sí» a cada una.
- Di dónde irá cada bloque nuevo dentro de la ficha.

No sigas sin un «sí» explícito.

### 3 · Escribir

1. Pide a July que guarde una versión en Figma (**File → Save to version history**) o guárdala con la herramienta disponible, y confirma que existe antes de escribir.
2. Aplica solo las filas `actualizar Figma` aprobadas, en llamadas pequeñas. Carga la fuente antes de cambiar un texto y conserva el formato por tramos (negritas, enlaces).
3. Si un bloque crece, comprueba que la columna y la sección lo contienen y que nada queda encima de otra ficha.

### 4 · Comprobar

- Captura «después» y compárala con la de la fase 1: solo cambió lo aprobado, sin textos cortados ni solapes.
- Vuelve a leer la ficha y repasa la tabla fila por fila contra Storybook.
- El component set debe tener las mismas variantes y propiedades que antes.

### 5 · Cerrar

- Actualiza `auditoria/inventario-design-system.md` solo si describe algo de lo que cambió.
- Anota en `memory.md` qué se actualizó; lo que quedó en `dejar así` o `corregir el código`, en «Por decidir» o «Pendiente».
- Da el enlace a la sección.
