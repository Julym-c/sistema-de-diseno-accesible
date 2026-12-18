import exitoAntes from '../assets/caso/exito-antes.jpg';
import exitoDespues from '../assets/caso/exito-despues.jpg';
import horarioAntes from '../assets/caso/horario-antes.jpg';
import horarioDespues from '../assets/caso/horario-despues.jpg';
import loginAntes from '../assets/caso/login-antes.jpg';
import loginDespues from '../assets/caso/login-despues.jpg';
import sedeAntes from '../assets/caso/sede-antes.jpg';
import sedeDespues from '../assets/caso/sede-despues.jpg';
import serviciosAntes from '../assets/caso/servicios-antes.jpg';
import serviciosDespues from '../assets/caso/servicios-despues.jpg';
import sinCupoAntes from '../assets/caso/sin-cupo-antes.jpg';
import sinCupoDespues from '../assets/caso/sin-cupo-despues.jpg';

// Textos del apartado Introducción. Salen del Brief y de la sección `Sitio Web` de Figma.
// Las capturas tienen tapados los nombres, documentos y correos: no sustituirlas por originales.

export const perfiles = [
  'Personas con experiencia digital que esperan hacerlo rápido.',
  'Personas con poca experiencia tecnológica, que necesitan entender cada paso y sus consecuencias.',
  'Personas con discapacidad visual, que pueden usar lector de pantalla, ampliación o ajustes de visualización.',
  'Personas con discapacidad auditiva, que necesitan confirmaciones que no dependan del sonido.',
  'Personas con discapacidad motora, que pueden usar teclado, dispositivos alternativos o controles táctiles.',
  'Personas con necesidades cognitivas diversas, que requieren lenguaje sencillo y una secuencia clara.',
  'Personas mayores, con posibles cambios de visión, audición, movilidad o memoria.',
  'Personas que usan el celular, tienen conectividad limitada o hacen la gestión mientras atienden otras cosas.',
];

export const flujo = [
  'Entrar al portal de afiliados e iniciar sesión.',
  'Encontrar la opción de citas con especialista.',
  'Elegir el servicio, la ciudad y la sede.',
  'Consultar la disponibilidad.',
  'Elegir día, horario y profesional.',
  'Agendar la cita.',
  'Ver la confirmación con los detalles de la cita.',
];

type Captura = { src: string; alt: string };
export type Momento = {
  titulo: string;
  antes: Captura;
  despues: Captura;
  barrera: string;
  decision: string;
  criterios: string[];
};

