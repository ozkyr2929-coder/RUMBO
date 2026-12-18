// Rumbo · «Mi semana» (tu horario de estudio), el asistente de 5 preguntas y la visita guiada.
import { DEFAULT_WEEK, HOLIDAY, DEFAULT_EVENTS, toMin, hhmm, fmtDur } from './engine.js';

const DIAS = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo'];
const DC3 = ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom'];
const HORA = /^([01]\d|2[0-3]):[0-5]\d$/;
const copy = x => JSON.parse(JSON.stringify(x));
const m24 = t => { const m = toMin(t); return m < 240 ? m + 1440 : m; }; // las 00:30 van después de las 23:59
const okW = w => w && HORA.test(w.from || '') && HORA.test(w.to || '') && toMin(w.to) > toMin(w.from);

// ---------- Reglas (puras: tienen pruebas en tests/semana.test.js) ----------
export function limiteNoche(eventos) {
  const d = (eventos || []).find(e => /dormir|acuest/i.test(e.n || '') && HORA.test(e.at || ''));
  const bed = d ? m24(d.at) : 1440;
  return { bed: d ? d.at : '00:00', lim: Math.min(23 * 60, bed - 60) };
}
export const minutos = w => (okW(w) ? toMin(w.to) - toMin(w.from) : 0);
export const horasSemana = week => week.reduce((a, d) => a + d.filter(w => !w.light).reduce((b, w) => b + minutos(w), 0), 0);
export const horasLigeras = week => week.reduce((a, d) => a + d.filter(w => w.light).reduce((b, w) => b + minutos(w), 0), 0);
function llegada(eventos, d) {
  const e = (eventos || []).find(x => x.cole && (x.dias || []).includes(d) && /casa|lleg/i.test(x.n || '') && HORA.test(x.at || ''));
  return e ? toMin(e.at) : null;
}
export function entreno(eventos, d) {
  const e = (eventos || []).find(x => (x.dias || []).includes(d) && /entren/i.test(x.n || '') && HORA.test(x.at || ''));
  if (!e) return null;
  const fin = /hasta las (\d{1,2}):(\d{2})/i.exec(e.n), a = toMin(e.at);
  return { a, b: fin ? +fin[1] * 60 + +fin[2] : a + 90 };
}
// Devuelve los errores (no dejan guardar) y los avisos (solo informan) de cada campo.
export function validar(week, holiday, eventos) {
  const errors = {}, warns = {}, { bed, lim } = limiteNoche(eventos);
  const check = (list, key, d) => list.forEach((w, i) => {
    const k = key + i;
    if (!HORA.test(w.from || '') || !HORA.test(w.to || '')) { errors[k] = 'Escribe las dos horas (por ejemplo, 18:30).'; return; }
    const a = toMin(w.from), b = toMin(w.to);
    if (b <= a) { errors[k] = 'La hora de fin tiene que ser después de la de inicio.'; return; }
    if (b - a < 20) { errors[k] = 'Un rato de estudio dura al menos 20 minutos.'; return; }
    if (b > lim) { errors[k] = `Te acuestas a las ${bed}: Rumbo no pone nada después de las ${hhmm(lim)}.`; return; }
    if (list.some((v, j) => j !== i && okW(v) && toMin(v.from) < b && a < toMin(v.to))) { errors[k] = 'Se pisa con otro rato del mismo día.'; return; }
    if (d != null && d < 5) {
      const ll = llegada(eventos, d), en = entreno(eventos, d);
      if (ll != null && a < ll) warns[k] = 'A esa hora aún estás en el cole.';
      else if (en && a < en.b && en.a < b) warns[k] = 'Se pisa con el entreno.';
    }
  });
  week.forEach((list, d) => check(list, `d${d}w`, d));
  check(holiday, 'vw', null);
  (eventos || []).forEach((e, i) => {
    if (!String(e.n || '').trim()) errors[`e${i}`] = 'Ponle un nombre.';
    else if (!HORA.test(e.at || '')) errors[`e${i}`] = 'Escribe la hora (por ejemplo, 21:30).';
    else if (!(e.dias || []).length) errors[`e${i}`] = 'Elige al menos un día.';
  });
  const total = horasSemana(week);
  const global = total < 600 ? 'Son menos de 10 horas de estudio a la semana: puede que no llegues a todo.'
    : total > 1500 ? 'Son más de 25 horas de estudio a la semana: cuidado con no dejarte tiempo libre.' : '';
  return { errors, warns, total, global, ok: !Object.keys(errors).length };
}
// Las 5 respuestas del asistente → tu semana. Con las respuestas por defecto sale el horario estándar de Rumbo.
export const RESPUESTAS = { llegada: '18:00', entrena: true, dias: [0, 2], entDe: '19:30', entA: '21:00', cena: '21:30', dormir: '00:00', finde: 'manana', fDe: '10:00', fA: '14:00', examen: '' };
export function semanaDesdeRespuestas(r) {
  const a = { ...RESPUESTAS, ...r }, { lim } = limiteNoche([{ n: 'A dormir', at: a.dormir }]);
  const win = (s, e, light) => (e - s >= 20 ? [light ? { from: hhmm(s), to: hhmm(e), light: true } : { from: hhmm(s), to: hhmm(e) }] : []);
  const ll = toMin(a.llegada), cena = toMin(a.cena), dias = a.entrena ? [...(a.dias || [])].sort() : [];
  const eA = toMin(a.entDe), eB = toMin(a.entA);
  const fh = a.finde === 'tarde' ? ['16:00', '20:00'] : a.finde === 'otro' ? [a.fDe, a.fA] : ['10:00', '14:00'];
  const fw = win(toMin(fh[0]), Math.min(lim, toMin(fh[1])));
  const week = [0, 1, 2, 3, 4, 5, 6].map(d => {
    if (d >= 5) return copy(fw);
    if (dias.includes(d)) {
      const antes = Math.min(eA - 20, cena > ll + 20 ? cena - 10 : eA - 20, lim);
      return [...win(ll + 20, antes), ...win(eB + 30, Math.min(cena - 10, lim)), ...win(Math.max(cena, eB) + 45, lim, true)];
    }
    const s = ll + 30, e = Math.min(cena - 10, lim);
    return win(s, d === 4 ? Math.min(e, s + 120) : e);
  });
  const todos = [0, 1, 2, 3, 4, 5, 6], eventos = [{ dias: [0, 1, 2, 3, 4], at: a.llegada, n: 'Llegas a casa', cole: true }];
  if (dias.length) eventos.push({ dias, at: a.entDe, n: `Entreno hasta las ${a.entA}`, cole: true });
  eventos.push({ dias: todos, at: a.cena, n: 'Cena' }, { dias: [...todos], at: a.dormir, n: 'A dormir' });
  return { week, holiday: copy(fw), eventos };
}
const fmtH = m => { const h = Math.round(m / 30) / 2; return `${Math.floor(h)} h${h % 1 ? ' y media' : ''}`; };

