import { useState, type ComponentProps } from 'react';
import preview from '../../.storybook/preview';
import { expect, fn, waitFor } from 'storybook/test';
import { Button, DateField, Modal, TextField } from '.';
import { esperarFoco } from './pruebas';
import { a11y } from './docs';

/** La modal arranca cerrada: en *Docs* una modal abierta taparía toda la página. */
function Demo({ onClose, onPrimary, ...props }: ComponentProps<typeof Modal>) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button onClick={() => setOpen(true)}>Abrir modal</Button>
      <Modal {...props} open={open} onClose={() => { setOpen(false); onClose?.(); }} onPrimary={() => { setOpen(false); onPrimary?.(); }} />
    </>
  );
}

const meta = preview.meta({
  title: 'Componentes/Contenedores/Modal',
  component: Modal,
  tags: ['autodocs'],
  render: (args) => <Demo {...args} />,
  argTypes: { open: { control: false } },
  args: {
    open: false,
    status: 'error',
    title: 'No se encuentra disponibilidad',
    description: (
      <>
        <p>En este momento no se encuentra atención disponible para <strong>Acceso directo con Dermatólogo</strong> en <strong>Medellín</strong> en la sede <strong>Ips Sura los Molinos.</strong></p>
        <p>Lo invitamos a consultar nuevamente o si prefiere comunicarse a la línea de atención gratuita nacional <strong>01 8000 519519</strong> de Lunes a Viernes de 7:00 am a 8:00pm y Sábados de 7:00 am a 12:00 pm.</p>
      </>
    ),
    primaryLabel: 'Entendido',
    ghostLabel: 'Buscar disponibilidad',
    onClose: fn(),
    onPrimary: fn(),
  },
  parameters: a11y({
    figma: '2199-1919',
    uso: '`Modal` (`Type`: `No`, `Filter`, `Yes`). `No` muestra el icono de error y `Yes` el de éxito; título y botones van centrados.',
    teclado: 'al abrir, el foco entra en el diálogo y queda en el botón principal. Si la acción es destructiva, queda en la menos destructiva («Cancelar»). El foco no sale del modal; `Escape` cierra y vuelve al botón que lo abrió.',
    lector: '`<dialog>` nativo con título y descripción enlazados. El icono de estado es decorativo: el título dice lo que pasó, sin depender del color.',
    wcag: '2.1.2 Sin trampas para el foco (A) · 2.4.3 Orden del foco (A) · 3.3.4 Prevención de errores (AA) · 4.1.2 (A) · 2.4.11 (AA)',
    extra: [
      '### Comportamiento de teclado',
      [
        '| Tecla | Qué hace |',
        '|---|---|',
        '| `Enter` / `Espacio` en el botón que abre | Abre el modal. El foco entra en el botón principal; si la acción es destructiva, en «Cancelar». |',
        '| `Tab` / `Shift+Tab` | Avanza o retrocede entre los controles del modal. Del último vuelve al primero y al revés. |',
        '| `Enter` / `Espacio` en un botón | Lo activa. «Cerrar» y la acción secundaria cierran sin ejecutar nada. |',
        '| `Escape` | Cierra sin ejecutar acciones y el foco vuelve al botón que abrió el modal. |',
        '| `Escape` con el calendario abierto (`Type=Filter`) | Cierra solo el calendario; el modal sigue abierto. |',
      ].join('\n'),
      '**Orden del foco** (`Type=No` y `Yes`): «Cerrar» → acción secundaria → acción principal. En `Type=Filter`: «Cerrar» → campo de profesional → campo de fecha → botón del calendario → «Cancelar» → «Buscar citas». El foco entra en «Buscar citas», así que a los campos se llega con `Shift+Tab` o dando la vuelta con `Tab`.',
      '**Regla de foco:** en una acción que borra o deshace algo usa `destructive`, para que un `Enter` por reflejo no la ejecute.\n\n**Prueba manual:** `Escape` cierra el modal y `Tab` / `Shift+Tab` no salen de él. Los hace el navegador (`<dialog>` nativo) y la prueba automática no puede simularlos.',
    ].join('\n\n'),
  }),
});

