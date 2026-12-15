// Motor del lector simulado. Escucha la story mientras corre su `play` y apunta lo que una persona
// oiría: la frase de cada elemento al recibir el foco, los avisos de regiones en vivo y la lectura
// de arriba abajo del estado final. Es una SIMULACIÓN (`@guidepup/virtual-screen-reader`): no
// sustituye a NVDA, JAWS ni VoiceOver.
//
// El lector virtual sustituye `focus`/`blur` y deja oyentes en `document`: si leyera el DOM real
// rompería las validaciones al perder el foco. Por eso lee una copia fuera de pantalla y, al
// terminar, restaura el prototipo y quita los oyentes que dejó.
import { Virtual } from '@guidepup/virtual-screen-reader';
import type { Evento, Paso, Prioridad, Registro } from './tipos';

const MAX_FRASES = 400;
const MAX_LECTURAS = 80;
/** Frases que se guardan para el panel: una lectura larga no aporta más. */
const MAX_PANEL = 150;

/** Las lecturas se hacen de una en una: cada una toca el prototipo del DOM. */
let cola: Promise<unknown> = Promise.resolve();
function enCola<T>(trabajo: () => Promise<T>): Promise<T> {
  const resultado = cola.then(trabajo, trabajo);
  cola = resultado.catch(() => undefined);
  return resultado;
}

const limpiarTexto = (texto: string | null | undefined) => (texto ?? '').replace(/\s+/g, ' ').trim();

// ───────────────────────────── lectura sobre una copia ─────────────────────────────

const METODOS = ['focus', 'blur', 'click', 'scrollIntoView'] as const;

/** Copia el estado que `cloneNode` no conserva (valor, marcado, diálogo abierto). */
function copiarEstado(origen: HTMLElement, copia: HTMLElement) {
  const a = [origen, ...origen.querySelectorAll<HTMLElement>('*')];
  const b = [copia, ...copia.querySelectorAll<HTMLElement>('*')];
  a.forEach((el, i) => {
    const gemelo = b[i];
    if (!gemelo) return;
    if (el instanceof HTMLInputElement && gemelo instanceof HTMLInputElement) {
      gemelo.setAttribute('value', el.value);
      if (el.checked) gemelo.setAttribute('checked', '');
      else gemelo.removeAttribute('checked');
    } else if (el instanceof HTMLTextAreaElement) gemelo.textContent = el.value;
    else if (el instanceof HTMLSelectElement && gemelo instanceof HTMLSelectElement) {
      Array.from(el.options).forEach((o, k) => gemelo.options[k]?.toggleAttribute('selected', o.selected));
    } else if (el instanceof HTMLDialogElement) gemelo.toggleAttribute('open', el.open);
  });
}

export interface Lectura {
  /** Frase del elemento con foco, si el lector lo encontró. */
  foco?: string;
  /** Lectura de arriba abajo. */
  lectura: string[];
}

