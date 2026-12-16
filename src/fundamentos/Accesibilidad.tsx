import { useId, useState, type ReactNode } from 'react';
import { Button, CardAgenda, Checkbox, IconButton, Link, LinkMenu, ListBox, Select, Tabs, TextField } from '../components';
import { cssName, textClass } from '../tokens/names.js';
import { Datos, Page, Section } from './comunes';
import { byName, contrast, primitive, resolve, semantic } from './datos';
import { estados, lectores, paresNoTexto, paresTexto, pendientes, teclado, verificacion, type Par } from './descripciones-accesibilidad';

const hexOf = (name: string) => resolve(byName.get(name)!);
const ratioOf = (color: string, fondo: string) => contrast(hexOf(color), hexOf(fondo));

function Verdict({ pass, children }: { pass: boolean; children: ReactNode }) {
  return <span className={`fx-verdict fx-verdict--${pass ? 'pass' : 'fail'}`}>{pass ? '✓' : '✕'} {children}</span>;
}

/** Muestra pintada con los colores reales. Puede incumplir a propósito: por eso se excluye de la prueba de contraste. */
function Sample({ color, fondo, text }: { color: string; fondo: string; text: boolean }) {
  return (
    <div className="fx-sample" aria-hidden="true" style={{ color: `var(${cssName(color)})`, background: `var(${cssName(fondo)})` }}>
      {text ? <span className={textClass('Paragraphs/P - 18')}>Solicitar cita</span> : <span className="fx-sample__shape" />}
    </div>
  );
}

function ParCard({ par, min }: { par: Par; min: 4.5 | 3 }) {
  const id = useId();
  const ratio = ratioOf(par.color, par.fondo);
  const pass = ratio >= min;
  return (
    <article className="fx-card" aria-labelledby={id}>
      <Sample color={par.color} fondo={par.fondo} text={min === 4.5} />
      <div className="fx-body">
        <h4 id={id} className={`fx-name ${textClass('Paragraphs/P - 16 Bold')}`}>{par.donde}</h4>
        <p><span className="fx-ratio">{ratio.toFixed(2)}:1</span> mínimo {min}:1</p>
        <p><Verdict pass={pass}>{pass ? 'Cumple' : 'Por revisar'}</Verdict></p>
        {par.nota && <p className="fx-note">{par.nota}</p>}
        <Datos items={[[min === 4.5 ? 'Texto' : 'Color', par.color], ['Fondo', par.fondo]]} />
      </div>
    </article>
  );
}

const colorNames = [
  { label: 'Primitive', names: primitive.filter((v) => v.type === 'COLOR').map((v) => v.name) },
  { label: 'Semantic', names: semantic.filter((v) => v.type === 'COLOR').map((v) => v.name) },
];

function ColorSelect({ label, value, onChange }: { label: string; value: string; onChange: (v: string) => void }) {
  return (
    <label>
      {label}
      <select value={value} onChange={(e) => onChange(e.target.value)}>
        {colorNames.map((g) => (
          <optgroup key={g.label} label={g.label}>
            {g.names.map((n) => <option key={n} value={n}>{n}</option>)}
          </optgroup>
        ))}
      </select>
    </label>
  );
}

