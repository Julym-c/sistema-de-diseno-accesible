import { byName, contrast, resolve, semantic } from './datos';

export type Combinacion = { nombre: string; fondo: string; colores: { color: string; ratio: number }[] };

const fondos = [
  { nombre: 'blanco', fondo: 'Brand/Light gray/0' },
  { nombre: 'gris claro', fondo: 'Brand/Light gray/50' },
  { nombre: 'azul claro', fondo: 'Brand/Blue SURA/50' },
  { nombre: 'gris oscuro', fondo: 'Brand/Dark gray/800' },
  { nombre: 'azul oscuro', fondo: 'Brand/Blue SURA/900' },
];

/** Los primitivos a los que apunta algún token semántico: los que el sistema usa de verdad. */
const usados = [...new Set(semantic.filter((v) => v.type === 'COLOR' && v.alias).map((v) => v.alias!))];
const hex = (name: string) => resolve(byName.get(name)!);

export const combinaciones: Combinacion[] = fondos.map((f) => ({
  ...f,
  colores: usados
    .filter((color) => color !== f.fondo)
    .map((color) => ({ color, ratio: contrast(hex(color), hex(f.fondo)) }))
    .sort((a, b) => b.ratio - a.ratio),
}));
