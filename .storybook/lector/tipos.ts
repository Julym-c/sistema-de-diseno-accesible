/** Lo que el panel «Lector de pantalla» recibe del iframe de la story. */
export const EVENTO_REGISTRO = 'lector/registro';
export const EVENTO_PEDIR = 'lector/pedir';
export const PANEL_ID = 'lector/panel';

export type Prioridad = 'polite' | 'assertive';

export type Evento =
  | { tipo: 'foco'; texto: string }
  | { tipo: 'aviso'; texto: string; prioridad: Prioridad };

export interface Paso {
  titulo: string;
  eventos: Evento[];
}

export interface Registro {
  storyId: string;
  /** Una simulación no es un lector real: el panel lo dice siempre. */
  estado: 'leyendo' | 'listo' | 'error';
  pasos: Paso[];
  /** Lectura de arriba abajo del estado final, con el cursor virtual. */
  lectura: string[];
  /** Frases que no caben en el panel (la lectura se recorta a las primeras). */
  recortadas?: number;
  error?: string;
}
