import { useEffect, useId, useLayoutEffect, useRef, useState } from 'react';
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, InputHTMLAttributes, KeyboardEvent, ReactNode } from 'react';
import { flushSync } from 'react-dom';
import { textClass } from '../tokens/names.js';
import './components.css';

const p18 = textClass('Paragraphs/P - 18');
const p16 = textClass('Paragraphs/P - 16');
const p16b = textClass('Paragraphs/P - 16 Bold');
const p14 = textClass('Paragraphs/P - 14');
const h20 = textClass('Headings/H - 20 Bold');
const cx = (...c: (string | false | undefined)[]) => c.filter(Boolean).join(' ');

/* SVG exportados de Figma, con el nombre exacto de la variante: src/assets/icons/<Nombre>.svg */
const files = import.meta.glob('../assets/icons/*.svg', { eager: true, query: '?url', import: 'default' }) as Record<string, string>;

export function Icon({ name }: { name: string }) {
  const url = files[`../assets/icons/${name}.svg`];
  // Los iconos de Icons Sura tienen detalles en blanco: se muestran con sus colores, sin máscara.
  if (url && name.startsWith('Sura-')) return <img alt="" src={url} className="ds-icon ds-icon--original" />;
  return <span aria-hidden="true" title={url ? undefined : `Icono pendiente de exportar: ${name}`} className={cx('ds-icon', !url && 'ds-icon--missing')} style={url ? ({ '--icon': `url("${url}")` } as React.CSSProperties) : undefined} />;
}

export function Logo() {
  return <img className="ds-logo" src={files['../assets/icons/Logo Sura.svg']} alt="SURA" />;
}

export type VisualState = 'Hovered' | 'Pressed' | 'Focused' | 'Visited';
type Forced = { /** Solo para documentación: fuerza un estado visual. */ 'data-state'?: VisualState };
type Native = ButtonHTMLAttributes<HTMLButtonElement> & Forced;

export function Button({ variant = 'primary', leadingIcon, className, children, ...rest }: Native & { variant?: 'primary' | 'secondary' | 'outline' | 'ghost'; /** Nombre de un icono de Figma */ leadingIcon?: string }) {
  return (
    <button type="button" className={cx('ds ds-button', `ds-button--${variant}`, p18, className)} {...rest}>
      {leadingIcon && <Icon name={leadingIcon} />}
      {children}
    </button>
  );
}

export function IconButton({ label, icon, trailingIcon, ...rest }: Native & { /** Nombre accesible obligatorio */ label: string; icon: string; trailingIcon?: string }) {
  return (
    <button type="button" aria-label={label} className="ds ds-icon-button" {...rest}>
      <Icon name={icon} />
      {trailingIcon && <Icon name={trailingIcon} />}
    </button>
  );
}

export function ButtonLink({ icon, children, ...rest }: Native & { icon?: string }) {
  return (
    <button type="button" className={cx('ds ds-button-link', p14)} {...rest}>
      {children}
      {icon && <Icon name={icon} />}
    </button>
  );
}

type Anchor = AnchorHTMLAttributes<HTMLAnchorElement> & Forced & { disabled?: boolean };
const disabledLink = (disabled?: boolean) => (disabled ? { role: 'link', 'aria-disabled': true, href: undefined } : {});

export function Link({ leadingIcon, disabled, children, ...rest }: Anchor & { leadingIcon?: string }) {
  return (
    <a className={cx('ds ds-link', p16b)} {...rest} {...disabledLink(disabled)}>
      {leadingIcon && <Icon name={leadingIcon} />}
      {children}
    </a>
  );
}

export function LinkMenu({ mode = 'Light', underline, current, disabled, children, ...rest }: Anchor & { mode?: 'Light' | 'Dark'; /** `Enabled-underline`: enlaces dentro del contenido. Sin él, para cabecera y navegación */ underline?: boolean; /** Marca la página actual para lectores de pantalla */ current?: boolean }) {
  return (
    <a className={cx('ds ds-link-menu', `ds-link-menu--${mode.toLowerCase()}`, underline && 'ds-link-menu--underline', p14)} aria-current={current ? 'page' : undefined} {...rest} {...disabledLink(disabled)}>
      {children}
    </a>
  );
}

export function TextField({ label, helperText, errorText, trailingIcon, trailingAction, required, id, ...rest }: InputHTMLAttributes<HTMLInputElement> & { label: string; helperText?: string; errorText?: string; trailingIcon?: string; /** Control al final del campo, como el botón que abre el calendario */ trailingAction?: ReactNode }) {
  const auto = useId();
  const inputId = id ?? auto;
  const describedBy = cx(helperText && `${inputId}-help`, errorText && `${inputId}-error`) || undefined;
  return (
    <div className="ds ds-field">
      <div className="ds-field__box">
        <input id={inputId} className={cx('ds-field__input', p16)} placeholder=" " required={required} aria-invalid={errorText ? true : undefined} aria-describedby={describedBy} {...rest} />
        <label htmlFor={inputId} className={cx('ds-field__label', p16)}>
          {label}
          {required && <span className="ds-field__required" aria-hidden="true">*</span>}
        </label>
        {trailingIcon && <Icon name={trailingIcon} />}
        {trailingAction}
      </div>
      {helperText && <p id={`${inputId}-help`} className={cx('ds-field__message', p14)}>{helperText}</p>}
      {/* La región existe antes que el mensaje: así se anuncia el error que aparece al salir del campo. */}
      <div role="alert">
        {errorText && <p id={`${inputId}-error`} className={cx('ds-field__message ds-field__message--error', p14)}><Icon name="Warning" />{errorText}</p>}
      </div>
    </div>
  );
}

/** Índice del siguiente elemento habilitado al navegar con flechas. */
function nextIndex(key: string, from: number, disabled: boolean[], prev: string, next: string) {
  const enabled = disabled.map((d, i) => (d ? -1 : i)).filter((i) => i >= 0);
  const at = enabled.indexOf(from);
  if (key === next) return enabled[(at + 1) % enabled.length];
  if (key === prev) return enabled[(at - 1 + enabled.length) % enabled.length];
  if (key === 'Home') return enabled[0];
  if (key === 'End') return enabled[enabled.length - 1];
  return undefined;
}

export type TabItem = { id: string; label: string; disabled?: boolean; content?: ReactNode };

