import preview from '../../.storybook/preview';
import { expect, fn } from 'storybook/test';
import { Select } from '.';
import type { VisualState } from '.';
import { a11y, States } from './docs';
import { esperarFoco, recorrerConTab } from './pruebas';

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
  play: async ({ canvas, userEvent, args, step }) => {
    const campo = canvas.getByRole('combobox', { name: 'Tipo de documento' });
    await step('Tab llega al campo; se anuncian la etiqueta y la ayuda', async () => {
      await userEvent.tab();
      await expect(campo).toHaveFocus();
      await expect(campo).toHaveAccessibleDescription('Elige el documento con el que te identificas');
    });
    await step('Flecha abajo abre con la primera opción activa', async () => {
      await userEvent.keyboard('{ArrowDown}');
      await expect(campo).toHaveAttribute('aria-expanded', 'true');
      await expect(campo).toHaveAttribute('aria-activedescendant', canvas.getByRole('option', { name: 'Cédula de ciudadanía' }).id);
    });
    await step('Flecha abajo y Enter eligen, cierran y el foco se queda en el campo', async () => {
      await userEvent.keyboard('{ArrowDown}{Enter}');
      await expect(campo).toHaveAttribute('aria-expanded', 'false');
      await expect(campo).toHaveTextContent('Cédula de extranjería');
      await expect(campo).toHaveFocus();
      await expect(args.onChange).toHaveBeenCalledWith('ce');
    });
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
  play: async ({ canvas, userEvent, step }) => {
    const campos = canvas.getAllByRole('combobox');
    await step('Se muestran los ocho estados y el error se anuncia', async () => {
      await expect(campos).toHaveLength(8);
      await expect(canvas.getByRole('combobox', { name: 'Tipo de documento', description: /Selecciona/ })).toHaveAttribute('aria-invalid', 'true');
    });
    await step('Tab recorre todos menos el deshabilitado', async () => {
      await recorrerConTab(userEvent, campos.filter((c) => c.getAttribute('aria-disabled') !== 'true'));
    });
  },
});

/** Focused con la lista abierta: la primera opción queda activa (`Open=True`). */
export const Abierto = meta.story({
  name: 'Focused · abierto',
  args: { defaultOpen: true },
  decorators: [alto],
  play: async ({ canvas, userEvent, step }) => {
    const campo = canvas.getByRole('combobox');
    const activa = (name: string) => expect(campo).toHaveAttribute('aria-activedescendant', canvas.getByRole('option', { name }).id);
    await step('La lista está abierta con las seis opciones', async () => {
      await expect(campo).toHaveAttribute('aria-expanded', 'true');
      await expect(canvas.getByRole('listbox')).toBeVisible();
      await expect(canvas.getAllByRole('option')).toHaveLength(6);
    });
    await step('Las flechas mueven la opción activa sin cerrar', async () => {
      await userEvent.tab();
      await userEvent.keyboard('{ArrowDown}');
      await activa('Cédula de extranjería');
      await userEvent.keyboard('{ArrowUp}');
      await activa('Cédula de ciudadanía');
      await expect(campo).toHaveAttribute('aria-expanded', 'true');
    });
  },
});

/** Filled con la lista abierta: la opción elegida lleva fondo y check (`Open=True`). */
export const FilledAbierto = meta.story({
  name: 'Filled · abierto',
  args: { defaultOpen: true, defaultValue: 'cc' },
  decorators: [alto],
  play: async ({ canvas, userEvent, args, step }) => {
    const campo = canvas.getByRole('combobox');
    const elegida = canvas.getByRole('option', { name: 'Cédula de ciudadanía' });
    await step('La opción elegida se anuncia como seleccionada', async () => {
      await expect(elegida).toHaveAttribute('aria-selected', 'true');
    });
    await step('Moverse con las flechas no cambia el valor', async () => {
      await userEvent.tab();
      await userEvent.keyboard('{ArrowDown}{ArrowUp}');
      await expect(campo).toHaveAttribute('aria-activedescendant', elegida.id);
      await expect(args.onChange).not.toHaveBeenCalled();
    });
  },
});

