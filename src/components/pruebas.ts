import type { StoryContext } from '@storybook/react-vite';
import { expect, waitFor } from 'storybook/test';
import { sesion } from '../../.storybook/lector/motor';

/** Lo que usan las pruebas compartidas del contexto de una story. */
export type Contexto = Pick<StoryContext, 'canvas' | 'userEvent' | 'step' | 'args'>;

/** Patrón APG «Button»: `Tab` llega y `Enter` y `Espacio` activan `args.onClick`. */
export async function probarBoton({ canvas, userEvent, step, args }: Contexto, nombre: string) {
  await step('Tab llega al botón, que se nombra con su texto', async () => {
    await userEvent.tab();
    await expect(canvas.getByRole('button', { name: nombre })).toHaveFocus();
    // Lector de pantalla: rol y nombre del botón.
    await esperarFoco(`button, ${nombre}`);
  });
  await step('Enter activa', async () => {
    await userEvent.keyboard('{Enter}');
    await expect(args.onClick).toHaveBeenCalledTimes(1);
  });
  await step('Espacio activa', async () => {
    await userEvent.keyboard(' ');
    await expect(args.onClick).toHaveBeenCalledTimes(2);
  });
}

/** `Tab` recorre en orden todos los elementos habilitados de una muestra de estados. */
export async function recorrerConTab(userEvent: Contexto['userEvent'], elementos: HTMLElement[]) {
  for (const elemento of elementos) {
    await userEvent.tab();
    await expect(elemento).toHaveFocus();
  }
}

/**
 * Lector de pantalla simulado (Guidepup, ver `.storybook/lector/`). Estas aserciones fallan si cambia
 * lo que una persona oiría. Es una simulación: no sustituye a NVDA, JAWS ni VoiceOver.
 * El panel «Lector de pantalla» muestra las mismas frases; `parameters.lectorPantalla: false` lo apaga.
 */

/** La frase con que el lector anuncia el elemento que recibió el foco por último. */
export async function esperarFoco(esperado: string | RegExp) {
  await waitFor(async () => {
    const { foco } = await sesion().ahora();
    await expect(foco, 'ningún elemento con foco ha sido leído').toBeDefined();
    if (typeof esperado === 'string') await expect(foco).toBe(esperado);
    else await expect(foco).toMatch(esperado);
  });
}

/** Un aviso de región en vivo (`role="status"`, `role="alert"`, `aria-live`) surgido en el paso actual. */
export async function esperarAviso(esperado: string | RegExp, prioridad?: 'polite' | 'assertive') {
  await waitFor(async () => {
    const { avisos } = await sesion().ahora();
    const hay = avisos.some((a) => (prioridad ? a.prioridad === prioridad : true) && (typeof esperado === 'string' ? a.texto === esperado : esperado.test(a.texto)));
    await expect(hay, `avisos oídos: ${JSON.stringify(avisos)}`).toBe(true);
  });
}

/** Una frase de la lectura de arriba abajo del estado actual (cursor virtual). */
export async function esperarLectura(esperado: string | RegExp) {
  const { lectura } = await sesion().ahora();
  const hay = lectura.some((f) => (typeof esperado === 'string' ? f === esperado : esperado.test(f)));
  await expect(hay, `lectura: ${JSON.stringify(lectura.slice(0, 40))}`).toBe(true);
}
