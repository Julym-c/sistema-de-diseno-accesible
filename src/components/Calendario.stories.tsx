import preview from '../../.storybook/preview';
import { expect, fn } from 'storybook/test';
import { AppointmentCalendar, ArrowButton, CalendarDay } from '.';
import { cerrarAsignacion, ConAsignacion } from './asignacion';
import { a11y, States } from './docs';
import { esperarAviso, recorrerConTab } from './pruebas';

const onArrow = fn();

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
  render: (args) => (
    <ConAsignacion>
      {(agendar) => <AppointmentCalendar {...args} onSchedule={(cita) => { args.onSchedule?.(cita); agendar(cita); }} />}
    </ConAsignacion>
  ),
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
    teclado: '`Tab` entra al grupo de días por la fecha seleccionada y sale hacia el listado. `←` `→` mueven el foco al día habilitado anterior o siguiente. `Home` y `End` van al primer y último día habilitado del rango visible. `Enter` o `Espacio` seleccionan. `↓` baja del día a la primera tarjeta; `↑` `↓` pasan entre tarjetas, `Home` y `End` van a la primera y la última, y `↑` en la primera vuelve a la fecha seleccionada. `Tab` también recorre las tarjetas. Orden de foco: flecha anterior (si está habilitada), días, flecha siguiente, botones «Agendar cita». `Enter` o `Espacio` en «Agendar cita» abren `Modal` `Type=Yes`; al cerrarlo, el foco vuelve al botón.',
    lector: 'Pestañas con `aria-selected` y `aria-disabled="true"`. Flechas «Ver días anteriores» y «Ver días siguientes», con `disabled` nativo e icono oculto. Cada «Agendar cita» tiene aspecto de enlace, pero es un botón (abre un diálogo, `aria-haspopup="dialog"`) y se llama «Agendar cita a las <hora> con <profesional>». Una región `role="status"` anuncia los cambios de horarios solo después de confirmar una fecha.',
    wcag: '1.1.1 (A) · 2.1.1 (A) · 2.1.2 (A) · 2.4.3 (A) · 4.1.2 (A) · 2.4.6 (AA) · 2.4.7 (AA) · 2.4.11 (AA) · 2.5.8 (AA)',
    extra: '**Decisiones de implementación (no están escritas en Figma):** las flechas del teclado no dan la vuelta al llegar al primer o último día, ni en la primera o última tarjeta; la navegación con `↑` `↓` hacia y entre las tarjetas; los textos de actualización y error son propuestos; si una flecha lateral queda deshabilitada al pulsarla, el foco pasa a un día del nuevo bloque.',
  }),
});

export const Completo = meta.story({
  play: async ({ canvas, userEvent, args, step }) => {
    const tab = (name: RegExp) => canvas.getByRole('tab', { name });
    await step('Tab entra por la fecha seleccionada (la flecha anterior está deshabilitada)', async () => {
      await expect(canvas.getByRole('button', { name: 'Ver días anteriores' })).toBeDisabled();
      await userEvent.tab();
      await expect(tab(/miércoles\s+4 de/i)).toHaveFocus();
    });
    await step('Flecha derecha mueve el foco sin seleccionar', async () => {
      await userEvent.keyboard('{ArrowRight}');
      await expect(tab(/jueves\s+5/i)).toHaveFocus();
      await expect(tab(/miércoles\s+4 de/i)).toHaveAttribute('aria-selected', 'true');
      await expect(args.onSelectDay).not.toHaveBeenCalled();
    });
    await step('Enter selecciona y se anuncia el cambio de horarios', async () => {
      await userEvent.keyboard('{Enter}');
      await expect(tab(/jueves\s+5/i)).toHaveAttribute('aria-selected', 'true');
      await expect(canvas.getByRole('status')).toHaveTextContent('Se actualizaron los horarios disponibles para el jueves 5 de noviembre');
    });
    await step('«Agendar cita» dice hora y profesional', async () => {
      const boton = canvas.getByRole('button', { name: 'Agendar cita a las 6:40 am con Alejandra María Cárdenas López' });
      await userEvent.click(boton);
      await expect(args.onSchedule).toHaveBeenCalled();
      await cerrarAsignacion(canvas, userEvent, boton);
    });
  },
});
export const Teclado = meta.story({
  name: 'Desplazamiento automático',
  play: async ({ canvas, userEvent, step }) => {
    await step('Fin va al último día disponible del bloque', async () => {
      await userEvent.tab();
      await userEvent.keyboard('{End}');
      await expect(canvas.getByRole('tab', { name: /lunes\s+9/i })).toHaveFocus();
    });
    await step('Flecha derecha salta el día sin horarios y muestra el bloque siguiente', async () => {
      await userEvent.keyboard('{ArrowRight}');
      await expect(canvas.getByRole('tab', { name: /miércoles\s+11/i })).toHaveFocus();
      await expect(canvas.getByRole('button', { name: 'Ver días anteriores' })).not.toBeDisabled();
      await expect(canvas.getByRole('button', { name: 'Ver días siguientes' })).toBeDisabled();
    });
    await step('La fecha seleccionada se conserva', async () => {
      await expect(canvas.getByRole('tabpanel')).toHaveTextContent('Horarios disponibles: 2');
    });
  },
});
/**
 * Patrón APG «Tabs» con activación manual.
 * Pendiente de decidir: la APG pide que las flechas den la vuelta y aquí no la dan, así que ese caso no se prueba.
 */
