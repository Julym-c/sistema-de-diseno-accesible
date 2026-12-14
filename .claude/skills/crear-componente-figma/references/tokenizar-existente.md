# Tokenizar una componente existente

Para una componente que **ya está dibujada** en Figma con valores a mano, estilos o primitivas aplicadas directamente. Objetivo: que quede enlazada a tokens **sin cambiar cómo se ve**, con su ficha, lista para `/componente-figma-a-codigo`.

## Reglas

- Solo se toca la componente que July nombre, y solo sus **enlaces a variables y estilos**. No se cambian capas, medidas, nombres, variantes ni propiedades (así las instancias ya usadas no se rompen).
- Nada se escribe hasta que July apruebe la tabla de la fase 2.
- Reutiliza antes de crear (`tokens.md`). Sin primitivas nuevas: si un valor no existe en la escala, **para y pregunta** (no lo redondees al más cercano).
- Si algo no cumple contraste, infórmalo. Cambiar el color es otra decisión: necesita su propio «sí».
- Problemas de estructura (no es un componente, faltan estados, sin auto layout, sin `Foco`, propiedades con nombre por defecto) se listan como pendientes; no se arreglan sin pedirlo.
- Si la componente, el inventario y el código no coinciden, **para y pregunta**.

## Fases

### 0 · Preflight (solo lectura)

`figma_get_status` y `../scripts/preflight.js` con `NOMBRE` = la componente. Aquí se espera que exista: debe salir en `conflictos`. Si hay varias con ese nombre o no está en `Librería`, pregunta cuál es.

### 1 · Diagnóstico (solo lectura)

`../scripts/diagnosticar.js` con `NODO` = nombre o id. Devuelve:

| Campo | Qué es |
|---|---|
| `casos` | Cada combinación de propiedad y valor pendiente: `a-mano` (sin variable), `primitiva` (enlazada directo a `Primitive`) o `estilo-de-color`; con las primitivas del mismo valor, las semánticas que ya las usan y las capas (`nodo`) |
| `conToken` | Cuántos enlaces ya están bien |
| `instancias` | Instancias anidadas: no se recorren; si una está sin tokens, se tokeniza su componente principal aparte |
| `manual` | Lo que el script no puede enlazar (textos mezclados, degradados, efectos sin estilo) |

Una primitiva aplicada directamente no siempre es un error: el sistema aplica `Size/Size/*` y `Font/*` en muchas capas (ver «Primitivas aplicadas directamente» en el inventario). Propón token semántico para **color, padding, gap, radio y grosor de trazo**; el resto, déjalo como está y dilo.

### 2 · Plan de tokens → PARADA

Captura de la componente («antes») y tabla para July:

| Capa / estado | Propiedad | Valor actual | Token | ¿Nuevo? | Primitiva | Contraste |
|---|---|---|---|---|---|---|

Nombres según `<Componente>/[<variante>/]<propiedad>/<estado>` (`tokens.md`). Añade los pendientes de estructura y lo de `manual`. No sigas sin un «sí» explícito.

### 3 · Enlazar

1. Pide a July que guarde una versión en Figma (**File → Save to version history**) y espera su confirmación.
2. Crea las variables nuevas en lote, como alias de primitivas (`tokens.md`, reglas 2, 4 y 6).
3. `../scripts/enlazar.js` con `NODO` y `TABLA` = solo las filas aprobadas. Valida todo antes de escribir; si una fila cambiaría el aspecto, no aplica ninguna. `cambiaValor: true` solo en filas cuyo cambio visual July aprobó.
4. Guarda en el scratchpad la lista `cambios` que devuelve (valor anterior de cada enlace) para poder revertir.

### 4 · Comprobar

- `diagnosticar.js` otra vez: solo queda lo que se decidió dejar.
- `../scripts/verificar.js` (modo `componente`): lo que quede debe ser un pendiente de estructura ya informado.
- Captura «después» y compárala con «antes»: deben ser iguales. Si no, revierte con `cambios` o con la versión guardada y consulta.

### 5 · Ficha y cierre

Fases 4 a 6 de `SKILL.md`, con dos diferencias:

- El component set ya existe y es **el mismo** que va en la columna `Documentation`, con su rejilla (`scripts/rejilla-propstar.js`), como en las demás fichas: muévelo, no muestres solo instancias (pedido por July, 14 de diciembre de 2026). Guarda antes una versión en Figma. Si el set tiene auto layout, ponlo en `NONE`; si solo tiene un eje de variante, usa `COLUMNA = null`.
- Si ya tenía ficha, no la rehagas: actualiza solo las tablas de tokens y consulta antes de tocar otra cosa.
