import preview from '../../.storybook/preview';
import { expect, fn, waitFor } from 'storybook/test';
import { Calendar, CalendarDay, DateField } from '.';
import { a11y, States } from './docs';
import { esperarAviso, esperarFoco, esperarLectura, recorrerConTab } from './pruebas';

const today = new Date(2026, 10, 4);
const sunday = (d: Date) => d.getDay() === 0;
const onSelect = fn();

const meta = preview.meta({
  title: 'Componentes/Calendario/Selector de fecha',
  component: DateField,
  tags: ['autodocs'],
  args: { label: '¿En que fecha deseas tener tu cita?', today, min: today, isDisabled: sunday, onChange: fn() },
  parameters: a11y({
      figma: '2144-1117',
      uso: 'Calendario que abre un campo de texto con opción de fecha (`Calendario selector` + `Numbers calendar selector`). La fecha se puede escribir como día/mes/año o elegir en el calendario. Es distinto del calendario de citas, que muestra la disponibilidad con pestañas y tarjetas.',
      teclado: 'El botón del campo despliega el calendario debajo, con el foco en la fecha seleccionada o en hoy. `←` `→` cambian de día, `↑` `↓` de semana, `Home` y `End` van al inicio y fin de la semana, `RePág` y `AvPág` cambian de mes (con `Shift`, de año). `Enter` o `Espacio` eligen; `Escape` cierra y devuelve el foco. Un clic fuera o salir con `Tab` también lo cierran. El título del mes despliega la lista de meses.',
      lector: 'El botón anuncia si el calendario está desplegado (`aria-expanded`). Diálogo no modal «Elegir fecha» con una cuadrícula (`role="grid"`) nombrada por el mes. Cada día se lee completo («viernes, 13 de noviembre de 2026»); la celda elegida lleva `aria-selected` y su botón se describe como «Fecha elegida» (no es un botón de alternar, sin `aria-pressed`); hoy usa `aria-current="date"` y los días sin atención `aria-disabled="true"`. Flechas «Mes anterior» y «Mes siguiente». La inicial de la columna se tacha y se lee «sin atención» solo si ese día de la semana no se atiende, no porque sus fechas ya hayan pasado. Los errores se anuncian al salir del campo y dicen cómo corregir: «Esa fecha ya pasó. Elige una fecha desde el 04/11/2026», «Ese día no hay atención. Elige otro día» y, si es obligatorio y queda vacío, «Escribe la fecha o elígela en el calendario».',
      wcag: '1.3.1 (A) · 2.1.1 (A) · 2.4.3 (A) · 3.3.1 (A) · 3.3.2 (A) · 4.1.2 (A) · 2.4.7 (AA) · 2.5.8 (AA) · 3.3.3 (AA)',
      extra: '**Decisiones de implementación (Figma no tiene especificación escrita de este calendario):** patrón de cuadrícula WAI-ARIA, desplegable bajo el campo como `Calendario desplegado` en Figma (no modal, a diferencia del ejemplo de la APG), lista de meses de 12 meses, textos de error y botón «Cerrar calendario» visible al recibir foco.',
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
      await expect(button).toHaveAttribute('aria-expanded', 'false');
      await expect(button).toHaveFocus();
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
      await esperarFoco(/miércoles, 4 de noviembre de 2026/);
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
      await expect(opener).toHaveAttribute('aria-expanded', 'true');
      await userEvent.click(document.body);
      await cerrado();
    });
    await step('Salir con Tab cierra el calendario', async () => {
      await userEvent.click(opener);
      await userEvent.tab();
      await expect(canvas.getByRole('button', { name: 'Cerrar calendario' })).toHaveFocus();
      await userEvent.tab();
      await expect(canvas.getByRole('button', { name: 'Continuar' })).toHaveFocus();
      await cerrado();
    });
    await step('Espacio elige, cierra y el botón dice la fecha', async () => {
      await userEvent.tab({ shift: true });
      await expect(opener).toHaveFocus();
      await userEvent.keyboard('{Enter}');
      await expect(opener).toHaveAttribute('aria-expanded', 'true');
      await userEvent.keyboard('{ArrowDown}');
      await userEvent.keyboard(' ');
      await waitFor(() => expect(input).toHaveValue('11/11/2026'));
      await cerrado();
      await expect(opener).toHaveFocus();
      await expect(opener).toHaveAccessibleName(/cambiar fecha, miércoles, 11 de noviembre de 2026/i);
    });
    await step('Al abrir otra vez, el foco está en la fecha elegida', async () => {
      await userEvent.keyboard('{Enter}');
      await focusOn(/^miércoles, 11 de noviembre de 2026/i);
    });
  },
});
/** Cómo se abre, se recorre y se cierra sin perder el foco. */
export const FocoYCierre = meta.story({
  name: 'Teclado · foco y cierre',
  play: async ({ canvas, userEvent, step }) => {
    const opener = canvas.getByRole('button', { name: 'Elegir fecha' });
    const onDay = () => waitFor(() => expect(document.activeElement).toHaveAttribute('data-date'));
    await step('El botón dice qué hace', async () => {
      await userEvent.tab();
      await userEvent.tab();
      await esperarFoco(/Elegir fecha/);
      await esperarFoco(/not expanded/);
      await esperarFoco(/has popup dialog/);
    });
    await step('Espacio en el botón abre el calendario', async () => {
      await userEvent.keyboard(' ');
      await expect(opener).toHaveAttribute('aria-expanded', 'true');
      await expect(canvas.getByRole('button', { name: /^miércoles, 4 de noviembre de 2026/i })).toHaveFocus();
    });
    await step('«Cerrar calendario» cierra y devuelve el foco al botón', async () => {
      await userEvent.tab();
      await userEvent.keyboard('{Enter}');
      await expect(canvas.queryByRole('dialog')).toBeNull();
      await expect(opener).toHaveFocus();
    });
    await step('«Mes siguiente» cambia de mes y se anuncia', async () => {
      await userEvent.keyboard('{Enter}');
      await userEvent.click(canvas.getByRole('button', { name: 'Mes siguiente' }));
      await expect(canvas.getByRole('grid', { name: 'Diciembre 2026' })).toBeVisible();
      await esperarAviso(/Diciembre 2026/, 'polite');
    });
    await step('«Mes anterior», al quedar deshabilitado, deja el foco en un día', async () => {
      await userEvent.click(canvas.getByRole('button', { name: 'Mes anterior' }));
      await expect(canvas.getByRole('button', { name: 'Mes anterior' })).toBeDisabled();
      await onDay();
    });
    await step('Con la lista de meses abierta, «Mes anterior» la cierra y el foco no se pierde', async () => {
      await userEvent.click(canvas.getByRole('button', { name: 'Mes siguiente' }));
      await userEvent.click(canvas.getByRole('button', { name: /diciembre 2026/i }));
      await expect(canvas.getByRole('listbox', { name: 'Mes' })).toBeVisible();
      await userEvent.click(canvas.getByRole('button', { name: 'Mes anterior' }));
      await expect(canvas.queryByRole('listbox')).toBeNull();
      await onDay();
    });
    await step('Escape en la lista de meses cierra solo la lista', async () => {
      await userEvent.click(canvas.getByRole('button', { name: /noviembre 2026/i }));
      await expect(canvas.getByRole('listbox', { name: 'Mes' })).toBeVisible();
      await userEvent.keyboard('{Escape}');
      await expect(canvas.queryByRole('listbox')).toBeNull();
      await expect(canvas.getByRole('dialog', { name: 'Elegir fecha' })).toBeVisible();
    });
    await step('Shift+Tab hasta salir del calendario lo cierra', async () => {
      for (let i = 0; i < 6 && opener.getAttribute('aria-expanded') === 'true'; i++) await userEvent.tab({ shift: true });
      await expect(opener).toHaveAttribute('aria-expanded', 'false');
      await expect(canvas.getByRole('textbox')).toHaveFocus();
    });
  },
});
/** Sin espacio debajo del campo, el calendario se abre hacia arriba. */
export const HaciaArriba = meta.story({
  name: 'Calendario hacia arriba',
  tags: ['!autodocs'],
  decorators: [(Story) => <div style={{ display: 'flex', alignItems: 'flex-end', minHeight: '100vh' }}><Story /></div>],
  play: async ({ canvas, userEvent, step }) => {
    await step('Se abre por encima del campo', async () => {
      await userEvent.click(canvas.getByRole('button', { name: 'Elegir fecha' }));
      const popup = canvas.getByRole('dialog', { name: 'Elegir fecha' });
      await expect(popup).toHaveAttribute('data-placement', 'top');
      await expect(popup.getBoundingClientRect().bottom).toBeLessThanOrEqual(canvas.getByRole('textbox').getBoundingClientRect().top);
    });
    await step('La lista de meses se desplaza por dentro: el desplegable no crece ni se sale de la pantalla', async () => {
      const popup = canvas.getByRole('dialog', { name: 'Elegir fecha' });
      const before = popup.getBoundingClientRect().height;
      await userEvent.click(canvas.getByRole('button', { name: /noviembre 2026/i }));
      const list = canvas.getByRole('listbox', { name: 'Mes' });
      await expect(list.scrollHeight).toBeGreaterThan(list.clientHeight);
      await expect(popup.getBoundingClientRect().height).toBeLessThanOrEqual(before);
      await expect(popup.getBoundingClientRect().top).toBeGreaterThanOrEqual(0);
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
    await step('El campo se anuncia como obligatorio', async () => {
      await userEvent.tab();
      await esperarFoco(/required/);
    });
    await step('El botón despliega el calendario', async () => {
      await userEvent.click(button);
      await expect(button).toHaveAttribute('aria-expanded', 'true');
      await expect(canvas.getByRole('dialog', { name: 'Elegir fecha' })).toBeVisible();
    });
    await step('Aparece debajo del texto de ayuda, sin taparlo, y con el ancho del campo', async () => {
      const box = canvas.getByRole('textbox').parentElement!.getBoundingClientRect();
      const popup = canvas.getByRole('dialog').getBoundingClientRect();
      await expect(popup.top).toBeGreaterThanOrEqual(canvas.getByText(/con barras/).getBoundingClientRect().bottom);
      await expect(Math.round(popup.width)).toBe(Math.round(box.width));
    });
    await step('El foco está en la fecha elegida', async () => {
      await expect(canvas.getByRole('button', { name: /^viernes, 13 de noviembre/i })).toHaveFocus();
      await esperarFoco(/viernes, 13 de noviembre de 2026.*Fecha elegida/);
      const elegida = canvas.getByRole('button', { name: /^viernes, 13 de noviembre/i });
      await expect(elegida).not.toHaveAttribute('aria-pressed');
      await expect(elegida.closest('td')).toHaveAttribute('aria-selected', 'true');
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
      await esperarAviso(/Escribe la fecha como día\/mes\/año/, 'assertive');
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
    await step('Se anuncia que ese día no hay atención', async () => {
      await expect(canvas.getByRole('textbox')).toHaveAttribute('aria-invalid', 'true');
      await expect(canvas.getByRole('textbox')).toHaveAccessibleDescription(/Ese día no hay atención. Elige otro día/);
      await esperarAviso(/Ese día no hay atención/, 'assertive');
    });
  },
});
export const FechaPasada = meta.story({
  name: 'Fecha que ya pasó',
  play: async ({ canvas, userEvent, step }) => {
    await step('Escribir una fecha anterior a hoy', async () => {
      await userEvent.type(canvas.getByRole('textbox'), '02/11/2026');
      await userEvent.tab();
    });
    await step('Se anuncia que ya pasó y desde cuándo se puede elegir', async () => {
      await expect(canvas.getByRole('textbox')).toHaveAttribute('aria-invalid', 'true');
      await expect(canvas.getByRole('textbox')).toHaveAccessibleDescription(/Esa fecha ya pasó. Elige una fecha desde el 04\/11\/2026/);
      await esperarAviso(/Esa fecha ya pasó/, 'assertive');
    });
  },
});
export const ObligatorioVacio = meta.story({
  name: 'Obligatorio sin fecha',
  args: { required: true },
  render: (args) => (<><DateField {...args} /><button type="button" style={{ marginTop: 'var(--size-size-16)' }}>Continuar</button></>),
  play: async ({ canvas, userEvent, step }) => {
    const input = canvas.getByRole('textbox');
    await step('Pasar del campo al botón del calendario todavía no es un error', async () => {
      await userEvent.tab();
      await userEvent.tab();
      await expect(canvas.getByRole('button', { name: 'Elegir fecha' })).toHaveFocus();
      await expect(input).not.toHaveAttribute('aria-invalid', 'true');
    });
    await step('Salir del selector sin fecha anuncia el error y cómo corregirlo', async () => {
      await userEvent.tab();
      await expect(canvas.getByRole('button', { name: 'Continuar' })).toHaveFocus();
      await expect(input).toHaveAttribute('aria-invalid', 'true');
      await expect(input).toHaveAccessibleDescription(/Escribe la fecha o elígela en el calendario/);
      await esperarAviso(/Escribe la fecha o elígela en el calendario/, 'assertive');
    });
    await step('Elegir una fecha quita el error', async () => {
      await userEvent.tab({ shift: true });
      await userEvent.keyboard('{Enter}');
      await userEvent.keyboard('{Enter}');
      await waitFor(() => expect(input).toHaveValue('04/11/2026'));
      await expect(input).not.toHaveAttribute('aria-invalid', 'true');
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
      await expect(canvas.getByRole('button', { name: 'Elegir fecha' })).not.toHaveFocus();
    });
  },
});
export const CalendarioMensual = meta.story({
  name: 'Calendario selector',
  render: () => <Calendar today={today} min={today} value={new Date(2026, 10, 13)} isDisabled={sunday} onSelect={onSelect} />,
  play: async ({ canvas, userEvent, step }) => {
    const month = () => canvas.getByRole('button', { name: /noviembre 2026/i });
    await step('No se puede ir a meses pasados ni elegir días sin atención', async () => {
      await expect(canvas.getByRole('button', { name: 'Mes anterior' })).toBeDisabled();
      const closed = canvas.getByRole('button', { name: /domingo, 8 de/i });
      await expect(closed).toHaveAttribute('aria-disabled', 'true');
      onSelect.mockClear();
      await userEvent.click(closed);
      closed.focus();
      await userEvent.keyboard('{Enter}');
      await userEvent.keyboard(' ');
      await expect(onSelect).not.toHaveBeenCalled();
    });
    await step('La inicial de la columna sin atención va tachada y su nombre lo dice', async () => {
      const header = canvas.getByRole('columnheader', { name: 'Domingo, sin atención' });
      await expect(getComputedStyle(header.querySelector('[aria-hidden]')!).textDecorationLine).toBe('line-through');
      const open = canvas.getByRole('columnheader', { name: 'Lunes' });
      await expect(getComputedStyle(open.querySelector('[aria-hidden]')!).textDecorationLine).toBe('none');
      await esperarLectura(/Domingo, sin atención/);
    });
    await step('Escape cierra la lista de meses y devuelve el foco al título', async () => {
      await userEvent.click(month());
      await expect(canvas.getByRole('listbox', { name: 'Mes' })).toBeVisible();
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
/** A fin de mes todos los martes y miércoles ya pasaron, pero esos días sí hay atención: su inicial no se tacha. */
export const FinDeMes = meta.story({
  name: 'Calendario a fin de mes',
  render: () => <Calendar today={new Date(2026, 10, 26)} min={new Date(2026, 10, 26)} isDisabled={sunday} />,
  play: async ({ canvas, step }) => {
    const decoration = (name: string) => getComputedStyle(canvas.getByRole('columnheader', { name }).querySelector('[aria-hidden]')!).textDecorationLine;
    await step('Las fechas que ya pasaron no se pueden elegir', async () => {
      await expect(canvas.getByRole('button', { name: /martes, 24 de noviembre/i })).toHaveAttribute('aria-disabled', 'true');
      await expect(canvas.getByRole('button', { name: /miércoles, 25 de noviembre/i })).toHaveAttribute('aria-disabled', 'true');
    });
    await step('Solo se tacha la inicial del día sin atención', async () => {
      await expect(decoration('Domingo, sin atención')).toBe('line-through');
      await expect(decoration('Martes')).toBe('none');
      await expect(decoration('Miércoles')).toBe('none');
      await expect(canvas.getAllByRole('columnheader', { name: /sin atención/ })).toHaveLength(1);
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
      await expect(day('Selected')).toHaveAccessibleDescription('Fecha elegida');
      await expect(day('Selected')).not.toHaveAttribute('aria-pressed');
    });
    await step('Tab recorre los días habilitados y salta el deshabilitado', async () => {
      await expect(day('Disabled')).toBeDisabled();
      await recorrerConTab(userEvent, ['Default', 'Here', 'Hovered', 'Focused', 'Selected'].map(day));
    });
  },
});