export function Tabs({ items, label, variant = 'base', value, onChange }: { items: TabItem[]; label: string; variant?: 'base' | 'subtab'; value?: string; onChange?: (id: string) => void }) {
  const [own, setOwn] = useState(items.find((i) => !i.disabled)?.id);
  const selected = value ?? own;
  const base = useId();
  const select = (id: string) => { setOwn(id); onChange?.(id); };
  const onKey = (e: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const to = nextIndex(e.key, index, items.map((i) => !!i.disabled), 'ArrowLeft', 'ArrowRight');
    if (to === undefined) return;
    e.preventDefault();
    select(items[to].id);
    (e.currentTarget.parentElement?.children[to] as HTMLElement).focus();
  };
  return (
    <div className="ds">
      <div role="tablist" aria-label={label} className="ds-tablist">
        {items.map((item, index) => (
          <button key={item.id} type="button" role="tab" id={`${base}-${item.id}`} aria-controls={`${base}-panel`} aria-selected={item.id === selected} aria-disabled={item.disabled || undefined} tabIndex={item.id === selected ? 0 : -1}
            className={cx('ds ds-tab', variant === 'subtab' ? `ds-tab--subtab ${h20}` : p18)} onClick={() => !item.disabled && select(item.id)} onKeyDown={(e) => onKey(e, index)}>
            {item.label}
          </button>
        ))}
      </div>
      <div role="tabpanel" id={`${base}-panel`} aria-labelledby={`${base}-${selected}`} tabIndex={0} className={cx('ds-tabpanel', p16)}>
        {items.find((i) => i.id === selected)?.content}
      </div>
    </div>
  );
}

export type Option = { value: string; label: string; disabled?: boolean };

export function ListBox({ options, label, defaultValue, onChange }: { options: Option[]; label: string; defaultValue?: string; onChange?: (value: string) => void }) {
  const [selected, setSelected] = useState(defaultValue);
  const [active, setActive] = useState(() => {
    const at = options.findIndex((o) => o.value === defaultValue);
    return at >= 0 ? at : options.findIndex((o) => !o.disabled);
  });
  const choose = (o: Option) => { if (!o.disabled) { setSelected(o.value); onChange?.(o.value); } };
  const onKey = (e: KeyboardEvent<HTMLLIElement>, index: number) => {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); choose(options[index]); return; }
    const to = nextIndex(e.key, index, options.map((o) => !!o.disabled), 'ArrowUp', 'ArrowDown');
    if (to === undefined) return;
    e.preventDefault();
    setActive(to);
    (e.currentTarget.parentElement?.children[to] as HTMLElement).focus();
  };
  return (
    <ul role="listbox" aria-label={label} className="ds ds-listbox">
      {options.map((o, index) => (
        <li key={o.value} role="option" aria-selected={o.value === selected} aria-disabled={o.disabled || undefined} tabIndex={index === active ? 0 : -1} className={cx('ds-option', p16)} onClick={() => choose(o)} onKeyDown={(e) => onKey(e, index)}>
          {o.value === selected && <Icon name="Check" />}
          {o.label}
        </li>
      ))}
    </ul>
  );
}

export type TooltipPosition = 'Top' | 'Bottom' | 'Left' | 'Right';
const opposite: Record<TooltipPosition, TooltipPosition> = { Top: 'Bottom', Bottom: 'Top', Left: 'Right', Right: 'Left' };

/** `true` mientras el texto del elemento no cabe en su ancho (se ve cortado con puntos suspensivos). */
function useTruncated(ref: React.RefObject<HTMLElement | null>, text: string | undefined) {
  const [truncated, setTruncated] = useState(false);
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const measure = () => setTruncated(el.scrollWidth > el.clientWidth);
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    void document.fonts?.ready.then(measure);
    return () => observer.disconnect();
  }, [ref, text]);
  return truncated;
}

/**
 * `Tooltip` de Figma: repite completo un texto que se ve cortado. Sale con el puntero, con el foco o al tocar,
 * y se cierra con `Escape` sin mover el foco (WCAG 1.4.13). Va con `aria-hidden`: el texto completo ya lo lee
 * el lector de pantalla en el propio elemento, así que no debe llevar información nueva.
 */
export function Tooltip({ text, position = 'Top', enabled = true, children }: {
  /** Propiedad `Text` de Figma */
  text: string;
  /** Propiedad `Position` de Figma: lado preferido. Si ahí no cabe en la ventana, pasa a otro */
  position?: TooltipPosition;
  /** `false`: no se muestra (por ejemplo, si el texto cabe) */
  enabled?: boolean;
  /** El elemento del que sale */
  children: ReactNode;
}) {
  const root = useRef<HTMLDivElement>(null);
  const bubble = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [touched, setTouched] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const [side, setSide] = useState(position);
  const visible = enabled && !dismissed && (hovered || focused || touched);

  useEffect(() => {
    if (!visible) return;
    // En captura: cierra el tooltip antes que nadie y evita que ese mismo Escape cierre un `<dialog>`.
    const onKey = (e: globalThis.KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      e.preventDefault();
      setDismissed(true);
    };
    const onPointer = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) setTouched(false);
    };
    document.addEventListener('keydown', onKey, true);
    document.addEventListener('pointerdown', onPointer, true);
    return () => {
      document.removeEventListener('keydown', onKey, true);
      document.removeEventListener('pointerdown', onPointer, true);
    };
  }, [visible]);

  useLayoutEffect(() => {
    const el = bubble.current;
    if (!visible || !el) return;
    // Se prueba cada lado sobre el propio elemento, antes de pintar, y se queda en el primero que cabe.
    const order = [...new Set<TooltipPosition>([position, opposite[position], 'Top', 'Bottom'])];
    const fits = order.find((candidate) => {
      el.dataset.position = candidate;
      const r = el.getBoundingClientRect();
      return r.top >= 0 && r.left >= 0 && r.bottom <= window.innerHeight && r.right <= document.documentElement.clientWidth;
    }) ?? position;
    el.dataset.position = fits;
    setSide(fits);
  }, [visible, position, text]);

  return (
    <div ref={root} className="ds-tooltip-anchor"
      onPointerEnter={(e) => { if (e.pointerType !== 'touch') { setDismissed(false); setHovered(true); } }}
      onPointerLeave={(e) => { if (e.pointerType !== 'touch') setHovered(false); }}
      onPointerDown={(e) => { if (e.pointerType === 'touch') { setDismissed(false); setTouched(true); } }}
      onFocus={() => { if (!focused) { setDismissed(false); setFocused(true); } }}
      onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget as Node | null)) { setFocused(false); setTouched(false); } }}>
      {children}
      {visible && (
        <div ref={bubble} className="ds-tooltip" data-position={side} aria-hidden="true" onClick={(e) => e.stopPropagation()} onMouseDown={(e) => e.preventDefault()}>
          <span className={cx('ds-tooltip__container', p14)}>{text}</span>
          <span className="ds-tooltip__arrow" />
        </div>
      )}
    </div>
  );
}

