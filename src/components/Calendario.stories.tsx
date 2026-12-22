import preview from '../../.storybook/preview';
import { expect, fn, waitFor } from 'storybook/test';
import { useState, type ComponentProps } from 'react';
import { AppointmentCalendar, ArrowButton } from '.';
import { cerrarAsignacion, ConAsignacion } from './asignacion';
import { dias as days } from './citas-ejemplo';
import { a11y, States } from './docs';
import { esperarAviso, esperarFoco, esperarLectura, recorrerConTab } from './pruebas';

const onArrow = fn();

const meta = preview.meta({
  title: 'Componentes/Calendario/Calendario de citas',
  component: AppointmentCalendar,
  tags: ['autodocs'],
  args: { days, onSchedule: fn(), onSelectDay: fn(), onRetry: fn(), onShowAvailable: fn() },
  render: (args) => (
    <ConAsignacion>
      {(agendar) => <AppointmentCalendar {...args} onSchedule={(cita, dia) => { args.onSchedule?.(cita, dia); agendar({ ...cita, fecha: dia.label.replace('\n', ' ') }); }} />}
    </ConAsignacion>
  ),
  argTypes: { status: { control: 'inline-radio', options: ['ready', 'loading', 'error'] } },
  parameters: a11y({
    figma: '2320-5021',
    uso: [
      'Consulta de los días disponibles para agendar una cita y de los horarios de la fecha seleccionada. También `Arrow icons`.',
      '**Estructura:** navegación de días (flecha anterior, `Subtab` por día, flecha siguiente) y listado de horarios (encabezado con la fecha y el número de horarios, y `Card agenda` con hora, atención, profesional, sede y «Agendar cita»).',
      '### Comportamiento',
      '- Los días van en orden cronológico. Los días sin disponibilidad siguen visibles, pero no se pueden seleccionar.\n- Se muestran **hasta 7 días**: cuántos caben depende del ancho del contenedor. No se aprietan ni bajan de línea; los que no caben pasan al bloque siguiente, y las flechas avanzan de a los que se ven.\n- Todos los días miden lo mismo. Un último bloque incompleto conserva ese ancho y la línea de abajo sigue hasta la flecha.\n- Si cambia el ancho (ventana, giro del celular o zoom), se recalcula sin perder la fecha seleccionada.\n- Las flechas laterales desplazan el rango por bloques y **no cambian la fecha seleccionada**. Se deshabilitan en el primer y último bloque, y permanecen visibles.\n- Al navegar con el teclado hasta un día fuera del rango visible, el calendario se desplaza solo.\n- Los horarios cambian únicamente al confirmar una fecha (`Enter`, `Espacio` o clic).',
      '| Estado del listado | Qué se ve |\n|---|---|\n| Disponible | «Horarios del <día>: <cantidad>» y tarjetas con su botón de agendamiento |\n| Actualización | Aviso de que los horarios se están actualizando |\n| Sin citas en la fecha | «Lo sentimos, no hay citas disponibles para el <día>.» y «Ver citas disponibles», que lleva a la primera fecha con horarios |\n| Error | Mensaje y botón para intentar nuevamente |',
    ].join('\n\n'),
    teclado: '`Tab` entra al grupo de días por la fecha seleccionada y sale hacia el listado. `←` `→` mueven el foco al día habilitado anterior o siguiente y dan la vuelta. `Home` y `End` van al primer y último día habilitado. `Enter` o `Espacio` seleccionan. `↓` baja de la fecha seleccionada a la primera tarjeta; `↑` `↓` pasan entre tarjetas, `Home` y `End` van a la primera y la última, y `↑` en la primera vuelve a la fecha seleccionada. `Tab` también recorre las tarjetas. Orden de foco: flecha anterior (si está habilitada), días, flecha siguiente, listado de horarios, botones «Agendar cita». `Enter` o `Espacio` en «Agendar cita» abren `Modal` `Type=Yes`; al cerrarlo, el foco vuelve al botón.',
    lector: 'Pestañas con `aria-selected` y `aria-disabled="true"`. Flechas «Ver días anteriores» y «Ver días siguientes», con `disabled` nativo e icono oculto. Cada «Agendar cita» tiene aspecto de enlace, pero es un botón (abre un diálogo, `aria-haspopup="dialog"`) y se llama «Agendar cita a las <hora> con <profesional>». El listado empieza diciendo de qué día son los horarios, y la confirmación de la cita repite la fecha. Una región `role="status"` anuncia los cambios de la consulta y, al usar las flechas, los días que quedan a la vista. El encabezado de cada tarjeta incluye la hora.',
    wcag: '1.1.1 (A) · 2.1.1 (A) · 2.1.2 (A) · 2.4.3 (A) · 4.1.2 (A) · 2.4.6 (AA) · 2.4.7 (AA) · 2.4.11 (AA) · 2.5.8 (AA)',
    extra: '**Decisiones de implementación (no están escritas en Figma):** las tarjetas no dan la vuelta; la navegación con `↑` `↓` hacia y entre las tarjetas; los textos de actualización y error son propuestos; la cantidad de días según el ancho y el último bloque incompleto; si una flecha lateral queda deshabilitada al pulsarla, el foco pasa a un día del nuevo bloque.',
  }),
});

