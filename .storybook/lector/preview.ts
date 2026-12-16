// Parte del iframe: apunta lo que oiría el lector mientras corre cada story y lo manda al panel.
import { addons } from 'storybook/preview-api';
import { EVENTO_PEDIR, EVENTO_REGISTRO, type Registro } from './tipos';
import { iniciar, type Sesion } from './motor';

const canal = () => {
  try {
    return addons.getChannel();
  } catch {
    return undefined; // sin canal (por ejemplo, en una prueba aislada) el registro sigue funcionando
  }
};

let ultimo: Registro | undefined;
let sesionActual: Sesion | undefined;
let quitarPasos: (() => void) | undefined;

const emitir = (registro: Registro) => {
  ultimo = registro;
  canal()?.emit(EVENTO_REGISTRO, registro);
};


type Contexto = { id: string; canvasElement: HTMLElement; viewMode?: string; parameters: { lectorPantalla?: unknown } };

/** `parameters.lectorPantalla: false` lo desactiva en una story. En Docs no corre. */
const activo = ({ viewMode, parameters }: Contexto) => viewMode !== 'docs' && parameters.lectorPantalla !== false;

let escuchando = false;

export const beforeEach = (contexto: Contexto) => {
  if (!activo(contexto)) return;
  // El panel pide el último registro al abrirse o al cambiar de story, por si ya terminó.
  if (!escuchando) {
    escuchando = true;
    canal()?.on(EVENTO_PEDIR, (storyId: string) => { if (ultimo?.storyId === storyId) canal()?.emit(EVENTO_REGISTRO, ultimo); });
  }
  sesionActual = iniciar(contexto.id, contexto.canvasElement, emitir);
  emitir(sesionActual.registro);

  // Cada `step()` de la story abre un paso nuevo en el panel.
  // La llamada llega más de una vez (al empezar y al terminar): cada `id` abre un solo paso.
  const vistos = new Set<string>();
  const alPaso = (llamada: { id?: string; method?: string; args?: unknown[] }) => {
    if (llamada?.method !== 'step' || typeof llamada.args?.[0] !== 'string' || (llamada.id && vistos.has(llamada.id))) return;
    if (llamada.id) vistos.add(llamada.id);
    // Storybook repite la llamada con otro id al terminarla: el mismo título seguido es el mismo paso.
    const sesion = sesionActual;
    if (sesion && sesion.registro.pasos[sesion.registro.pasos.length - 1]?.titulo !== llamada.args[0]) sesion.nuevoPaso(llamada.args[0]);
  };
  canal()?.on('storybook/instrumenter/call', alPaso);
  quitarPasos = () => canal()?.off('storybook/instrumenter/call', alPaso);
};

export const afterEach = async (contexto: Contexto) => {
  quitarPasos?.();
  quitarPasos = undefined;
  if (!activo(contexto) || !sesionActual) return;
  const sesion = sesionActual;
  sesionActual = undefined;
  await sesion.terminar();
};