type SelectProps = {
  label: string;
  options: Option[];
  /** Valor controlado; sin él, el Select guarda su propio valor */
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  helperText?: string;
  errorText?: string;
  required?: boolean;
  disabled?: boolean;
  readOnly?: boolean;
  /** Nombre del campo al enviar un formulario */
  name?: string;
  id?: string;
  /** Lado preferido del `Tooltip` que muestra completo un valor cortado */
  tooltipPosition?: TooltipPosition;
  /** Solo para documentación: abre la lista al montar (variantes `Open=True` de Figma) */
  defaultOpen?: boolean;
} & Forced;

/**
 * `Select` de Figma: combobox de solo selección (patrón APG «Select-Only Combobox»).
 * El foco del DOM se queda en el campo; la opción activa se comunica con `aria-activedescendant`.
 */
export function Select({ label, options, value, defaultValue, onChange, helperText, errorText, required, disabled, readOnly, name, id, tooltipPosition, defaultOpen, 'data-state': dataState }: SelectProps) {
  const auto = useId();
  const base = id ?? auto;
  const [own, setOwn] = useState(defaultValue);
  const current = value ?? own;
  const selectedIndex = options.findIndex((o) => o.value === current);
  const firstEnabled = options.findIndex((o) => !o.disabled);
  const [open, setOpen] = useState(!!defaultOpen && !disabled && !readOnly);
  const [active, setActive] = useState(selectedIndex >= 0 ? selectedIndex : firstEnabled);
  const typed = useRef({ text: '', time: 0 });
  const control = useRef<HTMLDivElement>(null);
  const selectedLabel = options[selectedIndex]?.label;
  const truncated = useTruncated(control, selectedLabel);
  const enabled = options.map((o, i) => (o.disabled ? -1 : i)).filter((i) => i >= 0);
  const locked = disabled || readOnly;

  useEffect(() => {
    if (open) document.getElementById(`${base}-option-${active}`)?.scrollIntoView?.({ block: 'nearest' });
  }, [open, active, base]);

  const show = (to = selectedIndex >= 0 ? selectedIndex : firstEnabled) => { setActive(to); setOpen(true); };
  const choose = (index: number) => {
    const o = options[index];
    if (!o || o.disabled) return;
    setOwn(o.value);
    if (o.value !== current) onChange?.(o.value);
  };
  /** Pasos dentro de las opciones habilitadas, sin dar la vuelta (APG). */
  const move = (from: number, step: number) => {
    const at = enabled.indexOf(from);
    return enabled[Math.min(enabled.length - 1, Math.max(0, (at < 0 ? 0 : at) + step))];
  };
  /** Escribir letras lleva a la primera opción que empieza así; repetir una letra recorre las que empiezan por ella. */
  const match = (key: string) => {
    const now = Date.now();
    const text = now - typed.current.time > 500 ? key : typed.current.text + key;
    typed.current = { text, time: now };
    const same = [...text].every((c) => c === text[0]);
    const search = same ? text[0] : text;
    const order = [...enabled.filter((i) => i > active), ...enabled.filter((i) => i <= active)];
    const list = same && open ? order : enabled;
    return list.find((i) => options[i].label.toLowerCase().startsWith(search.toLowerCase()));
  };

  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    if (locked) return;
    const { key, altKey } = e;
    if (key.length === 1 && key !== ' ' && !altKey && !e.ctrlKey && !e.metaKey) {
      const to = match(key);
      if (to !== undefined) show(to);
      else if (!open) show();
      e.preventDefault();
      return;
    }
    if (!open) {
      const opens: Record<string, () => void> = {
        ArrowDown: () => show(), Enter: () => show(), ' ': () => show(),
        ArrowUp: () => show(enabled[0]), Home: () => show(enabled[0]), End: () => show(enabled[enabled.length - 1]),
      };
      if (opens[key]) { e.preventDefault(); opens[key](); }
      return;
    }
    const close = (commit: boolean) => { if (commit) choose(active); setOpen(false); };
    switch (key) {
      case 'Enter': case ' ': e.preventDefault(); close(true); break;
      // Tab elige la opción activa (APG), sin preventDefault para que el foco salga. Es la única salida que elige.
      case 'Tab': if (!altKey && !e.ctrlKey && !e.metaKey) close(true); break;
      case 'Escape': e.preventDefault(); close(false); break;
      case 'ArrowDown': e.preventDefault(); setActive(move(active, 1)); break;
      case 'ArrowUp': e.preventDefault(); if (altKey) close(true); else setActive(move(active, -1)); break;
      case 'Home': e.preventDefault(); setActive(enabled[0]); break;
      case 'End': e.preventDefault(); setActive(enabled[enabled.length - 1]); break;
      case 'PageDown': e.preventDefault(); setActive(move(active, 10)); break;
      case 'PageUp': e.preventDefault(); setActive(move(active, -10)); break;
    }
  };

  const describedBy = cx(helperText && `${base}-help`, errorText && `${base}-error`) || undefined;
  return (
    <div className="ds ds-field ds-select">
      <div className="ds-select__anchor">
        <Tooltip text={selectedLabel ?? ''} position={tooltipPosition} enabled={truncated && !open}>
        <div className="ds-field__box" data-state={dataState} onMouseDown={(e) => {
          // La flecha y el borde no son enfocables: sin esto, pulsarlos le quita el foco al campo antes del clic.
          if (!(e.target as Element).closest('[role="combobox"]')) e.preventDefault();
        }} onClick={() => {
          if (disabled) return;
          document.getElementById(base)?.focus();
          if (!readOnly) { if (open) setOpen(false); else show(); }
        }}>
          <div ref={control} role="combobox" id={base} tabIndex={disabled ? -1 : 0} className={cx('ds-select__control', p16)}
            aria-labelledby={`${base}-label`} aria-controls={`${base}-listbox`} aria-expanded={open}
            aria-activedescendant={open && active >= 0 ? `${base}-option-${active}` : undefined}
            aria-describedby={describedBy} aria-invalid={errorText ? true : undefined} aria-required={required || undefined}
            aria-disabled={disabled || undefined} aria-readonly={readOnly || undefined} data-filled={selectedIndex >= 0 || undefined}
            onKeyDown={onKey} onBlur={(e) => {
              // Clic fuera: cierra sin elegir. Si solo perdió el foco la ventana, el campo sigue activo y la lista se queda.
              if (document.activeElement !== e.currentTarget) setOpen(false);
            }}>
            {selectedLabel ?? ''}
          </div>
          <span id={`${base}-label`} className={cx('ds-field__label', p16)}>
            {label}
            {required && <span className="ds-field__required" aria-hidden="true">*</span>}
          </span>
          <Icon name={open ? 'Arrow Up' : 'Arrow down'} />
        </div>
        </Tooltip>
        <ul role="listbox" id={`${base}-listbox`} aria-labelledby={`${base}-label`} className="ds-select__list" hidden={!open} onMouseDown={(e) => e.preventDefault()}>
          {options.map((o, index) => (
            <li key={o.value} id={`${base}-option-${index}`} role="option" aria-selected={index === (open ? active : selectedIndex)} data-selected={index === selectedIndex || undefined} aria-disabled={o.disabled || undefined}
              data-active={open && index === active ? true : undefined} className={cx('ds-option', p16)}
              onClick={() => { if (!o.disabled) { choose(index); setOpen(false); } }}>
              {index === selectedIndex && <Icon name="Check" />}
              {o.label}
            </li>
          ))}
        </ul>
      </div>
      {name && <input type="hidden" name={name} value={current ?? ''} />}
      {helperText && <p id={`${base}-help`} className={cx('ds-field__message', p14)}>{helperText}</p>}
      {/* La región existe antes que el mensaje: así el lector anuncia un error que aparece después de cargar. */}
      <div role="alert">
        {errorText && <p id={`${base}-error`} className={cx('ds-field__message ds-field__message--error', p14)}><Icon name="Warning" />{errorText}</p>}
      </div>
    </div>
  );
}

