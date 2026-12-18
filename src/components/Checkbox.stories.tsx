import preview from '../../.storybook/preview';
import { expect } from 'storybook/test';
import { Checkbox } from '.';
import { a11y, States } from './docs';
import { esperarFoco } from './pruebas';

const meta = preview.meta({
  title: 'Componentes/Formularios/Controles de selección/Checkbox',
  component: Checkbox,
  tags: ['autodocs'],
  args: { label: 'Acepto' },
  parameters: a11y({
    figma: '2411-11618',
    uso: [
      'Permite marcar o desmarcar una opción de forma independiente. Tiene dos formas en Figma:',
      '| Componente (Figma) | Cuándo usarlo | En código |\n|---|---|---|\n| `Checkbox + text` | Una casilla con su etiqueta visible: aceptar términos, elegir opciones de una lista | `<Checkbox label="…" />` |\n| `Checkbox` | Solo la casilla, cuando otro texto cercano ya la nombra (por ejemplo, una fila de tabla) | `<Checkbox hideLabel label="…" />` |',
      'Estados: sin marcar (`Unchecked`), marcada (`Checked`) y mixta (`Indeterminate`), cada una en Default, Hovered, Focused y Disabled. La mixta (`indeterminate`) la usa una casilla que resume un grupo cuando solo algunas de sus opciones están marcadas. Las variables son las `Checkbox/*` de Figma; el texto usa `Paragraphs/P - 20` y es igual marcado o sin marcar.',
    ].join('\n\n'),
    teclado: '`Tab` llega a la casilla y `Espacio` la marca o desmarca. Pulsar la etiqueta también la marca. Una casilla deshabilitada no recibe el foco.',
    lector: '`<input type="checkbox">` real con el dibujo de Figma encima: anuncia su etiqueta y si está marcada. El `Checkbox` solo (`hideLabel`) usa la etiqueta como nombre accesible, aunque no se vea.',
    wcag: '1.3.1 (A) · 1.4.1 (A) · 2.1.1 (A) · 2.4.3 (A) · 2.5.3 (A) · 4.1.2 (A) · 2.4.7 (AA) · 2.4.11 (AA) · 2.5.8 (AA)',
    extra: 'El estado marcado no depende solo del color: cambia el dibujo de la casilla (relleno con marca). En contraste forzado la casilla toma los colores del sistema.',
  }),
});

export const Estados = meta.story({
  render: () => (
    <>
      <States title="Checkbox + text" ancho={1.9} states={[{ name: 'Unchecked' }, { name: 'Checked' }, { name: 'Disabled', disabled: true }, { name: 'Disabled · Checked', disabled: true }]}
        render={(s) => <Checkbox label="Acepto" defaultChecked={s.name.endsWith('Checked') && s.name !== 'Unchecked'} disabled={s.disabled} />} />
      {[false, true, 'mixta'].map((marcada) => (
        <States key={String(marcada)} title={marcada === 'mixta' ? 'Checkbox · Indeterminate' : marcada ? 'Checkbox · Active' : 'Checkbox · Inactive'}
          states={[{ name: 'Default' }, { name: 'Hovered', force: 'Hovered' }, { name: 'Disabled', disabled: true }, { name: 'Focused', force: 'Focused' }]}
          render={(s) => <Checkbox hideLabel label={`${marcada === 'mixta' ? 'Mixta' : marcada ? 'Marcada' : 'Sin marcar'} ${s.name}`} defaultChecked={marcada === true} indeterminate={marcada === 'mixta'} disabled={s.disabled} data-state={s.force} />} />
      ))}
    </>
  ),
  play: async ({ canvas, userEvent, step }) => {
    const [unchecked, checked, disabled, disabledChecked] = canvas.getAllByRole('checkbox', { name: 'Acepto' });
    await step('Tab llega a la casilla', async () => {
      await userEvent.tab();
      await expect(unchecked).toHaveFocus();
      await esperarFoco('checkbox, Acepto, not checked');
    });
    await step('Espacio marca y desmarca', async () => {
      await userEvent.keyboard(' ');
      await expect(unchecked).toBeChecked();
      await userEvent.keyboard(' ');
      await expect(unchecked).not.toBeChecked();
    });
    await step('Una casilla marcada se anuncia como marcada', async () => {
      await userEvent.tab();
      await expect(checked).toHaveFocus();
      await esperarFoco('checkbox, Acepto, checked');
    });
    await step('Las deshabilitadas están deshabilitadas y Tab salta a la casilla siguiente', async () => {
      await expect(disabled).toBeDisabled();
      await expect(disabledChecked).toBeDisabled();
      await expect(disabledChecked).toBeChecked();
      await expect(canvas.getByRole('checkbox', { name: 'Mixta Disabled' })).toBeDisabled();
      await userEvent.tab();
      await expect(canvas.getByRole('checkbox', { name: 'Sin marcar Default' })).toHaveFocus();
    });
    await step('La casilla sola tiene nombre y foco visible real (2px)', async () => {
      const sola = canvas.getByRole('checkbox', { name: 'Sin marcar Default' });
      await esperarFoco('checkbox, Sin marcar Default, not checked');
      await expect(getComputedStyle(sola).outlineStyle).toBe('solid');
      await expect(getComputedStyle(sola).outlineWidth).toBe('2px');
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
    await step('La casilla mixta se anuncia como parcialmente marcada', async () => {
      const mixta = canvas.getByRole('checkbox', { name: 'Mixta Default' });
      await expect(mixta).toBePartiallyChecked();
      // No se fija una frase del lector simulado: lee una copia del DOM que no conserva `indeterminate` y dice
      // «not checked». Con NVDA debe oírse «parcialmente marcada»: queda en la prueba manual.
    });
    await step('Espacio sobre la mixta la marca y deja de ser parcial', async () => {
      const mixta = canvas.getByRole('checkbox', { name: 'Mixta Default' });
      mixta.focus();
      await userEvent.keyboard(' ');
      await expect(mixta).toBeChecked();
      await expect(mixta).not.toBePartiallyChecked();
    });
  },
});
