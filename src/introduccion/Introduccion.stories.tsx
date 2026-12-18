import { expect } from 'storybook/test';
import preview from '../../.storybook/preview';
import { AlcanceYPendientes, AntesYDespues, PorQueSeCreo, PorQueUnSistema } from './Introduccion';
import { curso, momentos, pendientes, perfiles } from './contenido';

const meta = preview.meta({ title: 'Introducción', component: PorQueSeCreo, parameters: { controls: { disable: true } } });

export const Creacion = meta.story({
  name: 'Por qué se creó',
  play: async ({ canvas, step }) => {
    await step('Presenta la tarea principal y el flujo', async () => {
      await expect(canvas.getByRole('heading', { name: 'La tarea principal' })).toBeVisible();
      await expect(canvas.getByRole('heading', { name: 'El flujo escogido' })).toBeVisible();
    });
    await step('Incluye todos los perfiles del brief', async () => {
      for (const p of perfiles) await expect(canvas.getByText(p)).toBeVisible();
    });
    await step('Aclara que las barreras son hipótesis', async () => {
      await expect(canvas.getByText(/no salen de pruebas con personas usuarias/)).toBeVisible();
    });
  },
});

export const AntesYDespuesStory = meta.story({
  name: 'Antes y después',
  render: () => <AntesYDespues />,
  play: async ({ canvas, step }) => {
    await step('Cada momento del flujo tiene su encabezado', async () => {
      for (const [i, m] of momentos.entries()) await expect(canvas.getByRole('heading', { name: `${i + 1}. ${m.titulo}` })).toBeVisible();
    });
    await step('Cada captura tiene texto alternativo', async () => {
      for (const m of momentos) {
        await expect(canvas.getByRole('img', { name: m.antes.alt })).toBeInTheDocument();
        await expect(canvas.getByRole('img', { name: m.despues.alt })).toBeInTheDocument();
      }
    });
  },
});

export const SistemaDeDiseno = meta.story({
  name: 'Por qué un sistema de diseño',
  render: () => <PorQueUnSistema />,
  play: async ({ canvas, step }) => {
    await step('Responde a cada punto del trabajo mínimo del curso', async () => {
      for (const punto of curso) await expect(canvas.getByRole('heading', { name: punto.pide })).toBeVisible();
    });
    await step('Lleva de la barrera a la componente que la resuelve', async () => {
      await expect(canvas.getByRole('link', { name: 'Modal' })).toHaveAttribute('href', './?path=/docs/componentes-contenedores-modal--docs');
    });
  },
});

export const Alcance = meta.story({
  name: 'Alcance y pendientes',
  render: () => <AlcanceYPendientes />,
  play: async ({ canvas, step }) => {
    await step('Cada pendiente se muestra con su título', async () => {
      for (const p of pendientes) await expect(canvas.getByRole('heading', { name: p.titulo })).toBeVisible();
    });
  },
});