/** `Checkbox + text` de Figma; con `hideLabel`, el `Checkbox` solo (la etiqueta pasa a ser su nombre accesible). */
export function Checkbox({ label, hideLabel, indeterminate, ...rest }: InputHTMLAttributes<HTMLInputElement> & { label: string; hideLabel?: boolean; /** `Selection=Indeterminate`: «mixta», cuando la casilla resume opciones y solo algunas están marcadas. La persona la marca o desmarca como cualquier otra. */ indeterminate?: boolean }) {
  const ref = useRef<HTMLInputElement>(null);
  useEffect(() => { if (ref.current) ref.current.indeterminate = !!indeterminate; });
  return (
    <label className={cx('ds ds-checkbox', textClass('Paragraphs/P - 20'))}>
      <span className="ds-checkbox__box">
        <input ref={ref} type="checkbox" aria-label={hideLabel ? label : undefined} {...rest} />
        <span className="ds-checkbox__blank"><Icon name="Checkbox blank" /></span>
        <span className="ds-checkbox__fill"><Icon name="Checkbox fill" /></span>
        <span className="ds-checkbox__mixed"><Icon name="indeterminate_check_box" /></span>
        <span className="ds-checkbox__mixed-fill"><Icon name="indeterminate_check_box_fill" /></span>
      </span>
      {!hideLabel && label}
    </label>
  );
}

/**
 * Al abrir, el foco va al botón principal. Si la acción es destructiva (`destructive`),
 * va a la menos destructiva: el botón `ghost` («Cancelar»).
 */
export function Modal({ open, status, title, description, primaryLabel, ghostLabel, destructive, onPrimary, onClose, children }: { open: boolean; /** Icono de estado sobre el título (`Type=No` es error, `Type=Yes` es éxito) */ status?: 'error' | 'success'; title: string; description: ReactNode; primaryLabel?: string; ghostLabel?: string; /** La acción principal borra o deshace algo: el foco inicial va al botón `ghost` */ destructive?: boolean; onPrimary?: () => void; onClose?: () => void; children?: ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null);
  const id = useId();
  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      dialog.showModal();
      dialog.querySelector<HTMLElement>('[data-autofocus]')?.focus();
    }
    if (!open && dialog.open) dialog.close();
  }, [open]);
  return (
    <dialog ref={ref} className="ds ds-modal" aria-labelledby={`${id}-t`} aria-describedby={`${id}-d`} onClose={(e) => { if (e.target === e.currentTarget) onClose?.(); }}>
      <div className="ds-modal__close"><IconButton label="Cerrar" icon="Close" onClick={onClose} /></div>
      <div className="ds-modal__text">
        <div className="ds-modal__heading">
          {status && <span className={`ds-modal__status ds-modal__status--${status}`}><Icon name={status === 'error' ? 'cancel' : 'check_circle'} /></span>}
          <h2 id={`${id}-t`} className={cx('ds-modal__title', h20)}>{title}</h2>
        </div>
        <div id={`${id}-d`} className={cx('ds-modal__body', p16)}>{description}</div>
      </div>
      {children && <div className="ds-modal__fields">{children}</div>}
      <div className="ds-modal__actions">
        {ghostLabel && <Button variant="ghost" data-autofocus={destructive || undefined} onClick={onClose}>{ghostLabel}</Button>}
        {primaryLabel && <Button data-autofocus={!destructive || undefined} onClick={onPrimary}>{primaryLabel}</Button>}
      </div>
    </dialog>
  );
}

export function Card({ text, icon = 'Medico', href, ...rest }: Anchor & { text: string; icon?: string }) {
  return (
    <a className={cx('ds ds-card', p16b)} href={href} {...rest}>
      <Icon name={`Sura-${icon}`} />
      {text}
    </a>
  );
}

