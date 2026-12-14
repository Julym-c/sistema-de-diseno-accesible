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
    lector: 'Comunica rol, nombre y estado: `role="listbox"` y `role="option"` con `aria-selected`. Casilla: `<input type="checkbox">` real con el dibujo de Figma encima; anuncia su etiqueta y si está marcada. El `Checkbox` solo (`hideLabel`) usa la etiqueta como nombre accesible.',
    wcag: '1.3.2 (A) · 1.4.1 (A) · 2.1.1 (A) · 2.4.3 (A) · 2.4.4 (A) · 2.5.3 (A) · 4.1.2 (A) · 2.4.7 (AA) · 2.4.11 (AA)',
  }),
});

export const ListItem = meta.story({
  name: 'List item',
  play: async ({ canvas, userEvent, step }) => {
    await step('Flecha abajo y Enter eligen la segunda opción', async () => {
      await userEvent.tab();
      await userEvent.keyboard('{ArrowDown}{Enter}');
      await expect(canvas.getByRole('option', { name: 'Sede centro' })).toHaveAttribute('aria-selected', 'true');
    });
  },
});

/** Patrón APG «Listbox» de selección única. */
export const Teclado = meta.story({
  name: 'Teclado · patrón Listbox',
  play: async ({ canvas, userEvent, step }) => {
    const molinos = canvas.getByRole('option', { name: 'Ips Sura los Molinos' });
    const centro = canvas.getByRole('option', { name: 'Sede centro' });

    await step('La lista tiene nombre y Tab entra por la primera opción', async () => {
      await expect(canvas.getByRole('listbox', { name: 'Sede' })).toBeVisible();
      await userEvent.tab();
      await expect(molinos).toHaveFocus();
    });
    await step('Flecha abajo mueve el foco sin elegir', async () => {
      await userEvent.keyboard('{ArrowDown}');
      await expect(centro).toHaveFocus();
      await expect(centro).toHaveAttribute('aria-selected', 'false');
    });
    await step('Espacio elige la opción', async () => {
      await userEvent.keyboard(' ');
      await expect(centro).toHaveAttribute('aria-selected', 'true');
    });
    await step('Flecha arriba y Enter cambian la elección: solo queda una', async () => {
      await userEvent.keyboard('{ArrowUp}{Enter}');
      await expect(molinos).toHaveAttribute('aria-selected', 'true');
      await expect(centro).toHaveAttribute('aria-selected', 'false');
    });
    await step('Fin va a la última habilitada e Inicio a la primera', async () => {
      await userEvent.keyboard('{End}');
      await expect(centro).toHaveFocus();
      await userEvent.keyboard('{Home}');
      await expect(molinos).toHaveFocus();
    });
    await step('La opción deshabilitada se omite', async () => {
      await userEvent.keyboard('{ArrowDown}{ArrowDown}');
      await expect(molinos).toHaveFocus();
      await expect(canvas.getByRole('option', { name: 'Sede norte' })).toHaveAttribute('aria-disabled', 'true');
    });
  },
});
export const CheckboxStory = meta.story({
  name: 'Checkbox',
  render: () => (
    <>
      <States title="Checkbox + text" states={[{ name: 'Unchecked' }, { name: 'Checked' }, { name: 'Disabled', disabled: true }, { name: 'Disabled · Checked', disabled: true }]}
        render={(s) => <Checkbox label="Acepto" defaultChecked={s.name.endsWith('Checked') && s.name !== 'Unchecked'} disabled={s.disabled} />} />
      {[false, true].map((marcada) => (
        <States key={String(marcada)} title={marcada ? 'Checkbox · Active' : 'Checkbox · Inactive'}
          states={[{ name: 'Default' }, { name: 'Hovered', force: 'Hovered' }, { name: 'Disabled', disabled: true }, { name: 'Focused', force: 'Focused' }]}
          render={(s) => <Checkbox hideLabel label={`${marcada ? 'Marcada' : 'Sin marcar'} ${s.name}`} defaultChecked={marcada} disabled={s.disabled} data-state={s.force} />} />
      ))}
    </>
  ),
  play: async ({ canvas, userEvent, step }) => {
    const [unchecked, checked, disabled] = canvas.getAllByRole('checkbox', { name: 'Acepto' });
    await step('Tab llega a la casilla', async () => {
      await userEvent.tab();
      await expect(unchecked).toHaveFocus();
    });
    await step('Espacio marca y desmarca', async () => {
      await userEvent.keyboard(' ');
      await expect(unchecked).toBeChecked();
      await userEvent.keyboard(' ');
      await expect(unchecked).not.toBeChecked();
    });
    await step('Tab sigue a la siguiente y no se detiene en la deshabilitada', async () => {
      await userEvent.tab();
      await expect(checked).toHaveFocus();
      await userEvent.tab();
      await expect(disabled).not.toHaveFocus();
    });
    await step('Pulsar la etiqueta también marca', async () => {
      await userEvent.click(canvas.getAllByText('Acepto')[0]);
      await expect(unchecked).toBeChecked();
      await userEvent.click(canvas.getAllByText('Acepto')[0]);
      await expect(unchecked).not.toBeChecked();
    });
    await step('La casilla sola mide 24 × 24 y tiene nombre aunque no muestre texto', async () => {
      const sola = canvas.getByRole('checkbox', { name: 'Sin marcar Default' });
      await expect(sola.getBoundingClientRect().width).toBe(24);
      await expect(sola.getBoundingClientRect().height).toBe(24);
    });
  },
});
