// Contenido de la sección Accesibilidad. Teclado y lectores de pantalla salen de la
// documentación de cada componente (`a11y()` en sus stories) y de la página `Librería` de Figma.

export type Par = { donde: string; color: string; fondo: string; nota?: string };

/** Texto sobre fondo: WCAG 1.4.3 pide 4.5:1. */
export const paresTexto: Par[] = [
  { donde: 'Botón principal', color: 'Button/primary/text/default', fondo: 'Button/primary/background/default' },
  { donde: 'Botón secundario', color: 'Button/secondary/text/default', fondo: 'Button/secondary/background/default' },
  { donde: 'Botón con contorno', color: 'Button/outline/text/default', fondo: 'Button/outline/background/default' },
  { donde: 'Botón sin fondo', color: 'Button/ghost/text/default', fondo: 'Brand/Light gray/0' },
  { donde: 'Enlace', color: 'Link/text/default', fondo: 'Brand/Light gray/0' },
  { donde: 'Enlace visitado', color: 'Link/text/visited', fondo: 'Brand/Light gray/0' },
  { donde: 'Enlace de menú', color: 'LinkMenu/light/text/default', fondo: 'Brand/Light gray/0' },
  { donde: 'Enlace de menú en fondo oscuro', color: 'LinkMenu/dark/text/default', fondo: 'Brand/Dark gray/800' },
  { donde: 'Enlace de menú bajo el puntero en fondo oscuro', color: 'LinkMenu/dark/text/hover', fondo: 'Brand/Dark gray/800' },
  { donde: 'Enlace de menú presionado en fondo oscuro', color: 'LinkMenu/dark/text/press', fondo: 'Brand/Dark gray/800' },
  { donde: 'Valor escrito en un campo', color: 'TextFields/text/active', fondo: 'TextFields/surface/default' },
  { donde: 'Etiqueta de un campo vacío', color: 'TextFields/placeholder/default', fondo: 'TextFields/surface/default' },
  { donde: 'Texto de ayuda', color: 'TextFields/text/helper', fondo: 'TextFields/surface/default' },
  { donde: 'Mensaje de error', color: 'TextFields/error', fondo: 'TextFields/surface/default' },
  { donde: 'Asterisco de campo obligatorio', color: 'TextFields/required', fondo: 'TextFields/surface/default' },
  { donde: 'Asterisco de campo obligatorio en solo lectura', color: 'TextFields/required', fondo: 'TextFields/surface/readOnly' },
  { donde: 'Pestaña seleccionada', color: 'Tab/base/text-selected', fondo: 'Tab/base/selected/default' },
  { donde: 'Pestaña sin seleccionar', color: 'Tab/base/text-unselected', fondo: 'Tab/base/unselected/default' },
  { donde: 'Opción bajo el puntero', color: 'ListItem/text/enabled', fondo: 'ListItem/enabled/hover' },
  { donde: 'Opción elegida', color: 'ListItem/text/selected', fondo: 'ListItem/selected/default' },
  { donde: 'Descripción en la tarjeta de agenda', color: 'CalendarCard/text/description', fondo: 'CalendarCard/surface' },
  { donde: 'Inicial de un día sin atención (calendario mensual)', color: 'DatePicker/weekday/text/unavailable', fondo: 'DatePicker/surface' },
];

/** Bordes, iconos e indicadores: WCAG 1.4.11 pide 3:1. */
export const paresNoTexto: Par[] = [
  { donde: 'Indicador de foco', color: 'color-focus', fondo: 'Brand/Light gray/0' },
  { donde: 'Indicador de foco en fondo oscuro', color: 'color-focusDark', fondo: 'Brand/Dark gray/800' },
  { donde: 'Borde de un campo', color: 'TextFields/border/default', fondo: 'TextFields/surface/default' },
  { donde: 'Borde de un campo con error', color: 'TextFields/error', fondo: 'TextFields/surface/default' },
  { donde: 'Contorno del botón', color: 'Button/outline/border/default', fondo: 'Button/outline/background/default' },
  { donde: 'Flecha del calendario', color: 'Arrow/default/icon', fondo: 'Arrow/default/surface' },
  { donde: 'Borde de la tarjeta de agenda', color: 'CalendarCard/stroke/color', fondo: 'CalendarCard/surface' },
  { donde: 'Barra de desplazamiento del Select', color: 'Select/scrollbar/color', fondo: 'Select/list/surface' },
];

/** Opciones del botón de pseudoestados de Storybook y para qué sirve cada una. */
export const estados: [string, string][] = [
  [':hover', 'El puntero encima: botones, enlaces, pestañas, opciones de lista, tarjetas.'],
  [':focus-visible', 'El foco del teclado: botones, enlaces, pestañas, casillas, opciones de lista.'],
  [':focus-within', 'El foco dentro de un campo: campo de texto y Select.'],
  [':active', 'Mientras se presiona: botones, enlaces y flechas.'],
];