/** Lee `raiz` con el cursor virtual sobre una copia y devuelve la frase del elemento `foco`. */
export function leerCopia(raiz: HTMLElement, foco: Element | null): Promise<Lectura> {
  return enCola(async () => {
    const guardados = METODOS.flatMap((nombre) => [HTMLElement.prototype, Element.prototype].map((proto) => ({ proto, nombre, d: Object.getOwnPropertyDescriptor(proto, nombre) })));
    const oyentes: Array<[EventTarget, string, EventListenerOrEventListenerObject, boolean | AddEventListenerOptions | undefined]> = [];
    const anadir = EventTarget.prototype.addEventListener;
    EventTarget.prototype.addEventListener = function (this: EventTarget, tipo: string, oyente: EventListenerOrEventListenerObject | null, opciones?: boolean | AddEventListenerOptions) {
      if (oyente && (this === document || this === window || this === document.documentElement || this === document.body)) oyentes.push([this, tipo, oyente, opciones]);
      return anadir.call(this, tipo, oyente as EventListenerOrEventListenerObject, opciones);
    };

    const marcados = [raiz, ...raiz.querySelectorAll('*')];
    const copia = raiz.cloneNode(true) as HTMLElement;
    copiarEstado(raiz, copia);
    const gemelos = [copia, ...copia.querySelectorAll('*')];
    const marcado = foco ? gemelos[marcados.indexOf(foco)] ?? null : null;

    // Fuera de pantalla, pero visible para el árbol de accesibilidad (sin `display:none`).
    const anfitrion = document.createElement('div');
    anfitrion.style.cssText = 'position:fixed;inset-inline-start:-99999px;top:0;width:1280px;pointer-events:none';
    anfitrion.append(copia);
    document.body.append(anfitrion);

    // Con un diálogo modal abierto el resto de la página queda inerte: solo se lee el diálogo.
    const modal = raiz.querySelector('dialog:modal');
    const contenedor = (modal ? gemelos[marcados.indexOf(modal)] : null) ?? copia;

    const lector = new Virtual();
    try {
      await lector.start({ container: contenedor });
      let log = await lector.spokenPhraseLog();
      const esFin = (f?: string) => /^end of /i.test(f ?? '');
      let frase: string | undefined = marcado && lector.activeNode === marcado && !esFin(log.at(-1)) ? log.at(-1) : undefined;
      // Al llegar al final, `next()` repite la última frase sin moverse: esa repetición no cuenta.
      let leidas = log.length;
      // Algunos lectores vuelven al principio al terminar: si pasa, la lectura terminó.
      const primero = lector.activeNode;
      for (let i = 0; i < MAX_FRASES; i++) {
        const antes = lector.activeNode;
        const previa = log.at(-1);
        await lector.next();
        log = await lector.spokenPhraseLog();
        const nueva = log.at(-1);
        if (lector.activeNode === antes && nueva === previa) break;
        if (lector.activeNode === primero && !esFin(nueva)) break;
        leidas = log.length;
        if (marcado && lector.activeNode === marcado && !esFin(nueva)) frase = nueva;
      }
      const lectura = log.slice(0, leidas).map(limpiarTexto).filter(Boolean);
      return { foco: frase ? limpiarTexto(frase) : undefined, lectura };
    } finally {
      await lector.stop().catch(() => undefined);
      anfitrion.remove();
      EventTarget.prototype.addEventListener = anadir;
      for (const [destino, tipo, oyente, opciones] of oyentes) destino.removeEventListener(tipo, oyente, opciones);
      for (const { proto, nombre, d } of guardados) {
        const ahora = Object.getOwnPropertyDescriptor(proto, nombre);
        if (d && ahora?.value !== d.value) Object.defineProperty(proto, nombre, d);
      }
    }
  });
}

// ───────────────────────────── sesión de una story ─────────────────────────────

export interface Sesion {
  registro: Registro;
  /** Empieza un paso nuevo (`step()` de la story). */
  nuevoPaso(titulo: string): void;
  /** Espera a que acaben las lecturas pendientes y devuelve lo oído. */
  ahora(): Promise<{ foco?: string; avisos: Array<{ texto: string; prioridad: Prioridad }>; lectura: string[] }>;
  /** Cierra la sesión: lectura final del estado en que quedó la story. */
  terminar(): Promise<void>;
}

const REGION = '[role="status"], [role="alert"], [role="log"], [aria-live]';

function prioridadDe(region: Element): Prioridad | null {
  const vivo = region.closest('[aria-live]')?.getAttribute('aria-live');
  if (vivo === 'off') return null;
  if (region.getAttribute('role') === 'alert' || vivo === 'assertive') return 'assertive';
  return 'polite';
}

let activa: Sesion | null = null;

/** Sesión de la story que corre ahora. Falla si la story no la inició (parámetro `lectorPantalla: false`). */
export function sesion(): Sesion {
  if (!activa) throw new Error('El lector simulado no está activo en esta story.');
  return activa;
}

