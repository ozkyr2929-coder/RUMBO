// Rumbo · ManageBac. Lee el calendario de ManageBac (formato .ics) y lo convierte en entregas y exámenes.
// ManageBac no deja que otras páginas lo lean: lo trae el ayudante del Mac (127.0.0.1) o un .ics arrastrado.
// Aquí no se guarda ningún enlace ni dato personal: todo llega del Mac del alumno y se queda en su navegador.

export const AYUDANTE = 'http://127.0.0.1:47831/managebac.ics';

const desdobla = t => t.replace(/\r\n/g, '\n').replace(/\n[ \t]/g, '');
const texto = v => v.replace(/\\n/gi, ' ').replace(/\\([,;\\])/g, '$1').replace(/\s+/g, ' ').trim();

/** Eventos del .ics: { uid, n, desc, fecha 'AAAA-MM-DD', hora 'HH:MM' | null }. */
export function leeIcs(ics) {
  const out = [];
  for (const b of desdobla(String(ics || '')).split('BEGIN:VEVENT').slice(1)) {
    const ev = b.split('END:VEVENT')[0], campo = k => { const m = ev.match(new RegExp(`^${k}(?:;[^:\\n]*)?:(.*)$`, 'm')); return m ? m[1] : ''; };
    const ini = campo('DTSTART').trim(), m = ini.match(/^(\d{4})(\d{2})(\d{2})(?:T(\d{2})(\d{2}))?/);
    if (!m) continue;
    out.push({ uid: campo('UID').trim() || `${m[0]}-${out.length}`, n: texto(campo('SUMMARY')), desc: texto(campo('DESCRIPTION')),
      fecha: `${m[1]}-${m[2]}-${m[3]}`, hora: m[4] && !(m[4] === '00' && m[5] === '00') ? `${m[4]}:${m[5]}` : null });
  }
  return out;
}

// El calendario no dice la clase: se deduce del título (prefijos de los profes y palabras del temario).
const REGLAS = [
  ['ee', /extended essay|monograf/i],
  ['lengua', /espa[ñn]ol|l&l|cuesti[oó]n global|ensayo ns|borrador ensayo|oral individual|prueba 1\b|ant[ií]gona|bernarda|coplas|cr[oó]nica/i],
  ['tok', /\btok\b|\btdc\b|teor[ií]a del conocimiento|draft essay|essay outline|exhibition|exposici[oó]n de tok/i],
  ['economics', /^eco|econom|exchange rate|tariff|quota|\bped\b|\byed\b|\bpes\b|fiscal|monetary|supply-side|global economy|portfolio|aggregate|externalit/i],
  ['business', /^bma|business|swot|steeple|ansoff|ratio|cash ?flow|leadership|organi[sz]ation|hr management|force field|break-even|depreciation|stakeholder|marketing mix/i],
  ['mates', /^mat\b|matem|probabilid|estad[ií]stic|trigonom|voronoi|distribuci[oó]n normal|ejercicio normal|venn|pearson|e\(x\)/i],
  ['ingles', /^eng|english|paper [12] formative|reading|listening|formal letter|article|debate speech|glossary/i],
  ['ess', /\bess\b|ambiental|tema \d+\.? parcial|atm[oó]sfera|biodiversi|ecosistem|clima/i],
];
export function asignatura(n) { for (const [s, re] of REGLAS) if (re.test(n)) return s; return 'otro'; }

const EXAMEN = /(^|[^a-z])exam(en)?([^a-z]|$)|parcial|\bmock\b|test contenidos|paper [123](?! formative)\b|control tema/i;
const GRANDE = /internal|\bia\b|essay|ensayo|extended|draft|borrador|final version|portfolio|commentary|evaluaci[oó]n interna/i;
export const esExamen = n => EXAMEN.test(n) && !/practice|formative|ejercicio/i.test(n);

/** Lo que viene de ManageBac y no está ya en el plan (el plan marca con `mb` las suyas), de hoy en adelante. */
export function convierte(eventos, plan, hoy) {
  const enPlan = new Set([...(plan.entregas || []), ...(plan.examenes || [])].map(x => x.mb).filter(Boolean).map(String));
  const entregas = [], examenes = [];
  for (const ev of eventos) {
    if (ev.fecha < hoy || enPlan.has(String(ev.uid)) || !ev.n) continue;
    const s = asignatura(ev.n), id = `mb-${ev.uid}`, base = { id, s, n: ev.n, fecha: ev.fecha, hora: ev.hora, mb: String(ev.uid), deMb: true };
    if (esExamen(ev.n)) { examenes.push({ ...base, tipo: 'examen' }); continue; }
    const pasos = GRANDE.test(ev.n)
      ? [{ id: `${id}-1`, n: 'Preparar y hacer la mayor parte', min: 50 }, { id: `${id}-2`, n: 'Revisar y entregar en ManageBac', min: 30 }]
      : [{ id: `${id}-1`, n: 'Hacerla y entregarla en ManageBac', min: 35 }];
    entregas.push({ ...base, pasos, nota: ev.desc ? ev.desc.slice(0, 220) : undefined });
  }
  return { entregas, examenes };
}

/** Pide el calendario al ayudante del Mac. Devuelve { eventos, actualizado } o lanza un error. */
export async function pideAlAyudante(ms = 5000) {
  const ac = new AbortController(), t = setTimeout(() => ac.abort(), ms);
  try {
    const r = await fetch(AYUDANTE, { signal: ac.signal, cache: 'no-store' });
    if (!r.ok) throw new Error(`El ayudante responde ${r.status}`);
    const ics = await r.text();
    return { eventos: leeIcs(ics), actualizado: r.headers.get('X-Rumbo-Actualizado') || null };
  } finally { clearTimeout(t); }
}

