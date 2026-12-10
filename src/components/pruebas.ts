import type { StoryContext } from '@storybook/react-vite';
import { expect } from 'storybook/test';

/** Lo que usan las pruebas compartidas del contexto de una story. */
export type Contexto = Pick<StoryContext, 'canvas' | 'userEvent' | 'step' | 'args'>;

/** Patrón APG «Button»: `Tab` llega y `Enter` y `Espacio` activan `args.onClick`. */
export async function probarBoton({ canvas, userEvent, step, args }: Contexto, nombre: string) {
  await step('Tab llega al botón, que se nombra con su texto', async () => {
    await userEvent.tab();
    await expect(canvas.getByRole('button', { name: nombre })).toHaveFocus();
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
