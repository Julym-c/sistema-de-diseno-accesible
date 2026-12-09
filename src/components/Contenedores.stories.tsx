import { useState, type ReactNode } from 'react';
import preview from '../../.storybook/preview';
import { expect, fn, waitFor } from 'storybook/test';
import { Button, Card, CardAgenda, DateField, Modal, TextField } from '.';
import { a11y, States } from './docs';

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
  }),
});

export const ModalNo = meta.story({
  name: 'Modal Type=No',
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Abrir modal' }));
    const dialog = canvas.getByRole('dialog');
    await expect(dialog).toHaveAccessibleName('No se encuentra disponibilidad');
    await userEvent.click(canvas.getByRole('button', { name: 'Entendido' }));
    await waitFor(() => expect(dialog).not.toHaveAttribute('open'));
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
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Abrir modal' }));
    await expect(canvas.getByRole('dialog')).toHaveAccessibleName('¡Asignación de cita exitosa!');
    await expect(canvas.getByRole('dialog')).toHaveAccessibleDescription(/Leidy Marcela/);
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
  play: async ({ canvas, userEvent }) => {
    onFilterClose.mockClear();
    await userEvent.click(canvas.getByRole('button', { name: 'Elegir fecha' }));
    await userEvent.click(canvas.getByRole('button', { name: /viernes, 13 de noviembre/i }));
    // Cerrar el calendario no cierra el modal.
    await expect(canvas.getByRole('textbox', { name: /fecha/i })).toHaveValue('13/11/2026');
    await expect(canvas.getByRole('dialog', { name: 'Búsqueda avanzada' })).toBeVisible();
    await expect(onFilterClose).not.toHaveBeenCalled();
  },
});
export const Cards = meta.story({
  name: 'Card',
  render: () => <States title="Card" states={[{ name: 'Default' }, { name: 'Hover', force: 'Hovered' }, { name: 'Focused', force: 'Focused' }]} render={(s) => <Card href="#citas" data-state={s.force} text="Solicitud y cancelación citas médico general" />} />,
});
export const Agenda = meta.story({
  name: 'Card agenda',
  render: () => <CardAgenda hora="6:20 am" acceso="Acceso directo Dermatólogo" profesional="Leidy Marcela Buitrago Perez" sede="Ips Sura los Molinos" />,
});
