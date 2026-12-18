// Rumbo · entrenador del Duolingo English Test. Cada prueba se hace con el tiempo real del examen y se corrige al momento.
// Lo que escribes y grabas se queda en este ordenador, salvo que actives pasar tu voz a texto (lo hace el servicio de Chrome).
import { makeRng, hash } from './util.js';
import { comparar } from './herramientas.js';
import * as D from './c-det.js';

export const SK = { reading: 'Reading', listening: 'Listening', writing: 'Writing', speaking: 'Speaking' };
// min: minutos que ocupa contando la corrección. q: qué hay que hacer.
export const PRUEBAS = {
  rs: { n: 'Read and Select', s: 'reading', min: 3, q: 'Salen 18 palabras, una a una. Di si existen en inglés. Tienes 5 segundos para cada una.' },
  fb: { n: 'Fill in the Blanks', s: 'reading', min: 4, q: 'Ocho frases con una palabra a medias. Termínala. 20 segundos cada una.' },
  ct: { n: 'Read and Complete', s: 'reading', min: 5, q: 'Un párrafo con la mitad de algunas palabras borrada. Complétalas en 3 minutos.' },
  ir: { n: 'Interactive Reading', s: 'reading', min: 10, q: 'Un texto y seis preguntas: huecos, la frase que falta, dos de subrayar, la idea y el título.' },
  lt: { n: 'Listen and Type', s: 'listening', min: 8, q: 'Escucha seis frases y escríbelas. Tres escuchas y un minuto para cada una.' },
  il: { n: 'Interactive Listening', s: 'listening', min: 11, q: 'Escucha la situación, completa tres huecos, sigue la conversación y resúmela en 75 segundos.' },
  wf: { n: 'Write About the Photo', s: 'writing', min: 6, q: 'Dos imágenes. Describe cada una en un minuto.' },
  iw: { n: 'Interactive Writing', s: 'writing', min: 13, q: 'Cinco minutos para una pregunta y tres más para ampliar.' },
  ws: { n: 'Writing Sample', s: 'writing', min: 9, q: 'Treinta segundos para pensar y cinco minutos para escribir. Esta la lee la universidad.' },
  sf: { n: 'Speak About the Photo', s: 'speaking', min: 5, q: 'Mira la imagen 20 segundos y descríbela en voz alta durante 90.' },
  rh: { n: 'Read, Then Speak', s: 'speaking', min: 5, q: 'Lee la pregunta 20 segundos y contesta en voz alta durante 90.' },
  is: { n: 'Interactive Speaking', s: 'speaking', min: 9, q: 'Te hacen seis preguntas seguidas. 35 segundos para contestar cada una.' },
  ss: { n: 'Speaking Sample', s: 'speaking', min: 8, q: 'Treinta segundos para pensar y tres minutos para hablar. Esta la ve la universidad.' },
  vo: { n: 'Vocabulario', s: 'vocab', min: 10, q: 'Quince palabras de nivel alto, dentro de su frase. Escríbelas: la que falles vuelve antes.' },
  of: { n: 'Test de práctica oficial', s: 'test', min: 60, q: 'El test completo y gratis de la web de Duolingo. Es lo más parecido al examen.' },
};
const RECETA = { reading: ['rs', 'ct', 'ir', 'fb', 'ct', 'ir', 'rs', 'vo'], listening: ['lt', 'il', 'lt', 'il', 'vo'], writing: ['wf', 'iw', 'wf', 'ws', 'vo'], speaking: ['sf', 'is', 'rh', 'ss', 'sf', 'rh'],
  calentar: ['rs', 'lt', 'wf', 'is'], vocab: ['vo', 'fb', 'rs'], test: ['of'] };
export function montar(sesion, min, debil = 'speaking') {
  if (/^t:/.test(sesion)) return [sesion.slice(2)];
  const r = RECETA[sesion === 'floja' ? debil : sesion] || RECETA.reading, out = [];
  for (let i = 0, t = 0; i < 24 && !(sesion === 'test' && i); i++) { const k = r[i % r.length]; if (out.length && t + PRUEBAS[k].min > min + 3) break; out.push(k); t += PRUEBAS[k].min; }
  return out;
}
export function mision(sesion, debil, cuando) {
  const x = { reading: ['Reading: textos y huecos', 'Dos lecturas con preguntas y textos para completar.'], listening: ['Listening: dictados y conversaciones', 'Escucha, escribe y resume, con el tiempo del examen.'],
    writing: ['Writing: fotos y opinión', 'Escribe con reloj y corrígete con los criterios oficiales.'], speaking: ['Speaking: grábate contestando', 'Habla con reloj, escúchate y repite.'],
    test: ['Test de práctica oficial completo', 'Es lo más parecido al examen. Apunta la nota al acabar: con ella Rumbo elige qué reforzar.'], calentar: ['Calentar antes del examen', 'Un poco de cada destreza para entrar en inglés. Sin forzar.'],
    floja: [`Refuerzo: ${SK[debil]}`, 'La nota total es la media de las cuatro destrezas: subir la más baja es lo que más suma.'], vocab: ['Vocabulario de nivel alto', 'Las palabras que fallaste y quince nuevas.'] }[sesion];
  return x ? { n: x[0], why: `${x[1]}${cuando ? ` Próximo examen: ${cuando}.` : ''}` } : {};
}

