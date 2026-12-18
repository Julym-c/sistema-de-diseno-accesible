import { Link } from '../components';
import { Datos, Page, Section } from '../fundamentos/comunes';
import { textClass } from '../tokens/names.js';
import { barreras, curso, flujo, momentos, pendientes, perfiles, type Momento } from './contenido';
import './introduccion.css';

function Enlaces({ items }: { items: string[][] }) {
  return (
    <ul className="intro-enlaces">
      {items.map(([texto, href]) => (
        <li key={texto}><Link href={href} target="_top">{texto}</Link></li>
      ))}
    </ul>
  );
}

export function PorQueSeCreo() {
  return (
    <Page title="Por qué se creó" intro="Pedir una cita con especialista en EPS SURA debería poder hacerse de forma autónoma, sin depender de ir a una sede o de que otra persona ayude. Este proyecto rediseña ese flujo del sitio web para quitar las barreras que hoy pueden impedir terminarlo.">
      <Section title="La tarea principal">
        <blockquote className="intro-cita">
          Como persona afiliada a EPS SURA, quiero solicitar una cita médica que se ajuste a mis necesidades y a la disponibilidad del servicio, para obtener una confirmación con los datos necesarios y saber cuándo y dónde recibiré la atención.
        </blockquote>
        <p>La tarea está completa cuando la persona puede identificar que la cita fue asignada, entender la confirmación y reconocer los datos que necesita para asistir.</p>
      </Section>
      <Section title="El flujo escogido">
        <ol className="fx-bullets">{flujo.map((paso) => <li key={paso}>{paso}</li>)}</ol>
      </Section>
      <Section title="Para quién" intro="Personas afiliadas a EPS SURA, con capacidades, experiencia y condiciones de uso distintas.">
        <ul className="fx-bullets">{perfiles.map((p) => <li key={p}>{p}</li>)}</ul>
      </Section>
      <Section title="De dónde salen las barreras">
        <p>El brief agrupa posibles barreras de percepción, comprensión, navegación, teclado, tecnologías de apoyo, ampliación, contraste y mensajes de error. Se describen desde la interacción entre la persona, la interfaz y el contexto, sin atribuirlas solo a una discapacidad.</p>
        <p>Son hipótesis de trabajo que el ejercicio da por validadas: no salen de pruebas con personas usuarias.</p>
      </Section>
    </Page>
  );
}

function MomentoFlujo({ momento, numero }: { momento: Momento; numero: number }) {
  return (
    <Section title={`${numero}. ${momento.titulo}`}>
      <div className="intro-comparacion">
        {([['Antes', momento.antes], ['Después', momento.despues]] as const).map(([rotulo, captura]) => (
          <figure key={rotulo} className="intro-captura">
            <figcaption className={textClass('Paragraphs/P - 16 Bold')}>{rotulo}</figcaption>
            <img src={captura.src} alt={captura.alt} loading="lazy" />
          </figure>
        ))}
      </div>
      <Datos items={[['Barrera', momento.barrera], ['Decisión', momento.decision], ['WCAG 2.2', momento.criterios.join(' · ')]]} />
    </Section>
  );
}

export function AntesYDespues() {
  return (
    <Page title="Antes y después" intro="Seis momentos del flujo: cómo está hoy en epssura.com y cómo queda en la propuesta de Figma. Los nombres, documentos y correos de las capturas están tapados.">
      {momentos.map((m, i) => <MomentoFlujo key={m.titulo} momento={m} numero={i + 1} />)}
    </Page>
  );
}

export function PorQueUnSistema() {
  return (
    <Page title="Por qué un sistema de diseño" intro="Este sistema de diseño es parte del intensivo de diseño accesible de weAAAre. El reto del curso es desarrollar un flujo digital accesible; nosotros elegimos mejorar uno que ya existe y tiene barreras: pedir una cita con especialista en EPS SURA.">
      <Section title="Lo que pide el curso y cómo lo hicimos">
        <ul className="fx-list intro-puntos">
          {curso.map((punto) => (
            <li key={punto.pide}>
              <h4 className={`fx-name ${textClass('Paragraphs/P - 16 Bold')}`}>{punto.pide}</h4>
              <p>{punto.hicimos}</p>
              <Enlaces items={punto.enlaces} />
            </li>
          ))}
        </ul>
      </Section>
      <Section title="De la barrera a la componente" intro="Documentar el flujo en un sistema hace que cada barrera se resuelva una vez, en la componente, y no pantalla por pantalla.">
        <ul className="fx-list intro-puntos">
          {barreras.map((b) => (
            <li key={b.barrera}>
              <h4 className={`fx-name ${textClass('Paragraphs/P - 16 Bold')}`}>{b.barrera}</h4>
              <p>{b.respuesta}</p>
              <Enlaces items={b.enlaces} />
            </li>
          ))}
        </ul>
      </Section>
    </Page>
  );
}

export function AlcanceYPendientes() {
  return (
    <Page title="Alcance y pendientes" intro="El sistema cubre la asignación de una cita nueva con especialista. Cancelar, pagar o consultar citas existentes queda fuera de la tarea principal.">
      <Section title="Lo que todavía falta">
        <ul className="fx-list intro-puntos">
          {pendientes.map((p) => (
            <li key={p.titulo}>
              <h4 className={`fx-name ${textClass('Paragraphs/P - 16 Bold')}`}>{p.titulo}</h4>
              <p>{p.detalle}</p>
            </li>
          ))}
        </ul>
      </Section>
    </Page>
  );
}