// ---------- Pantallas ----------
let A, draft = null, dirty = false, sel = 0, last = '', paso = 0, ans = null, tourI = 0;
const eff = () => ({ week: A.st.semana || A.P().semana || DEFAULT_WEEK, holiday: A.st.horarioVac || A.P().horarioVacaciones || HOLIDAY, eventos: A.st.eventos || A.P().eventos || DEFAULT_EVENTS });
const getDraft = () => draft || (draft = copy(eff()));
const H0 = 8 * 60, PX = 0.42;
const yy = m => ((Math.min(1440, Math.max(H0, m)) - H0) * PX).toFixed(1);

function vista(dr, v, editable) {
  const axis = [8, 10, 12, 14, 16, 18, 20, 22, 24].map(h => `<span style="top:${yy(h * 60)}px">${h === 24 ? '00' : String(h).padStart(2, '0')}:00</span>`).join('');
  const cols = dr.week.map((list, d) => {
    const ll = d < 5 ? llegada(dr.eventos, d) : null, en = d < 5 ? entreno(dr.eventos, d) : null;
    const blocks = list.map((w, i) => [w, i]).filter(([w]) => okW(w)).map(([w, i]) => {
      const h = (toMin(w.to) - toMin(w.from)) * PX;
      return `<span class="sem-b${w.light ? ' ligero' : ''}${v.errors[`d${d}w${i}`] ? ' mal' : ''}" style="top:${yy(toMin(w.from))}px;height:${h.toFixed(1)}px">${h >= 17 ? `${w.from}–${w.to}` : ''}</span>`;
    }).join('');
    const marks = (dr.eventos || []).filter(e => (e.dias || []).includes(d) && (!e.cole || d < 5) && HORA.test(e.at || '') && !/casa|lleg|entren/i.test(e.n || ''))
      .map(e => `<span class="sem-e${m24(e.at) > 23 * 60 ? ' arriba' : ''}" style="top:${yy(m24(e.at))}px"><i>${e.at === '00:00' ? '' : e.at + ' '}${A.esc(e.n)}</i></span>`).join('');
    const desc = list.filter(okW).map(w => `${w.from} a ${w.to}${w.light ? ' (ligero)' : ''}`).join('; ') || 'sin ratos de estudio';
    const tot = list.filter(w => !w.light).reduce((a, w) => a + minutos(w), 0), lig = list.filter(w => w.light).reduce((a, w) => a + minutos(w), 0);
    return `<div class="sem-col${editable && sel === d ? ' sel' : ''}"${editable ? ` data-act="sem-dia" data-d="${d}"` : ''}>
      ${editable ? `<button class="sem-h" data-act="sem-dia" data-d="${d}" aria-pressed="${sel === d}">${DC3[d]}</button>` : `<span class="sem-h">${DC3[d]}</span>`}
      <div class="sem-cuerpo" role="img" aria-label="${DIAS[d]}: ${desc}">${ll != null ? `<span class="sem-cole" style="height:${yy(ll)}px">Cole</span>` : ''}${en ? `<span class="sem-en" style="top:${yy(en.a)}px;height:${((en.b - en.a) * PX).toFixed(1)}px">Entreno</span>` : ''}${blocks}${marks}</div>
      <span class="sem-tot">${tot ? fmtDur(tot) : '—'}${lig ? `<small>+${lig}′ ligero</small>` : ''}</span></div>`;
  }).join('');
  return `<div class="sem-vis"><div class="sem-eje" aria-hidden="true">${axis}</div>${cols}</div>`;
}
const msg = (v, k) => `<p class="sem-msg${v.errors[k] ? ' err' : v.warns[k] ? ' aviso' : ''}" data-k="${k}" aria-live="polite">${A.esc(v.errors[k] || v.warns[k] || '')}</p>`;
function ventanas(list, key, v) {
  return `<ul class="sem-ws">${list.map((w, i) => {
    const k = key + i;
    return `<li><div class="sem-fila"><label>De <input type="time" value="${A.esc(w.from || '')}" data-chg="sem-w" data-k="${k}" data-f="from"></label>
      <label>a <input type="time" value="${A.esc(w.to || '')}" data-chg="sem-w" data-k="${k}" data-f="to"></label>
      <label class="sem-lig"><input type="checkbox" data-chg="sem-w" data-k="${k}" data-f="light"${w.light ? ' checked' : ''}> Solo tareas ligeras</label>
      <button class="mini" data-act="sem-quitar" data-k="${k}" aria-label="Quitar el rato de ${A.esc(w.from || '')} a ${A.esc(w.to || '')}">Quitar</button></div>${msg(v, k)}</li>`;
  }).join('') || '<li class="tenue">Sin ratos de estudio: día libre.</li>'}</ul>
  <div class="row izqda"><button class="sec" data-act="sem-anadir" data-k="${key}">+ Añadir rato</button></div>`;
}
function barra(v) {
  return `<span>${!dirty ? 'Sin cambios.' : v.ok ? 'Tienes cambios sin guardar.' : 'Hay algo en rojo que revisar antes de guardar.'}</span>
    <button class="ghost" data-act="sem-reset">Volver al horario original</button><button class="sec" data-act="sem-descartar"${dirty ? '' : ' disabled'}>Descartar cambios</button>
    <button class="pri" data-act="sem-guardar"${dirty && v.ok ? '' : ' disabled'}>Guardar</button>`;
}
function resumen(v) {
  return `<p class="sem-total">Unas <b>${fmtH(v.total)}</b> de estudio a la semana${horasLigeras(getDraft().week) ? `, más ${fmtDur(horasLigeras(getDraft().week))} de ratos ligeros` : ''}.</p>${v.global ? `<p class="sem-msg aviso">${A.esc(v.global)}</p>` : ''}`;
}
function vSemana() {
  const dr = getDraft(), v = validar(dr.week, dr.holiday, dr.eventos);
  const otros = [0, 1, 2, 3, 4, 5, 6].filter(d => d !== sel).map(d => `<label class="sem-chk"><input type="checkbox" class="sem-cp" value="${d}"> ${DC3[d]}</label>`).join('');
  const evs = dr.eventos.map((e, i) => `<li><div class="sem-fila"><input value="${A.esc(e.n)}" data-chg="sem-e" data-i="${i}" data-f="n" aria-label="Nombre" class="sem-nom">
      <input type="time" value="${A.esc(e.at)}" data-chg="sem-e" data-i="${i}" data-f="at" aria-label="Hora de «${A.esc(e.n)}»">
      <span class="sem-dias" role="group" aria-label="Días de «${A.esc(e.n)}»">${DC3.map((x, d) => `<label class="sem-chk"><input type="checkbox" data-chg="sem-e" data-i="${i}" data-f="dia" data-d="${d}"${(e.dias || []).includes(d) ? ' checked' : ''}> ${x}</label>`).join('')}</span>
      <label class="sem-chk"><input type="checkbox" data-chg="sem-e" data-i="${i}" data-f="cole"${e.cole ? ' checked' : ''}> Solo días de cole</label>
      <button class="mini" data-act="sem-ev-quitar" data-i="${i}" aria-label="Quitar «${A.esc(e.n)}»">Quitar</button></div>${msg(v, `e${i}`)}</li>`).join('');
  return `<p class="miga"><a href="#ajustes">Ajustes</a> / Mi semana</p><h1 class="titulo">Mi semana</h1>
    <p class="tenue intro">Cuándo estudias cada día. Rumbo reparte las misiones dentro de estos ratos y nunca después de las ${hhmm(limiteNoche(dr.eventos).lim)}. Elige un día para cambiarlo.</p>
    <div class="sem">
      <section class="panel sem-izq"><div id="sem-vis">${vista(dr, v, true)}${resumen(v)}</div>
        <p class="sem-ley"><span><b class="sem-lb"></b>Estudio</span><span><b class="sem-lb ligero"></b>Solo Mates y repaso</span><span><b class="sem-lb en"></b>Entreno</span><span><b class="sem-lb cole"></b>Cole</span></p></section>
      <section class="panel sem-ed"><h2>${DIAS[sel]}</h2><p class="tenue">«Solo tareas ligeras» es para ratos cortos o de noche: ahí solo van el ejercicio de Mates y el repaso de 10 minutos.</p>
        ${ventanas(dr.week[sel], `d${sel}w`, v)}
        <details class="sem-copiar"><summary>Copiar el ${DIAS[sel].toLowerCase()} a otros días</summary><div class="row izqda">${otros}<button class="mini" data-act="sem-copiar">Copiar</button></div></details></section>
    </div>
    <div class="dos"><section class="panel"><h2>Vacaciones (de lunes a viernes)</h2><p class="tenue">Los fines de semana usan el horario de sábado y domingo.${(A.P().vacaciones || []).filter(x => x.horario).map(x => ` En ${A.esc(x.n)} manda el horario de tu plan, con tardes; si cambias estas horas, mandan las tuyas.`).join('')}</p>${ventanas(dr.holiday, 'vw', v)}</section>
      <section class="panel"><h2>Tu rutina</h2><p class="tenue">Se ven en la línea del día. «Llegas a casa» y «Entreno hasta las…» sirven además para avisarte si un rato no cuadra.</p><ul class="sem-evs">${evs}</ul>
        <div class="row izqda"><button class="sec" data-act="sem-ev-anadir">+ Añadir</button></div></section></div>
    <div class="sem-barra" id="sem-barra">${barra(v)}</div>`;
}
function refresh() { // sin repintar los campos: así no pierdes el foco mientras escribes
  const dr = getDraft(), v = validar(dr.week, dr.holiday, dr.eventos), box = document.getElementById('sem-vis'), b = document.getElementById('sem-barra');
  if (box) box.innerHTML = vista(dr, v, true) + resumen(v);
  if (b) b.innerHTML = barra(v);
  document.querySelectorAll('.sem-msg[data-k]').forEach(p => { const k = p.dataset.k; p.textContent = v.errors[k] || v.warns[k] || ''; p.className = `sem-msg${v.errors[k] ? ' err' : v.warns[k] ? ' aviso' : ''}`; });
}
const listOf = k => { const m = /^d(\d)w$/.exec(k); return m ? getDraft().week[+m[1]] : getDraft().holiday; };
const parseK = k => { const m = /^(d\d+w|vw)(\d+)$/.exec(k); return m ? { list: listOf(m[1]), i: +m[2] } : null; };
const focusSel = s => setTimeout(() => { const el = document.querySelector(s); if (el) el.focus(); }, 0);

