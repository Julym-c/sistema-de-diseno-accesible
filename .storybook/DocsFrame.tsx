import { useEffect, useRef } from 'react';
import type { ReactNode } from 'react';

/**
 * Marco de todos los ejemplos de las páginas Docs (componentes y fundamentos): da aire alrededor (`.sb-docs-frame`, 16px)
 * y crece mientras haya una lista o un calendario desplegado, para que no se recorte ni
 * obligue a desplazarse. Al cerrarlo, vuelve a su tamaño.
 * Los modales (`:modal`) quedan fuera: se dibujan encima de la página, no dentro del marco.
 */
export function DocsFrame({ children }: { children: ReactNode }) {
  const frame = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = frame.current;
    if (!el) return;
    let pending = 0;

    const fit = () => {
      el.style.minHeight = '';
      const { top, height } = el.getBoundingClientRect();
      const air = parseFloat(getComputedStyle(el).paddingBottom) || 0;
      let bottom = 0;
      el.querySelectorAll<HTMLElement>('[role="listbox"], dialog[open]').forEach((popup) => {
        if (popup.matches(':modal')) return;
        const box = popup.getBoundingClientRect();
        if (box.height === 0 || getComputedStyle(popup).visibility === 'hidden') return;
        bottom = Math.max(bottom, box.bottom);
      });
      const needed = bottom - top + air;
      if (bottom && needed > height) el.style.minHeight = `${Math.ceil(needed)}px`;
    };
    const schedule = () => {
      cancelAnimationFrame(pending);
      pending = requestAnimationFrame(fit);
    };

    const changes = new MutationObserver(schedule);
    changes.observe(el, { subtree: true, childList: true, attributes: true, attributeFilter: ['aria-expanded', 'open', 'hidden', 'class', 'data-state'] });
    const resizes = new ResizeObserver(schedule);
    resizes.observe(el);
    schedule();
    return () => {
      cancelAnimationFrame(pending);
      changes.disconnect();
      resizes.disconnect();
    };
  }, []);

  return <div ref={frame} className="sb-docs-frame">{children}</div>;
}