export const momentos: Momento[] = [
  {
    titulo: 'Iniciar sesión',
    antes: { src: loginAntes, alt: 'Inicio de sesión actual. Al llegar a la contraseña se abre un teclado numérico en pantalla con los dígitos en desorden.' },
    despues: { src: loginDespues, alt: 'Inicio de sesión propuesto. Tres campos con etiqueta visible: tipo de identificación, número de identificación y contraseña, esta con un botón para mostrarla.' },
    barrera: 'La contraseña se escribe en un teclado en pantalla con los números desordenados: exige buscar cada dígito y apuntar con precisión.',
    decision: 'Un campo de contraseña normal, que se puede escribir con el teclado y revisar con el botón de mostrar.',
    criterios: ['2.1.1 Teclado', '3.3.8 Autenticación accesible (mínima)'],
  },
  {
    titulo: 'Encontrar el servicio',
    antes: { src: serviciosAntes, alt: 'Página «Servicios a un clic» actual. Entre los servicios más utilizados hay citas con médico general y con ayudas diagnósticas, pero ninguna tarjeta de citas con especialista.' },
    despues: { src: serviciosDespues, alt: 'Página «Servicios a un clic» propuesta, con una tarjeta «Solicitud y cancelación citas con especialista» y anotaciones de regiones y niveles de encabezado para desarrollo.' },
    barrera: 'No hay un acceso visible a las citas con especialista: la persona tiene que deducir en qué menú está.',
    decision: 'Una tarjeta propia entre los servicios más utilizados. La pantalla documenta además sus regiones y encabezados para desarrollo.',
    criterios: ['1.3.1 Información y relaciones', '2.4.6 Encabezados y etiquetas'],
  },
  {
    titulo: 'Elegir servicio, ciudad y sede',
    antes: { src: sedeAntes, alt: 'Formulario actual de asignación de citas, con tres listas nativas en mayúsculas para servicio, ciudad y sede y un botón «Consultar disponibilidad».' },
    despues: { src: sedeDespues, alt: 'Formulario propuesto, dividido en «Información del afiliado» y «Disponibilidad de atención». Las listas se presentan como preguntas: qué servicio necesitas, en qué ciudad deseas tomar el servicio y selecciona sede disponible.' },
    barrera: 'Antes de llegar aquí había una segunda verificación (documento, fecha de nacimiento y reCAPTCHA) aunque la sesión ya estaba iniciada. Los bloques y sus campos se distinguen poco.',
    decision: 'Se elimina la doble verificación. El formulario se agrupa en dos secciones y cada lista se formula como una pregunta.',
    criterios: ['3.3.2 Etiquetas o instrucciones', '3.3.7 Entrada redundante'],
  },
  {
    titulo: 'No hay disponibilidad',
    antes: { src: sinCupoAntes, alt: 'Ventana actual titulada «Mensaje de usuario», con un párrafo en mayúsculas que dice que no es posible atender por este medio y da una línea telefónica.' },
    despues: { src: sinCupoDespues, alt: 'Modal propuesto titulado «No se encuentra disponibilidad». Indica el servicio, la ciudad y la sede consultados, invita a consultar de nuevo o llamar, y tiene un botón «Entendido».' },
    barrera: 'El título no dice qué pasó y el mensaje va entero en mayúsculas. Tampoco recuerda qué se había consultado.',
    decision: 'El título nombra el problema, el texto repite servicio, ciudad y sede, y ofrece cómo continuar.',
    criterios: ['2.4.6 Encabezados y etiquetas', '3.3.3 Sugerencia ante errores'],
  },
  {
    titulo: 'Elegir día y horario',
    antes: { src: horarioAntes, alt: 'Disponibilidad actual. Un calendario mensual distingue los días por color y una lista desplegable mezcla el nombre de cada profesional con una fecha.' },
    despues: { src: horarioDespues, alt: 'Disponibilidad propuesta. Los días son pestañas con el día de la semana y la fecha, y cada horario es una tarjeta con hora, servicio, profesional, sede y un botón «Agendar cita».' },
    barrera: 'La disponibilidad se explica con colores, y para comparar opciones hay que cruzar un calendario, dos listas y una tabla en formato de 24 horas.',
    decision: 'Los días en pestañas y cada horario en una tarjeta con todos sus datos. Para acotar por profesional o por fecha está la búsqueda avanzada.',
    criterios: ['1.4.1 Uso del color', '2.1.1 Teclado'],
  },
  {
    titulo: 'Confirmación',
    antes: { src: exitoAntes, alt: 'Ventana actual titulada «Mensaje de usuario», con los datos de la cita en un solo párrafo en mayúsculas y tres botones, entre ellos uno rojo que dice «Cerrar».' },
    despues: { src: exitoDespues, alt: 'Modal propuesto titulado «¡Asignación de cita exitosa!», con un icono de verificación y una lista con hora, servicio, profesional y sede.' },
    barrera: 'El título genérico no dice si la cita quedó asignada, los datos van en un párrafo en mayúsculas y «Cerrar» aparece en rojo, como si fuera una acción peligrosa.',
    decision: 'El título confirma el resultado, los datos van en una lista con rótulos y se anuncia qué pasará después.',
    criterios: ['1.3.1 Información y relaciones', '2.4.3 Orden del foco'],
  },
];

const docs = (id: string) => `./?path=/docs/${id}--docs`;
const story = (id: string) => `./?path=/story/${id}`;