// ---------- Asistente (primer día sin plan) ----------
const PASOS = 5;
function vAsistente() {
  const a = ans || (ans = copy(RESPUESTAS)), t = (f, lab) => `<label class="sem-camp">${lab}<input type="time" value="${A.esc(a[f])}" data-chg="sem-r" data-f="${f}"></label>`;
  const radio = (f, val, lab, sub) => `<label class="radio"><input type="radio" name="sem-${f}" value="${val}" data-chg="sem-r" data-f="${f}"${String(a[f]) === String(val) ? ' checked' : ''}><span><b>${lab}</b>${sub ? `<small>${sub}</small>` : ''}</span></label>`;
  const q = [
    () => `<h2>¿A qué hora llegas a casa entre semana?</h2><p class="tenue">Mientras estás en el cole, Rumbo no pone nada.</p>${t('llegada', 'Llego a las')}`,
    () => `<h2>¿Entrenas o tienes alguna actividad fija entre semana?</h2>${radio('entrena', 'true', 'Sí')}${radio('entrena', 'false', 'No')}
      ${a.entrena ? `<fieldset class="sem-fs"><legend>Qué días</legend>${DC3.slice(0, 5).map((x, d) => `<label class="sem-chk"><input type="checkbox" data-chg="sem-r" data-f="dia" data-d="${d}"${a.dias.includes(d) ? ' checked' : ''}> ${x}</label>`).join('')}</fieldset>
      <div class="row izqda">${t('entDe', 'De')}${t('entA', 'a')}</div>` : ''}`,
    () => `<h2>¿A qué hora cenas y a qué hora te acuestas?</h2><p class="tenue">Después de cenar solo caben tareas cortas, y nada en la última hora antes de dormir.</p><div class="row izqda">${t('cena', 'Ceno a las')}${t('dormir', 'Me acuesto a las')}</div>`,
    () => `<h2>Fines de semana y vacaciones: ¿cuándo estudias?</h2>${radio('finde', 'manana', 'Por la mañana', 'De 10:00 a 14:00')}${radio('finde', 'tarde', 'Por la tarde', 'De 16:00 a 20:00')}${radio('finde', 'otro', 'Otro horario')}
      ${a.finde === 'otro' ? `<div class="row izqda">${t('fDe', 'De')}${t('fA', 'a')}</div>` : ''}`,
    () => `<h2>¿Cuándo es tu primer examen final?</h2><p class="tenue">Para la cuenta atrás. Si aún no lo sabes, déjalo en blanco.</p><label class="sem-camp">Fecha<input type="date" value="${A.esc(a.examen)}" data-chg="sem-r" data-f="examen"></label>`,
    () => { const r = semanaDesdeRespuestas(a), v = validar(r.week, r.holiday, r.eventos); return `<h2>Así queda tu semana</h2>${vista({ week: r.week, eventos: r.eventos }, v, false)}<p class="sem-total">Unas <b>${fmtH(v.total)}</b> de estudio a la semana. Lo puedes cambiar cuando quieras en Ajustes → Mi semana.</p>`; },
  ];
  const dots = Array.from({ length: PASOS + 1 }, (_, i) => `<span class="${i === paso ? 'on' : i < paso ? 'hecho' : ''}"></span>`).join('');
  return `<div class="sem-asis"><div class="b-card"><p class="sem-dots" aria-label="Paso ${Math.min(paso + 1, PASOS + 1)} de ${PASOS + 1}">${dots}</p>${q[paso]()}
    <div class="row">${paso ? '<button class="ghost" data-act="sem-paso" data-dir="-1">Atrás</button>' : '<a class="ghost" href="#hoy">Volver</a>'}
    ${paso < PASOS ? '<button class="pri" data-act="sem-paso" data-dir="1">Siguiente</button>' : '<button class="pri" data-act="sem-fin">Empezar con este horario</button>'}</div></div></div>`;
}