export function CardAgenda({ hora, acceso, profesional, sede, onSchedule }: { hora: string; acceso: string; profesional: string; sede: string; onSchedule?: () => void }) {
  const id = useId();
  return (
    <article className="ds ds-agenda">
      <div className="ds-agenda__main">
        <div id={`${id}-hora`} className={cx('ds-agenda__time', h20)}><Icon name="Clock" />{hora}</div>
        <div className="ds-agenda__info">
          {/* El nombre del encabezado incluye la hora: es lo que distingue una tarjeta de otra. */}
          <h3 id={`${id}-acceso`} aria-labelledby={`${id}-hora ${id}-acceso`} className={h20}>{acceso}</h3>
          <p className={p16}><span className={p16b}>Profesional:</span> {profesional}</p>
          <p className={p16}><span className={p16b}>Sede:</span> {sede}</p>
        </div>
      </div>
      <button type="button" aria-haspopup="dialog" className={cx('ds ds-link ds-link--action', p16b)} aria-label={`Agendar cita a las ${hora} con ${profesional}`} onClick={onSchedule}><Icon name="Calendar" />Agendar cita</button>
    </article>
  );
}

export function ArrowButton({ direction, label, ...rest }: Native & { direction: 'Left' | 'Right'; label: string }) {
  return (
    <button type="button" aria-label={label} className="ds ds-arrow" {...rest}>
      <Icon name={direction === 'Left' ? 'Arrow left' : 'Arrow right'} />
    </button>
  );
}

export function CalendarDay({ day, label, selected, today, ...rest }: Native & { day: number; label: string; selected?: boolean; today?: boolean }) {
  const id = useId();
  /* Elegir una fecha no es activar y desactivar un botón, así que no usa `aria-pressed`. La celda lleva
     `aria-selected`; como el foco está en el botón, la elección va además en su descripción. */
  return (
    <>
      <button type="button" aria-label={label} data-selected={selected || undefined} aria-describedby={selected ? id : undefined} aria-current={today ? 'date' : undefined} className={cx('ds ds-day', p16)} {...rest}>
        {day}
      </button>
      {selected && <span id={id} hidden>Fecha elegida</span>}
    </>
  );
}

export type Slot = { hora: string; acceso: string; profesional: string; sede: string };
export type Day = { id: string; label: string; slots: Slot[] };

/**
 * Navegación de días + lista de agenda (patrón ARIA Tabs con activación manual).
 * Las flechas del teclado solo mueven el foco; `Enter`, `Espacio` o clic seleccionan la fecha.
 * Las flechas dan la vuelta; `↓` baja de la fecha seleccionada a los horarios y `↑` `↓` recorren las tarjetas.
 * Sin horarios para la fecha, el listado lo dice y ofrece «Ver citas disponibles».
 * Los días sin horarios quedan visibles pero deshabilitados.
 * Cada bloque muestra los días que caben enteros en el contenedor, hasta `pageSize`, todos del mismo ancho.
 */
