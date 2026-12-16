import preview from '../../.storybook/preview';
import type { MouseEvent } from 'react';
import { expect, fn } from 'storybook/test';
import { Link, LinkMenu } from '.';
import { a11y, States } from './docs';
import { recorrerConTab } from './pruebas';
import { textClass } from '../tokens/names.js';

const meta = preview.meta({
  title: 'Componentes/Navegación/Link',
  component: Link,
  tags: ['autodocs'],
  args: { children: '¿Has olvidado tu contraseña?', href: '#recuperar' },
  parameters: a11y({
    figma: '2106-242',
    uso: [
      'Permiten ir a otras páginas, secciones o recursos. Para una acción sin navegación, usar un botón. La versión se elige por su función, no solo por su apariencia.',
      '| Versión | Cuándo usarla | Propiedades |\n|---|---|---|\n| `Link ` (mayor jerarquía) | Navegación contextual junto a formularios o contenido: «¿Has olvidado tu contraseña?» | Texto, icono inicial opcional y seis estados |\n| `Link menu` (menor jerarquía) | Navegación entre secciones desde un menú: «Inicio» | Texto, cinco estados y modos `Dark` / `Light` |',
      '### Con o sin subrayado\n\nDepende de dónde está el enlace (pantalla «Servicios a un clic» del Brief):\n\n| Lugar | Versión |\n|---|---|\n| Cabecera, menú y migas de navegación | `Link menu` `Enabled`, sin subrayado |\n| Dentro del contenido, como los datos del usuario (correo, «Cuotas Moderadoras y Copagos») | `Link menu` `Enabled-underline`, siempre subrayado (propiedad `underline`) |\n| Junto a un formulario («¿Has olvidado tu contraseña?») | `Link `, que se subraya al interactuar |\n\nUn enlace dentro de un texto no debe distinguirse solo por el color (WCAG 1.4.1): usa la versión subrayada.',
      '**Área de interacción:** el tamaño del enlace, más 4px del indicador de foco (2px por lado), más 1px adicional alrededor.',
    ].join('\n\n'),
    teclado: '`Tab` para llegar; `Enter` para activar.',
    lector: '`<a href>` nativo, que conserva el comportamiento del navegador (abrir en otra pestaña). La etiqueta describe el destino: evitar «Haz clic aquí» o «Ver más» sin contexto, no usar `title` como sustituto y diferenciar por contexto los enlaces con el mismo texto. Iconos decorativos con `aria-hidden`; un enlace solo con icono necesita nombre accesible.',
    wcag: '1.1.1 (A) · 1.3.2 (A) · 2.4.3 (A) · 2.4.4 (A) · 2.5.3 (A) · 4.1.2 (A) · 2.4.7 (AA) · 2.4.11 (AA) · 2.5.8 (AA)',
    extra: '**Fondo del modo `Dark`:** `Brand/Dark gray/800`, como en la barra «EPS» de «Servicios a un clic» («Directorio médico PSB» y «PAC»). Todos sus estados activos superan 4.5:1 sobre él.\n\n**Atención:** `LinkMenu/dark/text/disabled` es casi igual a `LinkMenu/dark/text/default`.',
  }),
});

