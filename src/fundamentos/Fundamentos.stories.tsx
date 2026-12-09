import { expect } from 'storybook/test';
import preview from '../../.storybook/preview';
import data from '../tokens/figma-tokens.json';
import { ColorTokens } from './ColorTokens';
import { primitive, semantic } from './datos';
import { DimensionTokens } from './DimensionTokens';
import { RecursosTokens } from './RecursosTokens';
import { TipografiaTokens } from './TipografiaTokens';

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
  play: async ({ canvas, userEvent }) => {
    const cards = canvas.getAllByRole('article');
    await expect(cards).toHaveLength(colorCount(primitive));
    await expect(withoutUse(cards)).toEqual([]);

    const card = canvas.getByRole('article', { name: 'Brand/Blue SURA/900' });
    await expect(card).toHaveTextContent('#0033A0');
    await expect(card).toHaveTextContent('--brand-blue-sura-900');
    await expect(card).toHaveTextContent('AA texto');

    const details = card.querySelector('details')!;
    await userEvent.click(details.querySelector('summary')!);
    await expect(details).toHaveAttribute('open');
    await expect(details).toHaveTextContent('Button/primary/background/default');
    details.open = false;
  },
});

export const ColorSemantico = meta.story({
  name: 'Color semántico y de componente',
  args: { children: <ColorTokens collection="Semantic" /> },
  play: async ({ canvas }) => {
    const cards = canvas.getAllByRole('article');
    await expect(cards).toHaveLength(colorCount(semantic));
    await expect(withoutUse(cards)).toEqual([]);

    const card = canvas.getByRole('article', { name: 'Button/primary/background/default' });
    await expect(card).toHaveTextContent('Fondo del botón principal en reposo.');
    await expect(card).toHaveTextContent('Brand/Blue SURA/900 → #0033A0');
    await expect(card).toHaveTextContent('--button-primary-background-default');
  },
});

export const Tipografia = meta.story({
  name: 'Tipografía',
  args: { children: <TipografiaTokens /> },
  play: async ({ canvas }) => {
    const cards = canvas.getAllByRole('article');
    await expect(cards).toHaveLength(data.textStyles.length);
    await expect(withoutUse(cards, '.fx-use')).toEqual([]);
    await expect(canvas.getByRole('article', { name: 'Paragraphs/P - 16' })).toHaveTextContent('.text-paragraphs-p-16');
  },
});

export const Dimensiones = meta.story({
  name: 'Espaciado y dimensiones',
  args: { children: <DimensionTokens /> },
  play: async ({ canvas }) => {
    const cards = canvas.getAllByRole('article');
    await expect(cards).toHaveLength(semantic.filter((v) => v.type === 'FLOAT').length);
    await expect(withoutUse(cards, '.fx-use')).toEqual([]);

    const card = canvas.getByRole('article', { name: 'Button/padding-x' });
    await expect(card).toHaveTextContent('Size/Size/24 → 24px');
    await expect(card).toHaveTextContent('--button-padding-x');
  },
});

export const Recursos = meta.story({
  name: 'Sombras, degradado y rejilla',
  args: { children: <RecursosTokens /> },
  play: async ({ canvas }) => {
    const cards = canvas.getAllByRole('article');
    await expect(cards).toHaveLength(data.effectStyles.length + data.paintStyles.length + data.gridStyles.length);
    await expect(withoutUse(cards, '.fx-use')).toEqual([]);
    await expect(canvas.getByRole('article', { name: 'Shadow List' })).toHaveTextContent('--shadow-list');
  },
});
