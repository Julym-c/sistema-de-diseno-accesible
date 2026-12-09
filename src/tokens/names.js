// Conversión del nombre original de Figma a nombre CSS. El nombre de Figma no cambia.
const slug = (name) => name.trim().toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

/** @param {string} name */
export const cssName = (name) => `--${slug(name)}`;
/** @param {string} name */
export const textClass = (name) => `text-${slug(name)}`;