// ---------- Ejercicios de ManageBac: las fichas de los profes, servidas por el ayudante del Mac ----------
export const BASE = 'http://127.0.0.1:47831';
export const ficha = ruta => `${BASE}/ficha/${ruta.split('/').map(encodeURIComponent).join('/')}`;

export async function pideEjercicios(ms = 5000) {
  const ac = new AbortController(), t = setTimeout(() => ac.abort(), ms);
  try { const r = await fetch(`${BASE}/ejercicios.json`, { signal: ac.signal, cache: 'no-store' }); if (!r.ok) throw new Error(r.status); return await r.json(); }
  finally { clearTimeout(t); }
}

const dias = (a, b) => Math.round((Date.parse(b) - Date.parse(a)) / 864e5);
/** Para un bloque de estudio: una ficha sin hacer de esa asignatura que quepa (primero las que traen solución).
 *  Las fichas de ManageBac van siempre antes que el material propio de Rumbo; los días siguientes avanzan por la lista. */
export function elige(banco, hechos, s, z, dia, hoy) {
  const c = (banco || []).filter(x => x.s === s && !(hechos || {})[x.id] && x.min <= z + 10).sort((a, b) => b.conSolucion - a.conSolucion);
  const k = Math.max(0, dias(hoy, dia));
  if (!c.length) return null;
  const x = c[k % c.length];
  return { n: `ManageBac: ${x.n}`, tool: 'mbx', t: x.id, why: x.conSolucion ? 'Ficha de tu profe, con la solución oficial.' : 'Ficha de tu profe en ManageBac.' };
}

let A = null;
const banco = () => (A && A.st.mbx) || [];
const TOOL = {
  init(f) { f.x = { ej: banco().find(x => x.id === f.t) || null }; },
  body(f) {
    const x = f.x.ej, esc = A.esc;
    if (!x) return '<section class="panel"><p>No encuentro esta ficha. Comprueba en Ajustes que ManageBac está conectado.</p></section>';
    const b = (r, t, pri) => r ? `<button class="${pri ? 'pri' : 'ghost'}" data-act="mbx-abre" data-u="${esc(ficha(r))}">${t}</button>` : '';
    const pasos = x.enunciado
      ? ['Abre la ficha de tu profe y hazla con el reloj, como en el examen. Escribe a mano o en un documento.',
        x.solucion || /with.answers/i.test(x.enunciado) ? 'Cuando acabes, abre la solución oficial y corrígete con otro color.' : 'No trae solución: repasa tus respuestas con los apuntes y apunta las dudas para clase.',
        'Lo que hayas fallado, apúntalo como error para repasarlo. Después, pulsa «Terminar misión».']
      : ['Es un examen del cole con su markscheme. Tapa las respuestas y contesta cada pregunta tú primero.',
        'Después destapa y compara: ¿qué puntos te habrían dado?', 'Lo que hayas fallado, apúntalo como error. Después, pulsa «Terminar misión».'];
    return `<section class="panel mbx"><p class="eti">${esc(A.sname(x.s))} · de ManageBac</p><h3>${esc(x.n)}</h3>
      <ol class="mbx-pasos">${pasos.map(p => `<li>${p}</li>`).join('')}</ol>
      <div class="row">${x.enunciado ? b(x.enunciado, 'Abrir la ficha', true) : b(x.solucion, 'Abrir el examen', true)}${b(x.extra, 'Abrir las preguntas')}${x.enunciado ? b(x.solucion, 'Ver la solución') : ''}</div>
      <p class="tenue">Tarea de ManageBac: ${esc(x.tarea)}. Las fichas se abren desde este Mac.</p></section>`;
  },
};

export function setup(api) {
  A = api;
  const hacer = x => api.openFocus({ id: `free:${x.id}`, kind: 'free', s: x.s, n: `ManageBac: ${x.n}`, min: x.min, tool: 'mbx', t: x.id });
  return {
    tools: { mbx: TOOL },
    acts: {
      'mbx-abre': b => { window.open(b.dataset.u, '_blank', 'noopener'); },
      'mbx-hacer': b => { const x = banco().find(z => z.id === b.dataset.id); if (x) hacer(x); },
    },
    panels: {
      asignatura(s) {
        const xs = banco().filter(x => x.s === s); if (!xs.length) return '';
        const h = api.st.mbxHechos || {}, quedan = xs.filter(x => !h[x.id]), ver = [...quedan, ...xs.filter(x => h[x.id])].slice(0, 8);
        return `<section class="panel"><h2>Fichas de ManageBac</h2><p class="tenue">${quedan.length} de ${xs.length} sin hacer. Son las de tus profes; Rumbo te las va poniendo en el plan.</p>
          <ul class="mbx-lista">${ver.map(x => `<li class="${h[x.id] ? 'ya' : ''}"><span>${h[x.id] ? '✓ ' : ''}${api.esc(x.n)}<small>${x.min} min${x.conSolucion ? ' · con solución' : ''}</small></span><button class="mini" data-act="mbx-hacer" data-id="${x.id}">${h[x.id] ? 'Repetir' : 'Hacer'}</button></li>`).join('')}</ul></section>`;
      },
    },
  };
}
