// Panel «Lector de pantalla», junto a Interactions y Accessibility.
import React, { useEffect, useState } from 'react';
import { addons, types, useChannel, useStorybookState } from 'storybook/manager-api';
import { AddonPanel } from 'storybook/internal/components';
import { EVENTO_PEDIR, EVENTO_REGISTRO, PANEL_ID, type Evento, type Registro } from './tipos';

// Sin colores propios: heredan los del tema claro u oscuro de Storybook.
const Caja = ({ children }: { children: React.ReactNode }) => <div style={{ padding: 16, display: 'grid', gap: 16, fontSize: 13, lineHeight: 1.5 }}>{children}</div>;
const Aviso = (props: React.HTMLAttributes<HTMLParagraphElement>) => <p {...props} style={{ margin: 0, padding: '8px 12px', borderRadius: 4, background: 'rgba(128,128,128,0.15)' }} />;
const Titulo = (props: React.HTMLAttributes<HTMLHeadingElement>) => <h3 {...props} style={{ margin: '0 0 8px', fontSize: 13, fontWeight: 700 }} />;
const Lista = ({ children }: { children: React.ReactNode }) => <ol style={{ margin: 0, paddingLeft: 24, display: 'grid', gap: 4 }}>{children}</ol>;
const Voz = ({ children }: { children: React.ReactNode }) => <span style={{ fontFamily: 'ui-monospace, Menlo, Consolas, monospace' }}>{children}</span>;
const Etiqueta = ({ children }: { children: React.ReactNode }) => <span style={{ marginRight: 8, fontSize: 11, textTransform: 'uppercase', opacity: 0.7 }}>{children}</span>;

const NOMBRE: Record<Evento['tipo'], string> = { foco: 'Foco', aviso: 'Aviso' };

function Contenido({ registro }: { registro?: Registro }) {
  if (!registro) return <Caja><Aviso>Elige una story con <code>play</code> para ver qué diría un lector de pantalla.</Aviso></Caja>;
  const conEventos = registro.pasos.filter((p) => p.eventos.length);
  return (
    <Caja>
      <Aviso>Simulación con un lector virtual (Guidepup): no sustituye a NVDA, JAWS ni VoiceOver.{registro.estado === 'leyendo' ? ' Leyendo…' : ''}</Aviso>
      {registro.error ? <Aviso role="alert">No se pudo leer: {registro.error}</Aviso> : null}
      <section aria-labelledby="lector-pasos">
        <Titulo id="lector-pasos">Qué se oye en cada paso</Titulo>
        {conEventos.length ? conEventos.map((paso, i) => (
          <div key={`${paso.titulo}-${i}`}>
            <p style={{ margin: '8px 0 4px', fontWeight: 600 }}>{paso.titulo}</p>
            <Lista>
              {paso.eventos.map((e, k) => (
                <li key={k}><Etiqueta>{NOMBRE[e.tipo]}{e.tipo === 'aviso' ? ` · ${e.prioridad === 'assertive' ? 'urgente' : 'cortés'}` : ''}</Etiqueta><Voz>{e.texto}</Voz></li>
              ))}
            </Lista>
          </div>
        )) : <p>Esta story no mueve el foco ni cambia regiones en vivo.</p>}
      </section>
      <section aria-labelledby="lector-lectura">
        <Titulo id="lector-lectura">Lectura de arriba abajo (estado final)</Titulo>
        {registro.lectura.length ? <><Lista>{registro.lectura.map((f, i) => <li key={i}><Voz>{f}</Voz></li>)}</Lista>{registro.recortadas ? <p>…y {registro.recortadas} frases más.</p> : null}</> : <p>Sin contenido que leer.</p>}
      </section>
    </Caja>
  );
}

function Panel({ active }: { active: boolean }) {
  const { storyId } = useStorybookState();
  const [registro, setRegistro] = useState<Registro>();
  const emitir = useChannel({ [EVENTO_REGISTRO]: (r: Registro) => { if (r.storyId === storyId) setRegistro({ ...r, pasos: r.pasos.map((p) => ({ ...p })) }); } });
  useEffect(() => { setRegistro(undefined); emitir(EVENTO_PEDIR, storyId); }, [storyId]);
  return <AddonPanel active={active}><Contenido registro={registro} /></AddonPanel>;
}

addons.register(PANEL_ID, () => {
  addons.add(PANEL_ID, { type: types.PANEL, title: 'Lector de pantalla', match: ({ viewMode }) => viewMode === 'story', render: ({ active }) => <Panel active={!!active} /> });
});