export function AppointmentCalendar({ days, initialDayId, pageSize = 7, status = 'ready', onSelectDay, onRetry, onSchedule, onShowAvailable }: {
  days: Day[];
  /** Fecha elegida de entrada (por ejemplo, desde el filtro); sin ella, la primera con horarios */
  initialDayId?: string;
  /** Máximo de días visibles en cada bloque; si el contenedor es estrecho se muestran menos */
  pageSize?: number;
  /** Estado de la consulta de horarios de la fecha seleccionada */
  status?: 'ready' | 'loading' | 'error';
  onSelectDay?: (day: Day) => void;
  onRetry?: () => void;
  /** Recibe el horario elegido y el día al que pertenece */
  onSchedule?: (slot: Slot, day: Day) => void;
  /** «Ver citas disponibles» cuando ninguno de los días tiene horarios: consultar otras fechas */
  onShowAvailable?: () => void;
}) {
  const base = useId();
  const tablist = useRef<HTMLDivElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const firstEnabled = days.findIndex((d) => d.slots.length > 0);
  const [initial] = useState(() => {
    const asked = days.findIndex((d) => d.id === initialDayId);
    return asked < 0 ? firstEnabled : asked;
  });
  const [selected, setSelected] = useState(initial);
  const [focused, setFocused] = useState(initial);
  const [page, setPage] = useState(() => Math.max(0, Math.floor(initial / pageSize)));
  /* Qué se anuncia: nada al cargar; después, lo último que cambió (la consulta o el rango de días). */
  const [notice, setNotice] = useState<'query' | 'range' | null>(null);
  const [lastStatus, setLastStatus] = useState(status);
  if (status !== lastStatus) {
    setLastStatus(status);
    setNotice('query');
  }
  const [fit, setFit] = useState(pageSize);
  const perPage = Math.max(1, Math.min(pageSize, fit));
  const current = useRef({ page, perPage, focused, selected, pageSize });
  useLayoutEffect(() => { current.current = { page, perPage, focused, selected, pageSize }; });

  /* Cuántos días caben: el ancho de la fila entre el del día más ancho. Se recalcula si cambia el contenedor o la fuente. */
  useLayoutEffect(() => {
    const row = tablist.current;
    if (!row) return;
    const measure = () => {
      if (!row.clientWidth) return;
      const widest = Math.max(1, ...(Array.from(row.children) as HTMLElement[]).map((tab) => {
        const { hidden } = tab;
        tab.hidden = false;
        tab.style.flex = 'none';
        const width = tab.getBoundingClientRect().width;
        tab.style.flex = '';
        tab.hidden = hidden;
        return width;
      }));
      const now = current.current;
      const next = Math.max(1, Math.min(now.pageSize, Math.floor(row.clientWidth / Math.ceil(widest))));
      if (next === now.perPage) return;
      /* El bloque nuevo es el que contiene el día con foco o, si no, la fecha seleccionada o el primer día que se veía. */
      const onPage = (index: number) => Math.floor(index / now.perPage) === now.page;
      const anchor = row.contains(document.activeElement) ? now.focused : onPage(now.selected) ? now.selected : now.page * now.perPage;
      setFit(next);
      setPage(Math.max(0, Math.floor(anchor / next)));
    };
    measure();
    const observer = new ResizeObserver(() => requestAnimationFrame(measure));
    observer.observe(row);
    document.fonts.addEventListener('loadingdone', measure);
    return () => {
      observer.disconnect();
      document.fonts.removeEventListener('loadingdone', measure);
    };
  }, [days, pageSize]);

  const day = days[selected];
  const lastPage = Math.max(0, Math.ceil(days.length / perPage) - 1);
  const pageOf = (index: number) => Math.floor(index / perPage);
  const enabled = days.map((_, i) => i).filter((i) => days[i].slots.length > 0);
  const visible = enabled.filter((i) => pageOf(i) === page);
  /* Única pestaña alcanzable con Tab: la enfocada, la seleccionada o la primera habilitada del bloque. */
  const tabbable = [focused, selected].find((i) => visible.includes(i)) ?? visible[0] ?? page * perPage;

  const focusTab = (index: number) => (tablist.current?.children[index] as HTMLElement | undefined)?.focus();

  const scheduleButtons = () => Array.from(panel.current?.querySelectorAll<HTMLElement>('.ds-agenda button') ?? []);

  const select = (index: number) => {
    if (days[index].slots.length === 0) return;
    setSelected(index);
    setFocused(index);
    setNotice('query');
    onSelectDay?.(days[index]);
  };

  const onKey = (e: KeyboardEvent<HTMLButtonElement>, index: number) => {
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    /* Flecha abajo entra a los horarios solo desde la fecha seleccionada, que es de quien son; si no, la página se desplaza. */
    if (e.key === 'ArrowDown') {
      if (index !== selected) return;
      const [first] = scheduleButtons();
      if (!first) return;
      e.preventDefault();
      first.focus();
      return;
    }
    const to = {
      ArrowRight: enabled.find((i) => i > index) ?? enabled[0],
      ArrowLeft: [...enabled].reverse().find((i) => i < index) ?? enabled[enabled.length - 1],
      Home: enabled[0],
      End: enabled[enabled.length - 1],
    }[e.key];
    if (!['ArrowRight', 'ArrowLeft', 'Home', 'End'].includes(e.key)) return;
    e.preventDefault();
    if (to === undefined) return;
    /* Si el día está fuera del rango visible, primero se desplaza el bloque y luego se enfoca. */
    flushSync(() => { setPage(pageOf(to)); setFocused(to); });
    focusTab(to);
  };

  /* Entre tarjetas: flechas, Inicio y Fin. Desde la primera, flecha arriba vuelve a la fecha seleccionada. */
  const onPanelKey = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
    const buttons = scheduleButtons();
    const at = buttons.indexOf(e.target as HTMLElement);
    if (at < 0 || !['ArrowUp', 'ArrowDown', 'Home', 'End'].includes(e.key)) return;
    e.preventDefault();
    if (e.key === 'ArrowUp' && at === 0) {
      flushSync(() => { setPage(pageOf(selected)); setFocused(selected); });
      focusTab(selected);
      return;
    }
    const to = { ArrowUp: at - 1, ArrowDown: Math.min(at + 1, buttons.length - 1), Home: 0, End: buttons.length - 1 }[e.key as 'ArrowUp' | 'ArrowDown' | 'Home' | 'End'];
    buttons[to].focus();
  };

  const move = (step: -1 | 1) => {
    const next = page + step;
    flushSync(() => { setPage(next); setNotice('range'); });
    /* El botón queda deshabilitado en el límite: se lleva el foco a un día para no perderlo. */
    if (next === 0 || next === lastPage) {
      tablist.current?.querySelector<HTMLElement>('[tabindex="0"]')?.focus();
    }
  };

  const nameOf = (d?: Day) => d?.label.replace(/\s+/g, ' ').trim().toLowerCase();
  const dayName = nameOf(day);
  const empty = !day || day.slots.length === 0;
  const emptyMessage = `Lo sentimos, no hay citas disponibles ${day ? `para el ${dayName}` : 'en estas fechas'}.`;
  const forDay = day ? ` del ${dayName}` : '';
  const onPage = days.slice(page * perPage, (page + 1) * perPage);
  const announcement = notice === null ? '' : notice === 'range'
    ? onPage.length === 1 ? `Día visible: ${nameOf(onPage[0])}` : `Días visibles: del ${nameOf(onPage[0])} al ${nameOf(onPage[onPage.length - 1])}`
    : {
      ready: empty ? emptyMessage : `Se actualizaron los horarios disponibles para el ${dayName}`,
      loading: `Actualizando los horarios${forDay}`,
      error: `No fue posible consultar los horarios${forDay}`,
    }[status];

  /* Los botones de estos avisos desaparecen al usarlos: antes, el foco pasa al listado. */
  const retry = () => {
    panel.current?.focus();
    onRetry?.();
  };
  const showAvailable = () => {
    panel.current?.focus();
    if (firstEnabled < 0) { onShowAvailable?.(); return; }
    setPage(pageOf(firstEnabled));
    select(firstEnabled);
  };

  return (
    <div className="ds ds-appointments">
      <div className="ds-appointments__nav">
        <ArrowButton direction="Left" label="Ver días anteriores" disabled={page === 0} onClick={() => move(-1)} />
        <div ref={tablist} role="tablist" aria-label="Días de atención" className="ds-tablist ds-appointments__days" style={{ '--_columnas': perPage } as React.CSSProperties}
          onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setFocused(selected); }}>
          {days.map((d, index) => (
            <button key={d.id} type="button" role="tab" id={`${base}-${d.id}`} aria-controls={`${base}-panel`}
              aria-selected={index === selected} aria-disabled={d.slots.length === 0 || undefined} aria-posinset={index + 1} aria-setsize={days.length} tabIndex={index === tabbable ? 0 : -1}
              hidden={pageOf(index) !== page} className={cx('ds ds-tab ds-tab--subtab', h20)}
              onClick={() => select(index)} onKeyDown={(e) => onKey(e, index)}>
              {d.label}
            </button>
          ))}
        </div>
        <ArrowButton direction="Right" label="Ver días siguientes" disabled={page === lastPage} onClick={() => move(1)} />
      </div>

      <div ref={panel} onKeyDown={onPanelKey} role="tabpanel" tabIndex={0} id={`${base}-panel`} aria-labelledby={day ? `${base}-${day.id}` : undefined} aria-label={day ? undefined : 'Horarios'} aria-busy={status === 'loading' || undefined} className="ds ds-appointments__panel">
        {status === 'loading' && <p className={cx('ds-appointments__message', p16)}>Actualizando horarios…</p>}
        {status === 'error' && (
          <div className="ds-appointments__error">
            <p className={cx('ds-appointments__message', p16)}><Icon name="Warning" />No fue posible consultar los horarios.</p>
            <Button variant="outline" onClick={retry}>Intentar nuevamente</Button>
          </div>
        )}
        {status === 'ready' && empty && (
          <div className="ds-appointments__empty">
            <Icon name="Calendar" />
            <p className={h20}>{emptyMessage}</p>
            {(firstEnabled >= 0 || onShowAvailable) && <Button onClick={showAvailable}>Ver citas disponibles</Button>}
          </div>
        )}
        {status === 'ready' && day && !empty && (
          <>
            <h2 className={cx('ds-appointments__count', textClass('Headings/H - 18'))}>Horarios del {dayName}: <span>{day.slots.length}</span></h2>
            {day.slots.map((s) => <CardAgenda key={`${s.hora}-${s.profesional}`} {...s} onSchedule={() => onSchedule?.(s, day)} />)}
          </>
        )}
      </div>

      <p role="status" aria-live="polite" aria-atomic="true" className="ds-sr-only">{announcement}</p>
    </div>
  );
}

