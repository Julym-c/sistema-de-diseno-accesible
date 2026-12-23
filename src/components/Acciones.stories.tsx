import preview from '../../.storybook/preview';
import { expect, fn } from 'storybook/test';
import { Button, ButtonLink, IconButton } from '.';
import { a11y, States, VARIANTS } from './docs';
import { probarBoton, recorrerConTab } from './pruebas';

const meta = preview.meta({
  title: 'Componentes/Acciones/Button',
  component: Button,
  tags: ['autodocs'],
  args: { children: 'Iniciar sesión', onClick: fn() },
  argTypes: { variant: { control: 'inline-radio', options: VARIANTS } },
  parameters: a11y({
    figma: '2106-261',
    uso: [
      'Ejecutan acciones, inician procesos o confirman decisiones. Sus variantes marcan la jerarquía de cada acción.',
      '| Variante (Figma) | Cuándo usarla | Ejemplos |\n|---|---|---|\n| `Primary button` | La tarea principal de la pantalla o sección | Guardar, iniciar sesión, continuar, confirmar, enviar |\n| `Secondary button` | Complementa la acción principal, con menor prioridad | Guardar borrador, agregar otro elemento |\n| `Outline Button` | Acción alternativa, con contorno | Cancelar, volver, editar |\n| `Ghost button` | Baja prioridad; sin fondo ni contorno en reposo | Opciones de tablas, herramientas, controles secundarios |\n| `Button Icon` | Solo icono, para funciones frecuentes | Editar, eliminar, cerrar, buscar, desplegar |\n| `Button Link` | Apariencia de enlace de texto | Ver más, consultar detalles |',
      '`Button Icon` y `Button Link` que despliegan contenido comunican su estado con `aria-expanded`.',
      '**Área de interacción:** el tamaño del botón. El indicador de foco va por fuera y no la amplía: contorno de 2px a 4px del botón por cada lado.',
    ].join('\n\n'),
    teclado: '`Tab` mueve el foco; `Enter` y `Espacio` activan. El foco debe verse y no quedar oculto.',
    lector: '`<button>` nativo para ejecutar acciones y `<a>` para navegar; sin `role="button"`, `div` ni `span`. El texto visible es el nombre accesible. Los iconos que lo acompañan son decorativos (`aria-hidden`); si el icono es el único contenido, el botón necesita un nombre accesible.',
    wcag: '1.1.1 (A) · 1.3.2 (A) · 2.1.1 (A) · 2.4.3 (A) · 2.5.3 (A) · 4.1.2 (A) · 2.4.7 (AA) · 2.4.11 (AA) · 2.5.8 (AA)',
  }),
});

export const Primary = meta.story({
  play: (context) => probarBoton(context, 'Iniciar sesión'),
});
export const Secondary = meta.story({
  args: { variant: 'secondary', children: 'Agregar' },
  play: (context) => probarBoton(context, 'Agregar'),
});
export const Outline = meta.story({
  args: { variant: 'outline', children: 'Cancelar' },
  play: (context) => probarBoton(context, 'Cancelar'),
});
export const Ghost = meta.story({
  args: { variant: 'ghost', children: 'Filtros' },
  play: (context) => probarBoton(context, 'Filtros'),
});
export const LeadingIcon = meta.story({
  name: 'Leading icon',
  args: { leadingIcon: 'Add', children: 'Agregar' },
  // El icono es decorativo: el nombre accesible sigue siendo solo el texto.
  play: async (context) => {
    await probarBoton(context, 'Agregar');
    await context.step('El icono mide 26px, como en Figma', async () => {
      await expect(getComputedStyle(context.canvas.getByRole('button').querySelector('.ds-icon')!).width).toBe('26px');
    });
  },
});
export const Disabled = meta.story({
  args: { disabled: true },
  play: async ({ canvas, userEvent, args, step }) => {
    await step('Deshabilitado: Tab no llega y no se activa', async () => {
      await expect(canvas.getByRole('button')).toBeDisabled();
      await userEvent.tab();
      await expect(canvas.getByRole('button')).not.toHaveFocus();
      await expect(args.onClick).not.toHaveBeenCalled();
    });
  },
});
export const Estados = meta.story({
  render: () => <>{VARIANTS.map((v) => <States key={v} title={v} render={(s) => <Button variant={v} data-state={s.force} disabled={s.disabled}>Texto</Button>} />)}</>,
  play: async ({ canvas, userEvent, step }) => {
    const buttons = canvas.getAllByRole<HTMLButtonElement>('button');
    await step('Todas las variantes y estados miden lo mismo, como en Figma', async () => {
      for (const button of buttons) await expect(button.offsetHeight).toBe(50);
    });
    await step('Tab recorre todos los habilitados y salta los deshabilitados', async () => {
      await expect(buttons.filter((b) => b.disabled)).toHaveLength(VARIANTS.length);
      await recorrerConTab(userEvent, buttons.filter((b) => !b.disabled));
    });
  },
});
export const ButtonIcon = meta.story({
  name: 'Button Icon',
  render: (args) => <States title="Button Icon" render={(s) => <IconButton label={`Ver perfil (${s.name})`} icon="Profile" trailingIcon="Drop down" data-state={s.force} disabled={s.disabled} onClick={args.onClick} />} />,
  play: async ({ canvas, userEvent, args, step }) => {
    await step('Aunque solo muestra un icono, tiene nombre accesible', async () => {
      await userEvent.tab();
      await expect(canvas.getByRole('button', { name: 'Ver perfil (Enabled)' })).toHaveFocus();
    });
    await step('Enter y Espacio activan', async () => {
      await userEvent.keyboard('{Enter}');
      await userEvent.keyboard(' ');
      await expect(args.onClick).toHaveBeenCalledTimes(2);
    });
  },
});
export const ButtonLinkStory = meta.story({
  name: 'Button Link',
  render: (args) => <States title="Button Link" render={(s) => <ButtonLink icon="Drop down" data-state={s.force} disabled={s.disabled} onClick={args.onClick}>Inicio</ButtonLink>} />,
  play: async ({ canvas, userEvent, args, step }) => {
    await step('Parece un enlace, pero es un botón', async () => {
      await userEvent.tab();
      await expect(canvas.getAllByRole('button', { name: 'Inicio' })[0]).toHaveFocus();
    });
    await step('Enter y Espacio activan', async () => {
      await userEvent.keyboard('{Enter}');
      await userEvent.keyboard(' ');
      await expect(args.onClick).toHaveBeenCalledTimes(2);
    });
  },
});