// ---------- Visita guiada (una vez) ----------
const TOUR = 3;
function tourPasos() {
  if (!A.st.log.length) return [
    { sel: '.ahora-toca .mision', t: 'Aquí ves qué toca ahora, cuánto dura y por qué.' },
    { sel: '.ahora-toca .acciones .pri', t: 'Empezar abre el modo concentración con reloj. Al terminar, dices cómo te ha ido.' },
    { sel: '.lista .chk', t: 'Marca aquí lo que vas haciendo. Con el botón «⋯» pasas una misión a otro día.' },
    { sel: '.anadir', t: 'Apunta exámenes y entregas como lo dirías: «examen de mates el jueves». También con el micrófono.' },
  ];
  return [
    { sel: '.escena', t: 'Rumbo estrena aspecto. Cada cable del puente es un día del curso: los días que cumples se pintan, y el puente vibra cada vez que terminas una misión.' },
    { sel: '.nav a[href="#duolingo"]', t: 'Nuevo: Duolingo. Las pruebas del examen con su tiempo real, corrección al momento y tus notas para ver cómo subes.' },
    { sel: '.nav a[href="#plan"]', t: 'En Plan tienes «¿Llego a todo?», con las horas que faltan hasta la solicitud, y las etapas hasta mayo.' },
    { sel: '.tarde', t: 'Tu tarde, de un vistazo. Si vas con retraso, «Voy tarde: recolocar» mueve lo que queda a partir de ahora.' },
    { sel: '.anadir', t: '«Añadir lo que sea»: escribe una fecha o dila con el micrófono y Rumbo la apunta.' },
  ];
}
function tour(view) {
  document.querySelectorAll('.sem-foco').forEach(x => x.classList.remove('sem-foco'));
  let card = document.getElementById('sem-tour');
  if (view !== 'hoy' || (A.st.tour || 0) >= TOUR || !(A.st.plan || A.st.started) || A.focus()) { if (card) card.remove(); return; }
  const ps = tourPasos();
  while (tourI < ps.length && !document.querySelector(ps[tourI].sel)) tourI++;
  if (tourI >= ps.length) { endTour(); return; }
  document.querySelector(ps[tourI].sel).classList.add('sem-foco');
  if (!card) { card = document.createElement('div'); card.id = 'sem-tour'; card.className = 'sem-tour'; card.setAttribute('role', 'dialog'); card.setAttribute('aria-label', 'Visita guiada'); document.body.append(card); }
  const lastStep = !ps.slice(tourI + 1).some(p => document.querySelector(p.sel));
  card.innerHTML = `<p class="eti">${A.st.log.length ? 'Novedades' : 'Primeros pasos'} · ${tourI + 1} de ${ps.length}</p><p aria-live="polite">${A.esc(ps[tourI].t)}</p>
    <div class="row"><button class="ghost" data-act="sem-tour-fin">Saltar</button><button class="pri" data-act="sem-tour-sig">${lastStep ? 'Entendido' : 'Siguiente'}</button></div>`;
}
function endTour() {
  A.st.tour = TOUR; A.save();
  document.querySelectorAll('.sem-foco').forEach(x => x.classList.remove('sem-foco'));
  const c = document.getElementById('sem-tour'); if (c) c.remove();
}

