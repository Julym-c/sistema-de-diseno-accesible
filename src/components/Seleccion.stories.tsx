import preview from '../../.storybook/preview';
import { expect } from 'storybook/test';
import { Checkbox, ListBox } from '.';
import { a11y, States } from './docs';

const meta = preview.meta({
  title: 'Componentes/Formularios/Selección',
  component: ListBox,
  tags: ['autodocs'],
  args: { label: 'Sede', options: [{ value: 'molinos', label: 'Ips Sura los Molinos' }, { value: 'centro', label: 'Sede centro' }, { value: 'norte', label: 'Sede norte', disabled: true }] },
  parameters: a11y({
    figma: '2126-9783',
    uso: [
      '`List item` presenta opciones o acciones en listas desplegables. También aquí: `Checkbox` / `Checkbox + text`.',
      'Comparte apariencia en tres componentes, pero su semántica depende del contenedor:',
      '| Contenedor | Uso | Semántica |\n|---|---|---|\n| `Select` | Elegir uno o varios valores predefinidos: ciudad, sede, tipo de documento | `listbox` / `option` (o `<select>` nativo) |\n| `Combobox` | Filtrar escribiendo: profesionales, municipios, instituciones | `combobox` + `listbox` / `option` |\n| `Dropdown Menu` | Ejecutar acciones: editar, eliminar, descargar | `menu` / `menuitem` |',
      'No usar `role="menu"` para elegir valores, ni roles de selección para acciones. En este Storybook están implementadas la lista de selección (`listbox`) y el `Select` (ver **Formularios / Select**).',
    ].join('\n\n'),
    teclado: 'Lista: flechas arriba/abajo, `Home`, `End`, `Enter` o `Espacio`. Casilla: `Tab` y `Espacio`.',
    lector: 'Comunica rol, nombre y estado: `role="listbox"` y `role="option"` con `aria-selected`. Casilla nativa `<input type="checkbox">` (el dibujo lo pone el navegador, con colores del sistema).',
    wcag: '1.3.2 (A) · 1.4.1 (A) · 2.1.1 (A) · 2.4.3 (A) · 2.4.4 (A) · 2.5.3 (A) · 4.1.2 (A) · 2.4.7 (AA) · 2.4.11 (AA)',
  }),
});

export const ListItem = meta.story({
  name: 'List item',
  play: async ({ canvas, userEvent }) => {
    await userEvent.tab();
    await userEvent.keyboard('{ArrowDown}{Enter}');
    await expect(canvas.getByRole('option', { name: 'Sede centro' })).toHaveAttribute('aria-selected', 'true');
  },
});
export const CheckboxStory = meta.story({
  name: 'Checkbox',
  render: () => (
    <States title="Checkbox + text" states={[{ name: 'Unchecked' }, { name: 'Checked' }, { name: 'Disabled', disabled: true }]}
      render={(s) => <Checkbox label="Acepto" defaultChecked={s.name === 'Checked'} disabled={s.disabled} />} />
  ),
  play: async ({ canvas, userEvent }) => {
    const [first] = canvas.getAllByRole('checkbox');
    await userEvent.click(first);
    await expect(first).toBeChecked();
  },
});
