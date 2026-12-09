import preview from '../../.storybook/preview';
import { expect, fn } from 'storybook/test';
import { Select } from '.';
import type { VisualState } from '.';
import { a11y, States } from './docs';

const documentos = [
  { value: 'cc', label: 'Cédula de ciudadanía' },
  { value: 'ce', label: 'Cédula de extranjería' },
  { value: 'cnv', label: 'Certificado nacido vivo' },
  { value: 'pa', label: 'Pasaporte' },
  { value: 'rc', label: 'Registro civil' },
  { value: 'ti', label: 'Tarjeta de identidad' },
];
// Ancho del campo en Figma (452 px), con tokens
const ancho = { width: 'calc(var(--size-size-100) * 4 + var(--size-size-52))', maxWidth: '100%' };
// Deja sitio para la lista abierta en las variantes `Open=True`
const alto = (Story: () => React.ReactNode) => <div style={{ minHeight: 'calc(var(--size-size-100) * 3 + var(--size-size-24))' }}><Story /></div>;

const meta = preview.meta({
  title: 'Componentes/Formularios/Select',
  component: Select,
  tags: ['autodocs'],
  args: { label: 'Tipo de documento', options: documentos, required: true, onChange: fn() },
  render: (args) => <div style={ancho}><Select {...args} /></div>,
  parameters: a11y({
    figma: '2376-7933',
    uso: [
      'Permite elegir **un valor de una lista cerrada** de opciones predefinidas. Muestra la opción elegida en el campo y despliega la lista bajo demanda. En Figma: `Select` (`Input Complete` + `Select list` con `List item`).',
      '| Versión | Cuándo usarla |\n|---|---|\n| `Select` | Elegir un valor de una lista cerrada y corta: tipo de documento, ciudad, sede |\n| `Combobox` | Escribir para filtrar una lista larga: profesionales, municipios (pendiente) |\n| Text fields | Texto libre: nombres, identificación, direcciones |\n| `Dropdown Menu` | Ejecutar acciones, no elegir valores (pendiente) |',
      '**Anatomía:** etiqueta flotante · campo con la opción elegida · icono `Arrow down` (`Arrow Up` con la lista abierta) · lista (`Select/list/surface`, radio `Select/list/radius`, sombra `Shadow List`, separada `Select/list-gap`) · opciones `List item` · barra de desplazamiento (`Select/scrollbar/*`) cuando hay más de seis opciones.',
      '**Tokens por estado:** los del campo son `TextFields/*` (borde `default`, `hover`, `press`, `fill`, `error`, `readOnly`, `disabled`); las opciones usan `ListItem/*` y la opción activa el foco global.',
    ].join('\n\n'),
    teclado: 'Patrón APG «Select-Only Combobox». Cerrado: `↓`, `Alt+↓`, `Enter` o `Espacio` abren sin cambiar el valor; `↑` y `Inicio` abren en la primera opción, `Fin` en la última; escribir letras abre y va a la opción que empieza así. Abierto: `↑` `↓` recorren sin dar la vuelta, `Inicio` / `Fin`, `RePág` / `AvPág` saltan 10, `Enter`, `Espacio` o `Alt+↑` eligen y cierran, `Escape` cierra sin cambiar el valor y `Tab` elige y pasa al siguiente campo.',
    lector: '`role="combobox"` con `aria-expanded`, `aria-controls` y `aria-labelledby` (la etiqueta visible). El foco se queda en el campo y la opción activa se anuncia con `aria-activedescendant`; la lista es `role="listbox"` con `role="option"` y `aria-selected` en la elegida. Ayuda y error con `aria-describedby`, error con `aria-invalid`, obligatorio con `aria-required` (el asterisco es decorativo).',
    wcag: '1.3.1 (A) · 1.4.1 (A) · 2.1.1 (A) · 2.1.2 (A) · 2.4.3 (A) · 3.3.1 (A) · 3.3.2 (A) · 4.1.2 (A) · 1.4.3 (AA) · 1.4.11 (AA) · 2.4.7 (AA) · 2.4.11 (AA) · 2.5.8 (AA) · 3.3.3 (AA)',
    extra: 'Siempre que no haga falta parecerse al diseño, el `<select>` nativo es más robusto. Aquí se usa el patrón APG para que la lista abierta se vea como en Figma.',
  }),
});

/** Enabled: abre con ↓, recorre y elige con Enter. */
export const Enabled = meta.story({
  args: { helperText: 'Elige el documento con el que te identificas' },
  play: async ({ canvas, userEvent, args }) => {
    const campo = canvas.getByRole('combobox', { name: 'Tipo de documento' });
    await expect(campo).toHaveAccessibleDescription('Elige el documento con el que te identificas');
    await userEvent.tab();
    await expect(campo).toHaveFocus();
    await userEvent.keyboard('{ArrowDown}');
    await expect(campo).toHaveAttribute('aria-expanded', 'true');
    await expect(campo).toHaveAttribute('aria-activedescendant', canvas.getByRole('option', { name: 'Cédula de ciudadanía' }).id);
    await userEvent.keyboard('{ArrowDown}{Enter}');
    await expect(campo).toHaveAttribute('aria-expanded', 'false');
    await expect(campo).toHaveTextContent('Cédula de extranjería');
    await expect(campo).toHaveFocus();
    await expect(args.onChange).toHaveBeenCalledWith('ce');
  },
});

const estados: { name: string; force?: VisualState; props?: Record<string, unknown> }[] = [
  { name: 'Enabled' },
  { name: 'Hovered', force: 'Hovered' },
  { name: 'Disabled', props: { disabled: true } },
  { name: 'Pressed', force: 'Pressed' },
  { name: 'Focused', force: 'Focused' },
  { name: 'Filled', props: { defaultValue: 'cc' } },
  { name: 'Error', props: { defaultValue: 'cc', errorText: 'Selecciona un tipo de documento.' } },
  { name: 'Read-only', props: { defaultValue: 'cc', readOnly: true } },
];

