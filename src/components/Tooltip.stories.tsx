import type { StoryContext } from '@storybook/react-vite';
import preview from '../../.storybook/preview';
import { expect, waitFor } from 'storybook/test';
import { Select, Tooltip } from '.';
import type { TooltipPosition } from '.';
import { a11y } from './docs';
import { esperarFoco, esperarLectura } from './pruebas';

const texto = 'Permiso por protección temporal para personas migrantes venezolanas';

// El campo se arrima al lado contrario de donde sale el tooltip, para dejarle sitio.
const alinear = { Top: 'center', Bottom: 'center', Left: 'flex-end', Right: 'flex-start' };

const meta = preview.meta({
  title: 'Componentes/Contenedores/Tooltip',
  component: Tooltip,
  tags: ['autodocs'],
  args: { text: texto, children: null },
  argTypes: { children: { control: false }, enabled: { control: false } },
  // El caso real: un `Select` con un valor elegido que no cabe. El `Select` ya trae su `Tooltip`.
  render: ({ text, position = 'Top' }) => (
    <div style={{ display: 'flex', justifyContent: alinear[position], padding: 'calc(var(--size-size-100) + var(--size-size-20)) var(--size-size-0)' }}>
      {/* Ancho del Select en Figma (452 px), con tokens */}
      <div style={{ width: 'calc(var(--size-size-100) * 4 + var(--size-size-52))', maxWidth: '100%' }}>
        <Select key={text} label="Tipo de documento" helperText="Pasa el puntero o llega con Tab para ver el valor completo" tooltipPosition={position} defaultValue="largo" options={[{ value: 'largo', label: text }, { value: 'pa', label: 'Pasaporte' }]} />
      </div>
    </div>
  ),
  parameters: {
    layout: 'fullscreen',
    ...a11y({
      figma: '2444-12542',
      uso: [
        'Muestra completo un texto que se ve cortado con puntos suspensivos, como un valor largo en el `Select`. La punta señala el elemento del que sale.',
        '| `Position` | Dónde sale |\n|---|---|\n| `Top` (por defecto) | Encima, con la punta hacia abajo |\n| `Bottom` | Debajo, con la punta hacia arriba |\n| `Left` | A la izquierda, con la punta hacia la derecha |\n| `Right` | A la derecha, con la punta hacia la izquierda |',
        'Si en el lado pedido no cabe dentro de la ventana, pasa a otro. Se activa solo cuando hace falta con `enabled`. Variables: `Tooltip/*`; texto `Paragraphs/P - 14`.',
      ].join('\n\n'),
      teclado: 'Sale cuando el elemento recibe el foco. `Escape` lo cierra sin mover el foco. El tooltip nunca recibe el foco.',
      lector: 'Va con `aria-hidden="true"`: repite un texto que el lector ya lee en el elemento. No pongas aquí información nueva, ayuda ni errores.',
      wcag: '1.4.13 (AA) · 2.1.1 (A) · 1.4.3 (AA) · 1.4.10 (AA) · 1.4.11 (AA) · 2.4.11 (AA)',
      extra: 'También sale con el puntero (se puede pasar por encima) y, en pantallas táctiles, al tocar. No uses el atributo `title`: no sale con teclado ni en celular.',
    }),
  },
});

const probar = (hacia: string) => async ({ canvas, canvasElement, userEvent, step }: Pick<StoryContext, 'canvas' | 'canvasElement' | 'userEvent' | 'step'>) => {
    const campo = canvas.getByRole('combobox', { name: 'Tipo de documento' });
    const elemento = campo.closest<HTMLElement>('.ds-field__box')!;
    const caja = () => canvasElement.querySelector<HTMLElement>('.ds-tooltip');
    await step('El valor elegido no cabe en el campo y el tooltip arranca oculto', async () => {
      await expect(campo.scrollWidth).toBeGreaterThan(campo.clientWidth);
      await expect(caja()).toBeNull();
    });
    await step(`Con el foco sale ${hacia}`, async () => {
      await userEvent.tab();
      await waitFor(() => expect(caja()).toHaveTextContent(texto));
      const t = caja()!.getBoundingClientRect();
      const b = elemento.getBoundingClientRect();
      const lados = { Top: t.bottom <= b.top, Bottom: t.top >= b.bottom, Left: t.right <= b.left, Right: t.left >= b.right };
      const elegido = caja()!.dataset.position as TooltipPosition;
      await expect(lados[elegido], 'no tapa el elemento').toBe(true);
    });
    await step('El lector oye el campo con su valor completo, no el tooltip', async () => {
      await esperarFoco(/^combobox, Tipo de documento/);
      await esperarLectura(texto);
      await expect(caja()).toHaveAttribute('aria-hidden', 'true');
    });
    await step('Escape lo cierra y el foco no se mueve', async () => {
      await userEvent.keyboard('{Escape}');
      await waitFor(() => expect(caja()).toBeNull());
      await expect(campo).toHaveFocus();
    });
};

export const Top = meta.story({
  args: { position: 'Top' },
  play: probar('encima'),
});
export const Bottom = meta.story({
  args: { position: 'Bottom' },
  play: probar('debajo'),
});
export const Left = meta.story({
  args: { position: 'Left' },
  play: probar('a la izquierda'),
});
export const Right = meta.story({
  args: { position: 'Right' },
  play: probar('a la derecha'),
});
