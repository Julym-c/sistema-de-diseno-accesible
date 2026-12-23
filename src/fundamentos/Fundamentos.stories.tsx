import { expect } from 'storybook/test';
import preview from '../../.storybook/preview';
import data from '../tokens/figma-tokens.json';
import { ColorTokens } from './ColorTokens';
import { primitive, semantic } from './datos';
import { BordesTokens, DimensionTokens, esBorde } from './DimensionTokens';
import { RecursosTokens } from './RecursosTokens';
import { TipografiaTokens } from './TipografiaTokens';
import { pantallas } from './UsoPantallas';

function Page({ children }: { children: React.ReactNode }) {
  return <div style={{ fontFamily: 'var(--font-family-family)', color: 'var(--brand-dark-gray-950)' }}>{children}</div>;
}

const meta = preview.meta({ title: 'Fundamentos/Tokens', component: Page, parameters: { controls: { disable: true } } });

const colorCount = (list: typeof primitive) => list.filter((v) => v.type === 'COLOR').length;
/** Tarjetas sin texto de uso: delatan un token al que le falta la descripción. */
const withoutUse = (cards: HTMLElement[], selector = '.color-card__use') => cards.filter((c) => !c.querySelector(selector)?.textContent?.trim());

export const ColorPrimitivo = meta.story({
  name: 'Color primitivo',
  args: { children: <ColorTokens collection="Primitive" /> },
  play: async ({ canvas, userEvent, step }) => {
    const cards = canvas.getAllByRole('article');
    const card = canvas.getByRole('article', { name: 'Brand/Blue SURA/900' });
    const details = card.querySelector('details')!;
    await step('Están todos los colores de Figma, cada uno con su uso', async () => {
      await expect(cards).toHaveLength(colorCount(primitive));
      await expect(withoutUse(cards)).toEqual([]);
    });
    await step('Cada ficha muestra valor, variable CSS y contraste', async () => {
      await expect(card).toHaveTextContent('#0033A0');
      await expect(card).toHaveTextContent('--brand-blue-sura-900');
      await expect(card).toHaveTextContent('AA texto');
    });
    await step('El detalle se abre y dice qué tokens usan el color', async () => {
      await userEvent.click(details.querySelector('summary')!);
      await expect(details).toHaveAttribute('open');
      await expect(details).toHaveTextContent('Button/primary/background/default');
      details.open = false;
    });
  },
});

export const ColorSemantico = meta.story({
  name: 'Color semántico y de componente',
  args: { children: <ColorTokens collection="Semantic" /> },
  play: async ({ canvas, step }) => {
    const cards = canvas.getAllByRole('article');
    await step('Están todos los tokens de color, cada uno con su uso', async () => {
      await expect(cards).toHaveLength(colorCount(semantic));
      await expect(withoutUse(cards)).toEqual([]);
    });
    await step('Cada token dice a qué primitivo apunta y su variable CSS', async () => {
      const card = canvas.getByRole('article', { name: 'Button/primary/background/default' });
      await expect(card).toHaveTextContent('Fondo del botón principal en reposo.');
      await expect(card).toHaveTextContent('Brand/Blue SURA/900 → #0033A0');
      await expect(card).toHaveTextContent('--button-primary-background-default');
    });
  },
});

export const Tipografia = meta.story({
  name: 'Tipografía',
  args: { children: <TipografiaTokens /> },
  play: async ({ canvas, step }) => {
    const cards = canvas.getAllByRole('article');
    await step('Están todos los estilos de texto, cada uno con su uso', async () => {
      await expect(cards).toHaveLength(data.textStyles.length);
      await expect(withoutUse(cards, '.fx-use')).toEqual([]);
    });
    await step('Cada estilo muestra su clase CSS', async () => {
      await expect(canvas.getByRole('article', { name: 'Paragraphs/P - 16' })).toHaveTextContent('.text-paragraphs-p-16');
    });
  },
});

export const Dimensiones = meta.story({
  name: 'Espaciado',
  args: { children: <DimensionTokens /> },
  play: async ({ canvas, step }) => {
    const cards = canvas.getAllByRole('article');
    await step('Están todos los espacios, cada uno con su uso', async () => {
      await expect(cards).toHaveLength(semantic.filter((v) => v.type === 'FLOAT' && !esBorde(v.name)).length);
      await expect(withoutUse(cards, '.fx-use')).toEqual([]);
    });
    await step('Cada token dice su valor y su variable CSS', async () => {
      const card = canvas.getByRole('article', { name: 'Button/padding-x' });
      await expect(card).toHaveTextContent('Size/Size/24 → 24px');
      await expect(card).toHaveTextContent('--button-padding-x');
    });
    await step('Cada medida señalada en una pantalla se lee también como lista, con su token', async () => {
      for (const p of pantallas) {
        const lista = canvas.getByRole('list', { name: `Medidas de ${p.nombre}` });
        await expect(lista.children).toHaveLength(p.marcas.length);
      }
      await expect(canvas.getByRole('list', { name: 'Medidas de Calendario de citas' })).toHaveTextContent('Tab/padding-x · 24px');
    });
  },
});

export const Bordes = meta.story({
  name: 'Radios, stroke y foco',
  args: { children: <BordesTokens /> },
  parameters: { pseudo: { focusVisible: ['.fx-focus-demo button', '.fx-focus-demo a', '.fx-focus-demo input'], focusWithin: ['.fx-focus-demo .ds-field__box'] } },
  play: async ({ canvas, step }) => {
    const cards = canvas.getAllByRole('article');
    await step('Están todos los radios y grosores, cada uno con su uso', async () => {
      await expect(cards).toHaveLength(semantic.filter((v) => v.type === 'FLOAT' && esBorde(v.name)).length);
      await expect(withoutUse(cards, '.fx-use')).toEqual([]);
    });
    await step('El foco tiene sus propios tokens', async () => {
      await expect(canvas.getByRole('article', { name: 'stroke-focus' })).toHaveTextContent('--stroke-focus');
    });
  },
});

export const Recursos = meta.story({
  name: 'Sombras, degradado, rejilla e iconos',
  args: { children: <RecursosTokens /> },
  play: async ({ canvas, step }) => {
    const cards = canvas.getAllByRole('article');
    await step('Están todas las sombras, degradados y rejillas, cada uno con su uso', async () => {
      await expect(cards).toHaveLength(data.effectStyles.length + data.paintStyles.length + data.gridStyles.length);
      await expect(withoutUse(cards, '.fx-use')).toEqual([]);
    });
    await step('Cada recurso muestra su variable CSS', async () => {
      await expect(canvas.getByRole('article', { name: 'Shadow List' })).toHaveTextContent('--shadow-list');
    });
  },
});
