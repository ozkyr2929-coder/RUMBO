// Rumbo · ayudas compartidas por el contenido (puro, sin pantalla).
// ---------- Números ----------
export function makeRng(seed) {
  let a = (seed >>> 0) || 0x9e3779b9;
  const next = () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  return { next, int: (lo, hi, step = 1) => lo + step * Math.floor(next() * (Math.floor((hi - lo) / step) + 1)), pick: l => l[Math.floor(next() * l.length)], chance: p => next() < p };
}
const group = (s, sep) => s.replace(/\B(?=(\d{3})+(?!\d))/g, sep);
export function num(x, lang = 'es', dec = 2) {
  const f = Math.pow(10, dec), r = Math.round(x * f) / f;
  let [i, d = ''] = Math.abs(r).toFixed(dec).split('.');
  d = d.replace(/0+$/, '');
  i = lang === 'en' ? group(i, ',') : i.length > 4 ? group(i, ' ') : i;
  return (r < 0 ? '−' : '') + i + (d ? (lang === 'en' ? '.' : ',') + d : '');
}
export const dec3 = x => (x === 0 ? 0 : Math.max(0, 2 - Math.floor(Math.log10(Math.abs(x)))));
export const es = (x, d = 2) => num(x, 'es', d), en = (x, d = 2) => num(x, 'en', d);
export const es3 = x => num(x, 'es', dec3(x)), en3 = x => num(x, 'en', dec3(x));
export const par = x => (x < 0 ? `(${es(x)})` : es(x));
export const sum = a => a.reduce((x, y) => x + y, 0);
export const P = (ask, answer, unit = '', o = {}) => ({ ask, answer, unit, ...o });
export function phi(z) { // distribución normal acumulada (Abramowitz y Stegun 7.1.26)
  const t = 1 / (1 + 0.3275911 * Math.abs(z) / Math.SQRT2);
  const y = 1 - (((((1.061405429 * t - 1.453152027) * t) + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-z * z / 2);
  return z >= 0 ? (1 + y) / 2 : (1 - y) / 2;
}

// Identificador corto y estable de un texto (para las tarjetas).
export const hash = s => { let h = 5381; for (let i = 0; i < s.length; i++) h = (h * 33 + s.charCodeAt(i)) >>> 0; return h.toString(36); };
// Redondeo a d decimales (para respuestas).
export const round = (x, d = 2) => { const f = Math.pow(10, d); return Math.round(x * f) / f; };
