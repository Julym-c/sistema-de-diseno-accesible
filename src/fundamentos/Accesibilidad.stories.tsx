import { expect } from 'storybook/test';
import preview from '../../.storybook/preview';
import { Contraste, FocoTeclado, LectoresPantalla, Verificacion } from './Accesibilidad';
import { CombinacionesAccesibles } from './Combinaciones';
import { combinaciones } from './combinaciones-datos';
import { byName, contrast, resolve } from './datos';
import { lectores, paresNoTexto, paresTexto, verificacion } from './descripciones-accesibilidad';

// Combinaciones que no cumplen y se aceptan porque vienen así de Figma. Añadir una es una decisión, no un arreglo.
const excepcionesContraste: string[] = [];

const meta = preview.meta({ title: 'Fundamentos/Accesibilidad', component: Contraste, parameters: { controls: { disable: true } } });

export const ContrasteStory = meta.story({
  name: 'Contraste',
  // Las muestras enseñan también las combinaciones que no cumplen: se excluyen solo ellas.
  parameters: { a11y: { context: { exclude: ['.fx-sample'] } } },
  play: async ({ canvas, userEvent, step }) => {
    const result = canvas.getByRole('status');
    const color = canvas.getByLabelText('Color del texto o borde');
    await step('Cada combinación dice si cumple, con texto y no solo con color', async () => {
      await expect(canvas.getAllByRole('article')).toHaveLength(paresTexto.length + paresNoTexto.length);
      await expect(canvas.getByRole('article', { name: 'Botón principal' })).toHaveTextContent('Cumple');
      await expect(canvas.getByRole('article', { name: 'Enlace de menú presionado en fondo oscuro' })).toHaveTextContent('Cumple');
      await expect(canvas.getByRole('article', { name: 'Inicial de un día sin atención (calendario mensual)' })).toHaveTextContent('Cumple');
    });
    await step('Ninguna combinación baja de su mínimo, salvo las excepciones conocidas', async () => {
      const pares = [...paresTexto.map((p) => ({ ...p, min: 4.5 })), ...paresNoTexto.map((p) => ({ ...p, min: 3 }))];
      const fallan = pares.filter((p) => contrast(resolve(byName.get(p.color)!), resolve(byName.get(p.fondo)!)) < p.min);
      await expect(fallan.map((p) => p.donde)).toEqual(excepcionesContraste);
    });
    await step('El comprobador anuncia el contraste actual', async () => {
      await expect(result).toHaveTextContent('3.52:1');
      await expect(result).toHaveTextContent('No sirve Texto normal (AA, 4.5:1)');
    });
    await step('Al elegir otro color, el resultado se actualiza', async () => {
      await userEvent.selectOptions(color, 'Brand/Blue SURA/900');
      await expect(result).toHaveTextContent('10.60:1');
      await expect(result).toHaveTextContent('Sirve Texto normal (AA, 4.5:1)');
      await userEvent.selectOptions(color, 'Brand/Dark gray/400');
    });
  },
});

export const Combinaciones = meta.story({
  name: 'Combinaciones accesibles',
  render: () => <CombinacionesAccesibles />,
  parameters: { a11y: { context: { exclude: ['.fx-sample'] } } },
  play: async ({ canvas, step }) => {
    const blanco = canvas.getByRole('article', { name: 'Sobre blanco' });
    const nivel = (id: string) => blanco.querySelector(`[data-nivel="${id}"]`)!;
    await step('Hay una ficha por cada fondo del sistema', async () => {
      await expect(canvas.getAllByRole('article')).toHaveLength(combinaciones.length);
    });
    await step('Cada color queda en el nivel que le da su contraste', async () => {
      await expect(nivel('texto')).toHaveTextContent('Brand/Blue SURA/90010.60:1');
      await expect(nivel('grande')).toHaveTextContent('Brand/Dark gray/4003.52:1');
      await expect(nivel('no')).toHaveTextContent('Brand/Light gray/50');
    });
    await step('Lo que no se debe usar va en una nota destacada, con texto y no solo con color', async () => {
      await expect(canvas.getByRole('note', { name: '✕ No usar sobre blanco' })).toHaveTextContent('no llegan a 3:1');
    });
  },
});

