import preview from '../../.storybook/preview';
import { expect, fn } from 'storybook/test';
import { Card, CardAgenda } from '.';
import { cerrarAsignacion, ConAsignacion } from './asignacion';
import { a11y, States } from './docs';
import { recorrerConTab } from './pruebas';

const onCard = fn((event: { preventDefault: () => void }) => event.preventDefault());
const onSchedule = fn();

const meta = preview.meta({
  title: 'Componentes/Contenedores/Tarjetas',
  component: Card,
  tags: ['autodocs'],
  args: { text: 'Solicitud y cancelación citas médico general' },
  parameters: a11y({
    figma: '2199-1919',
    uso: '`Card` es un enlace con icono; `Card agenda` muestra un horario disponible y el botón para agendarlo: «Agendar cita» tiene aspecto de enlace, pero es un botón porque abre `Modal` `Type=Yes`.',
    teclado: '`Tab` llega a cada tarjeta; `Enter` abre el enlace. En `Card agenda`, `Enter` o `Espacio` agendan y abren el modal; al cerrarlo, el foco vuelve a «Agendar cita».',
    lector: 'El icono es decorativo. `Card agenda` tiene un encabezado que dice hora y tipo de atención, y su botón se llama «Agendar cita a las <hora> con <profesional>» y avisa que abre un diálogo (`aria-haspopup="dialog"`).',
    wcag: '2.4.4 Propósito de los enlaces (A) · 2.4.7 Foco visible (AA) · 4.1.2 (A)',
  }),
});

export const Cards = meta.story({
  name: 'Card',
  render: ({ text }) => <States title="Card" ancho={2.8} states={[{ name: 'Default' }, { name: 'Hovered', force: 'Hovered' }, { name: 'Focused', force: 'Focused' }]} render={(s) => <Card href="#citas" onClick={onCard} data-state={s.force} text={text} />} />,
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
  render: () => (
    <ConAsignacion>
      {(agendar) => {
        const cita = { hora: '6:20 am', acceso: 'Acceso directo Dermatólogo', profesional: 'Leidy Marcela Buitrago Perez', sede: 'Ips Sura los Molinos' };
        return <CardAgenda {...cita} onSchedule={() => { onSchedule(); agendar(cita); }} />;
      }}
    </ConAsignacion>
  ),
  play: async ({ canvas, userEvent, step }) => {
    onSchedule.mockClear();
    await step('La tarjeta tiene encabezado con la hora y el tipo de atención', async () => {
      await expect(canvas.getByRole('heading', { name: '6:20 am Acceso directo Dermatólogo' })).toBeVisible();
    });
    await step('Tab llega a «Agendar cita», que dice hora y profesional', async () => {
      await userEvent.tab();
      await expect(canvas.getByRole('button', { name: 'Agendar cita a las 6:20 am con Leidy Marcela Buitrago Perez' })).toHaveFocus();
    });
    const agendarCita = canvas.getByRole('button', { name: /^agendar cita/i });
    await step('Es un botón que abre un diálogo, no un enlace', async () => {
      await expect(agendarCita).toHaveAttribute('aria-haspopup', 'dialog');
      await expect(canvas.queryByRole('link')).toBeNull();
    });
    await step('Enter abre el modal de éxito; al cerrar, el foco vuelve', async () => {
      await userEvent.keyboard('{Enter}');
      await cerrarAsignacion(canvas, userEvent, agendarCita);
    });
    await step('Espacio también abre el modal', async () => {
      await userEvent.keyboard(' ');
      await cerrarAsignacion(canvas, userEvent, agendarCita);
      await expect(onSchedule).toHaveBeenCalledTimes(2);
    });
  },
});
