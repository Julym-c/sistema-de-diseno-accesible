import preview from '../../.storybook/preview';
import { expect, fn, waitFor } from 'storybook/test';
import { Calendar, DateField } from '.';
import { a11y } from './docs';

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
      teclado: 'El botón del campo abre el calendario con el foco en la fecha seleccionada o en hoy. `←` `→` cambian de día, `↑` `↓` de semana, `Home` y `End` van al inicio y fin de la semana, `RePág` y `AvPág` cambian de mes (con `Shift`, de año). `Enter` o `Espacio` eligen; `Escape` cierra y devuelve el foco. El título del mes despliega la lista de meses.',
      lector: 'Diálogo «Elegir fecha» con una cuadrícula (`role="grid"`) nombrada por el mes. Cada día se lee completo («viernes, 13 de noviembre de 2026»); hoy usa `aria-current="date"` y los días sin atención `aria-disabled="true"`. Flechas «Mes anterior» y «Mes siguiente».',
      wcag: '1.3.1 (A) · 2.1.1 (A) · 2.4.3 (A) · 3.3.1 (A) · 3.3.2 (A) · 4.1.2 (A) · 2.4.7 (AA) · 2.5.8 (AA) · 3.3.3 (AA)',
      extra: '**Decisiones de implementación (Figma no tiene especificación escrita de este calendario):** patrón de cuadrícula WAI-ARIA, diálogo centrado, lista de meses de 12 meses, textos de error y botón «Cerrar calendario» visible al recibir foco.\n\n**Atención (la prueba automática no lo detecta):** la inicial de una columna sin atención usa `Brand/Dark gray/400` sobre blanco, como en Figma; no llega a 4.5:1.',
    }),
});

export const Campo = meta.story({
  name: 'Campo con calendario',
  play: async ({ canvas, userEvent, args }) => {
    const input = canvas.getByRole('textbox', { name: /fecha/i });
    const button = canvas.getByRole('button', { name: 'Elegir fecha' });
    await userEvent.click(button);
    await expect(canvas.getByRole('button', { name: /miércoles, 4 de noviembre/i })).toHaveFocus();
    await userEvent.keyboard('{ArrowDown}{ArrowRight}{ArrowRight}{Enter}');
    await waitFor(() => expect(input).toHaveValue('13/11/2026'));
    await expect(args.onChange).toHaveBeenLastCalledWith(new Date(2026, 10, 13));
    await expect(canvas.queryByRole('dialog')).toBeNull();
  },
});
export const FechaInvalida = meta.story({
  name: 'Error de formato',
  play: async ({ canvas, userEvent }) => {
    const input = canvas.getByRole('textbox');
    await userEvent.type(input, '31/02/2027');
    await userEvent.tab();
    await expect(input).toHaveAttribute('aria-invalid', 'true');
  },
});
export const NoDisponible = meta.story({
  name: 'Fecha no disponible',
  play: async ({ canvas, userEvent }) => {
    await userEvent.type(canvas.getByRole('textbox'), '08/11/2026');
    await userEvent.tab();
    await expect(canvas.getByRole('textbox')).toHaveAccessibleDescription(/no está disponible/);
  },
});
export const Deshabilitado = meta.story({
  args: { disabled: true },
  play: async ({ canvas }) => { await expect(canvas.getByRole('button', { name: 'Elegir fecha' })).toBeDisabled(); },
});
export const CalendarioMensual = meta.story({
  name: 'Calendario selector',
  render: () => <Calendar today={today} min={today} value={new Date(2026, 10, 13)} isDisabled={sunday} />,
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole('button', { name: 'Mes anterior' })).toBeDisabled();
    await expect(canvas.getByRole('button', { name: /domingo, 8 de/i })).toHaveAttribute('aria-disabled', 'true');
    await userEvent.click(canvas.getByRole('button', { name: /noviembre 2026/i }));
    await userEvent.keyboard('{ArrowDown}{Enter}');
    await expect(canvas.getByRole('grid', { name: 'Diciembre 2026' })).toBeVisible();
  },
});
