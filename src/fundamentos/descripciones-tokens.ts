// Descripciones de uso de tipografía, medidas, sombras, degradado y rejilla.
// Redactadas a partir de dónde aparece cada estilo en las páginas `Librería` y `-> Brief` de Figma.

/** Estilos de texto: texto de ejemplo, para qué sirve, dónde aparece y qué vigilar. */
export const tipografia: Record<string, { muestra: string; uso: string; donde: string; aviso?: string }> = {
  'Headings/H - 32': { muestra: 'Iniciar sesión', uso: 'El título principal de una pantalla de ingreso.', donde: 'Pantallas «Iniciar sesión» del brief.', aviso: 'Tiene interlineado 100%: en dos líneas queda muy apretado. Comprueba que nada se recorte al subirlo a 1.5 (WCAG 1.4.12).' },
  'Headings/H - 28': { muestra: 'Servicios a un clic', uso: 'El título de una página dentro del sitio.', donde: 'Pantalla «Servicios a un clic» del brief.', aviso: 'Tiene interlineado 100%: en dos líneas queda muy apretado. Comprueba que nada se recorte al subirlo a 1.5 (WCAG 1.4.12).' },
  'Headings/H - 20 Bold': { muestra: 'Miércoles 4 de noviembre', uso: 'Subtítulos y datos que se buscan de un vistazo: fechas, horas y título de un modal.', donde: 'Pestañas de días, tarjeta de agenda, calendario de citas y modal.' },
  'Headings/H - 18': { muestra: 'Horarios del miércoles 4 de noviembre: 3', uso: 'El encabezado de un listado o de un resumen.', donde: 'Lista de agenda del calendario de citas.' },
  'Paragraphs/P - 20': { muestra: 'EPS SURA', uso: 'Texto corto destacado que identifica la marca o el servicio.', donde: 'Cabecera «EPS SURA» del brief.' },
  'Paragraphs/P - 18': { muestra: 'Agendar cita', uso: 'La etiqueta de los botones y de las pestañas.', donde: 'Los cuatro botones, las pestañas y el modal.' },
  'Paragraphs/P - 16': { muestra: 'Filtra tus citas por profesional o por fecha de atención.', uso: 'El texto base: párrafos, valores de campos y opciones de una lista.', donde: 'Campos de texto, Select, opciones de lista, calendario y modal.' },
  'Paragraphs/P - 16 Bold': { muestra: 'Profesional: Sara Restrepo', uso: 'Rótulos que anteceden un dato, enlaces y tarjetas de acceso.', donde: 'Enlaces, tarjetas, «Profesional:» y «Sede:» en la agenda.' },
  'Paragraphs/P - 16 B-Underline': { muestra: '¿Has olvidado tu contraseña?', uso: 'Un enlace cuando se interactúa con él: el subrayado lo distingue sin depender del color.', donde: 'Link y tarjetas al pasar el puntero.' },
  'Paragraphs/P - 14': { muestra: 'Día, mes y año con barras. Por ejemplo, 14/03/2027', uso: 'Texto secundario: ayudas, mensajes de error y navegación.', donde: 'Ayuda de los campos, cabecera, menú y modal.', aviso: 'Es el tamaño más pequeño del sistema: no lo uses en párrafos largos.' },
  'Paragraphs/P - 14 Underline': { muestra: 'Inicio', uso: 'Enlaces de menú y botones con apariencia de enlace, subrayados.', donde: 'Link menu y Button Link.' },
  'Paragraphs/P - 14 R Underline': { muestra: 'Inicio', uso: 'Un enlace de peso ligero, como una miga de navegación.', donde: 'Una sola vez, en el brief.' },
};

