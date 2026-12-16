import preview from '../../.storybook/preview';
import { expect, fireEvent, fn, waitFor, within } from 'storybook/test';
import { Select } from '.';
import type { VisualState } from '.';
import { a11y, States } from './docs';
import { useState } from 'react';
import { esperarAviso, esperarFoco, esperarLectura, recorrerConTab } from './pruebas';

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
    teclado: 'Patrón APG «Select-Only Combobox». Cerrado: `↓`, `Alt+↓`, `Enter` o `Espacio` abren sin cambiar el valor; `↑` y `Inicio` abren en la primera opción, `Fin` en la última; escribir letras abre y va a la opción que empieza así. Abierto: `↑` `↓` recorren sin dar la vuelta, `Inicio` / `Fin`, `RePág` / `AvPág` saltan 10, `Enter`, `Espacio` o `Alt+↑` eligen y cierran, `Escape` cierra sin cambiar el valor y `Tab` elige y pasa al siguiente campo. Con ratón, solo un clic en una opción elige: la flecha, el borde del campo y un clic fuera cierran sin cambiar el valor.',
    lector: '`role="combobox"` con `aria-expanded`, `aria-controls` y `aria-labelledby` (la etiqueta visible). El foco se queda en el campo y la opción activa se anuncia con `aria-activedescendant`; la lista es `role="listbox"` con `role="option"`; `aria-selected` acompaña a la opción activa con la lista abierta (como en la APG) y vuelve a la elegida al cerrar. Ayuda y error con `aria-describedby`, error con `aria-invalid` y en una región `role="alert"` (se anuncia si aparece después de cargar), obligatorio con `aria-required` (el asterisco es decorativo).',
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
      await esperarFoco(/^combobox, Tipo de documento.*not expanded/);
      await esperarFoco(/required/);
    });
    await step('Flecha abajo abre con la primera opción activa', async () => {
      await userEvent.keyboard('{ArrowDown}');
      await expect(campo).toHaveAttribute('aria-expanded', 'true');
      await expect(campo).toHaveAttribute('aria-activedescendant', canvas.getByRole('option', { name: 'Cédula de ciudadanía' }).id);
      await esperarLectura(/^combobox, Tipo de documento.*(?<!not )expanded/);
      await esperarLectura(/^listbox, Tipo de documento/);
    });
    await step('Flecha abajo y Enter eligen, cierran y el foco se queda en el campo', async () => {
      await userEvent.keyboard('{ArrowDown}{Enter}');
      await expect(campo).toHaveAttribute('aria-expanded', 'false');
      await expect(campo).toHaveTextContent('Cédula de extranjería');
      await expect(campo).toHaveFocus();
      await expect(args.onChange).toHaveBeenCalledWith('ce');
      await esperarLectura(/^combobox, Tipo de documento.*not expanded/);
      await esperarLectura('Cédula de extranjería');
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
    await step('El lector recibe como seleccionada la opción activa, y solo esa', async () => {
      await esperarLectura(/^combobox, Tipo de documento.*active descendant Cédula de ciudadanía/);
      await esperarLectura(/^option, Cédula de ciudadanía.*(?<!not )selected/);
      await userEvent.keyboard('{ArrowDown}');
      await esperarLectura(/^combobox, Tipo de documento.*active descendant Cédula de extranjería/);
      await esperarLectura(/^option, Cédula de extranjería.*(?<!not )selected/);
      await esperarLectura(/^option, Cédula de ciudadanía.*not selected/);
      await expect(canvas.getAllByRole('option', { selected: true })).toHaveLength(1);
    });
    await step('La opción activa lleva el contorno de foco, y solo ella', async () => {
      const muestra = document.body.appendChild(document.createElement('span'));
      muestra.style.color = 'var(--color-focus)';
      const color = getComputedStyle(muestra).color;
      muestra.remove();
      const activaEl = canvas.getByRole('option', { name: 'Cédula de extranjería' });
      await expect(getComputedStyle(activaEl).outlineStyle).toBe('solid');
      await expect(getComputedStyle(activaEl).outlineColor).toBe(color);
      for (const otra of canvas.getAllByRole('option').filter((o) => o !== activaEl)) {
        await expect(getComputedStyle(otra).outlineStyle).toBe('none');
      }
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
      await userEvent.tab();
      await esperarLectura(/^option, Cédula de ciudadanía.*(?<!not )selected/);
    });
    const fondo = getComputedStyle(elegida).backgroundColor;
    await step('Con la lista abierta, aria-selected acompaña a la opción activa', async () => {
      await userEvent.keyboard('{ArrowDown}');
      await expect(canvas.getByRole('option', { name: 'Cédula de extranjería' })).toHaveAttribute('aria-selected', 'true');
      await expect(elegida).toHaveAttribute('aria-selected', 'false');
    });
    await step('La elegida conserva su fondo y su check', async () => {
      await expect(getComputedStyle(elegida).backgroundColor).toBe(fondo);
      await expect(elegida.querySelector('.ds-icon')).not.toBeNull();
      await expect(getComputedStyle(canvas.getByRole('option', { name: 'Cédula de extranjería' })).backgroundColor).not.toBe(fondo);
    });
    await step('Moverse con las flechas no cambia el valor', async () => {
      await userEvent.keyboard('{ArrowUp}');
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
      await esperarFoco(/^combobox, Tipo de documento.*invalid/);
      await esperarFoco(/required/);
    });
  },
});

