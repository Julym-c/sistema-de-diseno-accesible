import { useState, type ReactNode } from 'react';
import preview from '../../.storybook/preview';
import { expect, fn, waitFor } from 'storybook/test';
import { Button, Card, CardAgenda, DateField, Modal, TextField } from '.';
import { a11y, States } from './docs';
import { recorrerConTab } from './pruebas';

function Demo({ status, title, description, primaryLabel, ghostLabel }: { status?: 'error' | 'success'; title: string; description: ReactNode; primaryLabel: string; ghostLabel: string }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button onClick={() => setOpen(true)}>Abrir modal</Button>
      <Modal open={open} status={status} title={title} description={description} primaryLabel={primaryLabel} ghostLabel={ghostLabel} onClose={() => setOpen(false)} onPrimary={() => setOpen(false)} />
    </>
  );
}

const onFilterClose = fn();
const onCard = fn((event: { preventDefault: () => void }) => event.preventDefault());
const onSchedule = fn();

const meta = preview.meta({
  title: 'Componentes/Contenedores/Modal y tarjetas',
  component: Demo,
  tags: ['autodocs'],
  args: {
    status: 'error',
    title: 'No se encuentra disponibilidad',
    description: (
      <>
        <p>En este momento no se encuentra atención disponible para <strong>Acceso directo con Dermatólogo</strong> en <strong>Medellín</strong> en la sede <strong>Ips Sura los Molinos.</strong></p>
        <p>Lo invitamos a consultar nuevamente o si prefiere comunicarse a la línea de atención gratuita nacional <strong>01 8000 519519</strong> de Lunes a Viernes de 7:00 am a 8:00pm y Sábados de 7:00 am a 12:00 pm.</p>
      </>
    ),
    primaryLabel: 'Entendido', ghostLabel: 'Buscar disponibilidad' },
  parameters: a11y({
    figma: '2199-1919',
    uso: '`Modal` (`Type`: `No`, `Filter`, `Yes`), `Card` y `Card agenda`. En el modal, `No` muestra el icono de error y `Yes` el de éxito; título y botones van centrados.',
    teclado: 'Modal: el foco queda dentro; `Escape` cierra y vuelve al botón que lo abrió.',
    lector: '`<dialog>` nativo con título y descripción enlazados. El icono de estado es decorativo: el título dice lo que pasó, sin depender del color.',
    wcag: '2.1.2 Sin trampas para el foco (A) · 2.4.3 Orden del foco (A) · 4.1.2 (A) · 2.4.11 (AA)',
    extra: '**Prueba manual:** `Escape` cierra el modal y `Tab` / `Shift+Tab` no salen de él. Los hace el navegador (`<dialog>` nativo) y la prueba automática no puede simularlos.',
  }),
});

export const ModalNo = meta.story({
  name: 'Modal Type=No',
  play: async ({ canvas, userEvent, step }) => {
    await step('El botón abre el modal y el título le da nombre', async () => {
      await userEvent.click(canvas.getByRole('button', { name: 'Abrir modal' }));
      await expect(canvas.getByRole('dialog')).toHaveAccessibleName('No se encuentra disponibilidad');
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

    await step('Enter abre el modal y el foco entra en él', async () => {
      await userEvent.tab();
      await expect(opener).toHaveFocus();
      await userEvent.keyboard('{Enter}');
      const dialog = await canvas.findByRole('dialog', { name: 'No se encuentra disponibilidad' });
      await waitFor(() => expect(dialog.contains(document.activeElement)).toBe(true));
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
    await step('Enter abre el modal y el foco entra en él', async () => {
      await userEvent.tab();
      await userEvent.keyboard('{Enter}');
      const dialog = await canvas.findByRole('dialog');
      await waitFor(() => expect(dialog.contains(document.activeElement)).toBe(true));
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
  render: () => (
    <Modal open title="Búsqueda avanzada" description="Filtra tus citas por profesional o por fecha de atención, según tu necesidad." primaryLabel="Buscar citas" ghostLabel="Cancelar" onClose={onFilterClose}>
      <TextField label="¿Con qué profesional deseas tomar la cita?" />
      <DateField label="¿En que fecha deseas tener tu cita?" today={new Date(2026, 10, 4)} min={new Date(2026, 10, 4)} />
    </Modal>
  ),
  play: async ({ canvas, userEvent, step }) => {
    onFilterClose.mockClear();
    const opener = canvas.getByRole('button', { name: 'Elegir fecha' });
    const modal = canvas.getByRole('dialog', { name: 'Búsqueda avanzada' });
    await step('Escape cierra solo el calendario; el modal sigue abierto', async () => {
      await userEvent.click(opener);
      await expect(canvas.getByRole('dialog', { name: 'Elegir fecha' })).toBeVisible();
      await userEvent.keyboard('{Escape}');
      await expect(canvas.queryByRole('dialog', { name: 'Elegir fecha' })).toBeNull();
      await expect(opener).toHaveFocus();
      await expect(modal).toBeVisible();
    });
    await step('Elegir una fecha cierra el calendario y la escribe en el campo', async () => {
      await userEvent.click(opener);
      await userEvent.click(canvas.getByRole('button', { name: /viernes, 13 de noviembre/i }));
      await expect(canvas.getByRole('textbox', { name: /fecha/i })).toHaveValue('13/11/2026');
      await expect(modal).toBeVisible();
      await expect(onFilterClose).not.toHaveBeenCalled();
    });
  },
});
export const Cards = meta.story({
  name: 'Card',
  render: () => <States title="Card" states={[{ name: 'Default' }, { name: 'Hover', force: 'Hovered' }, { name: 'Focused', force: 'Focused' }]} render={(s) => <Card href="#citas" onClick={onCard} data-state={s.force} text="Solicitud y cancelación citas médico general" />} />,
  play: async ({ canvas, userEvent, step }) => {
    onCard.mockClear();
    const cards = canvas.getAllByRole('link', { name: 'Solicitud y cancelación citas médico general' });
    await step('Cada tarjeta es un enlace con destino; el icono es decorativo', async () => {
      for (const card of cards) await expect(card).toHaveAttribute('href', '#citas');
    });
    await step('Tab las recorre', async () => {
      await recorrerConTab(userEvent, cards);
    });
    await step('Enter activa la tarjeta', async () => {
      await userEvent.keyboard('{Enter}');
      await expect(onCard).toHaveBeenCalledTimes(1);
    });
  },
});
export const Agenda = meta.story({
  name: 'Card agenda',
  render: () => <CardAgenda hora="6:20 am" acceso="Acceso directo Dermatólogo" profesional="Leidy Marcela Buitrago Perez" sede="Ips Sura los Molinos" onSchedule={onSchedule} />,
  play: async ({ canvas, userEvent, step }) => {
    onSchedule.mockClear();
    await step('La tarjeta tiene encabezado con el tipo de atención', async () => {
      await expect(canvas.getByRole('heading', { name: 'Acceso directo Dermatólogo' })).toBeVisible();
    });
    await step('Tab llega a «Agendar cita», que dice hora y profesional', async () => {
      await userEvent.tab();
      await expect(canvas.getByRole('button', { name: 'Agendar cita a las 6:20 am con Leidy Marcela Buitrago Perez' })).toHaveFocus();
    });
    await step('Enter y Espacio agendan', async () => {
      await userEvent.keyboard('{Enter}');
      await userEvent.keyboard(' ');
      await expect(onSchedule).toHaveBeenCalledTimes(2);
    });
  },
});
