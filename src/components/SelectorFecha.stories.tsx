import preview from '../../.storybook/preview';
import { expect, fn, waitFor } from 'storybook/test';
import { Calendar, CalendarDay, DateField } from '.';
import { a11y, States } from './docs';
import { recorrerConTab } from './pruebas';

const today = new Date(2026, 10, 4);
const sunday = (d: Date) => d.getDay() === 0;

const meta = preview.meta({
  title: 'Componentes/Calendario/Selector de fecha',
  component: DateField,
  tags: ['autodocs'],
  args: { label: '¿En que fecha deseas tener tu cita?', today, min: today, isDisabled: sunday, onChange: fn() },
  parameters: a11y({
      figma: '2144-1117',
      uso: 'Calendario que abre un campo de texto con opción de fecha (`Calendario selector` + `Numbers calendar selector`). La fecha se puede escribir como día/mes/año o elegir en el calendario. Es distinto del calendario de citas, que muestra la disponibilidad con pestañas y tarjetas.',
      teclado: 'El botón del campo despliega el calendario debajo, con el foco en la fecha seleccionada o en hoy. `←` `→` cambian de día, `↑` `↓` de semana, `Home` y `End` van al inicio y fin de la semana, `RePág` y `AvPág` cambian de mes (con `Shift`, de año). `Enter` o `Espacio` eligen; `Escape` cierra y devuelve el foco. Un clic fuera o salir con `Tab` también lo cierran. El título del mes despliega la lista de meses.',
      lector: 'El botón anuncia si el calendario está desplegado (`aria-expanded`). Diálogo no modal «Elegir fecha» con una cuadrícula (`role="grid"`) nombrada por el mes. Cada día se lee completo («viernes, 13 de noviembre de 2026»); hoy usa `aria-current="date"` y los días sin atención `aria-disabled="true"`. Flechas «Mes anterior» y «Mes siguiente».',
      wcag: '1.3.1 (A) · 2.1.1 (A) · 2.4.3 (A) · 3.3.1 (A) · 3.3.2 (A) · 4.1.2 (A) · 2.4.7 (AA) · 2.5.8 (AA) · 3.3.3 (AA)',
      extra: '**Decisiones de implementación (Figma no tiene especificación escrita de este calendario):** patrón de cuadrícula WAI-ARIA, desplegable bajo el campo como `Calendario desplegado` en Figma (no modal, a diferencia del ejemplo de la APG), lista de meses de 12 meses, textos de error y botón «Cerrar calendario» visible al recibir foco.\n\n**Atención (la prueba automática no lo detecta):** la inicial de una columna sin atención usa `Brand/Dark gray/400` sobre blanco, como en Figma; no llega a 4.5:1.',
    }),
});

