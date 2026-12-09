import preview from '../../.storybook/preview';
import { expect } from 'storybook/test';
import { TextField } from '.';
import { a11y } from './docs';

const meta = preview.meta({
  title: 'Componentes/Formularios/Text fields',
  component: TextField,
  tags: ['autodocs'],
  args: { label: 'Número de documento', required: true },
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
  play: async ({ canvas, userEvent }) => {
    const input = canvas.getByRole('textbox', { name: /número de documento/i });
    await userEvent.type(input, '123');
    await expect(input).toHaveValue('123');
    await expect(input).toHaveAccessibleDescription('Texto de ayuda');
    // Un campo editable no usa el fondo de solo lectura.
    await expect(getComputedStyle(input.parentElement!).backgroundColor).toBe('rgb(255, 255, 255)');
  },
});
export const Filled = meta.story({ args: { defaultValue: 'Texto prueba', trailingIcon: 'Drop down' } });
export const ErrorState = meta.story({
  name: 'Error',
  args: { defaultValue: 'abc', errorText: 'Ingresa solo números' },
  play: async ({ canvas }) => {
    const input = canvas.getByRole('textbox');
    await expect(input).toHaveAttribute('aria-invalid', 'true');
    // TextFields/border/error también con texto escrito.
    await expect(getComputedStyle(input.parentElement!).borderTopColor).toBe('rgb(221, 50, 37)');
  },
});
export const ReadOnly = meta.story({
  name: 'Read-only',
  args: { defaultValue: 'Texto prueba', readOnly: true },
  play: async ({ canvas }) => { await expect(getComputedStyle(canvas.getByRole('textbox').parentElement!).borderTopColor).toBe('rgb(135, 137, 137)'); },
});
export const Disabled = meta.story({
  args: { disabled: true },
  play: async ({ canvas }) => { await expect(canvas.getByRole('textbox')).toBeDisabled(); },
});
