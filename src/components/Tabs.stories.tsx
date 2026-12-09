import preview from '../../.storybook/preview';
import { expect } from 'storybook/test';
import { Tabs } from '.';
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
  play: async ({ canvas, userEvent }) => {
    await userEvent.tab();
    await userEvent.keyboard('{ArrowRight}');
    await expect(canvas.getByRole('tab', { name: 'Cancelación' })).toHaveAttribute('aria-selected', 'true');
    await expect(canvas.getByRole('tabpanel')).toHaveTextContent('Contenido de cancelación');
  },
});
export const Subtab = meta.story({
  args: { variant: 'subtab', label: 'Días', items: [{ id: 'mie', label: 'Miércoles\n4 de noviembre' }, { id: 'jue', label: 'Jueves\n5 de noviembre' }, { id: 'vie', label: 'Viernes\n6 de noviembre', disabled: true }] },
});