const addDays = (d: Date, n: number) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
/** Mismo día en otro mes; si no existe (31 en un mes de 30), usa el último. */
const addMonths = (d: Date, n: number) => new Date(d.getFullYear(), d.getMonth() + n, Math.min(d.getDate(), new Date(d.getFullYear(), d.getMonth() + n + 1, 0).getDate()));
const monthStart = (d: Date) => new Date(d.getFullYear(), d.getMonth(), 1);
const dateKey = (d: Date) => `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`;
const longDate = (d: Date) => d.toLocaleDateString('es-CO', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
const monthName = (d: Date) => {
  const name = d.toLocaleDateString('es-CO', { month: 'long' });
  return `${name[0].toUpperCase()}${name.slice(1)} ${d.getFullYear()}`;
};
const WEEKDAYS = [['D', 'Domingo'], ['L', 'Lunes'], ['M', 'Martes'], ['X', 'Miércoles'], ['J', 'Jueves'], ['V', 'Viernes'], ['S', 'Sábado']];

export type CalendarProps = {
  /** Fecha seleccionada */
  value?: Date;
  /** Fecha de hoy */
  today?: Date;
  /** Primera fecha que se puede elegir */
  min?: Date;
  /** Fechas sin atención */
  isDisabled?: (date: Date) => boolean;
  onSelect?: (date: Date) => void;
};

/** Calendario mensual (`Calendario selector` en Figma). Patrón de cuadrícula de WAI-ARIA. */
export function Calendar({ value, today = new Date(), min, isDisabled, onSelect }: CalendarProps) {
  const base = useId();
  const root = useRef<HTMLDivElement>(null);
  const [focused, setFocused] = useState(() => value ?? (min && today < min ? min : today));
  const [months, setMonths] = useState(false);
  const view = monthStart(focused);
  const unavailable = (d: Date) => (!!min && dateKey(d) !== dateKey(min) && d < min) || !!isDisabled?.(d);
  const clamp = (d: Date) => (min && d < min ? min : d);
  const isFirstMonth = !!min && view <= monthStart(min);

  const days = Array.from({ length: new Date(view.getFullYear(), view.getMonth() + 1, 0).getDate() }, (_, i) => addDays(view, i));
  const cells: (Date | null)[] = [...Array<null>(view.getDay()).fill(null), ...days];
  const weeks = Array.from({ length: Math.ceil(cells.length / 7) }, (_, w) => Array.from({ length: 7 }, (_, d) => cells[w * 7 + d] ?? null));

  const find = (selector: string) => root.current?.querySelector<HTMLElement>(selector)?.focus();

  const onKey = (e: KeyboardEvent<HTMLTableElement>) => {
    const to = {
      ArrowLeft: addDays(focused, -1),
      ArrowRight: addDays(focused, 1),
      ArrowUp: addDays(focused, -7),
      ArrowDown: addDays(focused, 7),
      Home: addDays(focused, -focused.getDay()),
      End: addDays(focused, 6 - focused.getDay()),
      PageUp: addMonths(focused, e.shiftKey ? -12 : -1),
      PageDown: addMonths(focused, e.shiftKey ? 12 : 1),
    }[e.key];
    if (!to) return;
    e.preventDefault();
    const next = clamp(to);
    flushSync(() => setFocused(next));
    find(`[data-date="${dateKey(next)}"]`);
  };

  const showMonths = (open: boolean) => {
    flushSync(() => setMonths(open));
    find(open ? '[role="option"][tabindex="0"]' : '.ds-calendar__month');
  };

  const first = monthStart(min ?? new Date(view.getFullYear(), 0, 1));
  const options = Array.from({ length: 12 }, (_, i) => addMonths(first, i)).map((m) => ({ value: dateKey(m), label: monthName(m), date: m }));

  return (
    <div ref={root} className="ds ds-calendar">
      <div className="ds-calendar__header">
        <button type="button" className={cx('ds ds-button-link ds-calendar__month', p16)} aria-expanded={months} onClick={() => showMonths(!months)}>
          <span id={`${base}-title`} aria-live="polite">{monthName(view)}</span>
          <Icon name={months ? 'Drop up' : 'Drop down'} />
        </button>
        <div className="ds-calendar__arrows">
          <ArrowButton direction="Left" label="Mes anterior" disabled={isFirstMonth} onClick={() => {
            // Con la lista de meses abierta no hay cuadrícula a la que devolver el foco: la flecha la cierra.
            flushSync(() => { setMonths(false); setFocused(clamp(addMonths(focused, -1))); });
            if (min && monthStart(clamp(addMonths(focused, -1))) <= monthStart(min)) find('[tabindex="0"][data-date]');
          }} />
          <ArrowButton direction="Right" label="Mes siguiente" onClick={() => { setMonths(false); setFocused(addMonths(focused, 1)); }} />
        </div>
      </div>

      {months ? (
        <div onKeyDown={(e) => { if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); showMonths(false); } }}>
          <ListBox label="Mes" options={options} defaultValue={dateKey(view)} onChange={(key) => {
            const month = options.find((o) => o.value === key)!.date;
            setFocused(clamp(month));
            showMonths(false);
          }} />
        </div>
      ) : (
        <table role="grid" aria-labelledby={`${base}-title`} className={cx('ds-calendar__grid', p16)} onKeyDown={onKey}>
          <thead>
            <tr>
              {WEEKDAYS.map(([short, long], i) => {
                // Habla del día de la semana: que sus fechas de este mes ya hayan pasado no lo cierra.
                const closed = days.filter((d) => d.getDay() === i).every((d) => !!isDisabled?.(d));
                // El tachado no se oye: el nombre de la columna también lo dice.
                const name = closed ? `${long}, sin atención` : long;
                return (
                  <th key={long} scope="col" abbr={name} data-selected={value && monthStart(value).getTime() === view.getTime() && value.getDay() === i ? true : undefined}
                    data-unavailable={closed || undefined}>
                    <span aria-hidden="true">{short}</span>
                    <span className="ds-sr-only">{name}</span>
                  </th>
                );
              })}
            </tr>
          </thead>
          <tbody>
            {weeks.map((week, w) => (
              <tr key={w}>
                {week.map((date, d) => date ? (
                  <td key={d} role="gridcell" aria-selected={!!value && dateKey(value) === dateKey(date)}>
                    <CalendarDay day={date.getDate()} label={longDate(date)} data-date={dateKey(date)}
                      selected={!!value && dateKey(value) === dateKey(date)} today={dateKey(today) === dateKey(date)}
                      aria-disabled={unavailable(date) || undefined} tabIndex={dateKey(focused) === dateKey(date) ? 0 : -1}
                      onFocus={() => setFocused(date)} onClick={() => !unavailable(date) && onSelect?.(date)} />
                  </td>
                ) : <td key={d} />)}
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

const formatDate = (d: Date) => `${String(d.getDate()).padStart(2, '0')}/${String(d.getMonth() + 1).padStart(2, '0')}/${d.getFullYear()}`;
function parseDate(text: string) {
  const m = /^(\d{1,2})\/(\d{1,2})\/(\d{4})$/.exec(text.trim());
  if (!m) return undefined;
  const date = new Date(Number(m[3]), Number(m[2]) - 1, Number(m[1]));
  return date.getDate() === Number(m[1]) && date.getMonth() === Number(m[2]) - 1 ? date : undefined;
}

/** Campo de texto con calendario: la fecha se escribe (día/mes/año) o se elige en `Calendar`, que se despliega debajo del campo. */
export function DateField({ label, helperText = 'Día, mes y año con barras. Por ejemplo, 14/03/2027', defaultValue, required, disabled, today, min, isDisabled, onChange }: Omit<CalendarProps, 'value' | 'onSelect'> & {
  label: string;
  helperText?: string;
  defaultValue?: Date;
  required?: boolean;
  disabled?: boolean;
  onChange?: (date: Date | undefined) => void;
}) {
  const root = useRef<HTMLDivElement>(null);
  const popup = useRef<HTMLDialogElement>(null);
  const popupId = useId();
  const [text, setText] = useState(defaultValue ? formatDate(defaultValue) : '');
  const [error, setError] = useState<string>();
  const [open, setOpen] = useState(false);
  const [above, setAbove] = useState(false);
  const value = parseDate(text);

  const validate = () => {
    // El campo vacío se valida al salir de todo el selector, no al pasar al botón del calendario.
    if (!text.trim()) return;
    if (!value) return setError('Escribe la fecha como día/mes/año. Por ejemplo, 14/03/2027');
    if (min && value < min && dateKey(value) !== dateKey(min)) {
      const now = today ?? new Date();
      const past = value < new Date(now.getFullYear(), now.getMonth(), now.getDate());
      return setError(`${past ? 'Esa fecha ya pasó. ' : ''}Elige una fecha desde el ${formatDate(min)}`);
    }
    setError(isDisabled?.(value) ? 'Ese día no hay atención. Elige otro día' : undefined);
  };
  const opener = () => root.current?.querySelector<HTMLElement>('[aria-haspopup="dialog"]');
  /** El calendario y su botón: salir de ellos cierra el desplegable. */
  const belongs = (node: Node) => !!popup.current?.contains(node) || !!opener()?.contains(node);
  const show = () => {
    flushSync(() => { setAbove(false); setOpen(true); });
    // Se abre hacia arriba solo si abajo no cabe y arriba sí.
    const height = popup.current?.getBoundingClientRect();
    const field = root.current?.getBoundingClientRect();
    if (height && field && height.bottom > window.innerHeight && field.top >= height.height) flushSync(() => setAbove(true));
    popup.current?.querySelector<HTMLElement>('[data-date][tabindex="0"]')?.focus();
  };
  const close = () => {
    setOpen(false);
    opener()?.focus();
  };

  useEffect(() => {
    if (!open) return;
    const outside = (e: PointerEvent) => { if (!belongs(e.target as Node)) setOpen(false); };
    document.addEventListener('pointerdown', outside);
    return () => document.removeEventListener('pointerdown', outside);
  });

  return (
    <div ref={root} className="ds-datefield"
      onKeyDown={(e) => {
        if (!open || e.key !== 'Escape') return;
        // Dentro de un modal, Escape cierra solo el calendario.
        e.preventDefault();
        e.stopPropagation();
        close();
      }}
      onBlur={(e) => {
        const next = e.relatedTarget;
        if (open && next && !belongs(next)) setOpen(false);
        const leaving = next ? !root.current?.contains(next) : !open;
        if (leaving && required && !text.trim()) setError('Escribe la fecha o elígela en el calendario');
      }}>
      <TextField label={label} helperText={helperText} errorText={error} required={required} disabled={disabled} value={text}
        onChange={(e) => { setText(e.target.value); setError(undefined); onChange?.(parseDate(e.target.value)); }} onBlur={validate}
        trailingAction={<IconButton label={value ? `Cambiar fecha, ${longDate(value)}` : 'Elegir fecha'} icon="Calendar" aria-haspopup="dialog" aria-expanded={open} aria-controls={popupId} disabled={disabled} onClick={() => (open ? close() : show())} />} />
      <dialog ref={popup} id={popupId} open={open} tabIndex={-1} className="ds ds-datepicker" data-placement={above ? 'top' : 'bottom'} aria-label="Elegir fecha">
        {open && (
          <>
            <Calendar value={value} today={today} min={min} isDisabled={isDisabled} onSelect={(date) => {
              setText(formatDate(date));
              setError(undefined);
              onChange?.(date);
              close();
            }} />
            <button type="button" className={cx('ds ds-datepicker__close', p14)} onClick={close}>Cerrar calendario</button>
          </>
        )}
      </dialog>
    </div>
  );
}