export const TecladoPatron = meta.story({
  name: 'Teclado · patrón Tabs manual',
  play: async ({ canvas, userEvent, args, step }) => {
    const tab = (name: RegExp) => canvas.getByRole('tab', { name });
    const miercoles = () => tab(/miércoles\s+4 de/i);
    const jueves = () => tab(/jueves\s+5/i);

    await step('Tab entra por la fecha seleccionada', async () => {
      await userEvent.tab();
      await expect(miercoles()).toHaveFocus();
    });
    await step('Flecha derecha mueve el foco sin seleccionar', async () => {
      await userEvent.keyboard('{ArrowRight}');
      await expect(jueves()).toHaveFocus();
      await expect(args.onSelectDay).not.toHaveBeenCalled();
    });
    await step('Espacio selecciona la fecha', async () => {
      await userEvent.keyboard(' ');
      await expect(jueves()).toHaveAttribute('aria-selected', 'true');
      await expect(args.onSelectDay).toHaveBeenCalledTimes(1);
    });
    await step('Flecha izquierda vuelve al día anterior y la selección se conserva', async () => {
      await userEvent.keyboard('{ArrowLeft}');
      await expect(miercoles()).toHaveFocus();
      await expect(jueves()).toHaveAttribute('aria-selected', 'true');
    });
    await step('Fin e Inicio van al último y al primer día disponible del bloque', async () => {
      await userEvent.keyboard('{End}');
      await expect(tab(/lunes\s+9/i)).toHaveFocus();
      await userEvent.keyboard('{Home}');
      await expect(miercoles()).toHaveFocus();
    });
    await step('Tab sale del grupo de días hacia la flecha siguiente y los horarios', async () => {
      await userEvent.tab();
      await expect(canvas.getByRole('button', { name: 'Ver días siguientes' })).toHaveFocus();
      await userEvent.tab();
      await expect(canvas.getAllByRole('button', { name: /^agendar cita/i })[0]).toHaveFocus();
    });
  },
});
export const TecladoTarjetas = meta.story({
  name: 'Teclado · tarjetas de horarios',
  play: async ({ canvas, userEvent, args, step }) => {
    const tab = (name: RegExp) => canvas.getByRole('tab', { name });
    const jueves = () => tab(/jueves\s+5/i);
    const cards = () => canvas.getAllByRole('button', { name: /^agendar cita/i });

    await step('Tab, flecha derecha y Enter eligen el jueves', async () => {
      await userEvent.tab();
      await userEvent.keyboard('{ArrowRight}{Enter}');
      await expect(jueves()).toHaveAttribute('aria-selected', 'true');
    });
    await step('Flecha abajo entra a la primera tarjeta', async () => {
      await userEvent.keyboard('{ArrowDown}');
      await expect(cards()[0]).toHaveFocus();
    });
    await step('Flecha abajo y arriba recorren las tarjetas', async () => {
      await userEvent.keyboard('{ArrowDown}{ArrowDown}');
      await expect(cards()[2]).toHaveFocus();
      await userEvent.keyboard('{ArrowUp}');
      await expect(cards()[1]).toHaveFocus();
    });
    await step('Fin e Inicio van a la última y a la primera; en la última, flecha abajo se queda', async () => {
      await userEvent.keyboard('{End}{ArrowDown}');
      await expect(cards()[3]).toHaveFocus();
      await userEvent.keyboard('{Home}');
      await expect(cards()[0]).toHaveFocus();
    });
    await step('Enter agenda la cita enfocada, abre el modal y al cerrar el foco vuelve', async () => {
      await userEvent.keyboard('{Enter}');
      await expect(args.onSchedule).toHaveBeenCalledTimes(1);
      await cerrarAsignacion(canvas, userEvent, cards()[0]);
    });
    await step('Flecha arriba en la primera vuelve a la fecha seleccionada', async () => {
      await userEvent.keyboard('{ArrowUp}');
      await expect(jueves()).toHaveFocus();
    });
    await step('Tab también recorre las tarjetas', async () => {
      await userEvent.tab();
      await userEvent.tab();
      await expect(cards()[0]).toHaveFocus();
      await userEvent.tab();
      await expect(cards()[1]).toHaveFocus();
    });
  },
});
export const Flechas = meta.story({
  name: 'Cambio de rango',
  play: async ({ canvas, userEvent, args, step }) => {
    await step('«Ver días siguientes» cambia el bloque sin cambiar la fecha', async () => {
      await userEvent.click(canvas.getByRole('button', { name: 'Ver días siguientes' }));
      await expect(canvas.getByRole('tab', { name: /miércoles\s+11/i })).toHaveFocus();
      await expect(args.onSelectDay).not.toHaveBeenCalled();
    });
    await step('«Ver días anteriores» vuelve y la selección sigue ahí', async () => {
      await userEvent.click(canvas.getByRole('button', { name: 'Ver días anteriores' }));
      await expect(canvas.getByRole('tab', { name: /miércoles\s+4 de/i })).toHaveAttribute('aria-selected', 'true');
    });
  },
});
export const Actualizacion = meta.story({
  name: 'Actualización',
  args: { status: 'loading' },
  play: async ({ canvas, userEvent, step }) => {
    await step('El panel se marca como ocupado', async () => {
      await expect(canvas.getByRole('tabpanel')).toHaveAttribute('aria-busy', 'true');
      await expect(canvas.getByRole('tabpanel')).toHaveTextContent('Actualizando horarios');
    });
    await step('Los días siguen disponibles con el teclado', async () => {
      await userEvent.tab();
      await expect(canvas.getByRole('tab', { name: /miércoles\s+4 de/i })).toHaveFocus();
    });
    await step('Al elegir otra fecha se anuncia que se está actualizando', async () => {
      await userEvent.keyboard('{ArrowRight}{Enter}');
      await expect(canvas.getByRole('status')).toHaveTextContent('Actualizando los horarios del jueves 5 de noviembre');
      await esperarAviso('Actualizando los horarios del jueves 5 de noviembre', 'polite');
    });
  },
});
export const ErrorState = meta.story({
  name: 'Error',
  args: { status: 'error' },
  play: async ({ canvas, userEvent, args, step }) => {
    const retry = canvas.getByRole('button', { name: 'Intentar nuevamente' });
    await step('El error se explica en texto', async () => {
      await expect(canvas.getByRole('tabpanel')).toHaveTextContent('No fue posible consultar los horarios');
    });
    await step('«Intentar nuevamente» funciona con Enter', async () => {
      retry.focus();
      await userEvent.keyboard('{Enter}');
      await expect(args.onRetry).toHaveBeenCalledTimes(1);
    });
  },
});
export const SinDisponibilidad = meta.story({
  name: 'Sin disponibilidad',
  args: { days: days.map((d) => ({ ...d, slots: [] })) },
  play: async ({ canvas, userEvent, args, step }) => {
    const tabs = canvas.getAllByRole('tab');
    await step('Los días se ven, pero están deshabilitados y no hay horarios', async () => {
      for (const tab of tabs) await expect(tab).toHaveAttribute('aria-disabled', 'true');
      await expect(canvas.queryByRole('button', { name: /agendar cita/i })).toBeNull();
    });
    await step('Un clic no selecciona un día sin horarios', async () => {
      await userEvent.click(tabs[0]);
      await expect(args.onSelectDay).not.toHaveBeenCalled();
    });
  },
});
export const Arrows = meta.story({
  name: 'Arrow icons',
  render: () => <>{(['Left', 'Right'] as const).map((d) => <States key={d} title={`Arrow=${d}`} render={(s) => <ArrowButton direction={d} label={`${d} ${s.name}`} data-state={s.force} disabled={s.disabled} onClick={onArrow} />} />)}</>,
  play: async ({ canvas, userEvent, step }) => {
    onArrow.mockClear();
    const enabled = canvas.getAllByRole<HTMLButtonElement>('button').filter((b) => !b.disabled);
    await step('Cada flecha tiene nombre accesible aunque solo muestre un icono', async () => {
      await expect(canvas.getByRole('button', { name: 'Left Enabled' })).toBeVisible();
      await expect(canvas.getByRole('button', { name: 'Right Enabled' })).toBeVisible();
    });
    await step('Tab recorre las habilitadas y salta las deshabilitadas', async () => {
      await recorrerConTab(userEvent, enabled);
    });
    await step('Enter y Espacio activan', async () => {
      await userEvent.keyboard('{Enter}');
      await userEvent.keyboard(' ');
      await expect(onArrow).toHaveBeenCalledTimes(2);
    });
    await step('Una flecha deshabilitada no responde', async () => {
      await expect(canvas.getByRole('button', { name: 'Left Disabled' })).toBeDisabled();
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
