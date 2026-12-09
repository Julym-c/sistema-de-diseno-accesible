import { expect } from 'storybook/test';
import preview from '../../.storybook/preview';
import { Contraste, FocoTeclado, LectoresPantalla, Verificacion } from './Accesibilidad';
import { lectores, paresNoTexto, paresTexto, verificacion } from './descripciones-accesibilidad';

const meta = preview.meta({ title: 'Fundamentos/Accesibilidad', component: Contraste, parameters: { controls: { disable: true } } });

export const ContrasteStory = meta.story({
  name: 'Contraste',
  // Las muestras enseñan también las combinaciones que no cumplen: se excluyen solo ellas.
  parameters: { a11y: { context: { exclude: ['.fx-sample'] } } },
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getAllByRole('article')).toHaveLength(paresTexto.length + paresNoTexto.length);
    await expect(canvas.getByRole('article', { name: 'Botón principal' })).toHaveTextContent('Cumple');
    await expect(canvas.getByRole('article', { name: 'Enlace de menú presionado en fondo oscuro' })).toHaveTextContent('Por revisar');

    const result = canvas.getByRole('status');
    await expect(result).toHaveTextContent('3.52:1');
    await expect(result).toHaveTextContent('No sirve Texto normal (AA, 4.5:1)');

    const color = canvas.getByLabelText('Color del texto o borde');
    await userEvent.selectOptions(color, 'Brand/Blue SURA/900');
    await expect(result).toHaveTextContent('10.60:1');
    await expect(result).toHaveTextContent('Sirve Texto normal (AA, 4.5:1)');

    await userEvent.selectOptions(color, 'Brand/Dark gray/400');
  },
});

export const FocoYTeclado = meta.story({
  name: 'Foco y teclado',
  render: () => <FocoTeclado />,
  play: async ({ canvas, userEvent }) => {
    const button = canvas.getByRole('button', { name: 'Agendar cita' });
    button.focus();
    await userEvent.tab();
    await expect(canvas.getByRole('link', { name: '¿Has olvidado tu contraseña?' })).toHaveFocus();
    await userEvent.tab();
    await expect(canvas.getByRole('checkbox', { name: 'Acepto' })).toHaveFocus();
    await expect(canvas.getByRole('table', { name: 'Teclas de Modal' })).toHaveTextContent('Escape');
    await expect(canvas.getByRole('table', { name: 'Teclas de Select' })).toHaveTextContent('Cierra sin cambiar el valor');
  },
});

export const Lectores = meta.story({
  name: 'Lectores de pantalla',
  render: () => <LectoresPantalla />,
  play: async ({ canvas, userEvent }) => {
    for (const l of lectores) await expect(canvas.getByRole('article', { name: l.componente })).toHaveTextContent(l.anuncia);
    const select = canvas.getByRole('combobox', { name: 'Tipo de documento' });
    await userEvent.click(select);
    await expect(canvas.getByRole('option', { name: 'Cédula de extranjería' })).toBeVisible();
    await userEvent.keyboard('{Escape}');
    await expect(select).toHaveAttribute('aria-expanded', 'false');
    await expect(canvas.getByRole('button', { name: 'Agendar cita a las 6:20 am con Sara Restrepo' })).toBeVisible();
    await expect(canvas.getByRole('textbox', { name: 'Número de documento' })).toHaveAccessibleDescription('Ingresa solo números');
  },
});

const total = verificacion.reduce((n, t) => n + t.puntos.length, 0);

export const ListaDeVerificacion = meta.story({
  name: 'Lista de verificación',
  render: () => <Verificacion />,
  play: async ({ canvas, userEvent }) => {
    const progress = canvas.getByRole('status');
    await expect(progress).toHaveTextContent(`0 de ${total} revisados`);
    await userEvent.click(canvas.getByRole('checkbox', { name: 'El texto tiene al menos 4.5:1' }));
    await expect(progress).toHaveTextContent(`1 de ${total} revisados`);
    await userEvent.click(canvas.getByRole('button', { name: 'Empezar de nuevo' }));
    await expect(progress).toHaveTextContent(`0 de ${total} revisados`);
  },
});
