import horario from '../assets/caso/horario-despues.jpg';
import sede from '../assets/caso/sede-despues.jpg';
import { textClass } from '../tokens/names.js';
import { byName, resolve } from './datos';

/** Zona medida, en píxeles del frame de Figma (1280 de ancho). */
type Marca = { donde: string; token: string; zona: [x: number, y: number, ancho: number, alto: number] };
type Pantalla = { nombre: string; src: string; alto: number; marcas: Marca[] };

const ANCHO = 1280;

export const pantallas: Pantalla[] = [
  {
    nombre: 'Calendario de citas', src: horario, alto: 1152, marcas: [
      { donde: 'Margen lateral de la página', token: 'Size/Size/40', zona: [0, 188, 40, 916] },
      { donde: 'Lados de la pestaña', token: 'Tab/padding-x', zona: [40, 188, 24, 52] },
      { donde: 'Arriba y abajo de la pestaña', token: 'Tab/padding-y', zona: [64, 188, 136, 16] },
      { donde: 'Relleno del panel', token: 'Size/Size/16', zona: [40, 240, 16, 864] },
      { donde: 'Lados del botón', token: 'Button/padding-x', zona: [1028, 265, 24, 50] },
      { donde: 'Entre tarjetas de horario', token: 'Size/Size/16', zona: [81, 607, 1118, 16] },
      { donde: 'Relleno de la tarjeta', token: 'CalendarCard/padding-x', zona: [81, 471, 17, 136] },
    ],
  },
  {
    nombre: 'Asignación de cita', src: sede, alto: 870, marcas: [
      { donde: 'Del título de sección a sus campos', token: 'Size/Size/24', zona: [58, 344, 1164, 24] },
      { donde: 'Lados del título de sección', token: 'Size/Size/16', zona: [58, 304, 16, 40] },
      { donde: 'Entre campos en la rejilla', token: 'Size/Size/16', zona: [441, 368, 16, 132] },
      { donde: 'Entre secciones', token: 'Size/Size/16', zona: [58, 583, 1164, 16] },
      { donde: 'Lados del botón principal', token: 'Button/padding-x', zona: [74, 738, 24, 50] },
    ],
  },
];

const pct = (n: number, total: number) => `${(n / total) * 100}%`;

/** Las medidas señaladas sobre las pantallas del brief. La lista de debajo dice lo mismo sin depender del dibujo. */
export function UsoPantallas() {
  return (
    <>
      {pantallas.map((p) => (
        <figure key={p.nombre} className="fx-screen">
          <figcaption className={textClass('Paragraphs/P - 16 Bold')}>{p.nombre}</figcaption>
          <div className="fx-screen__view">
            <img src={p.src} alt={`Pantalla «${p.nombre}» con las medidas numeradas; se describen en la lista siguiente.`} />
            {p.marcas.map(({ donde, zona: [x, y, ancho, alto] }, i) => (
              <span key={donde} className="fx-screen__mark" aria-hidden="true" style={{ left: pct(x, ANCHO), top: pct(y, p.alto), width: pct(ancho, ANCHO), height: pct(alto, p.alto) }}>
                <span>{i + 1}</span>
              </span>
            ))}
          </div>
          <ol aria-label={`Medidas de ${p.nombre}`}>
            {p.marcas.map((m) => <li key={m.donde}>{m.donde}: <code>{m.token}</code> · {resolve(byName.get(m.token)!)}px</li>)}
          </ol>
        </figure>
      ))}
    </>
  );
}
