/**
 * Arreglo para `storybook-addon-pseudo-states`. Nuestros estilos agrupan estados en un solo
 * `:is(:hover, :focus-visible)`, y el addon lo reescribe exigiendo los dos a la vez
 * (`.pseudo-hover-all.pseudo-focus-visible-all`): marcar solo `:hover` no pintaba nada.
 * Aquí esa cadena pasa a ser «cualquiera de ellos». Solo afecta a Storybook.
 */
const encadenadas = /(?:\.pseudo-[a-z-]+-all){2,}/g;

function corregir(rules: CSSRuleList) {
  for (const rule of rules) {
    if (rule instanceof CSSStyleRule && rule.selectorText.includes('-all.pseudo-')) {
      rule.selectorText = rule.selectorText.replace(encadenadas, (cadena) => `:is(${cadena.slice(1).split('.').map((c) => `.${c}`).join(', ')})`);
    }
    if (rule instanceof CSSGroupingRule) corregir(rule.cssRules);
  }
}

function revisar() {
  for (const sheet of document.styleSheets) {
    try {
      corregir(sheet.cssRules);
    } catch {
      // Hojas de otro origen: no se pueden leer y no son nuestras.
    }
  }
}

let pendiente = 0;
const programar = () => {
  if (pendiente || !document.querySelector('[class*="pseudo-"]')) return;
  // El addon reescribe las hojas justo después de poner la clase: se espera a que termine.
  pendiente = window.setTimeout(() => {
    pendiente = 0;
    revisar();
  }, 100);
};

new MutationObserver(programar).observe(document.documentElement, { subtree: true, childList: true, attributes: true, attributeFilter: ['class'] });