function Checker() {
  const [color, setColor] = useState('Brand/Dark gray/400');
  const [fondo, setFondo] = useState('Brand/Light gray/0');
  const ratio = ratioOf(color, fondo);
  const uses: [string, number][] = [['Texto normal (AA, 4.5:1)', 4.5], ['Texto grande (AA, 3:1)', 3], ['Bordes e iconos (3:1)', 3], ['Texto normal reforzado (AAA, 7:1)', 7]];
  return (
    <div className="fx-checker">
      <div className="fx-checker__controls">
        <ColorSelect label="Color del texto o borde" value={color} onChange={setColor} />
        <ColorSelect label="Color del fondo" value={fondo} onChange={setFondo} />
        <Button variant="outline" onClick={() => { setColor(fondo); setFondo(color); }}>Intercambiar colores</Button>
        <Sample color={color} fondo={fondo} text />
      </div>
      <div className="fx-checker__result" role="status">
        <p><span className="fx-ratio">{ratio.toFixed(2)}:1</span></p>
        <ul>
          {uses.map(([use, min]) => (
            <li key={use}><Verdict pass={ratio >= min}>{ratio >= min ? 'Sirve' : 'No sirve'}</Verdict> {use}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export function Contraste() {
  const all: [Par, number][] = [...paresTexto.map((p): [Par, number] => [p, 4.5]), ...paresNoTexto.map((p): [Par, number] => [p, 3])];
  const failing = all.filter(([p, min]) => ratioOf(p.color, p.fondo) < min);
  return (
    <Page title="Contraste" intro="Que se pueda leer y reconocer cada control, también con baja visión o a pleno sol.">
      <p className="fx-note"><strong>{all.length - failing.length} de {all.length} combinaciones cumplen.</strong>{failing.length > 0 && ` Por revisar: ${failing.map(([p]) => p.donde.toLowerCase()).join('; ')}.`}</p>
      <Section title="Comprueba una combinación" intro="Elige dos colores del sistema antes de usarlos juntos.">
        <Checker />
      </Section>
      <Section title="Texto sobre fondo" intro="WCAG 1.4.3: mínimo 4.5:1 para texto normal. Los controles deshabilitados están exentos.">
        <div className="fx-grid">{paresTexto.map((p) => <ParCard key={p.donde} par={p} min={4.5} />)}</div>
      </Section>
      <Section title="Bordes, iconos y foco" intro="WCAG 1.4.11: mínimo 3:1 para lo que hace falta ver para reconocer un control o su estado.">
        <div className="fx-grid">{paresNoTexto.map((p) => <ParCard key={p.donde} par={p} min={3} />)}</div>
      </Section>
    </Page>
  );
}

const focusTokens = ['color-focus', 'color-focusDark', 'stroke-focus', 'focus-radius'];
const focusUse: Record<string, string> = {
  'color-focus': 'Color del indicador sobre fondo claro.',
  'color-focusDark': 'Color del indicador sobre fondo oscuro.',
  'stroke-focus': 'Grosor del indicador.',
  'focus-radius': 'Esquinas del indicador.',
};

export function FocoTeclado() {
  return (
    <Page title="Foco y teclado" intro="Muchas personas navegan sin ratón. Necesitan ver dónde están y poder hacerlo todo con teclas.">
      <Section title="Pruébalo" intro="Haz clic en este texto y pulsa Tab varias veces. Shift + Tab retrocede.">
        <div className="fx-demo" role="group" aria-label="Demostración sobre fondo claro">
          <Button>Agendar cita</Button>
          <Link href="#recuperar" onClick={(e) => e.preventDefault()}>¿Has olvidado tu contraseña?</Link>
          <Checkbox label="Acepto" />
          <TextField label="Número de documento" />
        </div>
        <div className="fx-demo fx-demo--dark" role="group" aria-label="Demostración sobre fondo oscuro">
          <LinkMenu mode="Dark" href="#inicio" onClick={(e) => e.preventDefault()}>Inicio</LinkMenu>
          <LinkMenu mode="Dark" href="#citas" onClick={(e) => e.preventDefault()}>Mis citas</LinkMenu>
        </div>
      </Section>
      <Section title="Ver los estados sin ratón ni teclado" intro="Abre cualquier componente y usa el botón de pseudoestados de la barra superior de Storybook. Marca el estado que quieres ver:">
        <table className="fx-keys" aria-label="Qué marcar para ver cada estado">
          <tbody>
            {estados.map(([opcion, uso]) => (
              <tr key={opcion}>
                <th scope="row"><code>{opcion}</code></th>
                <td>{uso}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="fx-note">Pinta el estado en todos los elementos a la vez, así que sirve para revisar cómo se ve. No comprueba que se llegue con el teclado ni el orden del foco: eso se prueba con Tab. El Tooltip no cambia, porque se abre con JavaScript. Para volver, usa «Reset pseudo states».</p>
      </Section>
      <Section title="El indicador de foco" intro="Es el mismo en todos los componentes. No lo quites ni lo cambies por solo un cambio de color. WCAG 2.4.7, 2.4.11 y 2.4.13.">
        <div className="fx-grid">
          {focusTokens.map((name) => {
            const value = resolve(byName.get(name)!);
            return (
              <div key={name} className="fx-card">
                <div className="fx-body">
                  <p className={`fx-name ${textClass('Paragraphs/P - 16 Bold')}`}>{name}</p>
                  <p>{focusUse[name]}</p>
                  <Datos items={[['Valor', value.startsWith('#') ? value.toUpperCase() : `${value}px`], ['Variable', <code>{cssName(name)}</code>]]} />
                </div>
              </div>
            );
          })}
        </div>
        <p className="fx-note">El texto de la sección Focus de Figma dice 1px y 14.74:1; las variables dan 2px y 8.25:1. El sistema sigue las variables.</p>
      </Section>
      <Section title="Teclas por componente">
        <div className="fx-grid fx-grid--wide">
          {teclado.map((c) => (
            <div key={c.componente} className="fx-card">
              <div className="fx-body">
                <h4 className={`fx-name ${textClass('Paragraphs/P - 16 Bold')}`}>{c.componente}</h4>
                <table className="fx-keys" aria-label={`Teclas de ${c.componente}`}>
                  <tbody>
                    {c.teclas.map(([keys, action]) => (
                      <tr key={action}>
                        <th scope="row">{keys.map((k, i) => <span key={k}>{i > 0 && ' o '}<kbd>{k}</kbd></span>)}</th>
                        <td>{action}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ))}
        </div>
      </Section>
    </Page>
  );
}

const examples: Record<(typeof lectores)[number]['ejemplo'], ReactNode> = {
  boton: <Button>Iniciar sesión</Button>,
  icono: <IconButton label="Cerrar" icon="Close" />,
  enlace: <Link href="#recuperar" onClick={(e) => e.preventDefault()}>¿Has olvidado tu contraseña?</Link>,
  campo: <TextField label="Número de documento" required defaultValue="abc" errorText="Ingresa solo números" />,
  casilla: <Checkbox label="Acepto" />,
  pestanas: <Tabs label="Gestión de citas" items={[{ id: 'asignar', label: 'Asignación de cita', content: 'Contenido de asignación' }, { id: 'cancelar', label: 'Cancelación', content: 'Contenido de cancelación' }]} />,
  lista: <ListBox label="Sede" options={[{ value: 'molinos', label: 'Ips Sura los Molinos' }, { value: 'centro', label: 'Sede centro' }]} />,
  select: <Select label="Tipo de documento" required options={[{ value: 'cc', label: 'Cédula de ciudadanía' }, { value: 'ce', label: 'Cédula de extranjería' }]} />,
  agenda: <CardAgenda hora="6:20 am" acceso="Consulta general" profesional="Sara Restrepo" sede="Ips Sura los Molinos" />,
};

export function LectoresPantalla() {
  return (
    <Page title="Lectores de pantalla" intro="Un lector de pantalla dice en voz alta el nombre, el tipo y el estado de cada control. Esto es lo que debe oírse.">
      <p className="fx-note">El texto exacto cambia según el lector (NVDA, VoiceOver, TalkBack). Son los anuncios esperados; falta la prueba manual.</p>
      <p>Regla general: primero HTML nativo; ARIA solo cuando no existe un elemento que sirva.</p>
      <div className="fx-grid fx-grid--wide">
        {lectores.map((l) => (
          <article key={l.componente} className="fx-card" aria-label={l.componente}>
            <div className="fx-example">{examples[l.ejemplo]}</div>
            <div className="fx-body">
              <h3 className={`fx-name ${textClass('Paragraphs/P - 16 Bold')}`}>{l.componente}</h3>
              <p className="fx-speech"><strong>Se oye:</strong> {l.anuncia}</p>
              <p>{l.regla}</p>
              <Datos items={[['Código', <code>{l.codigo}</code>]]} />
            </div>
          </article>
        ))}
      </div>
    </Page>
  );
}

export function Verificacion() {
  const [done, setDone] = useState<string[]>([]);
  const total = verificacion.reduce((n, t) => n + t.puntos.length, 0);
  const toggle = (id: string) => setDone((d) => (d.includes(id) ? d.filter((x) => x !== id) : [...d, id]));
  return (
    <Page title="Lista de verificación" intro="Úsala con cada pantalla antes de publicarla. Las marcas se borran al recargar la página.">
      <div className="fx-progress">
        <p role="status" className={textClass('Headings/H - 20 Bold')}>{done.length} de {total} revisados</p>
        <Button variant="outline" onClick={() => setDone([])}>Empezar de nuevo</Button>
      </div>
      {verificacion.map((t) => (
        <Section key={t.tema} title={t.tema}>
          <ul className="fx-checklist">
            {t.puntos.map((p) => (
              <li key={p.punto}>
                <Checkbox label={p.punto} checked={done.includes(p.punto)} onChange={() => toggle(p.punto)} />
                <p>{p.como} <span className="fx-tag">WCAG {p.wcag}</span></p>
              </li>
            ))}
          </ul>
        </Section>
      ))}
      <Section title="Pendiente en este sistema">
        <ul>{pendientes.map((p) => <li key={p}>{p}</li>)}</ul>
      </Section>
    </Page>
  );
}
