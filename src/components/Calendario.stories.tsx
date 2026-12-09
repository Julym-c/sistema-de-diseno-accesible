import preview from '../../.storybook/preview';
import { expect, fn } from 'storybook/test';
import { AppointmentCalendar, ArrowButton, CalendarDay } from '.';
import { a11y, States } from './docs';

const leidy = { acceso: 'Acceso directo Dermatólogo', profesional: 'Leidy Marcela Buitrago Perez', sede: 'Ips Sura los Molinos' };
const alejandra = { ...leidy, profesional: 'Alejandra María Cárdenas López' };
const slots = [{ ...leidy, hora: '6:20 am' }, { ...alejandra, hora: '6:40 am' }, { ...leidy, hora: '7:20 am' }, { ...leidy, hora: '8:40 am' }];
const day = (id: string, label: string, available: typeof slots = []) => ({ id, label, slots: available });
const days = [
  day('04', 'Miércoles\n4 de noviembre', slots.slice(0, 2)),
  day('05', 'Jueves\n5 de noviembre', slots),
  day('06', 'Viernes\n6 de noviembre'),
  day('07', 'Sábado\n7 de noviembre', slots.slice(0, 1)),
  day('08', 'Domingo\n8 de noviembre'),
  day('09', 'Lunes\n9 de noviembre', slots.slice(1, 3)),
  day('10', 'Martes\n10 de noviembre'),
  day('11', 'Miércoles\n11 de noviembre', slots.slice(2)),
  day('12', 'Jueves\n12 de noviembre', slots.slice(0, 1)),
];

const meta = preview.meta({
  title: 'Componentes/Calendario/Calendario de citas',
  component: AppointmentCalendar,
  tags: ['autodocs'],
  args: { days, onSchedule: fn(), onSelectDay: fn(), onRetry: fn() },
  argTypes: { status: { control: 'inline-radio', options: ['ready', 'loading', 'error'] } },
  parameters: a11y({
    figma: '2320-5021',
    uso: [
      'Consulta de los días disponibles para agendar una cita y de los horarios de la fecha seleccionada. También `Arrow icons` y `Numbers calendar`.',
      '**Estructura:** navegación de días (flecha anterior, `Subtab` por día, flecha siguiente) y listado de horarios (contador y `Card agenda` con hora, atención, profesional, sede y «Agendar cita»).',
      '### Comportamiento',
      '- Los días van en orden cronológico. Los días sin disponibilidad siguen visibles, pero no se pueden seleccionar.\n- Las flechas laterales desplazan el rango por bloques y **no cambian la fecha seleccionada**. Se deshabilitan en el primer y último bloque, y permanecen visibles.\n- Al navegar con el teclado hasta un día fuera del rango visible, el calendario se desplaza solo.\n- Los horarios cambian únicamente al confirmar una fecha (`Enter`, `Espacio` o clic).',
      '| Estado del listado | Qué se ve |\n|---|---|\n| Disponible | Contador y tarjetas con su botón de agendamiento |\n| Actualización | Aviso de que los horarios se están actualizando |\n| Sin disponibilidad | Solo los días, sin listado |\n| Error | Mensaje y botón para intentar nuevamente |',
    ].join('\n\n'),
    teclado: '`Tab` entra al grupo de días por la fecha seleccionada y sale hacia el listado. `←` `→` mueven el foco al día habilitado anterior o siguiente. `Home` y `End` van al primer y último día habilitado del rango visible. `Enter` o `Espacio` seleccionan. Orden de foco: flecha anterior (si está habilitada), días, flecha siguiente, botones «Agendar cita».',
    lector: 'Pestañas con `aria-selected` y `aria-disabled="true"`. Flechas «Ver días anteriores» y «Ver días siguientes», con `disabled` nativo e icono oculto. Cada botón se llama «Agendar cita a las <hora> con <profesional>». Una región `role="status"` anuncia los cambios de horarios solo después de confirmar una fecha.',
    wcag: '1.1.1 (A) · 2.1.1 (A) · 2.1.2 (A) · 2.4.3 (A) · 4.1.2 (A) · 2.4.6 (AA) · 2.4.7 (AA) · 2.4.11 (AA) · 2.5.8 (AA)',
    extra: '**Decisiones de implementación (no están escritas en Figma):** las flechas del teclado no dan la vuelta al llegar al primer o último día; los textos de actualización y error son propuestos; si una flecha lateral queda deshabilitada al pulsarla, el foco pasa a un día del nuevo bloque.',
  }),
});

