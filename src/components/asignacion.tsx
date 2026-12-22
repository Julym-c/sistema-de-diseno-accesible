import { useState, type ReactNode } from 'react';
import { expect, waitFor } from 'storybook/test';
import { Modal } from '.';

type Cita = { hora: string; acceso: string; profesional: string; sede: string; fecha?: string };

/** Ejemplo para stories: «Agendar cita» abre `Modal` `Type=Yes` con los datos de la cita. */
export function ConAsignacion({ children }: { children: (agendar: (cita: Cita) => void) => ReactNode }) {
  const [cita, setCita] = useState<Cita | null>(null);
  const cerrar = () => setCita(null);
  return (
    <>
      {children(setCita)}
      <Modal
        open={cita !== null}
        status="success"
        title="¡Asignación de cita exitosa!"
        description={cita && (
          <>
            <p>Estos son los detalles de tu cita:</p>
            <ul>
              {cita.fecha && <li><strong>Fecha:</strong> {cita.fecha}</li>}
              <li><strong>Hora:</strong> {cita.hora}</li>
              <li><strong>Servicio:</strong> {cita.acceso}</li>
              <li><strong>Profesional:</strong> {cita.profesional}</li>
              <li><strong>Sede:</strong> {cita.sede}</li>
            </ul>
            <p>Un día antes de la cita nos comunicaremos contigo para confirmar tu asistencia.</p>
          </>
        )}
        primaryLabel="Verificar valor"
        ghostLabel="Nueva cita para otro servicio"
        onClose={cerrar}
        onPrimary={cerrar}
      />
    </>
  );
}

type Canvas = { findByRole: (role: string, options?: object) => Promise<HTMLElement>; getByRole: (role: string, options?: object) => HTMLElement };

/** Comprueba que el modal de éxito se abrió, lo cierra y confirma que el foco vuelve al botón que lo abrió. */
export async function cerrarAsignacion(canvas: Canvas, userEvent: { click: (element: Element) => Promise<void> }, abrio: HTMLElement) {
  const dialog = await canvas.findByRole('dialog', { name: '¡Asignación de cita exitosa!' });
  await waitFor(() => expect(canvas.getByRole('button', { name: 'Verificar valor' })).toHaveFocus());
  await userEvent.click(canvas.getByRole('button', { name: 'Cerrar' }));
  await waitFor(async () => {
    await expect(dialog).not.toHaveAttribute('open');
    await expect(abrio).toHaveFocus();
  });
}
