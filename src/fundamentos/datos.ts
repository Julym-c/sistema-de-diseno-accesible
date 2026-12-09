import data from '../tokens/figma-tokens.json';

export type Variable = { name: string; type: string; value?: string | number; alias?: string };

export const primitive: Variable[] = data.collections.Primitive;
export const semantic: Variable[] = data.collections.Semantic;
export const byName = new Map([...primitive, ...semantic].map((v) => [v.name, v]));
export const resolve = (v: Variable): string => (v.alias ? resolve(byName.get(v.alias)!) : String(v.value));

const luminance = (hex: string) => {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};

export const contrast = (a: string, b: string) => {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
};