export const Campo = meta.story({
  name: 'Campo con calendario',
  play: async ({ canvas, userEvent, args, step }) => {
    const input = canvas.getByRole('textbox', { name: /fecha/i });
    const button = canvas.getByRole('button', { name: 'Elegir fecha' });
    await step('El botón despliega el calendario con el foco en hoy', async () => {
      await userEvent.click(button);
      await expect(button).toHaveAttribute('aria-expanded', 'true');
      await expect(canvas.getByRole('button', { name: /miércoles, 4 de noviembre/i })).toHaveFocus();
    });
    await step('Elegir con flechas y Enter escribe la fecha y cierra', async () => {
      await userEvent.keyboard('{ArrowDown}{ArrowRight}{ArrowRight}{Enter}');
      await waitFor(() => expect(input).toHaveValue('13/11/2026'));
      await expect(args.onChange).toHaveBeenLastCalledWith(new Date(2026, 10, 13));
      await expect(canvas.queryByRole('dialog')).toBeNull();
    });
  },
});
/** Patrón APG «Date Picker», desplegado bajo el campo (no modal). */
export const Teclado = meta.story({
  name: 'Teclado · patrón Date Picker',
  render: (args) => (<><DateField {...args} /><button type="button" style={{ marginTop: 'var(--size-size-16)' }}>Continuar</button></>),
  play: async ({ canvas, userEvent, step }) => {
    const input = canvas.getByRole('textbox', { name: /fecha/i });
    const opener = canvas.getByRole('button', { name: 'Elegir fecha' });
    const focusOn = (name: RegExp) => expect(canvas.getByRole('button', { name })).toHaveFocus();
    const cerrado = async () => {
      await expect(canvas.queryByRole('dialog')).toBeNull();
      await expect(opener).toHaveAttribute('aria-expanded', 'false');
    };

    await step('Enter en el botón despliega el calendario con el foco en hoy', async () => {
      await userEvent.tab();
      await userEvent.tab();
      await expect(opener).toHaveFocus();
      await userEvent.keyboard('{Enter}');
      await focusOn(/miércoles, 4 de noviembre de 2026/i);
    });
    await step('Solo un día está en el orden de Tab', async () => {
      await expect(canvas.getByRole('grid').querySelectorAll('[tabindex="0"]')).toHaveLength(1);
    });
    await step('Flechas izquierda y derecha cambian de día', async () => {
      await userEvent.keyboard('{ArrowRight}');
      await focusOn(/jueves, 5 de noviembre de 2026/i);
      await userEvent.keyboard('{ArrowLeft}');
      await focusOn(/miércoles, 4 de noviembre de 2026/i);
    });
    await step('Flechas abajo y arriba cambian de semana', async () => {
      await userEvent.keyboard('{ArrowDown}');
      await focusOn(/miércoles, 11 de noviembre de 2026/i);
      await userEvent.keyboard('{ArrowUp}');
      await focusOn(/miércoles, 4 de noviembre de 2026/i);
    });
    await step('Inicio y Fin van al primer y último día de la semana', async () => {
      await userEvent.keyboard('{ArrowDown}{Home}');
      await focusOn(/domingo, 8 de noviembre de 2026/i);
      await userEvent.keyboard('{End}');
      await focusOn(/sábado, 14 de noviembre de 2026/i);
    });
    await step('AvPág y RePág cambian de mes', async () => {
      await userEvent.keyboard('{PageDown}');
      await focusOn(/lunes, 14 de diciembre de 2026/i);
      await expect(canvas.getByRole('grid', { name: 'Diciembre 2026' })).toBeVisible();
      await userEvent.keyboard('{PageUp}');
      await focusOn(/sábado, 14 de noviembre de 2026/i);
    });
    await step('Con Shift, AvPág y RePág cambian de año', async () => {
      await userEvent.keyboard('{Shift>}{PageDown}{/Shift}');
      await focusOn(/domingo, 14 de noviembre de 2027/i);
      await userEvent.keyboard('{Shift>}{PageUp}{/Shift}');
      await focusOn(/sábado, 14 de noviembre de 2026/i);
    });
    await step('Escape cierra y devuelve el foco al botón', async () => {
      await userEvent.keyboard('{Escape}');
      await cerrado();
      await expect(opener).toHaveFocus();
    });
    await step('Un clic fuera cierra el calendario', async () => {
      await userEvent.keyboard('{Enter}');
      await userEvent.click(document.body);
      await cerrado();
    });
    await step('Salir con Tab cierra el calendario', async () => {
      await userEvent.click(opener);
      canvas.getByRole('button', { name: 'Cerrar calendario' }).focus();
      await userEvent.tab();
      await expect(canvas.getByRole('button', { name: 'Continuar' })).toHaveFocus();
      await cerrado();
    });
    await step('Espacio elige, cierra y el botón dice la fecha', async () => {
      opener.focus();
      await userEvent.keyboard('{Enter}');
      await userEvent.keyboard('{ArrowDown}');
      await userEvent.keyboard(' ');
      await waitFor(() => expect(input).toHaveValue('11/11/2026'));
      await expect(opener).toHaveFocus();
      await expect(opener).toHaveAccessibleName(/cambiar fecha, miércoles, 11 de noviembre de 2026/i);
    });
    await step('Al abrir otra vez, el foco está en la fecha elegida', async () => {
      await userEvent.keyboard('{Enter}');
      await focusOn(/^miércoles, 11 de noviembre de 2026/i);
    });
  },
});
/** `Calendario desplegado` en Figma: debajo del campo, con su mismo ancho. */
export const Desplegado = meta.story({
  name: 'Calendario desplegado',
  args: { defaultValue: new Date(2026, 10, 13), required: true },
  decorators: [(Story) => <div style={{ minHeight: 'calc(var(--size-size-100) * 4 + var(--size-size-40))' }}><Story /></div>],
  play: async ({ canvas, userEvent, step }) => {
    const button = canvas.getByRole('button', { name: /cambiar fecha/i });
    await step('El botón despliega el calendario', async () => {
      await userEvent.click(button);
      await expect(button).toHaveAttribute('aria-expanded', 'true');
      await expect(canvas.getByRole('dialog', { name: 'Elegir fecha' })).toBeVisible();
    });
    await step('Aparece debajo del campo y con su mismo ancho', async () => {
      const box = canvas.getByRole('textbox').parentElement!.getBoundingClientRect();
      const popup = canvas.getByRole('dialog').getBoundingClientRect();
      await expect(popup.top).toBeGreaterThanOrEqual(box.bottom);
      await expect(Math.round(popup.width)).toBe(Math.round(box.width));
    });
    await step('El foco está en la fecha elegida', async () => {
      await expect(canvas.getByRole('button', { name: /^viernes, 13 de noviembre/i })).toHaveFocus();
    });
  },
});
export const FechaInvalida = meta.story({
  name: 'Error de formato',
  play: async ({ canvas, userEvent, step }) => {
    const input = canvas.getByRole('textbox');
    await step('Escribir una fecha que no existe', async () => {
      await userEvent.type(input, '31/02/2027');
      await userEvent.tab();
    });
    await step('Al salir del campo se anuncia el error y cómo corregirlo', async () => {
      await expect(input).toHaveAttribute('aria-invalid', 'true');
      await expect(input).toHaveAccessibleDescription(/día\/mes\/año/);
    });
  },
});
export const NoDisponible = meta.story({
  name: 'Fecha no disponible',
  play: async ({ canvas, userEvent, step }) => {
    await step('Escribir un domingo, sin atención', async () => {
      await userEvent.type(canvas.getByRole('textbox'), '08/11/2026');
      await userEvent.tab();
    });
    await step('Se anuncia que la fecha no está disponible', async () => {
      await expect(canvas.getByRole('textbox')).toHaveAccessibleDescription(/no está disponible/);
    });
  },
});
export const Deshabilitado = meta.story({
  args: { disabled: true },
  play: async ({ canvas, userEvent, step }) => {
    await step('Deshabilitado: ni el campo ni el botón reciben el foco', async () => {
      await expect(canvas.getByRole('textbox')).toBeDisabled();
      await expect(canvas.getByRole('button', { name: 'Elegir fecha' })).toBeDisabled();
      await userEvent.tab();
      await expect(canvas.getByRole('textbox')).not.toHaveFocus();
    });
  },
});
export const CalendarioMensual = meta.story({
  name: 'Calendario selector',
  render: () => <Calendar today={today} min={today} value={new Date(2026, 10, 13)} isDisabled={sunday} />,
  play: async ({ canvas, userEvent, step }) => {
    const month = () => canvas.getByRole('button', { name: /noviembre 2026/i });
    await step('No se puede ir a meses pasados ni elegir días sin atención', async () => {
      await expect(canvas.getByRole('button', { name: 'Mes anterior' })).toBeDisabled();
      await expect(canvas.getByRole('button', { name: /domingo, 8 de/i })).toHaveAttribute('aria-disabled', 'true');
    });
    await step('Escape cierra la lista de meses y devuelve el foco al título', async () => {
      await userEvent.click(month());
      await userEvent.keyboard('{Escape}');
      await expect(canvas.queryByRole('listbox')).toBeNull();
      await expect(month()).toHaveFocus();
    });
    await step('Elegir un mes en la lista actualiza la cuadrícula', async () => {
      await userEvent.click(month());
      await userEvent.keyboard('{ArrowDown}{Enter}');
      await expect(canvas.getByRole('grid', { name: 'Diciembre 2026' })).toBeVisible();
    });
  },
});
export const Numbers = meta.story({
  name: 'Numbers calendar',
  render: () => (
    <States title="Numbers calendar" states={['Default', 'Here', 'Hovered', 'Focused', 'Disabled', 'Selected'].map((name) => ({ name, force: name === 'Hovered' || name === 'Focused' ? name : undefined, disabled: name === 'Disabled' }) as const)}
      render={(s) => <CalendarDay day={4} label={`4 de noviembre, ${s.name}`} data-state={s.force} disabled={s.disabled} today={s.name === 'Here'} selected={s.name === 'Selected'} />} />
  ),
  play: async ({ canvas, userEvent, step }) => {
    const day = (state: string) => canvas.getByRole('button', { name: `4 de noviembre, ${state}` });
    await step('Hoy y la fecha elegida se anuncian, no solo se ven', async () => {
      await expect(day('Here')).toHaveAttribute('aria-current', 'date');
      await expect(day('Selected')).toHaveAttribute('aria-pressed', 'true');
    });
    await step('Tab recorre los días habilitados y salta el deshabilitado', async () => {
      await expect(day('Disabled')).toBeDisabled();
      await recorrerConTab(userEvent, ['Default', 'Here', 'Hovered', 'Focused', 'Selected'].map(day));
    });
  },
});