export const Completo = meta.story({
  play: async ({ canvas, userEvent, args }) => {
    const tab = (name: RegExp) => canvas.getByRole('tab', { name });
    const previous = canvas.getByRole('button', { name: 'Ver días anteriores' });
    await expect(previous).toBeDisabled();

    // La flecha anterior está deshabilitada: Tab entra directo a la fecha seleccionada.
    await userEvent.tab();
    await expect(tab(/miércoles\s+4 de/i)).toHaveFocus();

    // Mover el foco no selecciona.
    await userEvent.keyboard('{ArrowRight}');
    await expect(tab(/jueves\s+5/i)).toHaveFocus();
    await expect(tab(/miércoles\s+4 de/i)).toHaveAttribute('aria-selected', 'true');
    await expect(args.onSelectDay).not.toHaveBeenCalled();

    await userEvent.keyboard('{Enter}');
    await expect(tab(/jueves\s+5/i)).toHaveAttribute('aria-selected', 'true');
    await expect(canvas.getByRole('status')).toHaveTextContent('Se actualizaron los horarios disponibles para el jueves 5 de noviembre');
    await userEvent.click(canvas.getByRole('button', { name: 'Agendar cita a las 6:40 am con Alejandra María Cárdenas López' }));
    await expect(args.onSchedule).toHaveBeenCalled();
  },
});
export const Teclado = meta.story({
  name: 'Desplazamiento automático',
  play: async ({ canvas, userEvent }) => {
    await userEvent.tab();
    await userEvent.keyboard('{End}');
    await expect(canvas.getByRole('tab', { name: /lunes\s+9/i })).toHaveFocus();
    // El martes 10 no tiene horarios: salta al miércoles 11, que está en el bloque siguiente.
    await userEvent.keyboard('{ArrowRight}');
    await expect(canvas.getByRole('tab', { name: /miércoles\s+11/i })).toHaveFocus();
    await expect(canvas.getByRole('button', { name: 'Ver días anteriores' })).not.toBeDisabled();
    await expect(canvas.getByRole('button', { name: 'Ver días siguientes' })).toBeDisabled();
    // La selección se conserva.
    await expect(canvas.getByRole('tabpanel')).toHaveTextContent('Horarios disponibles: 2');
  },
});
export const Flechas = meta.story({
  name: 'Cambio de rango',
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Ver días siguientes' }));
    await expect(canvas.getByRole('tab', { name: /miércoles\s+11/i })).toHaveFocus();
    await expect(args.onSelectDay).not.toHaveBeenCalled();
    await userEvent.click(canvas.getByRole('button', { name: 'Ver días anteriores' }));
    await expect(canvas.getByRole('tab', { name: /miércoles\s+4 de/i })).toHaveAttribute('aria-selected', 'true');
  },
});
export const Actualizacion = meta.story({
  name: 'Actualización',
  args: { status: 'loading' },
  play: async ({ canvas }) => { await expect(canvas.getByRole('tabpanel')).toHaveAttribute('aria-busy', 'true'); },
});
export const ErrorState = meta.story({
  name: 'Error',
  args: { status: 'error' },
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Intentar nuevamente' }));
    await expect(args.onRetry).toHaveBeenCalled();
  },
});
export const SinDisponibilidad = meta.story({
  name: 'Sin disponibilidad',
  args: { days: days.map((d) => ({ ...d, slots: [] })) },
  play: async ({ canvas }) => {
    await expect(canvas.queryByRole('button', { name: /agendar cita/i })).toBeNull();
    for (const tab of canvas.getAllByRole('tab')) await expect(tab).toHaveAttribute('aria-disabled', 'true');
  },
});
export const Arrows = meta.story({
  name: 'Arrow icons',
  render: () => <>{(['Left', 'Right'] as const).map((d) => <States key={d} title={`Arrow=${d}`} render={(s) => <ArrowButton direction={d} label={`${d} ${s.name}`} data-state={s.force} disabled={s.disabled} />} />)}</>,
});
export const Numbers = meta.story({
  name: 'Numbers calendar',
  render: () => (
    <States title="Numbers calendar" states={['Default', 'Here', 'Hovered', 'Focused', 'Disabled', 'Selected'].map((name) => ({ name, force: name === 'Hovered' || name === 'Focused' ? name : undefined, disabled: name === 'Disabled' }) as const)}
      render={(s) => <CalendarDay day={4} label={`4 de noviembre, ${s.name}`} data-state={s.force} disabled={s.disabled} today={s.name === 'Here'} selected={s.name === 'Selected'} />} />
  ),
});
