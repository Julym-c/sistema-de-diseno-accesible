import { fileURLToPath } from 'node:url';

/**
 * Addon local: el panel «Lector de pantalla» entra por el manager. El registro de lo que se oye
 * (iframe) se añade en `preview.tsx` con `lector()` (`index.ts`), que es como Storybook 11 carga
 * los addons de una configuración con `definePreview`.
 */
export const managerEntries = (entry: string[] = []) => [...entry, fileURLToPath(new URL('./manager.tsx', import.meta.url))];
