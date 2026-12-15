import { definePreviewAddon } from 'storybook/internal/csf';
import * as anotaciones from './preview';

/** Se añade en `.storybook/preview.tsx`: `addons: [..., lector()]`. */
export default () => definePreviewAddon(anotaciones);
