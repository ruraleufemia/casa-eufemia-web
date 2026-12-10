/**
 * Colores para navegadores antiguos (tablets Android con Chrome viejo).
 * Esos navegadores no entienden hsl(220 55% 31%) ni rgb(37 211 102 / 1)
 * (con espacios), y al fallar dejaban la web sin fondos: sin el crema, sin
 * el azul y sin el verde de WhatsApp. Aquí se escriben los colores con
 * comas y con el valor ya puesto, que lo entiende cualquier navegador.
 */
const HSL_VAR = /hsl\(var\(--([\w-]+)\)(?:\s*\/\s*([\d.]+%?|var\([^)]*\)))?\)/g;
const RGB_SPACE = /rgb\((\d+)\s+(\d+)\s+(\d+)\s*\/\s*([^)]*?\)?)\)/g;
const HSL_SPACE = /hsl\(([\d.]+)\s+([\d.]+%)\s+([\d.]+%)(?:\s*\/\s*([\d.]+%?))?\)/g;

const alpha = (a) => {
  if (a === undefined) return "1";
  if (a.startsWith("var(")) {
    const m = a.match(/,\s*([\d.]+)\s*\)?$/);
    return m ? m[1] : "1";
  }
  return a.endsWith("%") ? String(parseFloat(a) / 100) : a;
};

module.exports = () => ({
  postcssPlugin: "legacy-colors",
  Once(root) {
    const vars = {};
    root.walkRules((rule) => {
      if (rule.selector.trim() !== ":root") return;
      rule.walkDecls((d) => {
        if (d.prop.startsWith("--")) vars[d.prop.slice(2)] = d.value.trim();
      });
    });
    // «inset» tampoco lo entienden: se añade top/right/bottom/left delante.
    root.walkDecls("inset", (d) => {
      const p = d.value.trim().split(/\s+/);
      const [t, r = t, b = t, l = r] = p;
      for (const [prop, val] of [["top", t], ["right", r], ["bottom", b], ["left", l]]) {
        d.cloneBefore({ prop, value: val });
      }
    });
    root.walkDecls((d) => {
      if (!/(hsl|rgb)\(/.test(d.value)) return;
      let v = d.value.replace(HSL_VAR, (all, name, a) => {
        const raw = vars[name];
        if (!raw) return all;
        const [h, s, l] = raw.split(/\s+/);
        return `hsla(${h}, ${s}, ${l}, ${alpha(a)})`;
      });
      v = v.replace(RGB_SPACE, (all, r, g, b, a) => `rgba(${r}, ${g}, ${b}, ${alpha(a.trim())})`);
      v = v.replace(HSL_SPACE, (all, h, s, l, a) => `hsla(${h}, ${s}, ${l}, ${alpha(a)})`);
      if (v !== d.value) d.value = v;
    });
  },
});
module.exports.postcss = true;