export const barreras = [
  { barrera: 'Campos sin etiqueta o sin instrucciones asociadas', respuesta: 'Etiqueta visible, ayuda y error asociados al campo', enlaces: [['Text fields', docs('componentes-formularios-text-fields')], ['Select', docs('componentes-formularios-select')]] },
  { barrera: 'Foco que se pierde al abrir un modal', respuesta: 'El foco entra en el diálogo y vuelve a quien lo abrió', enlaces: [['Modal', docs('componentes-contenedores-modal')]] },
  { barrera: 'Calendarios y horarios difíciles de usar', respuesta: 'Patrones de teclado de la APG y avisos para lectores de pantalla', enlaces: [['Calendario de citas', docs('componentes-calendario-calendario-de-citas')], ['Selector de fecha', docs('componentes-calendario-selector-de-fecha')]] },
  { barrera: 'Texto, bordes o foco con poco contraste', respuesta: 'Colores por tokens, con una prueba que mide cada combinación', enlaces: [['Contraste', story('fundamentos-accesibilidad--contraste-story')]] },
  { barrera: 'Controles que no funcionan con teclado', respuesta: 'Foco visible y teclas documentadas en cada componente', enlaces: [['Foco y teclado', story('fundamentos-accesibilidad--foco-y-teclado')]] },
];

export const curso = [
  { pide: 'Las pantallas y los estados del flujo, incluidos errores y mensajes de respuesta', hicimos: 'El flujo para pedir cita con especialista, con su antes y su después, y estados de error, sin disponibilidad y cita asignada.', enlaces: [['Antes y después', story('introducción--antes-y-despues-story')]] },
  { pide: 'Decisiones de color y tipografía, documentadas mediante tokens', hicimos: 'Variables primitivas, semánticas y de componente, y estilos de texto, sincronizados desde Figma.', enlaces: [['Tokens', story('fundamentos-tokens--color-semantico')]] },
  { pide: 'Dos componentes simples y un componente complejo, con sus estados y comportamientos', hicimos: 'Simples, entre otros, el botón y la casilla. Complejo, el calendario de citas.', enlaces: [['Button', docs('componentes-acciones-button')], ['Checkbox', docs('componentes-formularios-controles-de-selección-checkbox')], ['Calendario de citas', docs('componentes-calendario-calendario-de-citas')]] },
  { pide: 'Documentación para desarrollo: estructura y semántica, encabezados, orden de lectura y teclado, textos alternativos e indicaciones de interacción', hicimos: 'Anotaciones de regiones y encabezados en las pantallas de Figma, fichas por componente y la sección de accesibilidad de este Storybook.', enlaces: [['Accesibilidad', story('fundamentos-accesibilidad--foco-y-teclado')]] },
  { pide: 'Aplicar los módulos de IA para llevar componentes a código, probarlos y evaluar el resultado', hicimos: 'Componentes pasados de Figma a React con agentes de IA, pruebas de interacción en cada story, un lector de pantalla simulado y una auditoría de accesibilidad hecha por un agente distinto del que construye.', enlaces: [['Lectores de pantalla', story('fundamentos-accesibilidad--lectores')]] },
];

export const pendientes = [
  { titulo: 'Revisar antes de confirmar', detalle: 'El brief pide revisar los datos antes de confirmar. Hoy «Agendar cita» lleva directamente al mensaje de cita asignada.' },
  { titulo: 'Días sin cupo', detalle: 'En la agenda de Figma, los días sin cupo se distinguen sobre todo por el color gris. Conviene añadir una señal que no dependa del color.' },
  { titulo: 'Nombres de los servicios', detalle: '«Acceso directo dermatólogo» se mantiene del sitio actual. Falta comprobar que se entiende sin conocer el lenguaje de la EPS.' },
  { titulo: 'Celular y tableta', detalle: 'El brief contempla ambos, pero las pantallas del flujo están diseñadas en escritorio.' },
  { titulo: 'Sesión que expira', detalle: 'Es una de las barreras del brief y todavía no tiene pantalla ni estado diseñados.' },
  { titulo: 'Pruebas manuales', detalle: 'Faltan NVDA y zoom al 200 % y 400 %. El lector de pantalla simulado de Storybook no los sustituye.' },
];