/** Teclas por componente. Cada fila: teclas (se muestran como teclas) y qué hacen. */
export const teclado: { componente: string; teclas: [string[], string][] }[] = [
  { componente: 'Botón', teclas: [[['Tab'], 'Lleva el foco al botón.'], [['Enter', 'Espacio'], 'Lo activa.']] },
  { componente: 'Enlace', teclas: [[['Tab'], 'Lleva el foco al enlace.'], [['Enter'], 'Abre el destino.']] },
  { componente: 'Campo de texto', teclas: [[['Tab'], 'Entra al campo y pasa al siguiente.'], [['Shift + Tab'], 'Vuelve al control anterior.']] },
  { componente: 'Casilla', teclas: [[['Tab'], 'Lleva el foco a la casilla.'], [['Espacio'], 'La marca o desmarca.']] },
  { componente: 'Lista de opciones', teclas: [[['↑', '↓'], 'Recorren las opciones.'], [['Home', 'End'], 'Van a la primera o a la última.'], [['Enter', 'Espacio'], 'Eligen la opción.']] },
  { componente: 'Select', teclas: [[['↓', 'Enter', 'Espacio'], 'Abren la lista sin cambiar el valor.'], [['↑', '↓'], 'Con la lista abierta, recorren las opciones.'], [['Home', 'End'], 'Van a la primera o a la última.'], [['Letras'], 'Van a la opción que empieza así.'], [['Enter', 'Espacio'], 'Eligen la opción y cierran.'], [['Escape'], 'Cierra sin cambiar el valor.'], [['Tab'], 'Elige la opción activa y pasa al siguiente campo.']] },
  { componente: 'Pestañas', teclas: [[['Tab'], 'Entra y sale del grupo.'], [['←', '→'], 'Cambian de pestaña y la activan.'], [['Home', 'End'], 'Van a la primera o a la última.']] },
  { componente: 'Calendario de citas', teclas: [[['Tab'], 'Entra al grupo de días por la fecha seleccionada.'], [['←', '→'], 'Mueven el foco entre días disponibles, sin seleccionar.'], [['Home', 'End'], 'Van al primer o último día disponible.'], [['Enter', 'Espacio'], 'Seleccionan la fecha.'], [['↓'], 'Baja de la fecha seleccionada a la primera tarjeta de horarios.'], [['↑', '↓'], 'Pasan entre tarjetas; ↑ en la primera vuelve a la fecha.']] },
  { componente: 'Selector de fecha', teclas: [[['←', '→'], 'Cambian de día.'], [['↑', '↓'], 'Cambian de semana.'], [['Home', 'End'], 'Van al inicio o fin de la semana.'], [['RePág', 'AvPág'], 'Cambian de mes; con Shift, de año.'], [['Enter', 'Espacio'], 'Eligen el día.'], [['Escape'], 'Cierra y devuelve el foco.']] },
  { componente: 'Modal', teclas: [[['Enter', 'Espacio'], 'En el botón que lo abre: el foco entra en el botón principal; si la acción es destructiva, en «Cancelar».'], [['Tab', 'Shift + Tab'], 'Recorren los controles sin salir del modal; del último vuelven al primero.'], [['Enter', 'Espacio'], 'En un botón del modal, lo activan.'], [['Escape'], 'Cierra sin ejecutar acciones y vuelve al botón que lo abrió. Con el calendario abierto, cierra solo el calendario.']] },
];