export function iniciar(storyId: string, raiz: HTMLElement, emitir: (r: Registro) => void): Sesion {
  const registro: Registro = { storyId, estado: 'leyendo', pasos: [{ titulo: 'Al cargar', eventos: [] }], lectura: [] };
  let lecturas = 0;
  let ultimoFoco: string | undefined;
  let ultimoElemento: Element | null = null;
  const textoDeRegion = new WeakMap<Element, string>();
  const avisosPendientes = new Set<Element>();

  const guardarLectura = (lectura: string[]) => {
    registro.lectura = lectura.slice(0, MAX_PANEL);
    registro.recortadas = Math.max(0, lectura.length - MAX_PANEL);
  };
  const paso = () => registro.pasos[registro.pasos.length - 1] as Paso;
  const apuntar = (evento: Evento, destino: Paso = paso()) => {
    destino.eventos.push(evento);
    emitir(registro);
  };

  // Si la ventana no tiene el foco del sistema el navegador no dispara `focusin`, pero `activeElement`
  // sí cambia: se mira al oír el evento, cada 25 ms y al cerrar cada paso.
  const revisarFoco = () => {
    const el = document.activeElement;
    if (!el || el === document.body || !raiz.contains(el) || el === ultimoElemento || lecturas >= MAX_LECTURAS) return;
    ultimoElemento = el;
    lecturas++;
    const destino = paso();
    void leerCopia(raiz, el).then(({ foco, lectura }) => {
      ultimoFoco = foco ?? '(sin frase: el elemento no está en el árbol de accesibilidad)';
      guardarLectura(lectura);
      apuntar({ tipo: 'foco', texto: ultimoFoco }, destino);
    });
  };
  document.addEventListener('focusin', revisarFoco, true);
  const reloj = setInterval(revisarFoco, 25);

  const soltarAvisos = () => {
    const destino = paso();
    for (const region of avisosPendientes) {
      const prioridad = prioridadDe(region);
      const texto = limpiarTexto(region.textContent);
      if (!prioridad || !texto || textoDeRegion.get(region) === texto) continue;
      textoDeRegion.set(region, texto);
      apuntar({ tipo: 'aviso', texto, prioridad }, destino);
    }
    avisosPendientes.clear();
  };
  const observador = new MutationObserver((cambios) => {
    for (const cambio of cambios) {
      const base = cambio.target instanceof Element ? cambio.target : cambio.target.parentElement;
      const region = base?.closest(REGION);
      if (region) avisosPendientes.add(region);
      cambio.addedNodes.forEach((nodo) => {
        if (nodo instanceof Element) {
          if (nodo.matches(REGION)) avisosPendientes.add(nodo);
          nodo.querySelectorAll(REGION).forEach((r) => avisosPendientes.add(r));
        }
      });
    }
    if (avisosPendientes.size) setTimeout(soltarAvisos, 0);
  });
  observador.observe(raiz, { childList: true, subtree: true, characterData: true });
  // Las regiones que ya traen texto al cargar no se anuncian: solo lo que cambia después.
  raiz.querySelectorAll(REGION).forEach((r) => textoDeRegion.set(r, limpiarTexto(r.textContent)));

  const api: Sesion = {
    registro,
    nuevoPaso(titulo) {
      revisarFoco();
      soltarAvisos();
      registro.pasos.push({ titulo, eventos: [] });
      emitir(registro);
    },
    async ahora() {
      revisarFoco();
      await new Promise((r) => setTimeout(r, 0));
      soltarAvisos();
      await cola;
      const avisos = paso().eventos.flatMap((e) => (e.tipo === 'aviso' ? [{ texto: e.texto, prioridad: e.prioridad }] : []));
      const { lectura } = await leerCopia(raiz, document.activeElement);
      return { foco: ultimoFoco, avisos, lectura };
    },
    async terminar() {
      revisarFoco();
      document.removeEventListener('focusin', revisarFoco, true);
      clearInterval(reloj);
      await new Promise((r) => setTimeout(r, 0));
      soltarAvisos();
      observador.disconnect();
      await cola;
      try {
        const final = await leerCopia(raiz, document.activeElement);
        guardarLectura(final.lectura);
        registro.estado = 'listo';
      } catch (error) {
        registro.estado = 'error';
        registro.error = error instanceof Error ? error.message : String(error);
      }
      emitir(registro);
      if (activa === api) activa = null;
    },
  };
  activa = api;
  return api;
}
