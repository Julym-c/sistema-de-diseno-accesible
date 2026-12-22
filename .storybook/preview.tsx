import { definePreview } from '@storybook/react-vite'
import addonA11y from '@storybook/addon-a11y';
import addonDocs from '@storybook/addon-docs';
import addonPseudoStates from 'storybook-addon-pseudo-states';
import '../src/tokens/tokens.css';
import './preview.css';
import './pseudoEstados';
import { DocsFrame } from './DocsFrame';
import lector from './lector';
import tema from './tema';

export default definePreview({
  addons: [addonA11y(), addonDocs(), addonPseudoStates(), lector()],
  // La vista de una story usa la misma columna centrada que las páginas Docs.
  // Los componentes se centran además en alto; Fundamentos se lee de arriba abajo.
  // En las páginas Docs, todos los ejemplos llevan aire (16px) y crecen al desplegar listas.
  decorators: [(Story, { viewMode, title }) => (viewMode === 'story'
    ? <div className={title.startsWith('Componentes/') ? 'sb-page sb-page--center' : 'sb-page'}><Story /></div>
    : viewMode === 'docs'
      ? <DocsFrame><Story /></DocsFrame>
      : <Story />)],
  parameters: {
    layout: 'fullscreen',
    a11y: { test: 'error' },
    docs: { theme: tema },
    options: { storySort: { order: ['Introducción', ['Por qué se creó', 'Antes y después', 'Por qué un sistema de diseño', 'Alcance y pendientes'], 'Fundamentos', 'Componentes'] } },
    controls: {
      matchers: {
       color: /(background|color)$/i,
       date: /Date$/i,
      },
    },
  },
});