/** Los ocho estados de la ficha con la lista cerrada (`Open=False`). Hovered, Pressed y Focused están forzados. */
export const Estados = meta.story({
  name: 'Estados (cerrado)',
  render: (args) => (
    <States title="Select" states={estados.map((e) => ({ name: e.name }))}
      render={(s) => {
        const e = estados.find((x) => x.name === s.name)!;
        return <div style={ancho}><Select {...args} id={`estado-${e.name}`} data-state={e.force} {...e.props} /></div>;
      }} />
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getAllByRole('combobox')).toHaveLength(8);
    await expect(canvas.getByRole('combobox', { name: 'Tipo de documento', description: /Selecciona/ })).toHaveAttribute('aria-invalid', 'true');
  },
});

/** Focused con la lista abierta: la primera opción queda activa (`Open=True`). */
export const Abierto = meta.story({
  name: 'Focused · abierto',
  args: { defaultOpen: true },
  decorators: [alto],
  play: async ({ canvas }) => {
    const campo = canvas.getByRole('combobox');
    await expect(campo).toHaveAttribute('aria-expanded', 'true');
    await expect(canvas.getByRole('listbox')).toBeVisible();
    await expect(canvas.getAllByRole('option')).toHaveLength(6);
  },
});

/** Filled con la lista abierta: la opción elegida lleva fondo y check (`Open=True`). */
export const FilledAbierto = meta.story({
  name: 'Filled · abierto',
  args: { defaultOpen: true, defaultValue: 'cc' },
  decorators: [alto],
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('option', { name: 'Cédula de ciudadanía' })).toHaveAttribute('aria-selected', 'true');
  },
});

export const ErrorState = meta.story({
  name: 'Error',
  args: { errorText: 'Selecciona un tipo de documento.' },
  play: async ({ canvas }) => {
    const campo = canvas.getByRole('combobox');
    await expect(campo).toHaveAttribute('aria-invalid', 'true');
    await expect(campo).toHaveAttribute('aria-required', 'true');
    await expect(campo).toHaveAccessibleDescription('Selecciona un tipo de documento.');
  },
});

export const ReadOnly = meta.story({
  name: 'Read-only',
  args: { defaultValue: 'cc', readOnly: true },
  play: async ({ canvas, userEvent }) => {
    const campo = canvas.getByRole('combobox');
    await userEvent.tab();
    await userEvent.keyboard('{ArrowDown}');
    await expect(campo).toHaveAttribute('aria-expanded', 'false');
    await expect(campo).toHaveAttribute('aria-readonly', 'true');
  },
});

export const Disabled = meta.story({
  args: { disabled: true },
  play: async ({ canvas, userEvent }) => {
    const campo = canvas.getByRole('combobox');
    await expect(campo).toHaveAttribute('aria-disabled', 'true');
    await userEvent.tab();
    await expect(campo).not.toHaveFocus();
  },
});

/** Escape cierra sin cambiar el valor; Inicio y Fin van a la primera y la última opción. */
export const TecladoEscape = meta.story({
  name: 'Teclado · Escape, Inicio y Fin',
  args: { defaultValue: 'pa' },
  play: async ({ canvas, userEvent, args }) => {
    const campo = canvas.getByRole('combobox');
    await userEvent.tab();
    await userEvent.keyboard('{End}');
    await expect(campo).toHaveAttribute('aria-activedescendant', canvas.getByRole('option', { name: 'Tarjeta de identidad' }).id);
    await userEvent.keyboard('{Home}');
    await expect(campo).toHaveAttribute('aria-activedescendant', canvas.getByRole('option', { name: 'Cédula de ciudadanía' }).id);
    await userEvent.keyboard('{Escape}');
    await expect(campo).toHaveAttribute('aria-expanded', 'false');
    await expect(campo).toHaveTextContent('Pasaporte');
    await expect(args.onChange).not.toHaveBeenCalled();
  },
});

/** Escribir letras busca la opción; Tab elige la activa y pasa al siguiente campo. */
export const TecladoLetras = meta.story({
  name: 'Teclado · letras y Tab',
  render: (args) => (<div style={ancho}><Select {...args} /><button type="button" style={{ marginTop: 'var(--size-size-16)' }}>Continuar</button></div>),
  play: async ({ canvas, userEvent, args }) => {
    const campo = canvas.getByRole('combobox');
    await userEvent.tab();
    await userEvent.keyboard('r');
    await expect(campo).toHaveAttribute('aria-expanded', 'true');
    await expect(campo).toHaveAttribute('aria-activedescendant', canvas.getByRole('option', { name: 'Registro civil' }).id);
    await userEvent.tab();
    await expect(canvas.getByRole('button', { name: 'Continuar' })).toHaveFocus();
    await expect(campo).toHaveTextContent('Registro civil');
    await expect(args.onChange).toHaveBeenCalledTimes(1);
  },
});

/** Con ratón: clic en el campo abre, clic en una opción la elige y cierra. */
export const Raton = meta.story({
  name: 'Ratón',
  play: async ({ canvas, userEvent, args }) => {
    const campo = canvas.getByRole('combobox');
    await userEvent.click(campo);
    await expect(campo).toHaveAttribute('aria-expanded', 'true');
    await userEvent.click(canvas.getByRole('option', { name: 'Pasaporte' }));
    await expect(campo).toHaveAttribute('aria-expanded', 'false');
    await expect(campo).toHaveTextContent('Pasaporte');
    await expect(campo).toHaveFocus();
    await expect(args.onChange).toHaveBeenCalledWith('pa');
  },
});
