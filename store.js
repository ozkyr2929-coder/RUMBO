// Rumbo · guardado. Todo vive en este ordenador: localStorage, una copia automática al día (las 7 últimas)
// y copias en archivo cuando él quiera.
const KEY = 'rumbo.v1', COPY = 'rumbo.copia.';

export function blank() {
  return { v: 1, plan: null, started: null, settings: { ritmo: 'normal', tema: 'auto' }, days: {}, log: [], cards: {}, errors: [],
    topics: {}, steps: {}, tasks: [], exams: [], entregas: [], dates: {}, off: {}, jokers: {}, jdays: {}, libres: [], notes: {}, checks: {}, dismissed: {},
    // segunda tanda: horario propio («Mi semana»), notas, objetivos, repasos semanales, días elegidos para pasos de entregas
    semana: null, eventos: null, horarioVac: null, notas: [], objetivos: {}, core: {}, reviews: {}, stepDates: {}, tour: 0,
    det: null }; // entrenador de Duolingo: notas, resultados y vocabulario (duolingo.js)
}

export function load(storage = globalThis.localStorage) {
  try {
    const s = JSON.parse(storage.getItem(KEY));
    if (s && s.v === 1) return { ...blank(), ...s, settings: { ...blank().settings, ...s.settings } };
  } catch { /* vacío o roto: se empieza de cero */ }
  return blank();
}

let timer = 0, lastError = null;
export function saveNow(st, storage = globalThis.localStorage) {
  clearTimeout(timer); timer = 0;
  try { storage.setItem(KEY, JSON.stringify(st)); lastError = null; return true; } catch (e) { lastError = e; return false; }
}
export function save(st) { clearTimeout(timer); timer = setTimeout(() => saveNow(st), 250); }
export const saveError = () => lastError;

export function copies(storage = globalThis.localStorage) {
  const out = [];
  for (let i = 0; i < storage.length; i++) { const k = storage.key(i); if (k && k.startsWith(COPY)) out.push(k.slice(COPY.length)); }
  return out.sort().reverse();
}
export function dailyCopy(st, day, storage = globalThis.localStorage) {
  if (storage.getItem(COPY + day)) return false;
  try { storage.setItem(COPY + day, JSON.stringify(st)); } catch { return false; }
  copies(storage).filter(k => /^\d{4}-/.test(k)).slice(7).forEach(k => storage.removeItem(COPY + k));
  return true;
}
export function readCopy(day, storage = globalThis.localStorage) {
  try { return JSON.parse(storage.getItem(COPY + day)); } catch { return null; }
}