// ---------- Cálculos (puros, con pruebas) ----------
const solo = s => s.toLowerCase().replace(/[’]/g, "'").replace(/[^a-z0-9']/g, '').replace(/^'+|'+$/g, '');
const lleno = s => s.replace(/\{([^|}]+)\|[^}]*\}/g, '$1');
export const parrafo = (x, i) => (i === 0 ? lleno(x.p[0]) : i === 1 ? x.p[1].replace('[[+]]', x.falta[0]) : x.p[2]);
export const completo = x => [0, 1, 2].map(i => parrafo(x, i)).join(' ');
export const palabrasDe = s => s.split(/\s+/).filter(Boolean);
const frasesDe = s => s.match(/[^.!?]+[.!?]+['"]?\s*/g) || [s];
export function rangoDe(W, trozo) { // dónde está un trozo: [primera palabra, última]
  const a = palabrasDe(trozo).map(solo), w = W.map(solo);
  for (let i = 0; i + a.length <= w.length; i++) if (a.every((x, j) => x === w[i + j])) return [i, i + a.length - 1];
  return null;
}
export const solape = ([a, b], [c, d]) => { const n = Math.max(0, Math.min(b, d) - Math.max(a, c) + 1); return n ? (2 * n) / (b - a + d - c + 2) : 0; };
export function ctest(texto, par) { // se borra la segunda mitad de una palabra de cada dos, menos en la primera y la última frase
  const fs = frasesDe(texto), out = []; let k = 0;
  const pon = s => { const u = out[out.length - 1]; if (u && !u.h) u.s += s; else out.push({ s }); };
  fs.forEach((f, i) => {
    if (i === 0 || (fs.length > 3 && i === fs.length - 1)) return pon(f);
    for (const tr of f.match(/[A-Za-z]+(?:'[a-z]+)?|[^A-Za-z]+/g)) {
      if (!/^[A-Za-z]{2,}$/.test(tr) || k++ % 2 !== par) { pon(tr); continue; }
      const c = Math.floor(tr.length / 2); out.push({ h: 1, pre: tr.slice(0, c), fin: tr.slice(c) });
    }
  });
  return out;
}
export const total = t => (['s', 'w', 'r', 'l'].every(k => t[k] > 0) ? Math.round((t.s + t.w + t.r + t.l) / 20) * 5 : null);
const LET = { speaking: 's', writing: 'w', reading: 'r', listening: 'l' };
export function floja(d) {
  const t = [...(d.tests || [])].filter(total).sort((a, b) => a.d.localeCompare(b.d)).pop();
  if (t) return Object.keys(LET).reduce((a, k) => (t[LET[k]] < t[LET[a]] ? k : a));
  const m = Object.keys(LET).map(k => { const r = (d.res || []).filter(x => x.s === k && x.pct != null).slice(-8); return [k, r.length ? r.reduce((a, x) => a + x.pct, 0) / r.length : null]; }).filter(x => x[1] != null).sort((a, b) => a[1] - b[1]);
  return m.length > 1 ? m[0][0] : 'speaking';
}
const ALTAS = new Set([...D.REALES, ...D.HUECOS.map(x => x.w.toLowerCase())]);
const TIPICOS = [ // errores típicos de quien habla español
  [/\bpeople (is|was|has)\b/i, '«People» es plural: people are, people were, people have.'],
  [/\b(informations|advices|furnitures|homeworks|knowledges|equipments|softwares)\b/i, 'No tiene plural en inglés: information, advice, homework.'],
  [/\bI am (not )?(agree|disagree)\b/i, 'Se dice «I agree», sin «am».'],
  [/\bdepend(s|ed|ing)? of\b/i, 'Se dice «depend on».'],
  [/\bmore (better|worse|easier|faster|bigger|cheaper|happier|stronger)\b/i, 'Sobra «more»: better, easier, faster.'],
  [/\b(make|makes|making|made) (a |some |the )?(photos?|pictures?)\b/i, 'Se dice «take a photo».'],
  [/\bsince (\w+ )?(two|three|four|five|six|ten|many|several|\d+) (years?|months?|weeks?|days?)\b/i, 'Con una duración se usa «for»: for three years.'],
  [/\b(in|by) the other hand\b/i, 'Se dice «on the other hand».'],
  [/\bexplain(s|ed)? (me|him|her|us|them)\b/i, 'Se dice «explain to me».'],
  [/\b(childrens|peoples|womans|mans|persons)\b/i, 'Plurales irregulares: children, people, women, men.'],
  [/\b(he|she|it) (have|do|go|want|need|like|make|say|think|know|work|live)\b/i, 'Falta la -s de tercera persona: he has, she wants.'],
  [/\b(can|must|should|could|might|may) to\b/i, 'Detrás de can, must o should va el verbo sin «to».'],
  [/(^|[.!?]\s+)(Is|Was) (necessary|important|possible|true|difficult|easy|better|said|normal|obvious)\b/, 'Falta el sujeto: «It is important».'],
  [/\bthe (life|society|nature) (is|has|can|in general)\b/i, 'Al hablar en general va sin «the»: life is, society has.'],
  [/(^|\s)i('m|'ve|'d|'ll)?(?=[\s,.!?]|$)/, '«I» va siempre en mayúscula.'],
  [/\b(have|has) (\d+|ten|twelve|fifteen|sixteen|seventeen|eighteen|twenty) years( old)?\b(?! of)/i, 'La edad va con «be»: he is seventeen years old.'],
  [/\bactually\b/i, '«Actually» significa «en realidad». Para «actualmente»: currently, nowadays.'],
  [/\bassist(s|ed)? to\b/i, '«Asistir» a una clase es «attend».'],
  [/\bdiscuss(es|ed|ing)? about\b/i, '«Discuss» va sin «about».'],
  [/\bless (people|students|cars|things|problems|hours|books|friends|jobs)\b/i, 'Con cosas que se cuentan: «fewer».'],
  [/\bmuch (people|students|cars|things|problems|friends|books|jobs|countries)\b/i, 'Con cosas que se cuentan: «many».'],
  [/\b(english|spanish|spain|american|european|monday|tuesday|wednesday|thursday|friday|saturday|sunday|january|february|april|june|july|august|september|october|november|december)\b/, 'Idiomas, países, días y meses van con mayúscula.'],
  [/\b(listen|listens|listened|listening) (music|the|a|podcasts)\b/i, 'Se dice «listen to music».'],
  [/\bfor (to|study|improve|help|learn) \w+/i, 'Para expresar finalidad: «to learn», no «for learn» ni «for to learn».'],
];
export function analiza(txt, seg) {
  const W = palabrasDe(txt || '').map(solo).filter(Boolean), n = W.length, low = ` ${W.join(' ')} `, cu = {};
  W.forEach(w => { if (w.length > 4) cu[w] = (cu[w] || 0) + 1; });
  const raiz = w => [w, w.replace(/s$/, ''), w.replace(/es$/, ''), w.replace(/ed$/, ''), w.replace(/ed$/, 'e'), w.replace(/ing$/, ''), w.replace(/ing$/, 'e'), w.replace(/ly$/, '')];
  return { n, ppm: seg ? Math.round((n * 60) / seg) : 0, con: D.CONECTORES.filter(c => low.includes(` ${c} `)), alt: [...new Set(W.filter(w => raiz(w).some(r => ALTAS.has(r))))],
    rep: Object.entries(cu).filter(([, k]) => k >= 4).sort((a, b) => b[1] - a[1]).slice(0, 3), av: TIPICOS.map(([re, es]) => { const m = (txt || '').match(re); return m && { w: m[0].trim(), es }; }).filter(Boolean) };
}
const pct = (a, b) => (b ? Math.round((100 * a) / b) : 0);

// ---------- Estado, reloj, voz y micrófono ----------
let A, T = null, reloj = 0, antes = 0, flujo = null, grab = null, oido = null, urls = [], vozN = 0;
const SR = globalThis.SpeechRecognition || globalThis.webkitSpeechRecognition;
const F = () => { const f = A.focus(); return f && f.x ? f : null; };
const est = () => { const f = F(); return f ? f.x.e : null; };
const el = id => document.getElementById(id);
const det = () => { const d = A.st.det || (A.st.det = {}); for (const [k, v] of Object.entries({ tests: [], res: [], v: {}, vistos: {}, meta: null, voz: false })) if (d[k] === undefined) d[k] = v; return d; };
const rng = () => makeRng((Date.now() ^ (vozN++ * 7919)) >>> 0);
const mezcla = (l, r = rng()) => { const a = [...l]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r.next() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
function toca(tipo, ids, n = 1) { // primero lo que no has visto; después, lo que hace más tiempo
  const d = det(), v = (d.vistos[tipo] || []).filter(i => ids.includes(i)), l = [...mezcla(ids.filter(i => !v.includes(i))), ...v].slice(0, n);
  d.vistos[tipo] = [...v.filter(i => !l.includes(i)), ...l]; A.save(); return l;
}
function cuenta(seg, fn) { T = { rest: seg * 1000, tot: seg * 1000, fn }; antes = Date.now(); pintaReloj(); }
function pintaReloj() {
  const x = el('det-t'); if (!x || !T) return;
  const s = Math.max(0, Math.ceil(T.rest / 1000)); x.textContent = `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
  x.style.setProperty('--p', Math.max(0, T.rest / T.tot).toFixed(3)); x.classList.toggle('poco', T.rest < Math.min(10000, T.tot * 0.25));
}
function tic() {
  const f = F(); if (!f || f.tool !== 'det') return limpia();
  const a = Date.now(), dt = a - antes; antes = a;
  if (!T || T.off || f.paused || document.querySelector('dialog[open]')) return;
  T.rest -= dt; pintaReloj();
  if (T.rest <= 0) { const fn = T.fn; T = null; fn(); }
}
function corta() { if (grab && grab.state !== 'inactive') grab.stop(); grab = null; if (oido) { try { oido.stop(); } catch { /* ya parado */ } oido = null; } }
function callar() { if (typeof speechSynthesis !== 'undefined') speechSynthesis.cancel(); }
function limpia() { clearInterval(reloj); reloj = 0; T = null; corta(); callar(); if (flujo) flujo.getTracks().forEach(t => t.stop()); flujo = null; urls.forEach(u => URL.revokeObjectURL(u)); urls = []; }

const BUENAS = /^(Samantha|Daniel|Karen|Moira|Tessa|Ava|Allison|Evan|Nathan|Zoe|Tom|Joelle|Noelle|Serena|Kate|Oliver|Stephanie|Jamie|Rishi|Google (US|UK) English|Microsoft)/i; // fuera las voces de broma del Mac
function voces() {
  if (typeof speechSynthesis === 'undefined') return [];
  const v = speechSynthesis.getVoices().filter(x => /^en[-_]/i.test(x.lang)), b = v.filter(x => BUENAS.test(x.name)), l = b.filter(x => x.localService);
  return l.length ? l : b.length ? b : v;
}
function di(texto, q = 0, fin = null, r = 0.98) {
  const V = voces(); callar(); if (!V.length) { if (fin) setTimeout(fin, 300); return; }
  const u = new SpeechSynthesisUtterance(texto), v = V[q % V.length]; let hecho = false;
  const acaba = () => { if (hecho) return; hecho = true; clearTimeout(seg); if (fin) fin(); }, seg = setTimeout(acaba, 3000 + texto.length * 110); // por si Chrome no avisa del final
  u.voice = v; u.lang = v.lang; u.rate = r; u.onend = acaba; u.onerror = acaba; speechSynthesis.speak(u);
}
async function abreMicro() {
  if (flujo && flujo.active) return true;
  if (!navigator.mediaDevices || !globalThis.MediaRecorder) return false;
  try { flujo = await navigator.mediaDevices.getUserMedia({ audio: true }); return true; } catch { return false; }
}
function graba(e, i) {
  if (flujo && flujo.active) {
    const tr = [], g = grab = new MediaRecorder(flujo);
    g.ondataavailable = ev => tr.push(ev.data);
    g.onstop = () => { const u = URL.createObjectURL(new Blob(tr, { type: g.mimeType || 'audio/webm' })); urls.push(u); e.audio[i] = u; if (est() === e && e.fase === 'rev') pinta(); };
    g.start();
  }
  if (det().voz && SR) {
    const r = oido = new SR(); r.lang = 'en-US'; r.continuous = true; r.interimResults = false;
    r.onresult = ev => { e.txt[i] = [...ev.results].filter(x => x.isFinal).map(x => x[0].transcript.trim()).join(' '); if (est() === e && e.fase === 'rev') pinta(); };
    r.onerror = () => {}; try { r.start(); } catch { oido = null; }
  }
}

// ---------- Recorrido: presentación → prueba → corrección → siguiente ----------
function pinta(sel) {
  A.renderFocusBody(); pintaReloj(); if (T) T.off = !!(est() && est().ver);
  const x = document.querySelector(sel || '#fbody [autofocus], #fbody input:not([disabled]), #fbody textarea, #fbody .pri'); if (x) x.focus({ preventScroll: !sel });
}
function abrir(f) { T = null; corta(); callar(); const k = f.x.est[f.x.i]; f.x.e = k ? { k, fase: 'ini', ...PR[k].datos() } : null; }
function apunta(p) { const e = est(), d = det(); F().x.res.push({ k: e.k, pct: p }); if (p != null) { d.res.push({ d: A.today(), k: e.k, s: PRUEBAS[e.k].s, pct: p }); if (d.res.length > 400) d.res = d.res.slice(-400); } A.save(); }
function acaba(p) { const e = est(); T = null; corta(); e.fase = 'fin'; e.pct = p; apunta(p); pinta(); }
function sigue() { const f = F(); f.x.i++; abrir(f); pinta(); const b = el('fbody'); if (b) b.scrollIntoView({ block: 'nearest' }); }
const crono = t => `<div class="det-t" id="det-t" role="timer">${t || ''}</div>`;
const op = (txt, i, cls = '') => `<button class="sec det-op${cls}" data-act="det-op" data-i="${i}" lang="en">${A.esc(txt)}</button>`;
const btnSig = f => `<div class="row izqda"><button class="pri grande" data-act="det-sig">${f.x.i + 1 < f.x.est.length ? `Siguiente: ${PRUEBAS[f.x.est[f.x.i + 1]].n}` : 'Ver resumen'}</button>${['of'].includes(f.x.e.k) ? '' : '<button class="sec" data-act="det-otra">Repetir con otra</button>'}</div>`;
const nota = (p, t = '') => `<p class="her-pct ${p >= 75 ? 'ok' : 'no'}">${p} %</p>${t ? `<p>${t}</p>` : ''}`;
const hueco = (pre, n, at = '') => `<span class="det-h"><b>${A.esc(pre)}</b><input ${at} maxlength="${n}" style="--n:${n}" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Faltan ${n} letras"></span>`;
const preDe = w => w.slice(0, Math.max(1, Math.floor(w.length / 3)));
const vale = (v, w, pre) => [w.toLowerCase(), w.slice(pre.length).toLowerCase()].includes(String(v || '').trim().toLowerCase());
const marca = (w, ok) => { const d = det(), x = d.v[w] || { b: -1 }, b = ok ? Math.min(4, x.b + 1) : 0; d.v[w] = { b, d: A.E.addDays(A.today(), ok ? [2, 4, 8, 16, 30][b] : 1) }; };
const H = Object.fromEntries(D.HUECOS.map(x => [x.w, x]));

function datosTexto(txt, seg, hablado) {
  const r = analiza(txt, seg); if (!r.n) return hablado ? '' : '<p class="tenue">No has escrito nada. En el examen, escribe siempre algo.</p>';
  return `<ul class="det-dat"><li><b>${r.n}</b> palabras</li><li><b>${r.ppm}</b> por minuto</li><li><b>${r.con.length}</b> conectores${r.con.length ? `: <span lang="en">${r.con.slice(0, 5).join(', ')}</span>` : ''}</li><li><b>${r.alt.length}</b> palabras de nivel alto${r.alt.length ? `: <span lang="en">${r.alt.slice(0, 6).map(A.esc).join(', ')}</span>` : ''}</li></ul>
    ${r.rep.length ? `<p class="tenue">Repites mucho: ${r.rep.map(([w, k]) => `<span lang="en">${A.esc(w)}</span> (${k})`).join(', ')}. Busca un sinónimo.</p>` : ''}
    ${r.av.length ? `<p class="lbl">Revisa esto</p><ul class="det-av">${r.av.map(x => `<li><b lang="en">${A.esc(x.w)}</b> ${A.esc(x.es)}</li>`).join('')}</ul>` : ''}`;
}
const criterios = (e, s) => `<h3>Corrígete</h3><p class="tenue">Marca lo que de verdad cumples. Sale de los criterios oficiales.</p><ol class="check">${D.CRITERIOS[s].map((c, i) => `<li><button class="tick${e.ck[i] ? ' on' : ''}" data-act="det-ck" data-i="${i}" aria-pressed="${!!e.ck[i]}"><span class="box"></span><span>${c}</span></button></li>`).join('')}</ol>`;
const dibujo = id => { const x = D.ESCENAS.find(z => z.id === id); return `<svg class="det-img" viewBox="0 0 480 300" role="img" aria-label="Imagen para describir">${x.svg}</svg>`; };
const modelo = id => `<details class="her-sol"><summary>Ver una descripción de nivel alto</summary><p lang="en">${A.esc(D.ESCENAS.find(z => z.id === id).modelo)}</p></details>`;

// Escribir: una o varias partes con su tiempo; luego, la revisión.
const escribir = partes => ({
  datos: () => ({ p: partes(), j: 0, txt: [], ck: [] }),
  empieza(e) { const p = e.p[e.j]; if (p.prep && !e.listo) { e.fase = 'prep'; cuenta(p.prep, () => { e.listo = true; this.empieza(e); }); } else { e.fase = 'haz'; cuenta(p.seg, () => this.pasa(e)); } pinta(); },
  pasa(e) { T = null; e.listo = false; if (++e.j < e.p.length) return this.empieza(e); e.fase = 'rev'; pinta('.det-op, .tick'); },
  haz(e) {
    const p = e.p[e.j], prep = e.fase === 'prep';
    return `<div class="f-grid"><section class="f-main panel">${p.img ? dibujo(p.img) : `<p class="eti">${e.p.length > 1 ? `Parte ${e.j + 1} de ${e.p.length}` : 'Tu pregunta'}</p><p class="det-preg" lang="en">${A.esc(p.t)}</p>${e.j && !p.img ? `<details class="her-sol"><summary>Lo que has escrito antes</summary><p lang="en">${A.esc(e.txt[0] || '')}</p></details>` : ''}`}</section>
      <section class="panel det-esc">${crono()}${prep ? '<p>Piensa dos ideas y un ejemplo. Puedes apuntarlos en un papel.</p><div class="row izqda"><button class="pri" data-act="det-ya">Ya lo tengo</button></div>'
        : `<label class="lbl" for="det-txt">${p.img ? 'Describe la imagen' : 'Tu respuesta'}</label><textarea id="det-txt" rows="${p.img ? 8 : 13}" lang="en" spellcheck="false" autofocus></textarea><div class="row"><span class="tenue" id="det-n">0 palabras · intenta llegar a ${p.meta}</span><button class="pri" data-act="det-ya">${e.j + 1 < e.p.length ? 'Siguiente' : 'Terminar'}</button></div>`}</section></div>`;
  },
  rev: e => `<div class="f-grid"><section class="f-main">${e.p.map((p, i) => `<article class="panel det-rev">${p.img ? dibujo(p.img) : `<p class="det-preg" lang="en">${A.esc(p.t)}</p>`}<p class="det-mio" lang="en">${A.esc(e.txt[i] || '—')}</p>${datosTexto(e.txt[i], p.seg)}${p.img ? modelo(p.img) : ''}</article>`).join('')}</section>
    <aside class="f-sol panel">${criterios(e, 'writing')}<div class="row izqda"><button class="sec" data-act="det-copia">Copiar para que Claude lo corrija</button></div>${cierre()}</aside></div>`,
});
// Hablar: pensar, hablar con reloj y escucharse.
const hablar = partes => ({
  voz: true,
  datos: () => ({ p: partes(), j: 0, txt: [], audio: [], ck: [] }),
  empieza(e) {
    const p = e.p[e.j];
    if (p.oir && !e.listo) { e.fase = 'oye'; T = null; pinta(); di(p.t, e.v || (e.v = vozN), () => { if (est() === e && e.fase === 'oye') { e.listo = true; this.empieza(e); } }); return; }
    if (p.prep && !e.listo) { e.fase = 'prep'; cuenta(p.prep, () => { e.listo = true; this.empieza(e); }); pinta(); return; }
    e.fase = 'haz'; graba(e, e.j); cuenta(p.seg, () => this.pasa(e)); pinta();
  },
  pasa(e) { T = null; corta(); e.listo = false; if (++e.j < e.p.length) return this.empieza(e); e.fase = 'rev'; pinta('.tick'); },
  haz(e) {
    const p = e.p[e.j], g = e.fase === 'haz';
    return `<div class="f-grid"><section class="f-main panel">${p.img ? dibujo(p.img) : p.oir ? `<p class="eti">Pregunta ${e.j + 1} de ${e.p.length} · ${A.esc(p.tema)}</p><div class="det-ojo${e.fase === 'oye' ? ' habla' : ''}" aria-hidden="true"><i></i><i></i><i></i><i></i></div><p class="tenue">${e.fase === 'oye' ? 'Escucha la pregunta. Solo suena una vez.' : 'Contesta ahora: respuesta, motivo y ejemplo.'}</p>${voces().length ? '' : `<p class="det-preg" lang="en">${A.esc(p.t)}</p>`}` : `<p class="eti">Tu pregunta</p><p class="det-preg" lang="en">${A.esc(p.t)}</p>${p.q ? `<ul class="det-sub" lang="en">${p.q.map(q => `<li>${A.esc(q)}</li>`).join('')}</ul>` : ''}`}</section>
      <section class="panel det-esc">${e.fase === 'oye' ? crono('…') : crono()}<p class="det-rec${g ? ' on' : ''}">${g ? (flujo ? 'Grabando. Habla sin parar.' : 'Habla en voz alta, sin parar.') : e.fase === 'oye' ? 'Escuchando la pregunta' : 'Prepárate: qué vas a decir y con qué ejemplo.'}</p>
        ${e.fase === 'oye' ? '' : `<div class="row izqda"><button class="${g ? 'sec' : 'pri'}" data-act="det-ya">${g ? (e.j + 1 < e.p.length ? 'He terminado: siguiente' : 'He terminado') : 'Empezar a hablar'}</button></div>`}</section></div>`;
  },
  rev: e => `<div class="f-grid"><section class="f-main"><article class="panel det-rev">${e.p.map((p, i) => `<div class="det-voz">${p.img ? dibujo(p.img) : `<p class="${p.oir ? '' : 'det-preg'}" lang="en"><b>${A.esc(p.t)}</b></p>`}
      ${e.audio[i] ? `<audio controls src="${e.audio[i]}"></audio>` : ''}${e.txt[i] ? `<p class="det-mio" lang="en">${A.esc(e.txt[i])}</p>${datosTexto(e.txt[i], p.seg, true)}` : ''}${p.img ? modelo(p.img) : ''}</div>`).join('')}${flujo ? '' : '<p class="tenue">No hay grabación porque Chrome no tiene permiso para usar el micrófono. Puedes dárselo en el icono de la barra de direcciones.</p>'}</article></section>
    <aside class="f-sol panel">${criterios(e, 'speaking')}${e.txt.some(Boolean) ? '<div class="row izqda"><button class="sec" data-act="det-copia">Copiar para que Claude lo corrija</button></div>' : ''}${cierre()}</aside></div>`,
});
const cierre = () => btnSig(F());
const fotos = (n, seg, prep, meta) => () => toca('esc', D.ESCENAS.map(x => x.id), n).map(img => ({ img, seg, prep, meta, t: 'Describe the image.' }));
const uno = (tipo, lista) => lista[+toca(tipo, lista.map((_, i) => String(i)))[0]];

const PR = {
  rs: {
    datos: () => ({ w: mezcla([...toca('rs', D.REALES, 10).map(w => [w, true]), ...toca('rf', D.FALSAS, 8).map(w => [w, false])]), i: 0, r: [] }),
    empieza(e) { e.fase = 'haz'; cuenta(5, () => this.di(e, null)); pinta(); },
    di(e, v) { e.r.push(v); if (++e.i >= e.w.length) return acaba(pct(e.w.filter(([, b], i) => e.r[i] === b).length, e.w.length)); cuenta(5, () => this.di(e, null)); pinta(); },
    haz: e => `<section class="panel det-uno"><p class="eti">Palabra ${e.i + 1} de ${e.w.length}</p>${crono()}<p class="det-pal" lang="en">${e.w[e.i][0]}</p><div class="row det-sn"><button class="sec grande" data-act="det-di" data-v="0">No existe <kbd>←</kbd></button><button class="pri grande" data-act="det-di" data-v="1">Existe <kbd>→</kbd></button></div></section>`,
    fin: e => { const m = e.w.map(([w, b], i) => [w, b, e.r[i]]), l = f => m.filter(f).map(([w]) => `<span lang="en">${w}</span>`).join(' '), a = l(([, b, r]) => b && r !== true), c = l(([, b, r]) => !b && r !== false);
      return `${nota(e.pct)}${a ? `<p class="lbl">Existen y no las marcaste</p><p class="det-chips">${a}</p><p class="tenue">Búscalas en el diccionario y di una frase con cada una.</p>` : ''}${c ? `<p class="lbl">No existen y las diste por buenas</p><p class="det-chips no">${c}</p>` : ''}${a || c ? '' : '<p>Todas bien.</p>'}`; },
  },
  fb: {
    datos: () => ({ l: toca('fb', D.HUECOS.map(x => x.w), 8).map(w => H[w]), i: 0, r: [] }),
    empieza(e) { e.fase = 'haz'; cuenta(20, () => this.ya(e)); pinta(); },
    ya(e) { const x = e.l[e.i], v = (el('det-in') || {}).value || ''; e.r.push(vale(v, x.w, preDe(x.w))); marca(x.w, e.r[e.i]); if (++e.i >= e.l.length) return acaba(pct(e.r.filter(Boolean).length, e.l.length)); cuenta(20, () => this.ya(e)); pinta(); },
    haz: e => { const x = e.l[e.i], [a, b] = x.t.split(/\{.+?\}/), p = preDe(x.w); return `<section class="panel det-uno"><p class="eti">Frase ${e.i + 1} de ${e.l.length}</p>${crono()}<p class="det-frase" lang="en">${A.esc(a)}${hueco(p, x.w.length - p.length, 'id="det-in" data-intro="det-ya"')}${A.esc(b)}</p><div class="row det-sn"><button class="pri" data-act="det-ya">Siguiente <kbd>Intro</kbd></button></div></section>`; },
    fin: e => `${nota(e.pct, 'Las que fallas vuelven mañana en «Vocabulario».')}<ul class="det-lista">${e.l.map((x, i) => `<li class="${e.r[i] ? 'ok' : 'no'}"><span lang="en">${A.esc(x.t.split('{')[0])}<b>${A.esc(x.w)}</b>${A.esc(x.t.split('}')[1])}</span><small>${A.esc(x.es)}</small></li>`).join('')}</ul>`,
  },
  ct: {
    datos: () => { const [id] = toca('ct', D.TEXTOS.flatMap(x => [1, 2].flatMap(p => [0, 1].map(q => `${x.id}.${p}.${q}`)))), [t, p, q] = id.split('.'); return { l: ctest(parrafo(D.TEXTOS.find(x => x.id === t), +p), +q), v: {} }; },
    empieza(e) { e.fase = 'haz'; cuenta(180, () => this.ya(e)); pinta(); },
    ya(e) { const h = e.l.map((x, i) => [x, i]).filter(([x]) => x.h); h.forEach(([x, i]) => { x.ok = String(e.v[i] || '').toLowerCase() === x.fin.toLowerCase(); }); acaba(pct(h.filter(([x]) => x.ok).length, h.length)); },
    haz: e => `<section class="panel det-ct">${crono()}<p class="det-frase" lang="en">${e.l.map((x, i) => (x.h ? hueco(x.pre, x.fin.length, `data-ct="${i}"`) : A.esc(x.s))).join('')}</p><div class="row"><span class="tenue">Al llenar un hueco pasas solo al siguiente.</span><button class="pri" data-act="det-ya">Entregar</button></div></section>`,
    fin: e => `${nota(e.pct)}<p class="det-frase" lang="en">${e.l.map((x, i) => (x.h ? (x.ok ? `<span class="w ok">${A.esc(x.pre + x.fin)}</span>` : `<span class="w mal">${e.v[i] ? `<s>${A.esc(x.pre + e.v[i])}</s> ` : ''}${A.esc(x.pre + x.fin)}</span>`) : A.esc(x.s))).join('')}</p>`,
  },
  ir: {
    datos: () => { const x = D.TEXTOS.find(z => z.id === toca('ir', D.TEXTOS.map(y => y.id))[0]), m = () => mezcla([0, 1, 2]); return { id: x.id, q: 0, r: [], sel: {}, o: { c: (x.p[0].match(/\{/g) || []).map(m), falta: m(), idea: m(), tit: m() }, m: null, ver: false }; },
    empieza(e) { e.fase = 'haz'; cuenta(480, () => { while (e.r.length < 6) e.r.push(0); acaba(pct(e.r.reduce((a, b) => a + b, 0), 6)); }); pinta(); },
    x: e => D.TEXTOS.find(z => z.id === e.id),
    ya(e, i) {
      const x = this.x(e);
      if (e.ver) { e.ver = false; e.m = null; e.eleg = null; if (++e.q > 5) return acaba(pct(e.r.reduce((a, b) => a + b, 0), 6)); return pinta(); }
      if (e.q === 0) { const n = e.o.c.length; e.r.push(e.o.c.filter((o, k) => e.sel[k] !== undefined && o[e.sel[k]] === 0).length / n); }
      else if (e.q === 2 || e.q === 3) { if (!e.m) return; const s = solape(e.m, rangoDe(palabrasDe(completo(x)), x.res[e.q - 2][1])); e.r.push(s >= 0.7 ? 1 : s >= 0.35 ? 0.5 : 0); }
      else { if (i == null) return; const o = e.o[{ 1: 'falta', 4: 'idea', 5: 'tit' }[e.q]]; e.eleg = i; e.r.push(o[i] === 0 ? 1 : 0); }
      e.ver = true; pinta('[data-act=det-ya]');
    },
    haz(e) {
      const x = this.x(e), q = e.q, ult = e.r[e.r.length - 1], marcar = q === 2 || q === 3;
      const p0 = q === 0 ? x.p[0].split(/(\{[^}]+\})/).map((s, n) => { if (s[0] !== '{') return A.esc(s); const k = (n - 1) / 2, o = s.slice(1, -1).split('|'), v = e.sel[k], bien = v !== undefined && e.o.c[k][v] === 0;
        return e.ver ? (bien ? `<span class="w ok">${o[0]}</span>` : `<span class="w mal">${v !== undefined ? `<s>${o[e.o.c[k][v]]}</s> ` : ''}${o[0]}</span>`) : `<select data-sel="${k}" aria-label="Hueco ${k + 1}"><option value=""></option>${e.o.c[k].map((z, j) => `<option value="${j}"${v === j ? ' selected' : ''}>${o[z]}</option>`).join('')}</select>`; }).join('') : null;
      let cuerpo;
      if (marcar) { const W = palabrasDe(completo(x)), bien = e.ver ? rangoDe(W, x.res[q - 2][1]) : null, en = (r, i) => r && i >= r[0] && i <= r[1]; let i = 0;
        cuerpo = [0, 1, 2].map(k => `<p>${palabrasDe(parrafo(x, k)).map(w => { const n = i++; return `<span data-w="${n}" class="${en(e.m, n) ? 'sel' : ''}${en(bien, n) ? ' bien' : ''}">${A.esc(w)}</span>`; }).join(' ')}</p>`).join(''); }
      else cuerpo = `<p>${p0 || A.esc(parrafo(x, 0))}</p>${q >= 1 ? `<p>${q === 1 && !e.ver ? A.esc(x.p[1]).replace('[[+]]', '<span class="det-falta">Aquí falta una frase</span>') : A.esc(parrafo(x, 1))}</p>` : ''}${q >= 2 ? `<p>${A.esc(x.p[2])}</p>` : ''}`;
      const lista = k => `<div class="opc">${e.o[k].map((z, i) => (e.ver ? `<p class="det-op ya${z === 0 ? ' bien' : e.eleg === i ? ' mal' : ''}" lang="en">${A.esc(x[k][z])}</p>` : op(x[k][z], i))).join('')}</div>`;
      const preg = [['Elige la palabra de cada hueco', ''], ['¿Qué frase falta?', () => lista('falta')], null, null, ['¿Qué idea resume el texto?', () => lista('idea')], ['¿Qué título le va mejor?', () => lista('tit')]][q];
      return `<div class="f-grid det-lec"><section class="f-main panel" lang="en"><div class="det-texto${marcar && !e.ver ? ' marcar' : ''}">${cuerpo}</div></section>
        <section class="panel det-esc">${crono()}<p class="eti">Pregunta ${q + 1} de 6</p>${marcar ? `<p class="det-preg" lang="en">${A.esc(x.res[q - 2][0])}</p><p class="tenue">Arrastra el ratón sobre la respuesta en el texto, como en el examen.</p>` : `<h3>${preg[0]}</h3>${preg[1] ? preg[1]() : ''}`}
        ${e.ver ? `<p class="fb ${ult >= 0.75 ? 'ok' : 'no'}">${ult === 1 ? 'Bien.' : ult > 0 ? 'Casi: mira lo que cambia.' : 'La buena está marcada en verde.'}</p>` : ''}${e.ver || q === 0 || marcar ? `<div class="row izqda"><button class="pri" data-act="det-ya">${e.ver ? (q < 5 ? 'Siguiente pregunta' : 'Ver resultado') : 'Comprobar'}</button></div>` : ''}</section></div>`;
    },
    fin: e => `${nota(e.pct, `${e.r.filter(z => z === 1).length} de 6 preguntas perfectas.`)}<p class="tenue">Antes de seguir, di en voz alta una frase que resuma el texto.</p>`,
  },
  lt: {
    datos: () => { const all = FRASES(), ids = all.map(hash); return { l: toca('lt', ids, 6).map(h => all[ids.indexOf(h)]), i: 0, r: [], n: 3, ver: false }; },
    empieza(e) { e.fase = 'haz'; e.n = 3; e.ver = false; cuenta(60, () => this.ya(e)); pinta(); this.oir(e); },
    oir(e) { if (e.n <= 0 && !e.ver) return; e.n--; const b = el('det-oir'); if (b && !e.ver) { b.textContent = e.n ? `▶ Escuchar (quedan ${e.n})` : 'Sin más escuchas'; b.disabled = !e.n; } di(e.l[e.i], e.i + (e.v || (e.v = vozN))); },
    ya(e) { if (e.ver) { if (++e.i >= e.l.length) return acaba(Math.round(e.r.reduce((a, x) => a + x.pct, 0) / e.r.length)); return this.empieza(e); } T = null; callar(); const t = (el('det-txt') || {}).value || ''; e.r.push(comparar(e.l[e.i], t)); e.ver = true; pinta('[data-act=det-ya]'); },
    haz: e => { const r = e.r[e.i]; return `<section class="panel det-ancho"><p class="eti">Frase ${e.i + 1} de ${e.l.length}</p>${e.ver ? `<p class="her-pct ${r.pct >= 80 ? 'ok' : 'no'}">${r.pct} %</p><p class="her-ops" lang="en">${r.ops.map(o => (o.t === 'mal' ? `<span class="w mal"><s>${A.esc(o.puso)}</s> ${A.esc(o.w)}</span>` : `<span class="w ${o.t}">${A.esc(o.w)}</span>`)).join(' ')}</p><p class="her-orig" lang="en"><b>${A.esc(e.l[e.i])}</b></p><div class="row"><button class="sec" data-act="det-oir">▶ Escuchar otra vez</button><button class="pri" data-act="det-ya">${e.i + 1 < e.l.length ? 'Siguiente frase' : 'Ver resultado'}</button></div>`
      : `${crono()}${voces().length ? '' : `<p class="info">Este ordenador no tiene voz en inglés. Lee la frase una vez, tápala y escríbela: <span lang="en">${A.esc(e.l[e.i])}</span></p>`}<button class="sec" id="det-oir" data-act="det-oir">▶ Escuchar (quedan ${e.n})</button><textarea id="det-txt" rows="3" lang="en" spellcheck="false" data-intro="det-ya" autofocus aria-label="Escribe lo que oyes"></textarea><div class="row"><button class="pri" data-act="det-ya">Comprobar <kbd>Intro</kbd></button></div>`}</section>`; },
    fin: e => `${nota(e.pct)}<ul class="her-res">${e.r.map((r, i) => `<li><span lang="en">${A.esc(e.l[i])}</span><b>${r.pct} %</b></li>`).join('')}</ul>`,
  },
  il: {
    datos: () => { const x = D.DIALOGOS.find(z => z.id === toca('il', D.DIALOGOS.map(y => y.id))[0]); return { id: x.id, paso: 0, i: 0, g: [], r: [], o: x.t.map(() => mezcla([1, 2, 3])), txt: [], ver: false, n: 0 }; },
    x: e => D.DIALOGOS.find(z => z.id === e.id),
    empieza(e) { e.fase = 'haz'; e.v = vozN; cuenta(120, () => this.ya(e)); pinta(); this.oir(e); },
    oir(e) { const x = this.x(e); di(e.paso === 0 ? x.esc : x.t[e.i][0], e.v + (e.paso ? 1 : 0)); },
    ya(e, k) {
      const x = this.x(e);
      if (e.paso === 0 && !e.ver) { callar(); x.gaps.forEach((g, i) => { const w = g.match(/\{(.+?)\}/)[1], v = document.querySelector(`[data-gap="${i}"]`); e.g.push([vale(v && v.value, w, ''), v ? v.value.trim() : '']); }); e.ver = true; return pinta('[data-act=det-ya]'); }
      if (e.paso === 0) { e.ver = false; e.paso = 1; cuenta(270, () => { if (e.paso === 1) { while (e.r.length < x.t.length) e.r.push(false); this.resumen(e); } }); pinta(); return this.oir(e); }
      if (e.paso === 1 && !e.ver) { if (k == null) return; e.eleg = k; e.r.push(e.o[e.i][k] === 1); e.ver = true; callar(); return pinta('[data-act=det-ya]'); }
      if (e.paso === 1) { e.ver = false; if (++e.i >= x.t.length) return this.resumen(e); pinta(); return this.oir(e); }
      e.txt = [(el('det-txt') || {}).value || e.txt[0] || '']; acaba(Math.round(30 * e.g.filter(z => z[0]).length / 3 + 70 * e.r.filter(Boolean).length / x.t.length));
    },
    resumen(e) { e.ver = false; e.paso = 2; callar(); cuenta(75, () => this.ya(e)); pinta(); },
    haz(e) {
      const x = this.x(e), cab = `<p class="eti">${e.paso === 0 ? '1. La situación' : e.paso === 1 ? `2. Conversación con ${x.con} · ${e.i + 1} de ${x.t.length}` : '3. Resumen'}</p>`;
      if (e.paso === 0) return `<section class="panel det-ancho">${cab}${crono()}<p>Escucha y completa. Puedes oírla otra vez.</p><button class="sec" data-act="det-oir">▶ Escuchar otra vez</button>${voces().length ? '' : `<p class="info" lang="en">${A.esc(x.esc)}</p>`}
        <ul class="det-gaps" lang="en">${x.gaps.map((g, i) => { const [a, b] = g.split(/\{.+?\}/), w = g.match(/\{(.+?)\}/)[1]; return `<li>${A.esc(a)}${e.ver ? `<span class="w ${e.g[i][0] ? 'ok' : 'mal'}">${e.g[i][0] || !e.g[i][1] ? '' : `<s>${A.esc(e.g[i][1])}</s> `}${A.esc(w)}</span>` : hueco('', w.length, `data-gap="${i}" data-intro="det-ya"`)}${A.esc(b)}</li>`; }).join('')}</ul>${e.ver ? `<p class="det-mio" lang="en">${A.esc(x.esc)}</p>` : ''}
        <div class="row"><button class="pri" data-act="det-ya">${e.ver ? 'Empezar la conversación' : 'Comprobar'}</button></div></section>`;
      if (e.paso === 1) { const [q, ...r] = x.t[e.i], bien = e.ver && e.r[e.r.length - 1]; return `<section class="panel det-ancho">${cab}${crono()}<div class="det-ojo${e.ver ? '' : ' habla'}" aria-hidden="true"><i></i><i></i><i></i><i></i></div>${e.ver || !voces().length ? `<p class="det-mio" lang="en">${A.esc(q)}</p>` : '<button class="sec" data-act="det-oir">▶ Escuchar otra vez</button>'}
        <p class="lbl">¿Qué contestas?</p><div class="opc">${e.o[e.i].map((z, i) => (e.ver ? `<p class="det-op ya${z === 1 ? ' bien' : e.eleg === i ? ' mal' : ''}" lang="en">${A.esc(r[z - 1])}</p>` : op(r[z - 1], i))).join('')}</div>${e.ver ? `<p class="fb ${bien ? 'ok' : 'no'}">${bien ? 'Bien.' : 'La buena está en verde: contesta a lo que te preguntan.'}</p><div class="row"><button class="pri" data-act="det-ya">${e.i + 1 < x.t.length ? 'Seguir' : 'Hacer el resumen'}</button></div>` : ''}</section>`; }
      return `<section class="panel det-ancho">${cab}${crono()}<p>Resume la conversación: quiénes, qué problema había y en qué quedaron.</p><textarea id="det-txt" rows="7" lang="en" spellcheck="false" autofocus aria-label="Tu resumen"></textarea><div class="row"><span class="tenue" id="det-n">0 palabras · intenta llegar a 50</span><button class="pri" data-act="det-ya">Terminar</button></div></section>`;
    },
    fin(e) { const x = this.x(e); return `${nota(e.pct, `${e.g.filter(z => z[0]).length} de 3 huecos y ${e.r.filter(Boolean).length} de ${x.t.length} respuestas.`)}<p class="lbl">Tu resumen</p><p class="det-mio" lang="en">${A.esc(e.txt[0] || '—')}</p>${datosTexto(e.txt[0], 75)}<p class="lbl">Uno de nivel alto</p><p lang="en">${A.esc(x.res)}</p>`; },
  },
  wf: escribir(fotos(2, 60, 0, 40)),
  iw: escribir(() => { const [a, b] = uno('iw', D.ESCRIBE); return [{ t: a, seg: 300, meta: 130 }, { t: b, seg: 180, meta: 80 }]; }),
  ws: escribir(() => [{ t: uno('ws', D.MUESTRA), prep: 30, seg: 300, meta: 140 }]),
  sf: hablar(fotos(1, 90, 20)),
  rh: hablar(() => { const [t, ...q] = uno('rh', D.LEE_HABLA); return [{ t, q, prep: 20, seg: 90 }]; }),
  is: hablar(() => { const [tema, ...q] = uno('is', D.HABLA); return q.map(t => ({ t, tema, oir: true, seg: 35 })); }),
  ss: hablar(() => [{ t: uno('ss', D.MUESTRA), prep: 30, seg: 180 }]),
  vo: {
    datos: () => { const v = det().v, hoy = A.today(), due = Object.keys(v).filter(w => H[w] && v[w].d <= hoy).sort((a, b) => v[a].d.localeCompare(v[b].d)).slice(0, 10); return { l: [...due, ...mezcla(D.HUECOS.map(x => x.w).filter(w => !v[w])), ...Object.keys(v).filter(w => H[w] && !due.includes(w))].slice(0, 15), i: 0, r: [], ver: false }; },
    empieza(e) { e.fase = 'haz'; T = null; pinta(); },
    ya(e) { const w = e.l[e.i]; if (e.ver) { e.ver = false; if (++e.i >= e.l.length) return acaba(pct(e.r.filter(Boolean).length, e.l.length)); return pinta(); } e.puso = (el('det-in') || {}).value || ''; e.r.push(vale(e.puso, w, w[0])); marca(w, e.r[e.i]); A.save(); e.ver = true; pinta('[data-act=det-ya]'); },
    haz: e => { const x = H[e.l[e.i]], [a, b] = x.t.split(/\{.+?\}/), ok = e.r[e.i]; return `<section class="panel det-uno"><p class="eti">Palabra ${e.i + 1} de ${e.l.length}</p><p class="det-es">${A.esc(x.es)}</p><p class="det-frase" lang="en">${A.esc(a)}${e.ver ? `<span class="w ${ok ? 'ok' : 'mal'}">${ok || !e.puso ? '' : `<s>${A.esc(x.w[0] + e.puso)}</s> `}${A.esc(x.w)}</span>` : hueco(x.w[0], x.w.length - 1, 'id="det-in" data-intro="det-ya"')}${A.esc(b)}</p>
      <div class="row det-sn">${e.ver ? `<button class="sec" data-act="det-dilo">▶ Oír la frase</button>` : ''}<button class="pri" data-act="det-ya">${e.ver ? 'Siguiente' : 'Comprobar'} <kbd>Intro</kbd></button></div></section>`; },
    fin: e => `${nota(e.pct, 'Las falladas vuelven mañana; las sabidas, dentro de unos días.')}<ul class="det-lista">${e.l.map((w, i) => (e.r[i] ? '' : `<li class="no"><b lang="en">${A.esc(w)}</b><small>${A.esc(H[w].es)}</small></li>`)).join('')}</ul>`,
  },
  of: {
    datos: () => ({}), empieza(e) { e.fase = 'fin'; e.pct = null; pinta(); }, haz: () => '',
    fin: () => `<h3>Haz el test de práctica oficial</h3><ol class="pasos"><li>Cierra lo demás y quítate los auriculares, como el día del examen.</li><li>Ábrelo y entra con tu cuenta de Duolingo English Test.</li><li>Hazlo entero y sin parar. Dura cerca de una hora.</li><li>Vuelve aquí y apunta la nota. Si te da un margen, pon el valor de en medio.</li></ol><p><a class="btn pri" href="${D.FUENTES[3][1]}" target="_blank" rel="noopener">Abrir el test oficial</a></p>${formTest()}`,
  },
};
const FRASES = () => { if (!FRASES.l) FRASES.l = [...D.HUECOS.map(x => x.f), ...D.TEXTOS.flatMap(x => frasesDe(completo(x)).map(s => s.trim()).filter(s => { const n = s.split(/\s+/).length; return n >= 6 && n <= 18 && !/['"]/.test(s[0]); })), ...(A.C.DICT || []).map(x => x.text)]; return FRASES.l; };

const TOOL = {
  init(f) { const d = det(), ses = f.m.sesion || 'floja'; f.x = { ses, est: montar(ses, f.m.min, floja(d)), i: 0, res: [], e: null }; clearInterval(reloj); reloj = setInterval(tic, 200); antes = Date.now(); abrir(f); },
  body(f) {
    const x = f.x, e = x.e, tira = x.est.length > 1 ? `<ol class="det-est" aria-label="Pruebas de esta misión">${x.est.map((k, i) => `<li class="${i < x.i ? 'ya' : i === x.i ? 'on' : ''}"${i === x.i ? ' aria-current="step"' : ''}>${PRUEBAS[k].n}</li>`).join('')}</ol>` : '';
    if (!e) {
      const r = x.res.filter(z => z.pct != null);
      return `${tira}<div class="f-fin panel"><h3>Sesión hecha</h3>${r.length ? `<ul class="her-res">${r.map(z => `<li><span>${PRUEBAS[z.k].n}</span><b>${z.pct} %</b></li>`).join('')}</ul>` : ''}<p>Antes de cerrar, di en voz alta una cosa que vas a hacer distinta la próxima vez.</p><div class="row"><button class="sec" data-act="det-mas">Otra prueba</button><button class="pri" data-act="finish">Terminar misión</button></div></div>`;
    }
    const p = PRUEBAS[e.k], ficha = D.PARTES.find(z => z[0] === p.n);
    if (e.fase === 'ini') return `${tira}<section class="panel det-ini"><p class="eti">${SK[p.s] || 'Duolingo'}</p><h3 lang="en">${p.n}</h3><p class="det-q">${p.q}</p>${ficha ? `<p class="tenue">En el examen: ${ficha[1]} · ${ficha[2]}.</p><p class="ojo">${ficha[4]}</p>` : ''}
      ${PR[e.k].voz ? `<p class="tenue">Chrome te pedirá permiso para el micrófono. La grabación se borra al salir.</p>${SR ? `<label class="radio"><input type="checkbox" data-chg="det-voz"${det().voz ? ' checked' : ''}><span><b>Pasar mi voz a texto</b><small>Para ver tus palabras y copiarlas. Chrome la envía a su servicio de Internet.</small></span></label>` : ''}` : ''}
      <div class="row izqda"><button class="pri grande" data-act="det-empieza">Empezar</button><button class="ghost" data-act="det-sig">Saltar</button></div></section>`;
    if (e.fase === 'rev') return tira + PR[e.k].rev(e);
    if (e.fase === 'fin') return `${tira}<section class="panel det-fin">${e.k === 'of' ? '' : `<p class="eti" lang="en">${p.n}</p>`}${PR[e.k].fin(e)}${btnSig(f)}</section>`;
    return tira + PR[e.k].haz(e);
  },
};

// ---------- Pantalla «Duolingo» ----------
const prog = () => (A.P().programas || []).find(p => p.id === 'det') || null;
const meta = () => det().meta || (prog() || {}).meta || 125;
const proximo = d => ((prog() || {}).examenes || []).find(x => x >= d) || null;
const formTest = () => `<form data-form="det-test" class="det-form"><p class="lbl">Apuntar una nota</p><label>Día<input type="date" name="d" value="${A.today()}" max="${A.today()}" required></label><label>Tipo<select name="t"><option value="p">Práctica</option><option value="e">Examen</option></select></label>${[['s', 'Speaking'], ['w', 'Writing'], ['r', 'Reading'], ['l', 'Listening']].map(([k, n]) => `<label>${n}<input type="number" name="${k}" min="10" max="160" step="5" required></label>`).join('')}<button class="pri">Guardar</button></form>`;
function grafica(ts, m) {
  const t = ts.slice(-12), W = 640, Hh = 230, x = i => (t.length === 1 ? W / 2 : 54 + (i * (W - 100)) / (t.length - 1)), lo = Math.min(90, ...t.map(total)) - 5, y = v => 18 + ((160 - v) * (Hh - 52)) / (160 - lo);
  const raya = (v, n, c) => `<line x1="40" x2="${W - 8}" y1="${y(v)}" y2="${y(v)}" class="${c}"/><text x="${W - 8}" y="${y(v) - 6}" text-anchor="end" class="det-gt">${n}</text>`;
  return `<svg class="det-graf" viewBox="0 0 ${W} ${Hh}" role="img" aria-label="Tus notas: ${t.map(z => `${A.E.fmtShort(z.d)}, ${total(z)}`).join('; ')}">${raya(125, 'USF prefiere 125', 'usf')}${m !== 125 ? raya(m, `Tu meta: ${m}`, 'meta') : ''}
    <polyline points="${t.map((z, i) => `${x(i)},${y(total(z))}`).join(' ')}"/>${t.map((z, i) => `<circle cx="${x(i)}" cy="${y(total(z))}" r="${z.t === 'e' ? 8 : 5.5}"/><text x="${x(i)}" y="${y(total(z)) - 14}" text-anchor="middle" class="det-gn">${total(z)}</text><text x="${x(i)}" y="${Hh - 8}" text-anchor="middle" class="det-gt">${A.E.fmtShort(z.d)}</text>`).join('')}</svg>`;
}
function horas(d) {
  const p = prog(), hechas = {}; let h = 0;
  for (const l of A.st.log) if (l.s === 'det') { h += l.min; if (l.x) hechas[l.x] = (hechas[l.x] || 0) + l.min; }
  let quedan = 0; if (p && d <= p.hasta) { const c = A.ctx(d); for (const z of A.E.forecast(c, d, A.E.diffDays(d, p.hasta) + 1)) for (const m of z.missions) if (m.s === 'det') quedan += m.min; }
  const hoy = A.st.log.filter(l => l.s === 'det' && l.d === d).reduce((a, l) => a + l.min, 0);
  return { h, quedan: Math.max(0, quedan - hoy), por: hechas };
}
function vista() {
  const d = A.today(), x = det(), ts = x.tests.filter(total).sort((a, b) => a.d.localeCompare(b.d)), u = ts[ts.length - 1], m = meta(), pr = proximo(d), H0 = horas(d), fl = floja(x), n = u ? total(u) : null, rest = pr ? A.E.diffDays(d, pr) : null;
  const tabla = D.PARTES.map(p => { const k = Object.keys(PRUEBAS).find(z => PRUEBAS[z].n === p[0]), r = x.res.filter(z => z.k === k).slice(-5); return `<tr><th scope="row" lang="en">${p[0]}<small>${p[3]}</small></th><td>${p[1]}<small>${p[2]}</small></td><td class="det-cons">${p[4]}</td><td class="num">${r.length ? `${Math.round(r.reduce((a, z) => a + z.pct, 0) / r.length)} %` : '—'}</td><td><button class="mini" data-act="det-prueba" data-k="${k}" aria-label="Practicar ${p[0]}">Practicar</button></td></tr>`; }).join('');
  return `<h1 class="titulo">Duolingo English Test</h1>
    <div class="det-cab"><div><span class="num">${rest === null ? '—' : rest === 0 ? 'Hoy' : rest}</span><span>${rest === null ? 'Sin exámenes previstos' : rest === 0 ? 'es tu examen. Tranquilo y sin prisa' : `día${rest === 1 ? '' : 's'} para el próximo examen, el ${A.fmtMid(pr)}`}</span></div>
      <div><span class="num">${n || '—'}</span><span>${n ? `tu última nota. ${n >= m ? 'Has llegado a tu meta' : `Te faltan ${m - n} puntos para ${m}`}` : `tu meta es ${m}. Haz un test de práctica para saber de dónde partes`}</span></div>
      <div><span class="num">${Math.round(H0.h / 60 * 10) / 10 || 0} h</span><span>hechas${H0.quedan ? ` y unas ${Math.round(H0.quedan / 60)} h más en tu plan` : ''}</span></div></div>
    <section class="panel det-ya"><h2>Entrenar ahora</h2><p class="tenue">Sesiones de 25 minutos con varias pruebas. ${ts.length || x.res.length ? `Tu destreza más floja ahora es <b>${SK[fl]}</b>.` : 'Las de tu plan diario salen solas en «Hoy».'}</p><div class="det-sks">${Object.entries(SK).map(([k, v]) => `<button class="sec grande${k === fl && (ts.length || x.res.length) ? ' floja' : ''}" data-act="det-sesion" data-k="${k}">${v}<small>${H0.por[k] ? A.E.fmtDur(H0.por[k]) : 'sin empezar'}</small></button>`).join('')}<button class="sec grande" data-act="det-sesion" data-k="vocab">Vocabulario<small>${Object.keys(x.v).length} de ${D.HUECOS.length} vistas</small></button><button class="pri grande" data-act="det-sesion" data-k="test">Test oficial<small>1 hora, gratis</small></button></div></section>
    <div class="dos"><section class="panel"><h2>Tus notas</h2>${ts.length ? grafica(ts, m) : '<p class="vacio">Aquí verás cómo sube tu nota. Haz el test de práctica oficial y apunta el resultado.</p>'}
      ${ts.length ? `<table class="tabla det-notas"><thead><tr><th>Día</th><th>Total</th><th>S</th><th>W</th><th>R</th><th>L</th><th></th></tr></thead><tbody>${ts.slice(-6).reverse().map(t => `<tr><td>${A.E.fmtShort(t.d)}${t.t === 'e' ? ' · examen' : ''}</td><td><b>${total(t)}</b></td><td>${t.s}</td><td>${t.w}</td><td>${t.r}</td><td>${t.l}</td><td><button class="mini" data-act="det-borra" data-id="${t.id}" aria-label="Borrar la nota del ${A.E.fmtShort(t.d)}">Borrar</button></td></tr>`).join('')}</tbody></table>` : ''}${formTest()}
      <label class="det-meta">Mi meta<input type="number" min="60" max="160" step="5" value="${m}" data-chg="det-meta"></label></section>
    <section class="panel"><h2>Cómo se sube la nota</h2><ul class="como"><li><b>La nota total es la media de las cuatro destrezas.</b> Subir 20 puntos en la más floja sube 5 la total.</li><li><b>Un hueco en blanco vale cero.</b> Escribe o di siempre algo.</li><li><b>Al escribir y al hablar</b> cuentan el contenido, el orden, el vocabulario de nivel alto, la gramática variada y la fluidez.</li><li><b>En el dictado</b>, una palabra que falta resta más que una mal escrita.</li><li><b>Haz un test oficial cada cuatro o cinco días</b> y deja que la nota decida qué reforzar.</li></ul>
      <h3>El día del examen</h3><ul class="como">${D.DIA.map(z => `<li>${z}</li>`).join('')}</ul><p class="tenue">Puedes comprar como mucho tres intentos cada 30 días. La nota tarda hasta 2 días y vale 2 años.</p></section></div>
    <section class="panel det-partes"><h2>El examen, parte a parte</h2><p class="tenue">Dura cerca de una hora y se adapta a tu nivel: si se pone difícil, es buena señal.</p><table class="tabla"><thead><tr><th>Prueba</th><th>En el examen</th><th>Consejo</th><th class="num">Tu media</th><th></th></tr></thead><tbody>${tabla}</tbody></table>
      <p class="fuente">Comprobado el 17 dic 2026 en ${D.FUENTES.map(([t, h]) => `<a href="${h}" target="_blank" rel="noopener">${t}</a>`).join(', ')}. Los textos, las frases y los dibujos de Rumbo son propios, no del examen.</p></section>`;
}

export function setup(api) {
  A = api;
  if (typeof speechSynthesis !== 'undefined') speechSynthesis.getVoices();
  const suelta = (k, min) => { const p = PRUEBAS[k]; A.openFocus({ id: `free:det:${k}`, kind: 'free', s: 'det', n: p.n, min: min || p.min, tool: 'det', sesion: `t:${k}` }); };
  const ya = i => { const e = est(); if (!e) return; const p = PR[e.k]; if (p.pasa) { if (e.fase === 'prep') { e.listo = true; p.empieza(e); } else if (e.fase === 'haz') p.pasa(e); } else if (p.ya && e.fase === 'haz') p.ya(e, i); };
  let arr = false;
  const marcaSel = e => document.querySelectorAll('#fbody [data-w]').forEach(s => s.classList.toggle('sel', +s.dataset.w >= e.m[0] && +s.dataset.w <= e.m[1]));
  document.addEventListener('pointerdown', ev => { const w = ev.target.closest && ev.target.closest('.marcar [data-w]'), e = est(); if (!w || !e) return; ev.preventDefault(); const i = +w.dataset.w; arr = true; e.a = e.m && e.m[0] === e.m[1] && e.m[0] !== i ? e.m[0] : i; e.m = [Math.min(e.a, i), Math.max(e.a, i)]; marcaSel(e); });
  document.addEventListener('pointerover', ev => { if (!arr) return; const w = ev.target.closest && ev.target.closest('.marcar [data-w]'), e = est(); if (!w || !e) return; const i = +w.dataset.w; e.m = [Math.min(e.a, i), Math.max(e.a, i)]; marcaSel(e); });
  document.addEventListener('pointerup', () => { arr = false; });
  document.addEventListener('input', ev => {
    const e = est(), t = ev.target; if (!e) return;
    if (t.id === 'det-txt') { if (e.txt) e.txt[e.j || 0] = t.value; const n = el('det-n'); if (n) n.textContent = n.textContent.replace(/^\d+ palabras?/, (k => `${k} palabra${k === 1 ? '' : 's'}`)(palabrasDe(t.value).length)); }
    if (t.dataset.ct !== undefined) { e.v[t.dataset.ct] = t.value; if (t.value.length >= t.maxLength) { const l = [...document.querySelectorAll('#fbody [data-ct]')], s = l[l.indexOf(t) + 1]; if (s) s.focus(); } }
    if (t.dataset.sel !== undefined) { if (t.value === '') delete e.sel[t.dataset.sel]; else e.sel[t.dataset.sel] = +t.value; }
  });
  document.addEventListener('keydown', ev => {
    const e = est(); if (!e || document.querySelector('dialog[open]')) return;
    if (e.k === 'rs' && e.fase === 'haz' && /^Arrow(Left|Right)$/.test(ev.key)) { ev.preventDefault(); PR.rs.di(e, ev.key === 'ArrowRight'); }
    else if (ev.key === 'Enter' && !ev.shiftKey && ev.target.dataset && ev.target.dataset.intro) { ev.preventDefault(); ya(); }
    else if (ev.key === 'Backspace' && ev.target.dataset && ev.target.dataset.ct !== undefined && !ev.target.value) { const l = [...document.querySelectorAll('#fbody [data-ct]')], a = l[l.indexOf(ev.target) - 1]; if (a) { ev.preventDefault(); a.focus(); } }
  });
  return {
    views: { duolingo: vista }, tools: { det: TOOL },
    acts: {
      'det-empieza': async () => { const e = est(); if (!e) return; if (PR[e.k].voz) { await abreMicro(); if (est() !== e) return; } PR[e.k].empieza(e); },
      'det-sig': () => { const e = est(); if (!e) return; if (e.fase === 'rev') apunta(pct(e.ck.filter(Boolean).length, 6)); sigue(); },
      'det-otra': () => { const f = F(), e = est(); if (e.fase === 'rev') apunta(pct(e.ck.filter(Boolean).length, 6)); abrir(f); pinta(); },
      'det-mas': () => { const f = F(), r = RECETA[f.x.ses === 'floja' ? floja(det()) : f.x.ses] || [f.x.est[0]]; f.x.est.push(r[f.x.est.length % r.length]); abrir(f); pinta(); },
      'det-di': b => { const e = est(); if (e && e.k === 'rs' && e.fase === 'haz') PR.rs.di(e, b.dataset.v === '1'); },
      'det-ya': () => ya(), 'det-op': b => ya(+b.dataset.i),
      'det-oir': () => { const e = est(); if (e && PR[e.k].oir) PR[e.k].oir(e); },
      'det-dilo': () => { const e = est(); if (e) di(H[e.l[e.i]].f, vozN); },
      'det-ck': b => { const e = est(), i = +b.dataset.i; e.ck[i] = !e.ck[i]; b.classList.toggle('on', e.ck[i]); b.setAttribute('aria-pressed', !!e.ck[i]); },
      'det-copia': () => {
        const e = est(), h = !!PR[e.k].voz, t = `Eres examinador del Duolingo English Test. Esto es ${h ? 'la transcripción de mi respuesta hablada' : 'mi respuesta escrita'} en la prueba «${PRUEBAS[e.k].n}». Mírala con los criterios oficiales: contenido, coherencia, vocabulario y gramática.\nDame, en español y breve:\n1. Una nota orientativa de 10 a 160 y por qué.\n2. Los cinco errores que más restan, con la frase corregida.\n3. Mi respuesta mejorada a nivel C1, con mis mismas ideas.\n4. Tres expresiones que me sirvan para otras preguntas.\n\n${e.p.map((p, i) => `PREGUNTA: ${p.img ? `describe esta imagen (${D.ESCENAS.find(z => z.id === p.img).modelo})` : [p.t, ...(p.q || [])].join(' ')}\nMI RESPUESTA: ${e.txt[i] || '(nada)'}`).join('\n\n')}`;
        navigator.clipboard.writeText(t).then(() => A.toast('Copiado. Pégalo en un chat con Claude.'), () => A.toast('No he podido copiarlo. Selecciona el texto y cópialo a mano.'));
      },
      'det-prueba': b => suelta(b.dataset.k),
      'det-sesion': b => { const k = b.dataset.k; A.openFocus({ id: `free:det:${k}`, kind: 'free', s: 'det', n: mision(k, 'speaking').n, min: k === 'test' ? 60 : 25, tool: 'det', sesion: k }); },
      'det-borra': b => { const d = det(), t = d.tests.find(z => z.id === b.dataset.id); d.tests = d.tests.filter(z => z !== t); A.save(); A.render(); A.toast('Nota borrada.', () => { det().tests.push(t); A.save(); A.render(); }); },
    },
    chg: { 'det-voz': x => { det().voz = x.checked; A.save(); }, 'det-meta': x => { const v = Math.round(+x.value / 5) * 5; if (v >= 60 && v <= 160) { det().meta = v; A.save(); A.render(); } } },
    forms: { 'det-test': f => {
      const v = k => Math.round(+f.elements[k].value / 5) * 5, t = { id: A.uid('d'), d: f.elements.d.value, t: f.elements.t.value, s: v('s'), w: v('w'), r: v('r'), l: v('l') };
      if (!total(t)) return; det().tests.push(t); A.save(); A.toast(`Apuntado: ${total(t)}. ${total(t) >= meta() ? 'Has llegado a tu meta.' : `Lo que más suma ahora: ${SK[floja(det())]}.`}`);
      if (F()) { f.reset(); F().x.res.push({ k: 'of', pct: null }); } else A.render();
    } },
    pickProg: (pr, sesion, date) => (pr.id === 'det' ? mision(sesion, floja(det()), (x => (x && x !== date ? A.E.fmtShort(x) : ''))((pr.examenes || []).find(z => z >= date))) : {}),
  };
}