/** El error llega después de cargar, al validar, sin mover el foco: se anuncia con `role="alert"`. */
export const ErrorAlValidar = meta.story({
  name: 'Error al validar',
  render: function Validar(args) {
    const [error, setError] = useState<string>();
    return (
      <div style={ancho}>
        <Select {...args} errorText={error} />
        <button type="button" style={{ marginTop: 'var(--size-size-16)' }} onClick={() => setError('Selecciona un tipo de documento.')}>Continuar</button>
      </div>
    );
  },
  play: async ({ canvas, userEvent, step }) => {
    const campo = canvas.getByRole('combobox');
    await step('Antes de validar, la región de alerta ya existe y está vacía', async () => {
      await expect(canvas.getByRole('alert')).toBeEmptyDOMElement();
      await expect(campo).not.toHaveAttribute('aria-invalid');
    });
    await step('Al validar, el lector anuncia el error sin que el foco se mueva', async () => {
      const boton = canvas.getByRole('button', { name: 'Continuar' });
      await userEvent.click(boton);
      await expect(campo).toHaveAttribute('aria-invalid', 'true');
      await expect(campo).toHaveAccessibleDescription('Selecciona un tipo de documento.');
      await expect(boton).toHaveFocus();
      await esperarAviso(/Selecciona un tipo de documento/, 'assertive');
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
    await step('El lector lo anuncia como solo lectura', async () => {
      await esperarFoco(/^combobox, Tipo de documento.*read ?only/i);
    });
    for (const [nombre, tecla] of [['Flecha abajo', '{ArrowDown}'], ['Enter', '{Enter}'], ['Espacio', ' '], ['Una letra', 'p']]) {
      await step(`${nombre} no abre la lista`, async () => {
        await userEvent.keyboard(tecla);
        await expect(campo).toHaveAttribute('aria-expanded', 'false');
        await expect(campo).toHaveTextContent('Cédula de ciudadanía');
      });
    }
    await step('El clic tampoco la abre', async () => {
      await userEvent.click(campo);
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
    await step('Con seis opciones, AvPág y RePág topan en la última y la primera; abajo tampoco da la vuelta', async () => {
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
    await step('Escape cierra y deja el valor que había, aunque la opción activa sea otra', async () => {
      await userEvent.keyboard('{ArrowDown}');
      await activa('Pasaporte');
      await userEvent.keyboard('{Escape}');
      await abierto(false);
      await expect(campo).toHaveTextContent('Certificado nacido vivo');
    });
    await step('Enter, cerrado, abre sin cambiar el valor', async () => {
      const veces = (args.onChange as ReturnType<typeof fn>).mock.calls.length;
      await userEvent.keyboard('{Enter}');
      await abierto(true);
      await activa('Certificado nacido vivo');
      await expect(args.onChange).toHaveBeenCalledTimes(veces);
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

/** Con ratón, solo un clic en una opción elige: cerrar con la flecha, con el borde o con un clic fuera no cambia el valor. */
export const RatonSinElegir = meta.story({
  name: 'Ratón · cerrar sin elegir',
  render: (args) => (<div style={ancho}><Select {...args} /><p style={{ marginTop: 'calc(var(--size-size-100) * 3)' }}>Texto fuera del campo</p></div>),
  play: async ({ canvas, canvasElement, userEvent, args, step }) => {
    const campo = canvas.getByRole('combobox');
    const caja = campo.parentElement!;
    const abierto = (si: boolean) => expect(campo).toHaveAttribute('aria-expanded', String(si));
    await step('Clic en la flecha con la lista abierta: la cierra y no elige', async () => {
      await userEvent.click(campo);
      await abierto(true);
      await userEvent.click(caja.querySelector('.ds-icon')!);
      await abierto(false);
      await expect(campo).toHaveFocus();
      await expect(args.onChange).not.toHaveBeenCalled();
    });
    await step('Clic en el borde del campo: abre y cierra, sin elegir', async () => {
      await userEvent.click(caja);
      await abierto(true);
      await userEvent.click(caja);
      await abierto(false);
      await expect(args.onChange).not.toHaveBeenCalled();
    });
    await step('Pulsar sobre la lista o su barra de desplazamiento no le quita el foco al campo', async () => {
      await userEvent.click(campo);
      await abierto(true);
      await expect(fireEvent.mouseDown(canvas.getByRole('listbox'))).toBe(false);
      await abierto(true);
    });
    await step('Si la ventana pierde el foco, la lista sigue abierta y no se elige nada', async () => {
      // Al cambiar de aplicación llega `blur`, pero el campo sigue siendo `document.activeElement`
      await fireEvent.blur(campo);
      await abierto(true);
      await expect(args.onChange).not.toHaveBeenCalled();
    });
    await step('Clic fuera: cierra sin elegir', async () => {
      await userEvent.click(within(canvasElement).getByText('Texto fuera del campo'));
      await abierto(false);
      await expect(args.onChange).not.toHaveBeenCalled();
      await expect(campo).toHaveTextContent('');
    });
  },
});

/** Inicio con la lista cerrada abre en la primera opción, aunque haya otra elegida. */
export const TecladoInicio = meta.story({
  name: 'Teclado · Inicio, cerrado',
  args: { defaultValue: 'pa' },
  play: async ({ canvas, userEvent, args, step }) => {
    const campo = canvas.getByRole('combobox');
    await step('Inicio abre en la primera opción sin cambiar el valor', async () => {
      await userEvent.tab();
      await userEvent.keyboard('{Home}');
      await expect(campo).toHaveAttribute('aria-expanded', 'true');
      await expect(campo).toHaveAttribute('aria-activedescendant', canvas.getByRole('option', { name: 'Cédula de ciudadanía' }).id);
      await expect(campo).toHaveTextContent('Pasaporte');
      await expect(args.onChange).not.toHaveBeenCalled();
    });
  },
});

/** RePág y AvPág saltan exactamente 10 opciones. */
export const TecladoPaginas = meta.story({
  name: 'Teclado · RePág y AvPág',
  args: { label: 'Día de pago', options: Array.from({ length: 25 }, (_, i) => ({ value: String(i + 1), label: `Día ${i + 1}` })) },
  play: async ({ canvas, userEvent, step }) => {
    const campo = canvas.getByRole('combobox');
    const activa = async (name: string) => {
      const opcion = canvas.getByRole('option', { name });
      await expect(campo).toHaveAttribute('aria-activedescendant', opcion.id);
      // La lista se desplaza para que la opción activa quede entera a la vista
      await waitFor(() => {
        const lista = canvas.getByRole('listbox').getBoundingClientRect(), r = opcion.getBoundingClientRect();
        expect(r.top).toBeGreaterThanOrEqual(lista.top - 1);
        expect(r.bottom).toBeLessThanOrEqual(lista.bottom + 1);
      });
    };
    await step('AvPág avanza 10 y la opción activa queda a la vista', async () => {
      await userEvent.tab();
      await userEvent.keyboard('{ArrowDown}{PageDown}');
      await activa('Día 11');
      await userEvent.keyboard('{PageDown}');
      await activa('Día 21');
    });
    await step('AvPág topa en la última', async () => {
      await userEvent.keyboard('{PageDown}');
      await activa('Día 25');
    });
    await step('RePág retrocede 10 y topa en la primera', async () => {
      await userEvent.keyboard('{PageUp}');
      await activa('Día 15');
      await userEvent.keyboard('{PageUp}');
      await activa('Día 5');
      await userEvent.keyboard('{PageUp}');
      await activa('Día 1');
    });
  },
});

/** Escribir varias letras seguidas busca por el prefijo completo. */
export const TecladoPrefijo = meta.story({
  name: 'Teclado · varias letras',
  args: { options: [{ value: 'pa', label: 'Pasaporte' }, { value: 'pe', label: 'Permiso especial' }, { value: 'rc', label: 'Registro civil' }] },
  play: async ({ canvas, userEvent, step }) => {
    const campo = canvas.getByRole('combobox');
    const activa = (name: string) => expect(campo).toHaveAttribute('aria-activedescendant', canvas.getByRole('option', { name }).id);
    await step('«p» va a Pasaporte y «pe» salta a Permiso especial', async () => {
      await userEvent.tab();
      await userEvent.keyboard('p');
      await activa('Pasaporte');
      await userEvent.keyboard('e');
      await activa('Permiso especial');
    });
  },
});

/** Una opción deshabilitada se muestra, pero las flechas la saltan y no se puede elegir. */
export const OpcionDeshabilitada = meta.story({
  name: 'Opción deshabilitada',
  args: { options: documentos.map((o) => (o.value === 'ce' ? { ...o, disabled: true } : o)) },
  decorators: [alto],
  play: async ({ canvas, userEvent, args, step }) => {
    const campo = canvas.getByRole('combobox');
    await step('El lector la anuncia como deshabilitada', async () => {
      await userEvent.tab();
      await userEvent.keyboard('{ArrowDown}');
      await esperarLectura(/^option, Cédula de extranjería.*disabled/);
    });
    await step('Las flechas la saltan', async () => {
      await userEvent.keyboard('{ArrowDown}');
      await expect(campo).toHaveAttribute('aria-activedescendant', canvas.getByRole('option', { name: 'Certificado nacido vivo' }).id);
      await userEvent.keyboard('{ArrowUp}');
      await expect(campo).toHaveAttribute('aria-activedescendant', canvas.getByRole('option', { name: 'Cédula de ciudadanía' }).id);
    });
    await step('El clic no la elige ni cierra la lista', async () => {
      await userEvent.click(canvas.getByRole('option', { name: 'Cédula de extranjería' }));
      await expect(campo).toHaveAttribute('aria-expanded', 'true');
      await expect(args.onChange).not.toHaveBeenCalled();
    });
  },
});

/** Con error, tener una opción elegida no quita el rojo: borde, icono y etiqueta siguen en `TextFields/error`. */
export const ErrorConValor = meta.story({
  name: 'Error con valor',
  args: { defaultValue: 'cc', errorText: 'Selecciona un tipo de documento.' },
  play: async ({ canvas, userEvent, step }) => {
    const campo = canvas.getByRole('combobox');
    const caja = campo.parentElement!;
    // El color se lee del token, para no repetir aquí el valor de Figma
    const muestra = document.body.appendChild(document.createElement('span'));
    muestra.style.color = 'var(--textfields-error)';
    const rojo = getComputedStyle(muestra).color;
    muestra.remove();
    const enRojo = async () => {
      await expect(getComputedStyle(caja).borderTopColor, 'borde').toBe(rojo);
      await expect(getComputedStyle(caja.querySelector('.ds-icon')!).color, 'icono').toBe(rojo);
      await expect(getComputedStyle(canvas.getByText('Tipo de documento')).color, 'etiqueta').toBe(rojo);
    };
    await step('En reposo: borde, icono y etiqueta en rojo', enRojo);
    await step('Con foco siguen en rojo', async () => {
      await userEvent.tab();
      await expect(campo).toHaveFocus();
      await enRojo();
    });
  },
});

/** `Alt` con una letra es un atajo del navegador o del sistema: no abre la lista ni mueve la opción activa. */
export const TecladoAlt = meta.story({
  name: 'Teclado · Alt y letra',
  play: async ({ canvas, userEvent, step }) => {
    const campo = canvas.getByRole('combobox');
    await step('Cerrado: Alt+P no abre la lista', async () => {
      await userEvent.tab();
      await userEvent.keyboard('{Alt>}p{/Alt}');
      await expect(campo).toHaveAttribute('aria-expanded', 'false');
    });
    await step('Abierto: Alt+R no mueve la opción activa', async () => {
      await userEvent.keyboard('{ArrowDown}{Alt>}r{/Alt}');
      await expect(campo).toHaveAttribute('aria-activedescendant', canvas.getByRole('option', { name: 'Cédula de ciudadanía' }).id);
    });
  },
});

/** Un valor largo se corta con puntos suspensivos para no cambiar la altura del campo. El corte es solo visual: el lector de pantalla lee el valor completo. */
const largo = 'Permiso por protección temporal para personas migrantes venezolanas';
const conValorLargo = { defaultValue: 'ppt', options: [{ value: 'ppt', label: largo }, { value: 'pa', label: 'Pasaporte' }] };
const estrecho = (Story: () => React.ReactNode) => <div style={{ paddingTop: 'var(--size-size-100)', minHeight: 'calc(var(--size-size-100) * 3)' }}><Story /></div>;
const tooltip = (raiz: HTMLElement) => raiz.querySelector('.ds-tooltip');

export const ValorLargo = meta.story({
  name: 'Valor largo',
  args: conValorLargo,
  decorators: [estrecho],
  render: (args) => <div style={{ width: 'calc(var(--size-size-100) * 3)', maxWidth: '100%' }}><Select {...args} /></div>,
  play: async ({ canvas, canvasElement, userEvent, step }) => {
    const campo = canvas.getByRole('combobox');
    await step('El valor ocupa una línea y se corta con puntos suspensivos', async () => {
      const estilo = getComputedStyle(campo);
      await expect(estilo.whiteSpace).toBe('nowrap');
      await expect(estilo.textOverflow).toBe('ellipsis');
      await expect(campo.scrollWidth, 'está cortado').toBeGreaterThan(campo.clientWidth);
      await expect(tooltip(canvasElement)).toBeNull();
    });
    await step('Tab llega al campo y sale el tooltip con el valor completo, arriba', async () => {
      await userEvent.tab();
      await waitFor(() => expect(tooltip(canvasElement)).toHaveTextContent(largo));
      await expect(tooltip(canvasElement)).toHaveAttribute('data-position', 'Top');
      await expect(tooltip(canvasElement)).toHaveAttribute('aria-hidden', 'true');
    });
    await step('El lector de pantalla lee el valor completo, una sola vez', async () => {
      await esperarLectura(largo);
    });
    await step('Escape cierra el tooltip sin mover el foco ni cambiar el valor', async () => {
      await userEvent.keyboard('{Escape}');
      await waitFor(() => expect(tooltip(canvasElement)).toBeNull());
      await expect(campo).toHaveFocus();
      await expect(campo).toHaveTextContent(largo);
    });
    await step('Con la lista abierta no hay tooltip, y Escape cierra la lista', async () => {
      await userEvent.keyboard('{ArrowDown}');
      await expect(campo).toHaveAttribute('aria-expanded', 'true');
      await expect(tooltip(canvasElement)).toBeNull();
      await userEvent.keyboard('{Escape}');
      await expect(campo).toHaveAttribute('aria-expanded', 'false');
    });
    await step('Al elegir un valor que cabe, deja de haber tooltip', async () => {
      await userEvent.keyboard('{ArrowDown}{ArrowDown}{Enter}');
      await expect(campo).toHaveTextContent('Pasaporte');
      await waitFor(() => expect(tooltip(canvasElement)).toBeNull());
    });
  },
});

export const ValorLargoPuntero = meta.story({
  name: 'Valor largo · puntero',
  args: conValorLargo,
  decorators: [estrecho],
  render: ValorLargo.input.render,
  play: async ({ canvasElement, canvas, userEvent, step }) => {
    const caja = canvas.getByRole('combobox').closest<HTMLElement>('.ds-field__box')!;
    await step('Sale al pasar el puntero', async () => {
      await userEvent.hover(caja);
      await waitFor(() => expect(tooltip(canvasElement)).toHaveTextContent(largo));
    });
    await step('Se puede pasar el puntero por encima del tooltip sin que se vaya', async () => {
      // Con `relatedTarget`, como lo manda el navegador: `userEvent.hover` no lo incluye
      const encima = tooltip(canvasElement)!;
      await fireEvent.pointerOut(caja, { pointerType: 'mouse', relatedTarget: encima });
      await fireEvent.pointerOver(encima, { pointerType: 'mouse', relatedTarget: caja });
      await expect(tooltip(canvasElement)).toBe(encima);
    });
    await step('Se va al sacar el puntero', async () => {
      await fireEvent.pointerOut(tooltip(canvasElement)!, { pointerType: 'mouse', relatedTarget: document.body });
      await waitFor(() => expect(tooltip(canvasElement)).toBeNull());
    });
  },
});

export const ValorLargoReadOnly = meta.story({
  name: 'Valor largo · Read-only',
  args: { ...conValorLargo, readOnly: true },
  decorators: [estrecho],
  render: ValorLargo.input.render,
  play: async ({ canvasElement, canvas, step }) => {
    const caja = canvas.getByRole('combobox').closest<HTMLElement>('.ds-field__box')!;
    await step('En celular, sale al tocar el campo', async () => {
      await fireEvent.pointerDown(caja, { pointerType: 'touch' });
      await waitFor(() => expect(tooltip(canvasElement)).toHaveTextContent(largo));
    });
    await step('Se va al tocar fuera', async () => {
      await fireEvent.pointerDown(document.body, { pointerType: 'touch' });
      await waitFor(() => expect(tooltip(canvasElement)).toBeNull());
    });
  },
});

export const ValorLargoDisabled = meta.story({
  name: 'Valor largo · Disabled',
  args: { ...conValorLargo, disabled: true },
  decorators: [estrecho],
  render: ValorLargo.input.render,
  play: async ({ canvasElement, canvas, userEvent, step }) => {
    const campo = canvas.getByRole('combobox');
    await step('No recibe foco con Tab', async () => {
      await userEvent.tab();
      await expect(campo).not.toHaveFocus();
    });
    await step('El tooltip sale con el puntero', async () => {
      await userEvent.hover(campo);
      await waitFor(() => expect(tooltip(canvasElement)).toHaveTextContent(largo));
      await userEvent.unhover(campo);
    });
  },
});
