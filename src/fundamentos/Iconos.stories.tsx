import preview from '../../.storybook/preview';
import { expect, waitFor } from 'storybook/test';
import { Icon, Logo } from '../components';
import { textClass } from '../tokens/names.js';
import { Page } from './comunes';

const UI = ['Arrow Up', 'Arrow down', 'Arrow right', 'Arrow left', 'Warning', 'Drop down', 'Drop up', 'Profile', 'Check', 'Visibility', 'Visibility_off', 'Calendar', 'Clock', 'Close', 'Add', 'arrow_right_alt', 'Checkbox blank', 'Checkbox fill'];
const MODAL = ['cancel', 'check_circle'];
const SURA = ['Medico', 'Profile', 'Maletin', 'IPS', 'Calendar', 'Calendar Check', 'Library', 'Credit', 'List'];

function Gallery({ names, prefix = '' }: { names: string[]; prefix?: string }) {
  return (
    <ul className={textClass('Paragraphs/P - 14')} style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--size-size-24)', listStyle: 'none', padding: 0, color: 'var(--brand-blue-sura-600)' }}>
      {names.map((n) => (
        <li key={n} style={{ width: 'var(--size-size-100)', textAlign: 'center' }}>
          <Icon name={prefix + n} />
          <div style={{ color: 'var(--brand-dark-gray-950)' }}>{n}</div>
        </li>
      ))}
    </ul>
  );
}

const meta = preview.meta({
  title: 'Fundamentos/Iconos y logo',
  component: Gallery,
  args: { names: UI },
  // Mismo encabezado que las demás páginas de fundamentos.
  decorators: [(Story, { name }) => <Page title={name} intro="Iconos y logo exportados de Figma."><Story /></Page>],
  parameters: {
    docs: { description: { component: '`Icons`, `Icons Sura` y `Logo Sura`, exportados de Figma. Los iconos son decorativos: el nombre accesible lo pone el control que los usa. Los de `Icons` toman el color del texto.' } },
  },
});

export const Icons = meta.story({
  play: async ({ canvasElement, step }) => {
    await step('Todos los iconos están exportados', async () => {
      await expect(canvasElement.querySelectorAll('.ds-icon--missing')).toHaveLength(0);
    });
    await step('Son decorativos: el lector de pantalla no los anuncia', async () => {
      for (const icon of canvasElement.querySelectorAll('span.ds-icon')) await expect(icon).toHaveAttribute('aria-hidden', 'true');
    });
  },
});
export const IconsModal = meta.story({
  name: 'Iconos de estado del modal',
  args: { names: MODAL },
  play: async ({ canvasElement, step }) => {
    await step('Los dos iconos de estado están exportados', async () => {
      await expect(canvasElement.querySelectorAll('.ds-icon--missing')).toHaveLength(0);
    });
    await step('Son decorativos: el título del modal dice lo que pasó', async () => {
      for (const icon of canvasElement.querySelectorAll('span.ds-icon')) await expect(icon).toHaveAttribute('aria-hidden', 'true');
    });
  },
});
export const IconsSura = meta.story({
  name: 'Icons Sura',
  args: { names: SURA, prefix: 'Sura-' },
  play: async ({ canvasElement, step }) => {
    await step('Están todos los iconos de Icons Sura', async () => {
      await expect(canvasElement.querySelectorAll('img.ds-icon')).toHaveLength(SURA.length);
    });
    await step('Tienen texto alternativo vacío porque son decorativos', async () => {
      for (const icon of canvasElement.querySelectorAll('img.ds-icon')) await expect(icon).toHaveAttribute('alt', '');
    });
  },
});
export const LogoSura = meta.story({
  name: 'Logo Sura',
  render: () => <Logo />,
  play: async ({ canvas, step }) => {
    await step('El logo se anuncia como «SURA»', async () => {
      await expect(canvas.getByRole('img', { name: 'SURA' })).toBeVisible();
    });
    await step('La imagen carga', async () => {
      await waitFor(() => expect((canvas.getByRole('img', { name: 'SURA' }) as HTMLImageElement).naturalWidth).toBeGreaterThan(0));
    });
  },
});