export const Default = meta.story({
  // preventDefault: la prueba comprueba la activación sin salir de la story.
  args: { onClick: fn((event: MouseEvent) => event.preventDefault()) },
  play: async ({ canvas, userEvent, args, step }) => {
    const link = canvas.getByRole('link', { name: '¿Has olvidado tu contraseña?' });
    await step('Es un enlace con destino', async () => {
      await expect(link).toHaveAttribute('href', '#recuperar');
    });
    await step('Tab llega al enlace', async () => {
      await userEvent.tab();
      await expect(link).toHaveFocus();
    });
    await step('Enter activa el enlace', async () => {
      await userEvent.keyboard('{Enter}');
      await expect(args.onClick).toHaveBeenCalledTimes(1);
    });
  },
});
export const Estados = meta.story({
  render: () => (
    <States title="Link" ancho={2.4} states={[{ name: 'Enabled' }, { name: 'Hovered', force: 'Hovered' }, { name: 'Focused', force: 'Focused' }, { name: 'Pressed', force: 'Pressed' }, { name: 'Visited', force: 'Visited' }, { name: 'Disabled', disabled: true }]}
      render={(s) => <Link href="#destino" data-state={s.force} disabled={s.disabled}>Recuperar contraseña</Link>} />
  ),
  play: async ({ canvas, userEvent, step }) => {
    const links = canvas.getAllByRole('link', { name: 'Recuperar contraseña' });
    const disabled = links[links.length - 1];
    await step('El enlace deshabilitado se anuncia como tal y no tiene destino', async () => {
      await expect(disabled).toHaveAttribute('aria-disabled', 'true');
      await expect(disabled).not.toHaveAttribute('href');
    });
    await step('Tab recorre los cinco habilitados y no se detiene en el deshabilitado', async () => {
      for (const link of links.slice(0, -1)) {
        await userEvent.tab();
        await expect(link).toHaveFocus();
      }
      await userEvent.tab();
      await expect(disabled).not.toHaveFocus();
    });
  },
});
export const EnContexto = meta.story({
  name: 'Navegación y contenido',
  render: () => (
    <>
      <nav aria-label="Principal"><LinkMenu href="#inicio">Inicio</LinkMenu></nav>
      <p className={textClass('Paragraphs/P - 14')} style={{ fontFamily: 'var(--font-family-family)', color: 'var(--brand-dark-gray-600)' }}>Correo: <LinkMenu href="#correo" underline>sara.restrepo@sanmartinmedellin.edu.co</LinkMenu></p>
    </>
  ),
  play: async ({ canvas, userEvent, step }) => {
    const inicio = canvas.getByRole('link', { name: 'Inicio' });
    const correo = canvas.getByRole('link', { name: /sara/ });
    await step('El menú va sin subrayado y el enlace del contenido, subrayado', async () => {
      await expect(getComputedStyle(inicio).textDecorationLine).toBe('none');
      await expect(getComputedStyle(correo).textDecorationLine).toBe('underline');
    });
    await step('Tab los recorre en el orden en que se leen', async () => {
      await userEvent.tab();
      await expect(inicio).toHaveFocus();
      await userEvent.tab();
      await expect(correo).toHaveFocus();
    });
  },
});
export const Menu = meta.story({
  name: 'Link menu',
  render: () => (
    <>
      {(['Light', 'Dark'] as const).map((mode) => (
        <div key={mode} data-mode={mode} style={mode === 'Dark' ? { background: 'var(--brand-dark-gray-800)', color: 'var(--brand-light-gray-0)', padding: 'var(--size-size-16)' } : { padding: 'var(--size-size-16)' }}>
          <States title={`Mode=${mode}`} states={[{ name: 'Enabled' }, { name: 'Hovered', force: 'Hovered' }, { name: 'Focused', force: 'Focused' }, { name: 'Pressed', force: 'Pressed' }, { name: 'Disabled', disabled: true }]}
            render={(s) => <LinkMenu mode={mode} href="#inicio" data-state={s.force} disabled={s.disabled}>Inicio</LinkMenu>} />
          <LinkMenu mode={mode} href="#inicio" underline>Enabled-underline</LinkMenu>
        </div>
      ))}
    </>
  ),
  play: async ({ canvas, canvasElement, userEvent, step }) => {
    const links = canvas.getAllByRole('link');
    await step('El modo Dark va sobre Brand/Dark gray/800', async () => {
      await expect(getComputedStyle(canvasElement.querySelector('[data-mode="Dark"]')!).backgroundColor).toBe('rgb(72, 73, 73)');
    });
    const disabled = links.filter((l) => l.getAttribute('aria-disabled') === 'true');
    await step('En los dos modos, el deshabilitado se anuncia y no tiene destino', async () => {
      await expect(disabled).toHaveLength(2);
      for (const link of disabled) await expect(link).not.toHaveAttribute('href');
    });
    await step('Tab recorre todos los habilitados en orden', async () => {
      await recorrerConTab(userEvent, links.filter((l) => !disabled.includes(l)));
    });
  },
});