/** Qué controla cada medida de componente. */
export const medidas: Record<string, string> = {
  'Arrow/radius': 'Hace circular la flecha del calendario.',
  'Arrow/stroke': 'Grosor del borde de la flecha.',

  'Button/padding-x': 'Espacio a izquierda y derecha de la etiqueta.',
  'Button/padding-y': 'Espacio arriba y abajo de la etiqueta; da la altura cómoda para pulsar.',
  'Button/radius': 'Esquinas redondeadas que dan al botón su forma de píldora.',
  'Button/icon-gap': 'Separación entre el icono y la etiqueta.',
  'Button/stroke-press': 'Borde que aparece al presionar un botón principal, secundario o sin fondo.',
  'Button/outline/stroke/default': 'Grosor del contorno en reposo.',
  'Button/outline/stroke/press': 'Contorno más grueso al presionar: avisa del estado sin depender del color.',
  'Button/ghost/stroke/default': 'Grosor del borde del botón sin fondo.',

  'CalendarCard/padding-x': 'Espacio interior a los lados de la tarjeta.',
  'CalendarCard/padding-y': 'Espacio interior arriba y abajo de la tarjeta.',
  'CalendarCard/gap/icon': 'Separación entre el icono del reloj y la hora.',
  'CalendarCard/gap/card': 'Separación entre los bloques de la tarjeta.',
  'CalendarCard/gap/content': 'Separación entre la hora y el detalle de la cita.',
  'CalendarCard/gap/text': 'Separación entre las líneas del detalle.',
  'CalendarCard/gap/label': 'Separación entre una etiqueta («Sede:») y su valor.',
  'CalendarCard/padding-content': 'Espacio arriba y abajo de la hora y del detalle.',
  'CalendarCard/padding-detail': 'Espacio entre la línea divisoria y el detalle.',
  'CalendarCard/radius': 'Esquinas redondeadas de la tarjeta.',
  'CalendarCard/stroke/default': 'Grosor del borde en reposo.',
  'CalendarCard/stroke/hover': 'Borde más grueso al pasar el puntero.',
  'CalendarCard/stroke/decorative': 'Línea que separa la hora de los datos del profesional.',

  'Link/padding-x': 'Espacio a los lados que amplía el área pulsable.',
  'Link/padding-y': 'Espacio arriba y abajo que amplía el área pulsable.',
  'Link/gap': 'Separación entre los elementos del enlace.',
  'Link/icon-gap': 'Separación entre el icono y el texto del enlace.',
  'LinkMenu/padding-x': 'Espacio a los lados de un enlace de menú.',

  'ListItem/padding-x': 'Espacio a los lados de cada opción.',
  'ListItem/padding-y': 'Espacio arriba y abajo de cada opción.',
  'ListItem/icon-gap': 'Separación entre el check y el texto de la opción.',

  'Card/stroke/default': 'Grosor del borde de la card.',
  'Card/stroke/hover': 'Grosor del borde bajo el puntero o con foco.',
  'Card/radius': 'Esquinas redondeadas de la card.',
  'Card/padding': 'Espacio interior de la card.',
  'Card/gap': 'Separación entre el icono y el título.',

  'Checkbox/gap': 'Separación entre la casilla y su etiqueta.',

  'Select/list-gap': 'Separación entre el campo y la lista desplegada.',
  'Select/list/radius': 'Esquinas redondeadas de la lista.',
  'Select/scrollbar/width': 'Ancho de la barra de desplazamiento.',
  'Select/scrollbar/radius': 'Esquinas redondeadas de la barra de desplazamiento.',
  'Tooltip/radius': 'Esquinas redondeadas del tooltip.',
  'Tooltip/padding-y': 'Espacio interior arriba y abajo del tooltip.',
  'Tooltip/padding-x': 'Espacio interior a los lados del tooltip.',
  'Tooltip/gap': 'Separación entre el tooltip y el elemento del que sale.',
  'Tooltip/arrow-width': 'Ancho de la base de la punta del tooltip.',
  'Tooltip/arrow-height': 'Largo de la punta del tooltip, de la base al vértice.',
  'DatePicker/day/stroke/today': 'Grosor del borde que marca la fecha de hoy.',
  'DatePicker/day/radius': 'Esquinas del día: lo hace circular.',
  'DatePicker/day/padding-x': 'Espacio interior a los lados del número del día.',
  'DatePicker/padding': 'Espacio interior del calendario desplegado.',
  'DatePicker/gap': 'Separación entre el mes, los días de la semana y las fechas.',
  'DatePicker/radius': 'Esquinas redondeadas del calendario desplegado.',
  'DatePicker/actions-gap': 'Separación entre las flechas de mes anterior y siguiente.',
  'DatePicker/grid-gap': 'Separación entre filas de días.',
  'DatePicker/weekday/stroke/divider': 'Grosor de la línea bajo las iniciales de los días.',
  'DatePicker/weekday/stroke/active': 'Grosor de la línea bajo el día de la semana de la fecha elegida.',
  'Modal/padding': 'Relleno interior del modal.',
  'Modal/gap': 'Separación entre los bloques del modal: cierre, texto, campos y acciones.',
  'Modal/radius': 'Esquinas redondeadas del modal.',
  'Modal/text-gap': 'Separación entre icono, título y descripción.',
  'Modal/actions-gap': 'Separación entre los botones del modal.',
  'Modal/fields-gap': 'Separación entre los campos del modal de filtro.',

  'Tab/padding-x': 'Espacio a los lados del texto de la pestaña.',
  'Tab/padding-y': 'Espacio arriba y abajo del texto de la pestaña.',
  'Tab/padding-down': 'Separación entre el texto de una subpestaña y su línea.',
  'Tab/base/radius-up': 'Redondea solo las esquinas superiores de la pestaña.',
  'Tab/base/stroke': 'Grosor del contorno de la pestaña.',
  'Tab/subtab/stroke': 'Grosor de la línea bajo una subpestaña.',
  'Tab/subtab/stroke-selected': 'Línea más gruesa bajo la subpestaña seleccionada: se distingue sin depender del color.',

  'TextFields/padding-x': 'Espacio interior a los lados del campo.',
  'TextFields/padding-y': 'Espacio interior arriba y abajo del campo.',
  'TextFields/padding-placeholder': 'Margen alrededor de la etiqueta y del valor.',
  'TextFields/Placeholder-gap': 'Separación entre la etiqueta y el asterisco de obligatorio.',
  'TextFields/icon-gap': 'Separación entre el texto y el icono del campo.',
  'TextFields/input-radius': 'Esquinas redondeadas del campo.',
  'TextFields/Stroke/default': 'Grosor del borde en reposo.',
  'TextFields/Stroke/highlight': 'Borde más grueso al enfocar o cuando hay un error.',

  'stroke-focus': 'Grosor del indicador de foco en todo el sistema.',
  'focus-radius': 'Esquinas del indicador de foco.',
};

/** Estilos de efecto. */
export const sombras: Record<string, { uso: string; donde: string }> = {
  Shadow: { uso: 'Separa un bloque del fondo: tarjetas, calendario y modal.', donde: 'Card, Card agenda y Calendario selector.' },
  'Shadow Number': { uso: 'Destaca los marcadores numerados de las anotaciones. No es para componentes del producto.', donde: 'Documentación de la página Librería (componentes Number e Info).' },
  'Shadow List': { uso: 'Hace flotar una lista desplegada por encima del contenido que queda debajo.', donde: 'Select y Select list.' },
};

export const degradado = { uso: 'Franja decorativa de marca. No pongas texto ni información encima: el contraste cambia a lo largo del color.', donde: 'Un bloque del brief.' };

export const rejilla = { uso: 'Ordena las pantallas de escritorio: alinea el contenido a columnas y deja el mismo aire entre ellas.', donde: 'Pantallas «Iniciar sesión», «Asignación de cita» y «Servicios a un clic» del brief.' };
