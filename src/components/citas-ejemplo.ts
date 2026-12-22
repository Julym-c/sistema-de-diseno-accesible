import type { Day, Slot } from '.';

/** Datos de ejemplo: dermatología, atención de 6:00 am a 8:00 pm y 7 profesionales que se turnan. */
export const PROFESIONALES = [
  'Leidy Marcela Buitrago Perez',
  'Alejandra María Cárdenas López',
  'Sara Restrepo Gómez',
  'Juan Camilo Ospina Vélez',
  'Carolina Zapata Henao',
  'Andrés Felipe Montoya Gil',
  'Santiago Arango Mejía',
];

let turno = 0;
const horarios = (...horas: string[]): Slot[] => horas.map((hora) => ({
  hora,
  acceso: 'Acceso directo Dermatólogo',
  profesional: PROFESIONALES[turno++ % PROFESIONALES.length],
  sede: 'Ips Sura los Molinos',
}));
const day = (id: string, label: string, slots: Slot[] = []): Day => ({ id, label, slots });

export const dias: Day[] = [
  day('04', 'Miércoles\n4 de noviembre', horarios('6:20 am', '11:00 am', '3:40 pm')),
  day('05', 'Jueves\n5 de noviembre', horarios('6:00 am', '6:40 am', '7:20 am', '8:40 am', '9:20 am', '10:40 am', '11:20 am', '1:00 pm', '2:20 pm', '3:00 pm', '4:20 pm', '5:40 pm', '6:20 pm', '7:40 pm')),
  day('06', 'Viernes\n6 de noviembre'),
  day('07', 'Sábado\n7 de noviembre', horarios('7:00 am', '10:20 am')),
  day('08', 'Domingo\n8 de noviembre'),
  day('09', 'Lunes\n9 de noviembre', horarios('1:20 pm', '2:40 pm', '4:00 pm', '6:00 pm')),
  day('10', 'Martes\n10 de noviembre'),
  day('11', 'Miércoles\n11 de noviembre', horarios('5:20 pm')),
  day('12', 'Jueves\n12 de noviembre', horarios('6:40 am', '8:00 am', '9:40 am', '12:20 pm', '2:00 pm', '3:20 pm', '5:00 pm', '7:00 pm')),
  day('13', 'Viernes\n13 de noviembre', horarios('12:40 pm', '4:40 pm', '7:20 pm')),
  day('14', 'Sábado\n14 de noviembre', horarios('6:00 am', '7:40 am', '9:00 am', '10:00 am', '11:40 am')),
  day('15', 'Domingo\n15 de noviembre'),
  day('16', 'Lunes\n16 de noviembre', horarios('6:20 am', '7:00 am', '8:20 am', '10:00 am', '11:00 am', '12:00 pm', '1:40 pm', '3:00 pm', '4:00 pm', '5:20 pm', '6:40 pm', '7:40 pm')),
];