export const ModalNo = meta.story({
  name: 'Modal Type=No',
  play: async ({ canvas, userEvent, step }) => {
    await step('El botón abre el modal y el título le da nombre', async () => {
      await userEvent.click(canvas.getByRole('button', { name: 'Abrir modal' }));
      await expect(await canvas.findByRole('dialog')).toHaveAccessibleName('No se encuentra disponibilidad');
    });
    await step('El foco entra en el botón principal', async () => {
      await waitFor(() => expect(canvas.getByRole('button', { name: 'Entendido' })).toHaveFocus());
    });
    await step('«Entendido» cierra el modal', async () => {
      const dialog = canvas.getByRole('dialog');
      await userEvent.click(canvas.getByRole('button', { name: 'Entendido' }));
      await waitFor(() => expect(dialog).not.toHaveAttribute('open'));
    });
  },
});

/**
 * Patrón APG «Dialog (Modal)» con teclado.
 * `Escape` y la retención del foco con `Tab` son del `<dialog>` nativo: se prueban a mano.
 */
export const Teclado = meta.story({
  name: 'Teclado · patrón Dialog',
  play: async ({ canvas, userEvent, step }) => {
    const opener = canvas.getByRole('button', { name: 'Abrir modal' });
    const closed = (dialog: HTMLElement) => waitFor(async () => {
      await expect(dialog).not.toHaveAttribute('open');
      await expect(opener).toHaveFocus();
    });

    await step('Enter abre el modal y el foco entra en el botón principal', async () => {
      await userEvent.tab();
      await expect(opener).toHaveFocus();
      await userEvent.keyboard('{Enter}');
      await canvas.findByRole('dialog', { name: 'No se encuentra disponibilidad' });
      await waitFor(() => expect(canvas.getByRole('button', { name: 'Entendido' })).toHaveFocus());
    });
    await step('El botón «Cerrar» cierra y el foco vuelve al botón que abrió', async () => {
      const dialog = canvas.getByRole('dialog');
      canvas.getByRole('button', { name: 'Cerrar' }).focus();
      await userEvent.keyboard('{Enter}');
      await closed(dialog);
    });
    await step('Espacio también abre; al descartar, el foco vuelve', async () => {
      await userEvent.keyboard(' ');
      const dialog = await canvas.findByRole('dialog');
      canvas.getByRole('button', { name: 'Buscar disponibilidad' }).focus();
      await userEvent.keyboard('{Enter}');
      await closed(dialog);
    });
  },
});

export const ModalYes = meta.story({
  name: 'Modal Type=Yes',
  args: {
    status: 'success',
    title: '¡Asignación de cita exitosa!',
    description: (
      <>
        <p>Estos son los detalles de tu cita:</p>
        <ul>
          <li><strong>Hora:</strong> 6:20 a. m.</li>
          <li><strong>Servicio:</strong> Acceso directo Dermatólogo</li>
          <li><strong>Profesional:</strong> Leidy Marcela Buitrago Pérez</li>
          <li><strong>Sede:</strong> IPS SURA Los Molinos</li>
        </ul>
        <p>Un día antes de la cita nos comunicaremos contigo para confirmar tu asistencia.</p>
      </>
    ),
    primaryLabel: 'Verificar valor',
    ghostLabel: 'Nueva cita para otro servicio',
  },
  play: async ({ canvas, userEvent, step }) => {
    await step('Enter abre el modal y el foco entra en el botón principal', async () => {
      await userEvent.tab();
      await userEvent.keyboard('{Enter}');
      await canvas.findByRole('dialog');
      await waitFor(() => expect(canvas.getByRole('button', { name: 'Verificar valor' })).toHaveFocus());
    });
    await step('El lector anuncia el título y los detalles de la cita', async () => {
      await expect(canvas.getByRole('dialog')).toHaveAccessibleName('¡Asignación de cita exitosa!');
      await expect(canvas.getByRole('dialog')).toHaveAccessibleDescription(/Leidy Marcela/);
    });
    await step('Tiene botón para cerrar y las dos acciones', async () => {
      for (const name of ['Cerrar', 'Verificar valor', 'Nueva cita para otro servicio']) await expect(canvas.getByRole('button', { name })).toBeVisible();
    });
  },
});