export const FocoYTeclado = meta.story({
  name: 'Foco y teclado',
  render: () => <FocoTeclado />,
  play: async ({ canvas, userEvent, step }) => {
    await step('Tab recorre los ejemplos en orden', async () => {
      canvas.getByRole('button', { name: 'Agendar cita' }).focus();
      await userEvent.tab();
      await expect(canvas.getByRole('link', { name: '¿Has olvidado tu contraseña?' })).toHaveFocus();
      await userEvent.tab();
      await expect(canvas.getByRole('checkbox', { name: 'Acepto' })).toHaveFocus();
    });
    await step('Espacio marca la casilla', async () => {
      await userEvent.keyboard(' ');
      await expect(canvas.getByRole('checkbox', { name: 'Acepto' })).toBeChecked();
      await userEvent.keyboard(' ');
    });
    await step('Explica cómo ver cada estado desde Storybook', async () => {
      const tabla = canvas.getByRole('table', { name: 'Qué marcar para ver cada estado' });
      for (const opcion of [':hover', ':focus-visible', ':focus-within', ':active']) await expect(tabla).toHaveTextContent(opcion);
    });
    await step('Las tablas explican las teclas de cada componente', async () => {
      await expect(canvas.getByRole('table', { name: 'Teclas de Modal' })).toHaveTextContent('Escape');
      await expect(canvas.getByRole('table', { name: 'Teclas de Select' })).toHaveTextContent('Cierra sin cambiar el valor');
    });
  },
});

export const Lectores = meta.story({
  name: 'Lectores de pantalla',
  render: () => <LectoresPantalla />,
  play: async ({ canvas, userEvent, step }) => {
    await step('Cada ficha dice lo que anuncia el lector', async () => {
      for (const l of lectores) await expect(canvas.getByRole('article', { name: l.componente })).toHaveTextContent(l.anuncia);
    });
    await step('El Select de ejemplo se abre y Escape lo cierra', async () => {
      const select = canvas.getByRole('combobox', { name: 'Tipo de documento' });
      await userEvent.click(select);
      await expect(canvas.getByRole('option', { name: 'Cédula de extranjería' })).toBeVisible();
      await userEvent.keyboard('{Escape}');
      await expect(select).toHaveAttribute('aria-expanded', 'false');
    });
    await step('Los ejemplos tienen nombre y descripción accesibles', async () => {
      await expect(canvas.getByRole('button', { name: 'Agendar cita a las 6:20 am con Sara Restrepo' })).toBeVisible();
      await expect(canvas.getByRole('textbox', { name: 'Número de documento' })).toHaveAccessibleDescription('Ingresa solo números');
    });
  },
});

const total = verificacion.reduce((n, t) => n + t.puntos.length, 0);

export const ListaDeVerificacion = meta.story({
  name: 'Lista de verificación',
  render: () => <Verificacion />,
  play: async ({ canvas, userEvent, step }) => {
    const progress = canvas.getByRole('status');
    const punto = canvas.getByRole('checkbox', { name: 'El texto tiene al menos 4.5:1' });
    await step('Empieza sin nada revisado', async () => {
      await expect(progress).toHaveTextContent(`0 de ${total} revisados`);
    });
    await step('Espacio marca un punto y el avance se anuncia', async () => {
      punto.focus();
      await userEvent.keyboard(' ');
      await expect(progress).toHaveTextContent(`1 de ${total} revisados`);
    });
    await step('«Empezar de nuevo» borra las marcas', async () => {
      await userEvent.click(canvas.getByRole('button', { name: 'Empezar de nuevo' }));
      await expect(progress).toHaveTextContent(`0 de ${total} revisados`);
    });
  },
});
