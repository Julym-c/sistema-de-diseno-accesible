import preview from '../../.storybook/preview';
import { expect, waitFor } from 'storybook/test';
import { Icon, IconButton, Logo } from '../components';
import { textClass } from '../tokens/names.js';
import { Page, Section } from './comunes';
import { accesibilidad, conFoco, ejemplo, familias, intro, logo, tamanos } from './descripciones-iconos';

const bold = textClass('Paragraphs/P - 16 Bold');
const h20 = textClass('Headings/H - 20 Bold');

function IconosYLogo() {
  return (
    <Page title="Iconos y logo" intro={intro}>
      {/* Puede desplazarse en horizontal con zoom: tiene que alcanzarse con el teclado. */}
      <pre className="fx-code" tabIndex={0} role="group" aria-label="Ejemplo de código"><code>{ejemplo}</code></pre>
      <ul className="fx-bullets">
        <li><code>name</code> es el nombre de la variante en Figma. Los de Icons Sura llevan delante <code>Sura-</code>.</li>
        <li>Toman el color del texto (<code>currentColor</code>), menos los de Icons Sura.</li>
        <li>Son decorativos: el nombre accesible lo pone el botón o el enlace que los usa.</li>
      </ul>

      <Section title="Tamaños">
        <ul className="fx-grid fx-list">
          {tamanos.map(({ px, icono, uso, codigo }) => (
            <li key={px} className="fx-card">
              <div className={`fx-icon-stage fx-icon-stage--${px}`}><Icon name={icono} /></div>
              <div className="fx-body">
                <p className={`fx-name ${bold}`}>{px}px</p>
                <p>{uso}</p>
                <p>{codigo}</p>
              </div>
            </li>
          ))}
        </ul>
      </Section>

      <Section title={conFoco.titulo} intro={conFoco.uso}>
        <div className="fx-icon-focus" data-figma={conFoco.figma}>
          <IconButton label={conFoco.ejemplo.etiqueta} icon={conFoco.ejemplo.icono} data-state="Focused" />
          <p>{conFoco.nota}</p>
        </div>
      </Section>

      <Section title="Catálogo">
        {familias.map(({ titulo, figma, uso, prefijo, iconos }) => (
          <div key={titulo} className="fx-icon-family">
            <h4 className={h20}>{titulo} <span className="fx-tag">{iconos.length}</span></h4>
            <p>{uso}</p>
            <ul className="fx-icon-grid" aria-label={titulo} data-figma={figma}>
              {iconos.map((nombre) => (
                <li key={nombre} className="fx-icon-card">
                  <Icon name={prefijo + nombre} />
                  <span>{prefijo + nombre}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </Section>

      <Section title="Logo" intro={logo.uso}>
        <div className="fx-logo">
          <Logo />
          <code>{logo.codigo}</code>
        </div>
      </Section>

      <Section title="Accesibilidad">
        <ul className="fx-grid fx-list">
          {accesibilidad.map(({ titulo, texto }) => (
            <li key={titulo} className="fx-card">
              <div className="fx-body">
                <h4 className={`fx-name ${bold}`}>{titulo}</h4>
                <p>{texto}</p>
              </div>
            </li>
          ))}
        </ul>
      </Section>
    </Page>
  );
}

const meta = preview.meta({
  title: 'Fundamentos/Iconos y logo',
  component: IconosYLogo,
  parameters: {
    controls: { disable: true },
    docs: { description: { component: '`Icons`, `Icons Sura` y `Logo Sura`, exportados de Figma. Los iconos son decorativos: el nombre accesible lo pone el control que los usa. Los de `Icons` toman el color del texto.' } },
  },
});

// Los archivos que hay en la carpeta: un SVG nuevo tiene que aparecer en el catálogo.
const exportados = Object.keys(import.meta.glob('../assets/icons/*.svg'))
  .map((ruta) => ruta.split('/').pop()!.replace('.svg', ''))
  .filter((nombre) => nombre !== 'Logo Sura');

export const Catalogo = meta.story({
  name: 'Iconos y logo',
  play: async ({ canvas, canvasElement, step }) => {
    await step('El catálogo tiene todos los iconos exportados, cada uno con su nombre', async () => {
      const enCatalogo = [...canvasElement.querySelectorAll('.fx-icon-card')].map((c) => c.textContent);
      await expect([...enCatalogo].sort()).toEqual([...exportados].sort());
      await expect(canvasElement.querySelectorAll('.ds-icon--missing')).toHaveLength(0);
    });
    await step('Los iconos son decorativos: el lector de pantalla no los anuncia', async () => {
      for (const icon of canvasElement.querySelectorAll('span.ds-icon')) await expect(icon).toHaveAttribute('aria-hidden', 'true');
      for (const icon of canvasElement.querySelectorAll('img.ds-icon')) await expect(icon).toHaveAttribute('alt', '');
    });
    await step('Cada familia es una lista con nombre', async () => {
      for (const { titulo, iconos } of familias) {
        await expect(canvas.getByRole('list', { name: titulo }).children).toHaveLength(iconos.length);
      }
    });
    await step('Los tamaños se dibujan a su medida', async () => {
      for (const { px } of tamanos) {
        const icon = canvasElement.querySelector(`.fx-icon-stage--${px} .ds-icon`)!;
        await expect(getComputedStyle(icon).width).toBe(`${px}px`);
      }
    });
    await step('El icono con foco va dentro de un botón con nombre y se dibuja con el contorno de foco', async () => {
      const boton = canvas.getByRole('button', { name: conFoco.ejemplo.etiqueta });
      await expect(getComputedStyle(boton).outlineStyle).toBe('solid');
      await expect(boton.querySelector('.ds-icon')).toHaveAttribute('aria-hidden', 'true');
    });
    await step('El logo se anuncia como «SURA» y la imagen carga', async () => {
      const img = canvas.getByRole('img', { name: 'SURA' }) as HTMLImageElement;
      await expect(img).toBeVisible();
      await waitFor(() => expect(img.naturalWidth).toBeGreaterThan(0));
    });
  },
});