export const Completo = meta.story({
  play: async ({ canvas, userEvent, args, step }) => {
    const tab = (name: RegExp) => canvas.getByRole('tab', { name });
    // El recorrido usa dos días a la vista; en un celular solo cabe uno y se prueba en «Fecha de los horarios».
    if (canvas.getAllByRole('tab').length < 2) return;
    await step('El grupo, el panel y los botones se relacionan y se nombran', async () => {
      const panel = canvas.getByRole('tabpanel', { name: /miércoles\s+4 de/i });
      await expect(canvas.getByRole('tablist', { name: 'Días de atención' })).toBeVisible();
      await expect(tab(/miércoles\s+4 de/i)).toHaveAttribute('aria-controls', panel.id);
      await expect(canvas.getByRole('heading', { level: 2, name: 'Horarios del miércoles 4 de noviembre: 3' })).toBeVisible();
      await expect(canvas.getByRole('heading', { level: 3, name: '6:20 am Acceso directo Dermatólogo' })).toBeVisible();
      for (const boton of canvas.getAllByRole('button', { name: /^agendar cita/i })) await expect(boton).toHaveAttribute('aria-haspopup', 'dialog');
      await esperarLectura(/heading, Horarios del miércoles 4 de noviembre: 3/);
    });
    await step('Tab entra por la fecha seleccionada (la flecha anterior está deshabilitada)', async () => {
      await expect(canvas.getByRole('button', { name: 'Ver días anteriores' })).toBeDisabled();
      await userEvent.tab();
      await expect(tab(/miércoles\s+4 de/i)).toHaveFocus();
      await esperarFoco(/^tab, Miércoles 4 de noviembre.*selected/);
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
      const boton = canvas.getByRole('button', { name: 'Agendar cita a las 6:40 am con Carolina Zapata Henao' });
      boton.focus();
      await esperarFoco(/button, Agendar cita a las 6:40 am con Carolina Zapata Henao/);
      await userEvent.click(boton);
      await expect(args.onSchedule).toHaveBeenCalled();
      await expect(await canvas.findByRole('dialog')).toHaveTextContent('Fecha: Jueves 5 de noviembre');
      await cerrarAsignacion(canvas, userEvent, boton);
    });
  },
});
export const Teclado = meta.story({
  name: 'Desplazamiento automático',
  decorators: [(Story) => <div style={{ width: 'calc(var(--size-size-100) * 6)' }}><Story /></div>],
  play: async ({ canvas, userEvent, step }) => {
    await waitFor(() => expect(canvas.getAllByRole('tab').length).toBeLessThan(7));
    const primerBloque = canvas.getAllByRole('tab');
    const ultimo = primerBloque.filter((t) => !t.hasAttribute('aria-disabled')).at(-1)!;
    await step('El foco llega al último día disponible del bloque', async () => {
      await userEvent.tab();
      for (let i = 1; i < primerBloque.filter((t) => !t.hasAttribute('aria-disabled')).length; i++) await userEvent.keyboard('{ArrowRight}');
      await expect(ultimo).toHaveFocus();
    });
    await step('Flecha derecha salta los días sin horarios y muestra el bloque siguiente', async () => {
      await userEvent.keyboard('{ArrowRight}');
      const enfocado = document.activeElement as HTMLElement;
      await expect(primerBloque).not.toContain(enfocado);
      await expect(canvas.getAllByRole('tab')).toContain(enfocado);
      await expect(enfocado).not.toHaveAttribute('aria-disabled');
      await expect(canvas.getByRole('button', { name: 'Ver días anteriores' })).not.toBeDisabled();
    });
    await step('La fecha seleccionada se conserva', async () => {
      await expect(canvas.getByRole('tabpanel')).toHaveTextContent('Horarios del miércoles 4 de noviembre: 3');
    });
  },
});
/**
 * Patrón APG «Tabs» con activación manual.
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
    await step('Fin e Inicio van al último y al primer día disponible', async () => {
      await userEvent.keyboard('{End}');
      await expect(tab(/lunes\s+16/i)).toHaveFocus();
      await userEvent.keyboard('{Home}');
      await expect(miercoles()).toHaveFocus();
    });
    await step('Las flechas dan la vuelta', async () => {
      await userEvent.keyboard('{ArrowLeft}');
      await expect(tab(/lunes\s+16/i)).toHaveFocus();
      await userEvent.keyboard('{ArrowRight}');
      await expect(miercoles()).toHaveFocus();
    });
    await step('Tab sale del grupo de días hacia la flecha siguiente y los horarios', async () => {
      await userEvent.tab();
      await expect(canvas.getByRole('button', { name: 'Ver días siguientes' })).toHaveFocus();
      await userEvent.tab();
      await expect(canvas.getByRole('tabpanel')).toHaveFocus();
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

    await step('Desde un día sin seleccionar, flecha abajo no entra a los horarios de otra fecha', async () => {
      await userEvent.tab();
      await userEvent.keyboard('{ArrowRight}{ArrowDown}');
      await expect(jueves()).toHaveFocus();
    });
    await step('Enter elige el jueves', async () => {
      await userEvent.keyboard('{Enter}');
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
      await expect(cards().at(-1)).toHaveFocus();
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
      await userEvent.tab();
      await expect(cards()[0]).toHaveFocus();
      await userEvent.tab();
      await expect(cards()[1]).toHaveFocus();
    });
  },
});
export const Flechas = meta.story({
  name: 'Cambio de rango',
  decorators: [(Story) => <div style={{ width: 'calc(var(--size-size-100) * 6)' }}><Story /></div>],
  play: async ({ canvas, userEvent, args, step }) => {
    const boton = (name: string) => canvas.getByRole<HTMLButtonElement>('button', { name });
    await waitFor(() => expect(canvas.getAllByRole('tab').length).toBeLessThan(7));
    await step('Al cambiar de bloque se anuncian los días que quedan a la vista', async () => {
      await userEvent.click(boton('Ver días siguientes'));
      await expect(canvas.getByRole('status')).toHaveTextContent(/^Días visibles: del .+ al .+ de noviembre$/);
      await esperarAviso(/^Días visibles: del /, 'polite');
      await userEvent.click(boton('Ver días anteriores'));
    });
    await step('«Ver días siguientes» llega hasta el último bloque sin cambiar la fecha', async () => {
      while (!boton('Ver días siguientes').disabled) await userEvent.click(boton('Ver días siguientes'));
      await expect(canvas.getByRole('tab', { name: /lunes\s+16/i })).toBeVisible();
      await expect(args.onSelectDay).not.toHaveBeenCalled();
    });
    await step('Al quedar deshabilitada la flecha, el foco pasa a un día del bloque', async () => {
      await expect(canvas.getAllByRole('tab')).toContain(document.activeElement);
    });
    await step('«Ver días anteriores» vuelve y la selección sigue ahí', async () => {
      while (!boton('Ver días anteriores').disabled) await userEvent.click(boton('Ver días anteriores'));
      await expect(canvas.getByRole('tab', { name: /miércoles\s+4 de/i })).toHaveAttribute('aria-selected', 'true');
    });
  },
});
/** Pasar de bloque no cambia la fecha: el listado dice de qué día son los horarios que se ven. */
export const FechaDeLosHorarios = meta.story({
  name: 'Fecha de los horarios al cambiar de bloque',
  decorators: [(Story) => <div data-testid="contenedor" style={{ width: 'calc(var(--size-size-100) * 3.2)' }}><Story /></div>],
  play: async ({ canvas, userEvent, step }) => {
    const panel = () => canvas.getByRole('tabpanel');
    await step('En celular se ve un día y sus horarios dicen la fecha', async () => {
      await waitFor(() => expect(canvas.getAllByRole('tab')).toHaveLength(1));
      await expect(panel()).toHaveTextContent('Horarios del miércoles 4 de noviembre: 3');
    });
    await step('Dos bloques después se ve el viernes, y los horarios siguen diciendo miércoles 4', async () => {
      const siguiente = canvas.getByRole('button', { name: 'Ver días siguientes' });
      await userEvent.click(siguiente);
      await userEvent.click(siguiente);
      await expect(canvas.getByRole('tab', { name: /viernes\s+6/i })).toBeVisible();
      await expect(panel()).toHaveTextContent('Horarios del miércoles 4 de noviembre: 3');
    });
  },
});
/** Hasta 7 días: se muestran los que caben enteros en el contenedor, todos del mismo ancho. */
export const Ancho = meta.story({
  name: 'Se ajusta al contenedor',
  decorators: [(Story) => <div data-testid="contenedor"><Story /></div>],
  play: async ({ canvas, userEvent, step }) => {
    const contenedor = canvas.getByTestId('contenedor');
    const fila = canvas.getByRole('tablist');
    const anchos = () => canvas.getAllByRole('tab').map((t) => Math.round(t.getBoundingClientRect().width));
    // Ancho del día más largo (depende de la fuente). Se mide una sola vez y fuera de `waitFor`:
    // cambiar la página dentro de la espera la vuelve a disparar sin fin.
    const masAncho = Math.ceil(Math.max(...(Array.from(fila.children) as HTMLElement[]).map((t) => {
      const { hidden } = t;
      t.hidden = false;
      t.style.flex = 'none';
      const ancho = t.getBoundingClientRect().width;
      t.style.flex = '';
      t.hidden = hidden;
      return ancho;
    })));
    const caben = () => Math.min(7, Math.max(1, Math.floor(fila.clientWidth / masAncho)));
    const medir = async (cientos: number) => {
      contenedor.style.width = `calc(var(--size-size-100) * ${cientos})`;
      // Espera a que el ResizeObserver recalcule: los días llenan la fila sin salirse ni cortarse.
      await waitFor(() => {
        const tabs = canvas.getAllByRole('tab');
        // Un bloque lleno ya «cuadra» antes de recalcular: se espera también a la cantidad.
        expect(tabs).toHaveLength(caben());
        expect(new Set(anchos()).size).toBe(1);
        expect(Math.abs(anchos()[0] * tabs.length - fila.clientWidth)).toBeLessThan(tabs.length + 1);
        for (const t of tabs) expect(t.scrollWidth).toBeLessThanOrEqual(t.clientWidth + 1);
      });
      return canvas.getAllByRole('tab').length;
    };
    let grande = 0, mediano = 0;
    await step('En un contenedor grande caben varios días, todos iguales', async () => {
      grande = await medir(9);
      await expect(grande).toBeGreaterThan(1);
    });
    await step('Un último bloque incompleto no se estira', async () => {
      const ancho = anchos()[0];
      const siguiente = canvas.getByRole<HTMLButtonElement>('button', { name: 'Ver días siguientes' });
      while (!siguiente.disabled) await userEvent.click(siguiente);
      for (const w of anchos()) await expect(Math.abs(w - ancho)).toBeLessThanOrEqual(1);
      const anterior = canvas.getByRole<HTMLButtonElement>('button', { name: 'Ver días anteriores' });
      while (!anterior.disabled) await userEvent.click(anterior);
    });
    await step('En uno mediano caben menos', async () => {
      mediano = await medir(6);
      await expect(mediano).toBeLessThan(grande);
    });
    await step('En celular cabe uno, y la fecha seleccionada sigue a la vista', async () => {
      (document.activeElement as HTMLElement | null)?.blur();
      await expect(await medir(3.2)).toBe(1);
      await expect(canvas.getByRole('tab')).toHaveAttribute('aria-selected', 'true');
    });
    await step('Al volver a crecer, vuelven a verse más', async () => {
      contenedor.style.width = 'calc(var(--size-size-100) * 9)';
      // Con un solo día la fila ya «cuadra» antes de recalcular: se espera a la cantidad.
      await waitFor(() => expect(canvas.getAllByRole('tab')).toHaveLength(grande));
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
      await esperarLectura('No fue posible consultar los horarios.');
    });
    await step('Tab llega a «Intentar nuevamente», que funciona con Enter', async () => {
      // Días, flecha siguiente, panel y botón.
      for (let i = 0; i < 4; i++) await userEvent.tab();
      await expect(retry).toHaveFocus();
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
    await step('Los días están deshabilitados y el listado explica que no hay citas', async () => {
      for (const tab of tabs) await expect(tab).toHaveAttribute('aria-disabled', 'true');
      await expect(canvas.getByRole('tabpanel', { name: 'Horarios' })).toHaveTextContent('Lo sentimos, no hay citas disponibles en estas fechas.');
      await expect(canvas.queryByRole('button', { name: /agendar cita/i })).toBeNull();
      await esperarLectura('Lo sentimos, no hay citas disponibles en estas fechas.');
    });
    await step('Un clic no selecciona un día sin horarios', async () => {
      await userEvent.click(tabs[0]);
      await expect(args.onSelectDay).not.toHaveBeenCalled();
    });
    await step('«Ver citas disponibles» pide otras fechas y el foco queda en el listado', async () => {
      await userEvent.click(canvas.getByRole('button', { name: 'Ver citas disponibles' }));
      await expect(args.onShowAvailable).toHaveBeenCalledTimes(1);
      await expect(canvas.getByRole('tabpanel')).toHaveFocus();
    });
  },
});
/** La fecha pedida (por ejemplo, desde el filtro) no tiene citas: se explica y se ofrece ir a las que sí hay. */
export const SinCitasEnLaFecha = meta.story({
  name: 'Sin citas en la fecha',
  args: { initialDayId: '06' },
  play: async ({ canvas, userEvent, args, step }) => {
    await step('El listado dice que ese día no hay citas', async () => {
      await expect(canvas.getByRole('tab', { name: /viernes\s+6/i })).toHaveAttribute('aria-selected', 'true');
      await expect(canvas.getByRole('tabpanel')).toHaveTextContent('Lo sentimos, no hay citas disponibles para el viernes 6 de noviembre.');
    });
    await step('«Ver citas disponibles» lleva a la primera fecha con horarios, sin perder el foco', async () => {
      await userEvent.click(canvas.getByRole('button', { name: 'Ver citas disponibles' }));
      await expect(canvas.getByRole('tab', { name: /miércoles\s+4 de/i })).toHaveAttribute('aria-selected', 'true');
      await expect(canvas.getByRole('tabpanel')).toHaveFocus();
      await expect(args.onSelectDay).toHaveBeenCalledTimes(1);
      await esperarAviso('Se actualizaron los horarios disponibles para el miércoles 4 de noviembre', 'polite');
    });
  },
});
/** Simula la consulta: el reintento pasa a «actualizando» y luego trae los horarios. */
function ConReintento(args: ComponentProps<typeof AppointmentCalendar>) {
  const [status, setStatus] = useState<'ready' | 'loading' | 'error'>('error');
  return (
    <AppointmentCalendar {...args} status={status} onRetry={() => {
      args.onRetry?.();
      setStatus('loading');
      setTimeout(() => setStatus('ready'), 300);
    }} />
  );
}
export const Reintento = meta.story({
  name: 'Error y reintento',
  render: (args) => <ConReintento {...args} />,
  play: async ({ canvas, userEvent, step }) => {
    await step('Al reintentar el foco pasa al listado y se anuncia sin haber elegido fecha', async () => {
      for (let i = 0; i < 4; i++) await userEvent.tab();
      await userEvent.keyboard('{Enter}');
      await expect(canvas.getByRole('tabpanel')).toHaveFocus();
      await esperarAviso('Actualizando los horarios del miércoles 4 de noviembre', 'polite');
    });
    await step('Cuando llegan los horarios, también se anuncia', async () => {
      await waitFor(() => expect(canvas.getByRole('status')).toHaveTextContent('Se actualizaron los horarios disponibles para el miércoles 4 de noviembre'));
      await expect(canvas.getByRole('tabpanel')).toHaveFocus();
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
    await step('El icono de la flecha mide 32px, como en Figma', async () => {
      await expect(getComputedStyle(enabled[0].querySelector('.ds-icon')!).width).toBe('32px');
    });
    await step('Tab recorre las habilitadas y salta las deshabilitadas', async () => {
      await recorrerConTab(userEvent, enabled);
    });
    await step('Enter y Espacio activan', async () => {
      await userEvent.keyboard('{Enter}');
      await userEvent.keyboard(' ');
      await expect(onArrow).toHaveBeenCalledTimes(2);
    });
    await step('La flecha deshabilitada usa `disabled` nativo', async () => {
      await expect(canvas.getByRole('button', { name: 'Left Disabled' })).toBeDisabled();
    });
  },
});