/** Qué debe anunciar un lector de pantalla. `ejemplo` identifica la muestra en vivo. */
export const lectores: { componente: string; ejemplo: 'boton' | 'icono' | 'enlace' | 'campo' | 'casilla' | 'pestanas' | 'lista' | 'select' | 'agenda'; codigo: string; anuncia: string; regla: string }[] = [
  { componente: 'Botón', ejemplo: 'boton', codigo: '<button>', anuncia: '«Iniciar sesión, botón»', regla: 'El texto visible es el nombre. Usa botón para ejecutar y enlace para navegar.' },
  { componente: 'Botón de icono', ejemplo: 'icono', codigo: '<button aria-label="Cerrar">', anuncia: '«Cerrar, botón»', regla: 'Sin texto visible, el nombre accesible es obligatorio y el icono se oculta.' },
  { componente: 'Enlace', ejemplo: 'enlace', codigo: '<a href>', anuncia: '«¿Has olvidado tu contraseña?, enlace»', regla: 'La etiqueta describe el destino. Evita «Haz clic aquí».' },
  { componente: 'Campo con error', ejemplo: 'campo', codigo: '<input aria-invalid="true" aria-describedby>', anuncia: '«Número de documento, edición, obligatorio, no válido, Ingresa solo números»', regla: 'Etiqueta enlazada, y el error dice con texto cómo corregirlo.' },
  { componente: 'Casilla', ejemplo: 'casilla', codigo: '<input type="checkbox">', anuncia: '«Acepto, casilla de verificación, no marcada»', regla: 'El texto es parte de la casilla: pulsarlo también la marca.' },
  { componente: 'Pestañas', ejemplo: 'pestanas', codigo: 'role="tablist" · role="tab" · aria-selected', anuncia: '«Asignación de cita, pestaña, seleccionada, 1 de 2»', regla: 'Cada pestaña controla su panel y tiene una etiqueta descriptiva.' },
  { componente: 'Lista de opciones', ejemplo: 'lista', codigo: 'role="listbox" · role="option" · aria-selected', anuncia: '«Sede centro, no seleccionada, 2 de 2»', regla: 'La elegida lleva check además del color de fondo.' },
  { componente: 'Select', ejemplo: 'select', codigo: 'role="combobox" · aria-expanded · role="listbox"', anuncia: '«Tipo de documento, cuadro combinado, contraído, obligatorio»', regla: 'El foco se queda en el campo; al abrir la lista se anuncia la opción activa.' },
  { componente: 'Tarjeta de agenda', ejemplo: 'agenda', codigo: '<button aria-haspopup="dialog" aria-label="Agendar cita a las … con …">', anuncia: '«Agendar cita a las 6:20 am con Sara Restrepo, botón»', regla: 'Cada botón repetido dice a qué cita corresponde. Parece enlace, pero es botón porque abre un modal.' },
];

/** Revisión antes de publicar una pantalla. */
export const verificacion: { tema: string; puntos: { punto: string; como: string; wcag: string }[] }[] = [
  { tema: 'Color y contraste', puntos: [
    { punto: 'El texto tiene al menos 4.5:1', como: 'Compáralo en el comprobador de la página Contraste. Texto grande (24px, o 18.5px en negrita): 3:1.', wcag: '1.4.3 (AA)' },
    { punto: 'Bordes, iconos e indicadores tienen al menos 3:1', como: 'Aplica a lo necesario para reconocer un control o su estado.', wcag: '1.4.11 (AA)' },
    { punto: 'Nada se comunica solo con color', como: 'Errores, selección y disponibilidad llevan texto, icono o forma.', wcag: '1.4.1 (A)' },
  ] },
  { tema: 'Teclado y foco', puntos: [
    { punto: 'Todo se puede usar sin ratón', como: 'Recorre la pantalla con Tab, Enter, Espacio y flechas.', wcag: '2.1.1 (A) · 2.1.2 (A)' },
    { punto: 'El foco siempre se ve y nada lo tapa', como: 'Revisa cabeceras fijas y ventanas flotantes.', wcag: '2.4.7 (AA) · 2.4.11 (AA)' },
    { punto: 'El orden del foco sigue el orden visual', como: 'De arriba abajo y de izquierda a derecha.', wcag: '2.4.3 (A)' },
  ] },
  { tema: 'Formularios', puntos: [
    { punto: 'Cada campo tiene una etiqueta visible', como: 'El placeholder no sustituye a la etiqueta.', wcag: '3.3.2 (A)' },
    { punto: 'Cada error se explica con texto y dice cómo corregirlo', como: 'Junto al campo y enlazado con aria-describedby.', wcag: '3.3.1 (A) · 3.3.3 (AA)' },
  ] },
  { tema: 'Lectores de pantalla', puntos: [
    { punto: 'Todo control tiene un nombre que describe su función', como: 'Incluidos los botones de solo icono.', wcag: '4.1.2 (A)' },
    { punto: 'Los cambios de contenido se anuncian', como: 'Por ejemplo, los horarios que se actualizan: role="status".', wcag: '4.1.3 (AA)' },
  ] },
  { tema: 'Tamaño y ampliación', puntos: [
    { punto: 'Lo que se pulsa mide al menos 24 × 24 px', como: 'Cuenta el contenedor completo, no solo el texto.', wcag: '2.5.8 (AA)' },
    { punto: 'Con zoom al 200% y al 400% no se pierde contenido', como: 'Sin desplazamiento horizontal a 320px de ancho.', wcag: '1.4.4 (AA) · 1.4.10 (AA)' },
  ] },
];

/** Pruebas que todavía no se han hecho sobre este sistema. */
export const pendientes = ['Lector de pantalla (NVDA, VoiceOver o TalkBack): los anuncios de esta guía son los esperados, no se han comprobado.', 'Recorrido completo con teclado.', 'Zoom al 200% y al 400%.'];
