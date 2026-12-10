import preview from '../../.storybook/preview';
import { expect, fn } from 'storybook/test';
import { Card, CardAgenda } from '.';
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
    uso: '`Card` es un enlace con icono; `Card agenda` muestra un horario disponible y el botón para agendarlo.',
    teclado: '`Tab` llega a cada tarjeta; `Enter` abre el enlace. En `Card agenda`, `Enter` o `Espacio` agendan.',
    lector: 'El icono es decorativo. `Card agenda` tiene encabezado y su botón se llama «Agendar cita a las <hora> con <profesional>».',
    wcag: '2.4.4 Propósito de los enlaces (A) · 2.4.7 Foco visible (AA) · 4.1.2 (A)',
  }),
});

export const Cards = meta.story({
  name: 'Card',
  render: ({ text }) => <States title="Card" states={[{ name: 'Default' }, { name: 'Hover', force: 'Hovered' }, { name: 'Focused', force: 'Focused' }]} render={(s) => <Card href="#citas" onClick={onCard} data-state={s.force} text={text} />} />,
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