export const ErrorState = meta.story({
  name: 'Error',
  args: { errorText: 'Selecciona un tipo de documento.' },
  play: async ({ canvas, userEvent, step }) => {
    const campo = canvas.getByRole('combobox');
    await step('Se anuncian el error y que es obligatorio', async () => {
      await expect(campo).toHaveAttribute('aria-invalid', 'true');
      await expect(campo).toHaveAttribute('aria-required', 'true');
      await expect(campo).toHaveAccessibleDescription('Selecciona un tipo de documento.');
    });
    await step('Tab llega al campo para corregirlo', async () => {
      await userEvent.tab();
      await expect(campo).toHaveFocus();
    });
  },
});

export const ReadOnly = meta.story({
  name: 'Read-only',
  args: { defaultValue: 'cc', readOnly: true },
  play: async ({ canvas, userEvent, step }) => {
    const campo = canvas.getByRole('combobox');
    await step('Tab llega al campo y se anuncia como solo lectura', async () => {
      await userEvent.tab();
      await expect(campo).toHaveFocus();
      await expect(campo).toHaveAttribute('aria-readonly', 'true');
    });
    await step('Flecha abajo no abre la lista', async () => {
      await userEvent.keyboard('{ArrowDown}');
      await expect(campo).toHaveAttribute('aria-expanded', 'false');
    });
  },
});

export const Disabled = meta.story({
  args: { disabled: true },
  play: async ({ canvas, userEvent, step }) => {
    const campo = canvas.getByRole('combobox');
    await step('Deshabilitado: se anuncia y Tab no llega', async () => {
      await expect(campo).toHaveAttribute('aria-disabled', 'true');
      await userEvent.tab();
      await expect(campo).not.toHaveFocus();
    });
  },
});

/** Escape cierra sin cambiar el valor; Inicio y Fin van a la primera y la última opción. */
export const TecladoEscape = meta.story({
  name: 'Teclado · Escape, Inicio y Fin',
  args: { defaultValue: 'pa' },
  play: async ({ canvas, userEvent, args, step }) => {
    const campo = canvas.getByRole('combobox');
    await step('Fin abre en la última opción', async () => {
      await userEvent.tab();
      await userEvent.keyboard('{End}');
      await expect(campo).toHaveAttribute('aria-activedescendant', canvas.getByRole('option', { name: 'Tarjeta de identidad' }).id);
    });
    await step('Inicio va a la primera', async () => {
      await userEvent.keyboard('{Home}');
      await expect(campo).toHaveAttribute('aria-activedescendant', canvas.getByRole('option', { name: 'Cédula de ciudadanía' }).id);
    });
    await step('Escape cierra sin cambiar el valor', async () => {
      await userEvent.keyboard('{Escape}');
      await expect(campo).toHaveAttribute('aria-expanded', 'false');
      await expect(campo).toHaveTextContent('Pasaporte');
      await expect(args.onChange).not.toHaveBeenCalled();
    });
  },
});

/** Escribir letras busca la opción; Tab elige la activa y pasa al siguiente campo. */
export const TecladoLetras = meta.story({
  name: 'Teclado · letras y Tab',
  render: (args) => (<div style={ancho}><Select {...args} /><button type="button" style={{ marginTop: 'var(--size-size-16)' }}>Continuar</button></div>),
  play: async ({ canvas, userEvent, args, step }) => {
    const campo = canvas.getByRole('combobox');
    await step('Escribir una letra abre y va a la opción que empieza así', async () => {
      await userEvent.tab();
      await userEvent.keyboard('r');
      await expect(campo).toHaveAttribute('aria-expanded', 'true');
      await expect(campo).toHaveAttribute('aria-activedescendant', canvas.getByRole('option', { name: 'Registro civil' }).id);
    });
    await step('Tab elige la opción activa y pasa al siguiente control', async () => {
      await userEvent.tab();
      await expect(canvas.getByRole('button', { name: 'Continuar' })).toHaveFocus();
      await esperarFoco('button, Continuar');
      await expect(campo).toHaveTextContent('Registro civil');
      await expect(args.onChange).toHaveBeenCalledTimes(1);
    });
  },
});