export function setup(api) {
  A = api;
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && document.getElementById('sem-tour')) endTour(); });
  return {
    views: { semana: vSemana, asistente: vAsistente },
    panels: {
      ajustes() {
        const { week } = eff(), tot = horasSemana(week);
        return `<section class="panel sem-aj"><h2>Mi semana</h2><p class="tenue">Cuándo estudias cada día. Si cambia el entreno o la hora de llegar a casa, cámbialo aquí.</p>
          <ul class="sem-lista">${week.map((l, d) => `<li><b>${DC3[d]}</b><span>${l.filter(okW).map(w => `${w.from}–${w.to}${w.light ? ' (ligero)' : ''}`).join(' · ') || 'Libre'}</span></li>`).join('')}</ul>
          <p>Unas <b>${fmtH(tot)}</b> de estudio a la semana${A.st.semana ? ' (horario cambiado por ti)' : ''}.</p><div class="row izqda"><a class="btn sec" href="#semana">Cambiar mi semana</a></div></section>`;
      },
      bienvenida: () => '<div class="row" style="justify-content:center"><a class="btn pri" href="#asistente">Responder 5 preguntas</a><button class="ghost" data-act="noplan">Empezar sin plan</button></div>',
    },
    acts: {
      'sem-dia': b => { sel = +b.dataset.d; A.render(); focusSel(`.sem-h[data-d="${sel}"]`); },
      'sem-anadir': b => {
        const list = listOf(b.dataset.k), lastW = list.filter(okW).slice(-1)[0], s = lastW ? toMin(lastW.to) + 30 : 17 * 60 + 30;
        list.push({ from: hhmm(Math.min(s, 21 * 60)), to: hhmm(Math.min(s + 60, 22 * 60)) }); dirty = true; A.render();
        focusSel(`[data-k="${b.dataset.k}${list.length - 1}"][data-f="from"]`);
      },
      'sem-quitar': b => { const p = parseK(b.dataset.k); if (p) { p.list.splice(p.i, 1); dirty = true; A.render(); } },
      'sem-copiar': () => {
        const to = [...document.querySelectorAll('.sem-cp:checked')].map(x => +x.value); if (!to.length) return A.toast('Marca a qué días quieres copiarlo.');
        to.forEach(d => { getDraft().week[d] = copy(getDraft().week[sel]); }); dirty = true; A.render(); A.toast(`Copiado a ${to.map(d => DC3[d]).join(', ')}. Falta guardar.`);
      },
      'sem-ev-anadir': () => { getDraft().eventos.push({ dias: [0, 1, 2, 3, 4], at: '17:00', n: 'Nueva actividad' }); dirty = true; A.render(); focusSel(`[data-i="${getDraft().eventos.length - 1}"][data-f="n"]`); },
      'sem-ev-quitar': b => { getDraft().eventos.splice(+b.dataset.i, 1); dirty = true; A.render(); },
      'sem-descartar': () => { draft = null; dirty = false; A.render(); },
      'sem-guardar': () => {
        const dr = getDraft(), v = validar(dr.week, dr.holiday, dr.eventos);
        if (!v.ok) return A.toast('Revisa lo que está en rojo.');
        const prev = { semana: A.st.semana, eventos: A.st.eventos, horarioVac: A.st.horarioVac };
        A.st.semana = copy(dr.week); A.st.eventos = copy(dr.eventos); A.st.horarioVac = copy(dr.holiday);
        draft = null; dirty = false; A.replan(); A.save(); A.render();
        A.toast('Horario guardado. El plan de hoy se ha recolocado.', () => { Object.assign(A.st, prev); A.replan(); A.save(); A.render(); });
      },
      'sem-reset': () => A.dialog('<h2>¿Volver al horario original?</h2><p>Se borran los cambios que hayas hecho en Mi semana y Rumbo vuelve al horario de tu plan.</p><div class="row"><button class="ghost" data-v="x">Cancelar</button><button class="pri" data-v="ok">Volver al original</button></div>', v => {
        if (v !== 'ok') return;
        const prev = { semana: A.st.semana, eventos: A.st.eventos, horarioVac: A.st.horarioVac };
        A.st.semana = A.st.eventos = A.st.horarioVac = null; draft = null; dirty = false; A.replan(); A.save(); A.render();
        A.toast('Horario original recuperado.', () => { Object.assign(A.st, prev); A.replan(); A.save(); A.render(); });
      }),
      'sem-paso': b => { paso = Math.max(0, Math.min(PASOS, paso + +b.dataset.dir)); A.render(); focusSel('.sem-asis input, .sem-asis .pri'); },
      'sem-fin': () => {
        const r = semanaDesdeRespuestas(ans || RESPUESTAS);
        A.st.semana = r.week; A.st.eventos = r.eventos; A.st.horarioVac = r.holiday;
        if (!A.st.started) A.st.started = A.today();
        if (ans && ans.examen) A.st.exams.push({ id: A.uid('x'), s: 'otro', n: 'Primer examen final', fecha: ans.examen, tipo: 'final', mio: true });
        ans = null; paso = 0; A.replan(); A.save(); A.go('#hoy');
      },
      'sem-tour-sig': () => { tourI++; tour('hoy'); },
      'sem-tour-fin': () => endTour(),
    },
    chg: {
      'sem-w': el => {
        const p = parseK(el.dataset.k); if (!p || !p.list[p.i]) return;
        const w = p.list[p.i];
        if (el.dataset.f === 'light') { if (el.checked) w.light = true; else delete w.light; } else w[el.dataset.f] = el.value;
        dirty = true; refresh();
      },
      'sem-e': el => {
        const e = getDraft().eventos[+el.dataset.i]; if (!e) return;
        const f = el.dataset.f;
        if (f === 'dia') { const d = +el.dataset.d; e.dias = el.checked ? [...new Set([...(e.dias || []), d])].sort() : (e.dias || []).filter(x => x !== d); }
        else if (f === 'cole') { if (el.checked) e.cole = true; else delete e.cole; }
        else e[f] = el.value;
        dirty = true; refresh();
      },
      'sem-r': el => {
        const a = ans || (ans = copy(RESPUESTAS)), f = el.dataset.f;
        if (f === 'dia') { const d = +el.dataset.d; a.dias = el.checked ? [...new Set([...a.dias, d])].sort() : a.dias.filter(x => x !== d); return; }
        a[f] = f === 'entrena' ? el.value === 'true' : el.value;
        if (f === 'entrena' || f === 'finde') { A.render(); focusSel(`[data-f="${f}"]:checked`); }
      },
    },
    afterRender(view) {
      if (last === 'semana' && view !== 'semana' && dirty) A.toast('Tienes cambios sin guardar en Mi semana.', () => A.go('#semana'), 'Volver');
      last = view; tour(view);
    },
  };
}
