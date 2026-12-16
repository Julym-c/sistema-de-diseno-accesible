import preview from '../../.storybook/preview';
import { expect } from 'storybook/test';
import { Tabs } from '.';
import { esperarFoco } from './pruebas';
import { a11y } from './docs';

const meta = preview.meta({
  title: 'Componentes/Navegación/Tabs',
  component: Tabs,
  tags: ['autodocs'],
  args: {
    label: 'Gestión de citas',
    items: [
      { id: 'asignar', label: 'Asignación de cita', content: 'Contenido de asignación' },
      { id: 'cancelar', label: 'Cancelación', content: 'Contenido de cancelación' },
      { id: 'otro', label: 'No disponible', disabled: true },
    ],
  },
  parameters: a11y({
    figma: '2126-580',
    uso: [
      'Organizan contenido relacionado en la misma vista y marcan la sección activa. En Figma: `Tabs` y `Subtab`.',
      '| Variante | Cuándo usarla | Apariencia |\n|---|---|---|\n| Base (filled) | Se necesita una jerarquía visual definida | Seleccionada con fondo sólido; las demás con contorno |\n| `Subtab` | Navegación más ligera dentro de una sección | Sin fondo, con línea inferior |',
      'Ambas conservan la misma funcionalidad, semántica y navegación.',
    ].join('\n\n'),
    teclado: '`Tab` entra y sale del grupo; flechas izquierda/derecha, `Home` y `End` recorren y activan; las deshabilitadas se omiten. El calendario de citas usa activación manual.',
    lector: '`tablist`, `tab` (`aria-selected`, `aria-controls`) y `tabpanel` (`aria-labelledby`). Cada pestaña tiene una etiqueta descriptiva; no usar botones o enlaces sueltos para este patrón.',
    wcag: '1.3.1 (A) · 1.3.2 (A) · 2.1.1 (A) · 2.4.3 (A) · 4.1.2 (A) · 2.4.6 (AA) · 2.4.7 (AA) · 2.4.11 (AA)',
  }),
});

export const Base = meta.story({
  play: async ({ canvas, userEvent, step }) => {
    await step('Tab entra y flecha derecha activa la siguiente pestaña', async () => {
      await userEvent.tab();
      await userEvent.keyboard('{ArrowRight}');
      await expect(canvas.getByRole('tab', { name: 'Cancelación' })).toHaveAttribute('aria-selected', 'true');
      await expect(canvas.getByRole('tabpanel')).toHaveTextContent('Contenido de cancelación');
      await esperarFoco(/^tab, Cancelación, selected, /);
    });
  },
});
export const Subtab = meta.story({
  args: { variant: 'subtab', label: 'Días', items: [{ id: 'mie', label: 'Miércoles\n4 de noviembre' }, { id: 'jue', label: 'Jueves\n5 de noviembre' }, { id: 'vie', label: 'Viernes\n6 de noviembre', disabled: true }] },
  play: async ({ canvas, userEvent, step }) => {
    const tab = (name: RegExp) => canvas.getByRole('tab', { name });
    await step('Flecha derecha activa la siguiente pestaña', async () => {
      await userEvent.tab();
      await userEvent.keyboard('{ArrowRight}');
      await expect(tab(/jueves/i)).toHaveAttribute('aria-selected', 'true');
    });
    await step('Desde la última habilitada da la vuelta y salta la deshabilitada', async () => {
      await userEvent.keyboard('{ArrowRight}');
      await expect(tab(/miércoles/i)).toHaveFocus();
      await expect(tab(/viernes/i)).toHaveAttribute('aria-disabled', 'true');
    });
  },
});

/** Todos los comportamientos de teclado del patrón APG «Tabs» con activación automática. */
export const Teclado = meta.story({
  name: 'Teclado · patrón Tabs',
  play: async ({ canvas, userEvent, step }) => {
    const first = canvas.getByRole('tab', { name: 'Asignación de cita' });
    const second = canvas.getByRole('tab', { name: 'Cancelación' });
    const panel = canvas.getByRole('tabpanel');
    const active = async (tab: HTMLElement) => {
      await expect(tab).toHaveFocus();
      await expect(tab).toHaveAttribute('aria-selected', 'true');
      await expect(panel).toHaveAttribute('aria-labelledby', tab.id);
    };

    await step('El grupo tiene nombre y cada pestaña apunta a su panel', async () => {
      await expect(canvas.getByRole('tablist', { name: 'Gestión de citas' })).toBeVisible();
      await expect(first).toHaveAttribute('aria-controls', panel.id);
    });
    await step('Tab entra por la pestaña activa', async () => {
      await userEvent.tab();
      await active(first);
    });
    await step('Flecha derecha pasa a la siguiente y la activa', async () => {
      await userEvent.keyboard('{ArrowRight}');
      await active(second);
    });
    await step('Flecha derecha en la última da la vuelta y salta la deshabilitada', async () => {
      await userEvent.keyboard('{ArrowRight}');
      await active(first);
    });
    await step('Flecha izquierda en la primera va a la última habilitada', async () => {
      await userEvent.keyboard('{ArrowLeft}');
      await active(second);
    });
    await step('Inicio va a la primera y Fin a la última habilitada', async () => {
      await userEvent.keyboard('{Home}');
      await active(first);
      await userEvent.keyboard('{End}');
      await active(second);
    });
    await step('Tab sale del grupo hacia el panel', async () => {
      await userEvent.tab();
      await expect(panel).toHaveFocus();
    });
    await step('Shift+Tab vuelve a la pestaña activa', async () => {
      await userEvent.tab({ shift: true });
      await expect(second).toHaveFocus();
    });
  },
});