/** El resto del patrón APG: Alt con flechas, Espacio, topes sin dar la vuelta, saltos de página y letra repetida. */
export const TecladoPatron = meta.story({
  name: 'Teclado · patrón Select-Only Combobox',
  play: async ({ canvas, userEvent, args, step }) => {
    const campo = canvas.getByRole('combobox');
    const abierto = (si: boolean) => expect(campo).toHaveAttribute('aria-expanded', String(si));
    const activa = (name: string) => expect(campo).toHaveAttribute('aria-activedescendant', canvas.getByRole('option', { name }).id);

    await step('Alt+Flecha abajo abre sin cambiar el valor', async () => {
      await userEvent.tab();
      await userEvent.keyboard('{Alt>}{ArrowDown}{/Alt}');
      await abierto(true);
      await expect(args.onChange).not.toHaveBeenCalled();
    });
    await step('Alt+Flecha arriba elige la opción activa y cierra', async () => {
      await userEvent.keyboard('{ArrowDown}{Alt>}{ArrowUp}{/Alt}');
      await abierto(false);
      await expect(campo).toHaveTextContent('Cédula de extranjería');
      await expect(campo).toHaveFocus();
    });
    await step('Espacio abre y vuelve a elegir', async () => {
      await userEvent.keyboard(' ');
      await abierto(true);
      await userEvent.keyboard('{ArrowDown} ');
      await abierto(false);
      await expect(campo).toHaveTextContent('Certificado nacido vivo');
    });
    await step('Flecha arriba, cerrado, abre en la primera y no da la vuelta', async () => {
      await userEvent.keyboard('{ArrowUp}');
      await activa('Cédula de ciudadanía');
      await userEvent.keyboard('{ArrowUp}');
      await activa('Cédula de ciudadanía');
    });
    await step('AvPág y RePág saltan hasta la última y la primera; abajo tampoco da la vuelta', async () => {
      await userEvent.keyboard('{PageDown}');
      await activa('Tarjeta de identidad');
      await userEvent.keyboard('{ArrowDown}');
      await activa('Tarjeta de identidad');
      await userEvent.keyboard('{PageUp}');
      await activa('Cédula de ciudadanía');
    });
    await step('Repetir una letra recorre las opciones que empiezan por ella', async () => {
      await userEvent.keyboard('{Escape}c');
      await activa('Cédula de ciudadanía');
      await userEvent.keyboard('c');
      await activa('Cédula de extranjería');
      await userEvent.keyboard('c');
      await activa('Certificado nacido vivo');
    });
    await step('Escape cierra y deja el valor que había', async () => {
      await userEvent.keyboard('{Escape}');
      await abierto(false);
      await expect(campo).toHaveTextContent('Certificado nacido vivo');
    });
  },
});

/** Con ratón: clic en el campo abre, clic en una opción la elige y cierra. */
export const Raton = meta.story({
  name: 'Ratón',
  play: async ({ canvas, userEvent, args, step }) => {
    const campo = canvas.getByRole('combobox');
    await step('Clic en el campo abre la lista', async () => {
      await userEvent.click(campo);
      await expect(campo).toHaveAttribute('aria-expanded', 'true');
    });
    await step('Clic en una opción la elige y cierra', async () => {
      await userEvent.click(canvas.getByRole('option', { name: 'Pasaporte' }));
      await expect(campo).toHaveAttribute('aria-expanded', 'false');
      await expect(campo).toHaveTextContent('Pasaporte');
      await expect(campo).toHaveFocus();
      await expect(args.onChange).toHaveBeenCalledWith('pa');
    });
  },
});
