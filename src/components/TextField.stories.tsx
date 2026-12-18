import preview from '../../.storybook/preview';
import { expect, waitFor } from 'storybook/test';
import { TextField } from '.';
import { a11y } from './docs';
import { esperarFoco } from './pruebas';

const meta = preview.meta({
  title: 'Componentes/Formularios/Text fields',
  component: TextField,
  tags: ['autodocs'],
  args: { label: 'Número de documento', required: true },
  // Ancho del campo en Figma (474 px), con tokens
  decorators: [(Story) => <div style={{ width: 'calc(var(--size-size-100) * 4.74)', maxWidth: '100%' }}><Story /></div>],
  parameters: a11y({
    figma: '2162-722',
    uso: [
      'Permiten ingresar, consultar o seleccionar información en un formulario, con etiqueta flotante, texto de ayuda, mensaje de error e icono final opcional. En Figma: `Text fields` e `Input Complete`.',
      '| Tipo de campo | Cuándo usarlo |\n|---|---|\n| Texto | Entrada directa: nombres, identificación, direcciones. Sin icono de despliegue |\n| Fecha | Con icono de calendario: ver **Calendario / Selector de fecha** |\n| `Select` | Elegir de una lista cerrada: ciudad, tipo de documento, sede. Icono `Arrow down` |\n| `Combobox` | Escribir para filtrar: profesionales, municipios, instituciones |',
      '`Select` está en **Formularios / Select**; `Combobox` aún no está implementado.',
      '**Obligatorios:** asterisco junto a la etiqueta y atributo `required`; no depender solo del color. Explicar en el formulario «Los campos marcados con * son obligatorios» y avisar si se intenta continuar sin completarlos.',
      '**Errores:** decir qué pasó y cómo solucionarlo, mantener el mensaje visible y anunciar los errores dinámicos sin interrumpir.',
    ].join('\n\n'),
    teclado: '`Tab` para entrar y salir; escritura estándar. `Select` y `Combobox` permiten recorrer y elegir opciones con el teclado.',
    lector: '`<input>` con `<label>`; ayuda y error enlazados con `aria-describedby`, error con `aria-invalid="true"`. El asterisco se excluye del nombre accesible. Usar controles nativos siempre que sea posible.',
    wcag: '1.3.1 (A) · 1.3.2 (A) · 2.1.1 (A) · 2.4.3 (A) · 3.3.1 (A) · 3.3.2 (A) · 4.1.2 (A) · 2.4.7 (AA) · 2.4.11 (AA) · 3.3.3 (AA)',
  }),
});

export const Enabled = meta.story({
  args: { helperText: 'Texto de ayuda' },
  play: async ({ canvas, userEvent, step }) => {
    const input = canvas.getByRole('textbox', { name: /número de documento/i });
    await step('Tab llega al campo; se anuncian la etiqueta y la ayuda', async () => {
      await userEvent.tab();
      await expect(input).toHaveFocus();
      await expect(input).toHaveAccessibleDescription('Texto de ayuda');
      await expect(input).toBeRequired();
    });
    await step('Se puede escribir', async () => {
      await userEvent.keyboard('123');
      await expect(input).toHaveValue('123');
    });
    await step('Un campo editable no usa el fondo de solo lectura', async () => {
      await expect(getComputedStyle(input.parentElement!).backgroundColor).toBe('rgb(255, 255, 255)');
    });
  },
});
export const Filled = meta.story({
  args: { defaultValue: 'Texto prueba', trailingIcon: 'Drop down' },
  play: async ({ canvas, userEvent, step }) => {
    const input = canvas.getByRole('textbox', { name: /número de documento/i });
    await step('El valor escrito se conserva y la etiqueta sigue nombrando el campo', async () => {
      await expect(input).toHaveValue('Texto prueba');
    });
    await step('Tab llega al campo y se puede editar', async () => {
      await userEvent.tab();
      await expect(input).toHaveFocus();
      await userEvent.clear(input);
      await userEvent.type(input, 'Otro texto');
      await expect(input).toHaveValue('Otro texto');
    });
  },
});
export const ErrorState = meta.story({
  name: 'Error',
  args: { defaultValue: 'abc', errorText: 'Ingresa solo números' },
  play: async ({ canvas, canvasElement, userEvent, step }) => {
    const input = canvas.getByRole('textbox');
    const iconoAviso = () => canvasElement.querySelector('.ds-field__message .ds-icon')!;
    await step('El error se anuncia junto al campo', async () => {
      await expect(input).toHaveAttribute('aria-invalid', 'true');
      await expect(input).toHaveAccessibleDescription('Ingresa solo números');
    });
    await step('El icono de aviso del mensaje mide 16px, como en Figma', async () => {
      await expect(getComputedStyle(iconoAviso()).width).toBe('16px');
    });
    await step('El borde de error se mantiene con texto escrito', async () => {
      // El color se lee del token, para no repetir aquí el valor de Figma
      const muestra = document.body.appendChild(document.createElement('span'));
      muestra.style.color = 'var(--textfields-error)';
      const esperado = getComputedStyle(muestra).color;
      muestra.remove();
      await expect(getComputedStyle(input.parentElement!).borderTopColor).toBe(esperado);
    });
    await step('Tab llega al campo para corregirlo', async () => {
      await userEvent.tab();
      await expect(input).toHaveFocus();
      // Lector: nombre, valor, ayuda y estado inválido, como los oiría una persona.
      await esperarFoco('textbox, abc, Ingresa solo números, invalid, required');
    });
  },
});
export const ReadOnly = meta.story({
  name: 'Read-only',
  args: { defaultValue: 'Texto prueba', readOnly: true },
  play: async ({ canvas, userEvent, step }) => {
    const input = canvas.getByRole('textbox');
    await step('Tab llega al campo de solo lectura, para poder leerlo', async () => {
      await userEvent.tab();
      await expect(input).toHaveFocus();
      await expect(input).toHaveAttribute('readonly');
    });
    await step('Escribir no cambia el valor', async () => {
      await userEvent.keyboard('123');
      await expect(input).toHaveValue('Texto prueba');
    });
    await step('Usa el borde de solo lectura', async () => {
      input.blur();
      await waitFor(() => expect(getComputedStyle(input.parentElement!).borderTopColor).toBe('rgb(135, 137, 137)'));
    });
  },
});
export const Disabled = meta.story({
  args: { disabled: true },
  play: async ({ canvas, userEvent, step }) => {
    const input = canvas.getByRole('textbox');
    await step('Deshabilitado: Tab no llega y no se puede escribir', async () => {
      await expect(input).toBeDisabled();
      await userEvent.tab();
      await expect(input).not.toHaveFocus();
    });
  },
});
