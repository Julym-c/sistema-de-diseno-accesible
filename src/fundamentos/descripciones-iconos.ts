/** Textos e iconos de la página `Fundamentos/Iconos y logo`. Edítalos aquí. */

export const intro = 'Los iconos y el logo de Figma, exportados como SVG. En código se usan con el componente Icon:';

export const ejemplo = `import { Icon } from '../components';

<Icon name="Calendar" />`;

export const tamanos = [
  { px: 24, icono: 'Calendar', uso: 'Tamaño por defecto: botones, enlaces, campos de texto, listas y calendarios.' },
  { px: 40, icono: 'check_circle', uso: 'Icono de estado del modal e icono de las tarjetas de servicio.' },
] as const;

export const familias = [
  {
    titulo: 'Interfaz',
    figma: 'Icons',
    uso: 'Acciones y ayudas dentro de los componentes. Toman el color del texto que los rodea.',
    prefijo: '',
    iconos: ['Add', 'Arrow Up', 'Arrow down', 'Arrow left', 'Arrow right', 'arrow_right_alt', 'Calendar', 'Check', 'Checkbox blank', 'Checkbox fill', 'Clock', 'Close', 'Drop down', 'Drop up', 'indeterminate_check_box', 'indeterminate_check_box_fill', 'Profile', 'Visibility', 'Visibility_off', 'Warning'],
  },
  {
    titulo: 'Estado',
    figma: 'Modal',
    uso: 'Resultado de una tarea, arriba del título del modal. El color acompaña, pero lo que pasó lo dice siempre el texto.',
    prefijo: '',
    iconos: ['cancel', 'check_circle'],
  },
  {
    titulo: 'Icons Sura',
    figma: 'Icons Sura',
    uso: 'Ilustran los servicios en las tarjetas. Tienen detalles en blanco, así que conservan sus propios colores y no cambian con el texto.',
    prefijo: 'Sura-',
    iconos: ['Calendar', 'Calendar Check', 'Credit', 'IPS', 'Library', 'List', 'Maletin', 'Medico', 'Profile'],
  },
];

export const accesibilidad = [
  { titulo: 'Con texto al lado', texto: 'El icono es decorativo. Icon ya lo oculta al lector de pantalla: no le añadas un nombre.' },
  { titulo: 'Solo en un botón', texto: 'Usa IconButton y escribe la acción en label («Cerrar»), no el nombre del dibujo («X»).' },
  { titulo: 'Para indicar un estado', texto: 'Ni el color ni el icono pueden ser la única señal. Acompáñalos con texto (WCAG 1.4.1).' },
  { titulo: 'Contraste', texto: 'Un icono necesario para entender o usar la interfaz pide 3:1 con su fondo (WCAG 1.4.11).' },
];

export const logo = {
  uso: 'Marca de SURA. Es informativo: se anuncia como «SURA».',
  codigo: '<Logo />',
};