export const ModalFilter = meta.story({
  name: 'Modal Type=Filter',
  args: {
    status: undefined,
    title: 'Búsqueda avanzada',
    description: 'Filtra tus citas por profesional o por fecha de atención, según tu necesidad.',
    primaryLabel: 'Buscar citas',
    ghostLabel: 'Cancelar',
  },
  render: (args) => (
    <Demo {...args}>
      <TextField label="¿Con qué profesional deseas tomar la cita?" />
      <DateField label="¿En que fecha deseas tener tu cita?" today={new Date(2026, 10, 4)} min={new Date(2026, 10, 4)} />
    </Demo>
  ),
  play: async ({ canvas, userEvent, step, args }) => {
    const abrir = canvas.getByRole('button', { name: 'Abrir modal' });
    await step('El botón abre el modal y el foco entra en el botón principal', async () => {
      await userEvent.click(abrir);
      await canvas.findByRole('dialog', { name: 'Búsqueda avanzada' });
      await waitFor(() => expect(canvas.getByRole('button', { name: 'Buscar citas' })).toHaveFocus());
    });
    const modal = canvas.getByRole('dialog', { name: 'Búsqueda avanzada' });
    const calendario = canvas.getByRole('button', { name: 'Elegir fecha' });
    await step('Escape cierra solo el calendario; el modal sigue abierto', async () => {
      await userEvent.click(calendario);
      await expect(canvas.getByRole('dialog', { name: 'Elegir fecha' })).toBeVisible();
      await userEvent.keyboard('{Escape}');
      await expect(canvas.queryByRole('dialog', { name: 'Elegir fecha' })).toBeNull();
      await expect(calendario).toHaveFocus();
      await expect(modal).toBeVisible();
    });
    await step('Elegir una fecha cierra el calendario y la escribe en el campo', async () => {
      await userEvent.click(calendario);
      await userEvent.click(canvas.getByRole('button', { name: /viernes, 13 de noviembre/i }));
      await expect(canvas.getByRole('textbox', { name: /fecha/i })).toHaveValue('13/11/2026');
      await expect(modal).toBeVisible();
      await expect(args.onClose).not.toHaveBeenCalled();
    });
    await step('«Cancelar» cierra el modal y el foco vuelve al botón que abrió', async () => {
      await userEvent.click(canvas.getByRole('button', { name: 'Cancelar' }));
      await waitFor(async () => {
        await expect(modal).not.toHaveAttribute('open');
        await expect(abrir).toHaveFocus();
      });
    });
  },
});

/** Si la acción principal borra algo, el foco entra en «Cancelar», la opción menos destructiva. */
export const Destructiva = meta.story({
  name: 'Acción destructiva',
  args: {
    destructive: true,
    status: undefined,
    title: '¿Eliminar tu cita?',
    description: 'Perderás el horario de las 6:20 a. m. con Leidy Marcela Buitrago Pérez. Esta acción no se puede deshacer.',
    primaryLabel: 'Eliminar cita',
    ghostLabel: 'Cancelar',
  },
  play: async ({ canvas, userEvent, step, args }) => {
    const abrir = canvas.getByRole('button', { name: 'Abrir modal' });
    await step('Al abrir, el foco queda en «Cancelar», no en «Eliminar cita»', async () => {
      await userEvent.tab();
      await userEvent.keyboard('{Enter}');
      await canvas.findByRole('dialog', { name: '¿Eliminar tu cita?' });
      await waitFor(() => expect(canvas.getByRole('button', { name: 'Cancelar' })).toHaveFocus());
      await esperarFoco('button, Cancelar');
    });
    await step('Enter por reflejo cierra sin eliminar', async () => {
      await userEvent.keyboard('{Enter}');
      await waitFor(() => expect(abrir).toHaveFocus());
      await expect(args.onPrimary).not.toHaveBeenCalled();
    });
    await step('Eliminar exige elegirlo a propósito', async () => {
      await userEvent.keyboard('{Enter}');
      await userEvent.click(await canvas.findByRole('button', { name: 'Eliminar cita' }));
      await expect(args.onPrimary).toHaveBeenCalledTimes(1);
    });
  },
});
