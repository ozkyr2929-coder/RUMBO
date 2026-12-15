// Rumbo · pantallas y acciones. Tu progreso se guarda solo en este ordenador (store.js): nada sale de aquí.
import * as E from './engine.js';
import * as C from './content.js';
import * as S from './store.js';
import * as Semana from './semana.js';
import * as Progreso from './progreso.js';
import * as Herr from './herramientas.js';
import * as Voz from './voz.js';
import * as Ics from './ics.js';

const $ = (s, r = document) => r.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const md = s => esc(s).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>').replace(/\[\[(.+?)\]\]/g, '<kbd>$1</kbd>');
const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
const COL = { business: 'business', economics: 'economics', lengua: 'lengua', mates: 'mates', ingles: 'ingles', ess: 'ess', tok: 'core', ee: 'core', cas: 'core', usf: 'usf' };
const col = s => `var(--${COL[s] || 'estrecho'})`;
const sname = s => (C.SUBJ[s] || C.SUBJ.otro).n;
const uid = p => p + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
const TABS = [['hoy', 'Hoy'], ['plan', 'Plan'], ['asignaturas', 'Asignaturas'], ['entregas', 'Entregas'], ['usf', 'San Francisco'], ['progreso', 'Progreso']];
const TIPO = { cole: 'Cole', finde: 'Fin de semana', vacaciones: 'Vacaciones', libre: 'Libre', off: 'Descanso' };
const RISK = { bajo: 'Vas bien', medio: 'Justo', alto: 'En riesgo', vencida: 'Vencida', 'sin fecha': 'Sin fecha', hecha: 'Hecha' };
const LV = ['Me cuesta', 'Regular', 'Lo domino', 'Sin empezar'];
const BOX = [1, 3, 7, 16, 35];
const KIND = { exam: 'Examen', entrega: 'Entrega', task: 'Tarea' };
const TOOL_N = { dict: 'Dictado', texto: 'Comentar un texto' };

// ---------- Reloj (con ?hoy=2026-12-15T18:24 se prueba otro momento) ----------
const qs = new URLSearchParams(location.search);
const FAKE = qs.get('hoy');
const T0 = Date.now(), BASE = FAKE ? new Date(FAKE.length <= 10 ? `${FAKE}T18:00` : FAKE).getTime() : 0;
const now = () => new Date(FAKE ? BASE + Date.now() - T0 : Date.now());
const today = () => E.iso(now());
const nowMin = () => { const d = now(); return d.getHours() * 60 + d.getMinutes(); };
const fmtMid = d => { const s = E.fmtLong(d); return s.charAt(0).toLowerCase() + s.slice(1); };
const m24 = t => { const m = E.toMin(t); return m < 300 ? m + 1440 : m; };

let st = S.load();
const ui = { view: 'hoy', arg: null, sel: null, focus: null, day: null };
const save = () => S.save(st);

// ---------- Datos: el plan personal más lo que apuntas aquí ----------
const P = () => st.plan || {};
const allEntregas = () => [...(P().entregas || []), ...st.entregas].filter(e => !st.dismissed[e.id])
  .map(e => ({ ...e, fecha: st.dates[e.id] || e.fecha || null, pasos: (e.pasos || []).map(p => ({ ...p, fecha: st.stepDates[p.id] || p.fecha || null, done: !!st.steps[p.id] })) }));
const allExams = () => [...(P().examenes || []), ...st.exams].filter(x => !st.dismissed[x.id]).sort((a, b) => (a.fecha + (a.hora || '')).localeCompare(b.fecha + (b.hora || '')));
const allTasks = () => [...(P().tareas || []), ...st.tasks].filter(t => !st.dismissed[t.id]).map(t => ({ ...t, fecha: st.dates[t.id] || t.fecha, done: !!st.checks[t.id] }));
const libres = () => [...new Set([...(P().libres || []), ...st.libres])];
function recentMin(day) {
  const from = E.addDays(day, -14), r = {};
  for (const l of st.log) if (l.d >= from && l.d < day) r[l.s] = (r[l.s] || 0) + l.min;
  return r;
}
function dueItems(date) {
  const cards = Object.entries(st.cards).filter(([, v]) => v.due <= date).map(([id]) => C.CARDS.find(c => c.id === id)).filter(Boolean);
  return { cards, errs: st.errors.filter(e => !e.fixed && e.due <= date) };
}
function ctx(day) {
  return { today: day, week: st.semana || P().semana, holiday: st.horarioVac || P().horarioVacaciones, eventos: st.eventos || P().eventos, vacaciones: P().vacaciones || [], libres: libres(), off: st.off,
    entregas: allEntregas(), examenes: allExams(), tareas: allTasks(), recent: recentMin(day), subjects: C.SUBJECT_LIST, ritmo: st.settings.ritmo,
    pick: (s, d, z) => C.pickMission(s, d, z, st.topics), pickMates: d => C.pickMates(d, st.topics), sim: C.simFor,
    dueOn: d => { const x = dueItems(d); return x.cards.length + x.errs.length; } };
}

// ---------- El plan de hoy: se calcula una vez y se queda quieto ----------
const dayState = d => st.days[d] || (st.days[d] = { done: {} });
const isDone = (m, ds) => !!(ds.done[m.id] || (m.ref && m.ref.p && st.steps[m.ref.p]) || (m.ref && m.ref.t && st.checks[m.ref.t]));
function todayPlan(force) {
  const d = today(), ds = dayState(d);
  if (!ds.plan || force) {
    const fresh = E.planDay(ctx(d), d, { from: Math.ceil(nowMin() / 5) * 5 });
    if (ds.plan) { // lo hecho se queda
      const keep = list => list.filter(m => isDone(m, ds));
      fresh.missions = [...keep(ds.plan.missions), ...fresh.missions.filter(m => !isDone(m, ds) && !ds.done[m.id])].sort((a, b) => a.start - b.start);
      fresh.errands = [...keep(ds.plan.errands), ...fresh.errands.filter(m => !isDone(m, ds))];
    }
    if (ds.removed) fresh.missions = fresh.missions.filter(m => !ds.removed[m.id] || isDone(m, ds)); // quitadas con «⋯»
    ds.plan = fresh; save();
  }
  return ds.plan;
}
function complete(m, min) {
  const d = today(), ds = dayState(d);
  if (m.kind !== 'free') ds.done[m.id] = 1;
  if (m.ref && m.ref.p) st.steps[m.ref.p] = d;
  if (m.ref && m.ref.t) st.checks[m.ref.t] = d;
  st.log.push({ d, s: m.s || 'otro', min, id: m.id });
  if (!st.started) st.started = d;
  save(); badge();
}
function uncomplete(m) {
  const d = today(), ds = dayState(d);
  delete ds.done[m.id];
  if (m.ref && m.ref.p) delete st.steps[m.ref.p];
  if (m.ref && m.ref.t) delete st.checks[m.ref.t];
  st.log = st.log.filter(l => !(l.d === d && l.id === m.id));
  save(); badge();
}
const findMission = id => { const p = todayPlan(); return [...p.missions, ...p.errands].find(m => m.id === id); };
function badge() {
  try {
    const ds = st.days[today()], n = ds && ds.plan ? ds.plan.missions.filter(m => !isDone(m, ds)).length : 0;
    const r = n ? navigator.setAppBadge && navigator.setAppBadge(n) : navigator.clearAppBadge && navigator.clearAppBadge();
    if (r && r.catch) r.catch(() => {});
  } catch { /* sin insignia */ }
}

// ---------- El puente: un cable por día, del inicio al último examen ----------
function dayStatus(d, td, lib) {
  const ds = st.days[d];
  if (ds && ds.done && Object.keys(ds.done).length) return 'hecho';
  if (lib.has(d) || (st.off[d] === 'nada' && comodin(d))) return 'libre';
  if (d >= td) return 'futuro';
  return st.started && d >= st.started ? 'sin' : 'antes';
}
function comodin(d) { const mon = E.addDays(d, -E.wd(d)); return !Object.keys(st.off).some(k => k >= mon && k < d && st.off[k] === 'nada'); }
function streak(td, lib) {
  let n = 0, d = dayStatus(td, td, lib) === 'hecho' ? td : E.addDays(td, -1);
  for (let i = 0; i < 400; i++, d = E.addDays(d, -1)) { const s = dayStatus(d, td, lib); if (s === 'hecho') n++; else if (s !== 'libre') break; }
  return n;
}
function bridge() {
  const p = P(), td = today(), lib = new Set(libres());
  const a = p.inicio || st.started || td, b = p.fin || E.addDays(a, 150), n = Math.max(1, E.diffDays(a, b));
  const X0 = 30, X1 = 1170, T1 = 262, T2 = 938, TOP = 20, DECK = 104, LOW = 88, MID = (T1 + T2) / 2, HALF = (T2 - T1) / 2;
  const xOf = d => X0 + (X1 - X0) * Math.min(1, Math.max(0, E.diffDays(a, d) / n));
  const cy = x => x < T1 ? TOP + (DECK - 8 - TOP) * Math.pow((T1 - x) / (T1 - X0), 0.75)
    : x > T2 ? TOP + (DECK - 8 - TOP) * Math.pow((x - T2) / (X1 - T2), 0.75) : LOW - (LOW - TOP) * Math.pow((x - MID) / HALF, 2);
  let hang = '';
  for (let i = 0; i <= n; i++) {
    const d = E.addDays(a, i), x = xOf(d);
    if (Math.abs(x - T1) < 8 || Math.abs(x - T2) < 8) continue;
    hang += `<line class="h ${dayStatus(d, td, lib)}" x1="${x.toFixed(1)}" x2="${x.toFixed(1)}" y1="${(cy(x) + 1.5).toFixed(1)}" y2="${DECK}"/>`;
  }
  const xs = [];
  for (let x = X0; x <= X1; x += 6) xs.push(x);
  xs.push(T1, T2); xs.sort((u, v) => u - v);
  const cable = xs.map((x, i) => `${i ? 'L' : 'M'}${x},${cy(x).toFixed(1)}`).join('');
  const tower = t => `<rect x="${t - 8}" y="${TOP - 12}" width="5" height="${DECK - TOP + 18}"/><rect x="${t + 3}" y="${TOP - 12}" width="5" height="${DECK - TOP + 18}"/>${[TOP - 6, TOP + 22, TOP + 50].map(y => `<rect x="${t - 8}" y="${y}" width="16" height="3.5"/>`).join('')}`;
  const rows = [-1e9, -1e9, -1e9];
  const hitos = (p.hitos || []).filter(h => h.fecha >= a && h.fecha <= b).sort((u, v) => u.fecha.localeCompare(v.fecha)).map(h => {
    const x = xOf(h.fecha), dd = E.fromIso(h.fecha), label = `${h.n} · ${dd.getDate()} ${E.MESES_C[dd.getMonth()]}`, w = label.length * 6.4 + 12;
    let anchor = 'middle', l = x - w / 2;
    if (l < 2) { anchor = 'start'; l = x - 4; } else if (x + w / 2 > 1198) { anchor = 'end'; l = x - w + 4; }
    let r = rows.findIndex(end => l > end);
    if (r < 0) r = 2;
    rows[r] = l + w;
    const y = DECK + 24 + r * 16;
    return `<g class="hito${h.fecha < td ? ' pasado' : ''}"><line x1="${x}" x2="${x}" y1="${DECK + 3}" y2="${y - 11}"/><text x="${anchor === 'start' ? x - 4 : anchor === 'end' ? x + 4 : x}" y="${y}" text-anchor="${anchor}">${esc(label)}</text></g>`;
  }).join('');
  const xt = xOf(td);
  const fin = allExams().find(x => x.tipo === 'final' && x.fecha >= td);
  const k = fin ? E.diffDays(td, fin.fecha) : E.diffDays(td, b), rk = streak(td, lib);
  return `<section class="puente panel" aria-label="Tu camino hasta los exámenes">
    <div class="cuenta"><span class="num">${Math.max(0, k)}</span><span class="lab">${fin ? (k === 0 ? 'hoy es el primer examen' : `día${k === 1 ? '' : 's'} para el primer examen`) : 'días hasta final de curso'}</span>${rk >= 2 ? `<span class="racha">Racha: ${rk} días seguidos</span>` : ''}</div>
    <svg viewBox="0 -18 1200 ${DECK + 80}" role="img" aria-label="Puente con un cable por día: ${n} días; los oscuros son días con misiones hechas.">
      <g class="cables">${hang}</g><path class="cable" d="${cable}"/><line class="tablero" x1="${X0}" x2="${X1}" y1="${DECK}" y2="${DECK}"/>
      <g class="torre">${tower(T1)}${tower(T2)}</g>${hitos}
      <g class="hoy-m"><line x1="${xt}" x2="${xt}" y1="${TOP - 16}" y2="${DECK + 6}"/><circle cx="${xt}" cy="${DECK}" r="5"/><text x="${xt}" y="-6" text-anchor="middle">Hoy</text></g>
    </svg></section>`;
}

// ---------- Pantallas ----------
function top() {
  const on = k => (ui.view === k ? ' class="on" aria-current="page"' : '');
  return `<header class="top"><a class="marca" href="#hoy">Rumbo</a><nav aria-label="Secciones">${TABS.map(([k, n]) => `<a href="#${k}"${on(k)}>${n}</a>`).join('')}</nav>
    <button class="pri apuntar" data-act="quick">+ Apuntar</button><a href="#ajustes"${on('ajustes')}>Ajustes</a></header>`;
}
function missionRow(m, done, cur, label) {
  return `<li class="m${done ? ' hecha' : ''}${cur ? ' cur' : ''}" style="--c:${col(m.s)}"><span class="hora">${label || E.hhmm(m.start)}</span>
    <button class="chk" data-act="check" data-id="${esc(m.id)}" aria-pressed="${done}" aria-label="${done ? 'Desmarcar' : 'Marcar como hecha'}: ${esc(m.n)}"></button>
    <button class="mt" data-act="open" data-id="${esc(m.id)}"><small>${esc(sname(m.s))}</small>${esc(m.n)}</button><span class="min">${m.min} min</span>${done ? '' : `<button class="mas" data-act="mas" data-id="${esc(m.id)}" aria-label="Más opciones: ${esc(m.n)}" title="Pasar a otro día o quitar">⋯</button>`}</li>`;
}
function upcoming(d, c, n = 6) {
  const out = [];
  for (const x of allExams()) if (x.fecha >= d) out.push({ f: x.fecha, n: x.n, s: x.s });
  for (const e of allEntregas()) { const r = E.riskOf(c, e, d); if (r.lvl !== 'hecha' && e.fecha) out.push({ f: e.fecha, n: e.n, s: e.s, r }); }
  for (const t of allTasks()) if (!t.done && t.fecha && t.fecha > d) out.push({ f: t.fecha, n: t.n, s: t.s || 'otro' });
  return out.sort((a, b) => a.f.localeCompare(b.f)).slice(0, n);
}
function tomorrowLine() {
  const t = E.addDays(today(), 1), m = E.planDay(ctx(t), t).missions[0];
  return m ? `Mañana empiezas a las ${E.hhmm(m.start)} con: ${esc(m.n)}.` : 'Mañana no hay misiones: descansa.';
}
function vHoy() {
  const d = today(), p = todayPlan(), ds = dayState(d), nm = nowMin(), c = ctx(d);
  const ms = p.missions, pend = ms.filter(m => !isDone(m, ds)), cur = pend.find(m => m.end > nm) || pend[0];
  const left = pend.reduce((a, m) => a + m.min, 0);
  const offTxt = st.off[d] ? `<p class="nota-off">Hoy has elegido ${st.off[d] === '15' ? 'hacer solo Mates' : 'descansar'}. <button class="ghost" data-act="undo-off">Volver a mi plan</button></p>` : '';
  let hero;
  if (p.type === 'libre' || (st.off[d] === 'nada' && !ms.length)) hero = `<p class="eti">Hoy</p><h1 class="mision">Día libre</h1><p class="por">Descansa de verdad: también cuenta. ${tomorrowLine()}</p>`;
  else if (!ms.length && E.planDay(c, d).missions.length) hero = `<p class="eti ok">Por hoy ya está</p><h1 class="mision">Tu rato de estudio de hoy ya ha pasado</h1><p class="por">Descansa. ${tomorrowLine()}</p>`;
  else if (!ms.length) hero = `<p class="eti">Hoy</p><h1 class="mision">Nada planificado</h1><p class="por">Hoy no hay ratos de estudio en tu horario. Si quieres hacer algo, usa «+ Apuntar». ${tomorrowLine()}</p>`;
  else if (!cur) hero = `<p class="eti ok">Hecho</p><h1 class="mision">Has terminado las misiones de hoy</h1><p class="por">${tomorrowLine()}</p>`;
  else {
    const isNow = cur.start <= nm && nm < cur.end, later = cur.start > nm;
    hero = `<p class="eti">${isNow ? 'Ahora toca' : later ? `A las ${E.hhmm(cur.start)} toca` : 'Te queda'}</p>
      <h1 class="mision">${esc(cur.n)}</h1>
      <p class="meta"><span class="sj" style="--c:${col(cur.s)}">${esc(sname(cur.s))}</span><span>${cur.min} min</span><span>${E.hhmm(cur.start)} a ${E.hhmm(cur.end)}</span></p>
      <p class="por">${esc(cur.why || '')}</p>
      <div class="acciones"><button class="pri grande" data-act="open" data-id="${esc(cur.id)}">Empezar</button>${['subj', 'mates'].includes(cur.kind) ? `<button class="sec" data-act="change" data-id="${esc(cur.id)}">Cambiar</button>` : ''}${pend.some(m => m.end <= nm) ? '<button class="sec" data-act="tarde" title="Coloca lo que queda a partir de ahora">Voy tarde: recolocar</button>' : ''}<button class="sec" data-act="cantoday">Hoy no puedo</button></div>`;
  }
  const avisos = allEntregas().map(e => [e, E.riskOf(c, e, d)]).filter(([, r]) => r.lvl === 'alto' || r.lvl === 'vencida').slice(0, 2)
    .map(([e, r]) => `<li>${r.lvl === 'vencida' ? `<b>${esc(e.n)}</b> está vencida: tiene prioridad hasta que la entregues.` : `<b>${esc(e.n)}</b> va justa: quedan ${E.fmtDur(r.need)} de trabajo y se entrega ${E.fmtShort(e.fecha, d)}.`}</li>`).join('');
  const prox = upcoming(d, c).map(x => `<li style="--c:${col(x.s)}"><span class="fecha">${E.fmtShort(x.f, d)}</span><span class="dot"></span><span class="n">${esc(x.n)}</span><span class="rel">${E.rel(d, x.f)}</span>${x.r ? `<span class="riesgo r-${x.r.lvl.replace(' ', '-')}">${RISK[x.r.lvl]}</span>` : '<span></span>'}</li>`).join('');
  const lastCopy = st.lastExport || st.started;
  const copia = st.started && lastCopy && E.diffDays(lastCopy, d) >= 7 ? `<p class="tenue recordatorio">Hace más de una semana que no guardas una copia de tu progreso. <a href="#ajustes">Guardar copia</a></p>` : '';

  const items = [...p.events.map(e => ({ at: m24(e.at), ev: e })), ...ms.map(m => ({ at: m.start, m }))].sort((a, b) => a.at - b.at || (a.ev ? -1 : 1));
  let tl = '', drawn = false;
  const nowLine = `<li class="ahora"><span class="hora">${E.hhmm(nm)}</span><span class="linea" aria-label="Ahora"></span></li>`;
  for (const it of items) {
    if (!drawn && it.at > nm) { tl += nowLine; drawn = true; }
    tl += it.ev ? `<li class="ev${it.ev.exam ? ' ex' : ''}"><span class="hora">${esc(it.ev.at)}</span><span class="n">${esc(it.ev.n)}</span></li>` : missionRow(it.m, isDone(it.m, ds), it.m === cur);
  }
  if (!drawn) tl += nowLine;
  const errands = p.errands.length ? `<div class="cole"><h3>En el cole</h3><ul class="tl">${p.errands.map(m => missionRow(m, isDone(m, ds), false, 'cole')).join('')}</ul></div>` : '';
  const over = p.overflow.length && ms.length ? `<p class="nocabe">Hoy no cabe todo. Pasa a los próximos días: ${p.overflow.map(m => esc(m.n)).join(', ')}.</p>` : '';
  const head = p.type === 'cole' ? 'Tu tarde' : p.type === 'libre' ? 'Hoy' : 'Tu día';
  return `${bridge()}<div class="hoy"><section class="izq"><p class="fecha-hoy">${E.fmtLong(d)}${p.type === 'vacaciones' ? ' · Vacaciones' : ''}</p>${hero}${offTxt}
    ${avisos ? `<ul class="avisos">${avisos}</ul>` : ''}${panel('hoy')}
    <h2 class="sub">Próximas fechas</h2><ul class="prox">${prox || '<li class="vacio">Nada a la vista. Apunta exámenes y entregas con «+ Apuntar».</li>'}</ul>${copia}</section>
    <section class="der panel"><header class="tl-cab"><h2>${head}</h2><p class="resumen">${ms.length ? `${ms.length - pend.length} de ${ms.length} misiones · ${left ? `quedan ${E.fmtDur(left)}` : 'todo hecho'}` : 'Sin misiones'}</p></header>
    ${errands}<ul class="tl">${tl}</ul>${over}</section></div>`;
}

function vPlan() {
  const d = today(), first = todayPlan(), ds = dayState(d), lib = new Set(libres());
  const assume = first.missions.filter(m => m.ref && m.ref.p).map(m => m.ref.p);
  const days = [first, ...E.forecast(ctx(E.addDays(d, 1)), E.addDays(d, 1), 13, assume)];
  const cards = days.map((p, i) => {
    const tot = p.missions.reduce((a, m) => a + m.min, 0), evs = p.events.filter(e => e.exam || /Entreno/.test(e.n));
    const mine = st.libres.includes(p.date), fixed = lib.has(p.date) && !mine;
    const name = i === 0 ? 'Hoy' : i === 1 ? 'Mañana' : `${cap(E.DIAS_C[E.wd(p.date)])} ${+p.date.slice(8)}`;
    return `<article class="dia t-${p.type}${i === 0 ? ' es-hoy' : ''}"><header><b>${name}</b><span class="tipo">${TIPO[p.type] || ''}</span></header>
      ${evs.length ? `<p class="evs">${evs.map(e => `<span class="${e.exam ? 'ex' : ''}">${esc(e.n)}</span>`).join('')}</p>` : ''}
      <ul>${p.missions.map(m => `<li style="--c:${col(m.s)}"${i === 0 && isDone(m, ds) ? ' class="hecha"' : ''}><span class="dot"></span><span class="n">${esc(m.n)}</span><span class="min">${m.min}′</span></li>`).join('') || `<li class="vacio">${p.type === 'libre' || p.type === 'off' ? 'Descanso' : 'Sin misiones'}</li>`}</ul>
      <footer><span>${tot ? E.fmtDur(tot) : ''}</span>${i > 0 && !fixed ? `<button class="mini" data-act="libre" data-d="${p.date}">${mine ? 'Quitar día libre' : 'Día libre'}</button>` : ''}</footer></article>`;
  }).join('');
  return `<h1 class="titulo">Plan</h1><p class="tenue intro">Las dos próximas semanas. Se recalcula solo cuando cambias algo; lo de hoy ya no se mueve.</p><div class="dias">${cards}</div>${calendar(d)}`;
}
function calendar(d) {
  const p = P(), end = p.fin || E.addDays(d, 150), lib = new Set(libres()), marks = {};
  const add = (f, k, n, s) => { if (f) (marks[f] = marks[f] || []).push({ k, n, s }); };
  allExams().forEach(x => add(x.fecha, 'ex', x.n, x.s));
  allEntregas().forEach(e => add(e.fecha, 'en', e.n, e.s));
  (p.hitos || []).forEach(h => add(h.fecha, 'hi', h.n, 'usf'));
  const vac = f => (p.vacaciones || []).some(v => f >= v.desde && f <= v.hasta);
  let html = '', y = +d.slice(0, 4), mo = +d.slice(5, 7) - 1;
  const ey = +end.slice(0, 4), em = +end.slice(5, 7) - 1;
  while (y < ey || (y === ey && mo <= em)) {
    const first = `${y}-${E.pad(mo + 1)}-01`, dim = new Date(y, mo + 1, 0).getDate();
    let cells = '<span></span>'.repeat(E.wd(first));
    for (let k = 1; k <= dim; k++) {
      const f = `${y}-${E.pad(mo + 1)}-${E.pad(k)}`, mk = marks[f] || [];
      const cls = [f === d && 'hoy', f < d && 'pasado', vac(f) && 'vac', lib.has(f) && 'libre', ui.sel === f && 'sel'].filter(Boolean).join(' ');
      cells += `<button class="${cls}" data-act="sel" data-d="${f}" aria-label="${E.fmtLong(f)}${mk.length ? ': ' + esc(mk.map(x => x.n).join(', ')) : ''}">${k}${mk.length ? `<i>${mk.slice(0, 3).map(x => `<b class="${x.k}" style="--c:${col(x.s)}"></b>`).join('')}</i>` : ''}</button>`;
    }
    html += `<section class="mes"><h3>${cap(E.MESES[mo])} ${y}</h3><div class="sem">${['L', 'M', 'X', 'J', 'V', 'S', 'D'].map(x => `<span>${x}</span>`).join('')}</div><div class="cel">${cells}</div></section>`;
    if (++mo > 11) { mo = 0; y++; }
  }
  return `<h2 class="sub">Hasta final de curso</h2><div class="cal"><div class="meses">${html}</div><aside class="panel det" aria-live="polite">${selDetail(d, marks)}</aside></div>
    <p class="leyenda"><span><b class="ex"></b>Examen</span><span><b class="en"></b>Entrega</span><span><b class="hi"></b>Fecha clave</span><span><i class="vac"></i>Vacaciones</span></p>`;
}
function selDetail(d, marks) {
  const f = ui.sel || d, mk = marks[f] || [];
  const list = mk.length ? `<ul class="marcas">${mk.map(x => `<li style="--c:${col(x.s)}"><span class="dot"></span>${esc(x.n)}</li>`).join('')}</ul>` : '';
  if (f < d) {
    const done = st.log.filter(l => l.d === f), min = done.reduce((a, l) => a + l.min, 0);
    return `<h3>${E.fmtLong(f)}</h3>${list}<p class="tenue">${done.length ? `Hiciste ${done.length} misiones (${E.fmtDur(min)}).` : 'Sin misiones registradas.'}</p>`;
  }
  let ms;
  if (f === d) ms = todayPlan().missions;
  else {
    const fc = E.forecast(ctx(E.addDays(d, 1)), E.addDays(d, 1), E.diffDays(d, f), todayPlan().missions.filter(m => m.ref && m.ref.p).map(m => m.ref.p));
    ms = fc[fc.length - 1].missions;
  }
  return `<h3>${E.fmtLong(f)}</h3>${list}${ms.length ? `<p class="tenue">${f === d ? 'Misiones de hoy' : 'Previsión (puede cambiar)'}:</p><ul class="mini-ms">${ms.map(m => `<li style="--c:${col(m.s)}"><span class="dot"></span><span>${esc(m.n)}</span><small>${m.min}′</small></li>`).join('')}</ul>` : '<p class="tenue">Sin misiones ese día.</p>'}`;
}

function vAsig() {
  if (ui.arg && C.TOPICS[ui.arg]) return vSubj(ui.arg);
  const rec = recentMin(E.addDays(today(), 1));
  return `<h1 class="titulo">Asignaturas</h1><div class="asigs">${C.SUBJECT_LIST.map(sj => {
    const cnt = [0, 0, 0, 0], ex = C.EXAMS[sj.id];
    C.TOPICS[sj.id].forEach(t => { const x = st.topics[t.id]; cnt[x ? x.lvl : 3]++; });
    return `<a class="asig panel" href="#asignaturas/${sj.id}" style="--c:${col(sj.id)}"><h2>${sj.n} <small>${sj.lvl}</small></h2>
      <p class="tenue">Para un 6: ~${ex.cut[0]} % · para un 7: ~${ex.cut[1]} %</p>
      <div class="semaforo" aria-hidden="true">${[2, 1, 0, 3].map(k => (cnt[k] ? `<span class="s${k}" style="flex:${cnt[k]}"></span>` : '')).join('')}</div>
      <p class="tenue">${cnt[2]} lo dominas · ${cnt[1]} regular · ${cnt[0]} te cuestan · ${cnt[3]} sin empezar</p>
      <p class="tenue">Últimas dos semanas: ${E.fmtDur(rec[sj.id] || 0)}</p></a>`;
  }).join('')}</div>`;
}
function vSubj(s) {
  const d = today(), sj = C.SUBJ[s], ex = C.EXAMS[s], en = C.LANG[s] === 'en';
  const rows = C.TOPICS[s].map(t => {
    const x = st.topics[t.id], lvl = x ? x.lvl : 3, nc = C.CARDS.filter(c => c.t === t.id).length;
    return `<li><span class="luz s${lvl}" aria-label="${LV[lvl]}"></span><span class="n"><b>${esc(t.n)}</b><small>${x ? `${LV[lvl]} · repaso ${E.fmtShort(x.due, d)}` : 'Sin empezar'}</small></span>
      <span class="bts">${t.g ? `<button class="mini" data-act="free" data-t="${t.id}" data-tool="gen">Practicar</button>` : ''}${nc ? `<button class="mini" data-act="free" data-t="${t.id}" data-tool="cards">Tarjetas</button>` : ''}${t.tool && TOOLS[t.tool] ? `<button class="mini" data-act="free" data-t="${t.id}" data-tool="${t.tool}">${TOOL_N[t.tool] || 'Abrir'}</button>` : ''}${t.guide && !t.tool ? `<button class="mini" data-act="free" data-t="${t.id}" data-tool="guide">Guía</button>` : ''}</span></li>`;
  }).join('');
  const errs = st.errors.filter(e => e.s === s).slice(-12).reverse();
  const due = dueItems(d), nd = due.cards.filter(c => c.s === s).length + due.errs.filter(e => e.s === s).length;
  const errList = errs.length ? `<ul class="errores">${errs.map(e => `<li${e.fixed ? ' class="hecha"' : ''}><span>${e.kind === 'gen' ? esc((C.GENS[e.gid] || {}).n || 'Ejercicio') : esc(e.txt)}</span><small>${e.fixed ? 'superado' : `repaso ${E.fmtShort(e.due, d)}`}</small></li>`).join('')}</ul>` : '<p class="tenue">Aquí aparecen solos los ejercicios que falles. También puedes apuntar errores tuyos.</p>';
  return `<p class="miga"><a href="#asignaturas">Asignaturas</a> / ${sj.n}</p><div class="subj" style="--c:${col(s)}"><h1 class="titulo">${sj.n} <small>${sj.lvl}</small></h1>
    <div class="dos"><section class="panel"><h2>Temas</h2>${en ? '<p class="tenue">Ejercicios y tarjetas en inglés, como en el examen, con una ayuda en español.</p>' : ''}<ul class="temas">${rows}</ul></section>
    <div class="col">${panel('asignatura', s)}<section class="panel"><h2>El examen</h2><table class="tabla"><tbody>${ex.parts.map(x => `<tr><td>${x[0]}</td><td>${x[1]}</td><td class="num">${x[2]}</td></tr>`).join('')}</tbody></table>
      <p>Para un 6 hace falta en torno al <b>${ex.cut[0]} %</b>; para un 7, el <b>${ex.cut[1]} %</b>.</p><p class="fuente">${C.SOURCE}</p></section>
    <section class="panel"><h2>Cuaderno de errores</h2>${errList}${nd ? `<p><button class="pri" data-act="review">Repasar lo que toca hoy (${nd})</button></p>` : ''}
      <form data-form="err" data-s="${s}" class="row"><input name="txt" required placeholder="Apunta un error para repasarlo" aria-label="Error para repasar"><button class="sec">Apuntar</button></form></section></div></div></div>`;
}

function entregaCard(e, c, d) {
  const r = E.riskOf(c, e, d), done = e.pasos.filter(p => p.done).length, tot = e.pasos.length;
  const when = e.fecha ? `${E.fmtShort(e.fecha, d)}${e.hora ? ` a las ${e.hora}` : ''} · ${E.rel(d, e.fecha)}${e.provisional ? ' · fecha provisional' : ''}` : 'Fecha por confirmar';
  return `<article class="entrega panel" style="--c:${col(e.s)}"><header><div><p class="sjn">${esc(sname(e.s))}</p><h3>${esc(e.n)}</h3><p class="cuando">${when}</p></div><span class="riesgo r-${r.lvl.replace(' ', '-')}">${RISK[r.lvl]}</span></header>
    ${e.nota ? `<p class="nota-e">${esc(e.nota)}</p>` : ''}
    <div class="barra" role="progressbar" aria-label="Pasos hechos" aria-valuemin="0" aria-valuemax="${tot}" aria-valuenow="${done}"><span style="width:${tot ? (done / tot) * 100 : 0}%"></span></div>
    <ol class="pasos-e">${e.pasos.map(p => `<li><button class="tick${p.done ? ' on' : ''}" data-act="step" data-id="${esc(p.id)}" aria-pressed="${p.done}"><span class="box"></span><span>${esc(p.n)}<small>${p.done && p.fecha ? ` · ${E.fmtShort(p.fecha, d)}` : ''} · ${p.min || 45} min</small></span></button>${p.done ? '' : `<input class="pin" type="date" data-chg="stepdate" data-id="${esc(p.id)}" value="${esc(p.fecha || '')}" min="${d}"${e.fecha && e.fecha >= d ? ` max="${e.fecha}"` : ''} aria-label="Día para hacer: ${esc(p.n)}" title="Elige el día de este paso. Vacío: Rumbo lo reparte solo.">`}</li>`).join('')}</ol>
    <footer><label class="cambiar-f">${e.fecha ? 'Cambiar fecha' : 'Poner fecha'} <input type="date" value="${e.fecha || ''}" data-chg="setdate" data-id="${esc(e.id)}"></label>
    ${C.GUIDES[e.g] ? `<button class="mini" data-act="eguide" data-id="${esc(e.id)}">Ver guía</button>` : ''}${e.mio ? `<button class="mini" data-act="dismiss" data-id="${esc(e.id)}">Quitar</button>` : ''}</footer></article>`;
}
function vEntregas() {
  const d = today(), c = ctx(d), es = allEntregas().filter(e => e.s !== 'usf');
  const ord = e => (E.riskOf(c, e, d).lvl === 'hecha' ? '3' : e.fecha ? '1' + e.fecha : '2');
  es.sort((a, b) => ord(a).localeCompare(ord(b)));
  const xs = allExams().filter(x => x.fecha >= d), ts = allTasks().filter(t => !t.done);
  return `<h1 class="titulo">Entregas y exámenes</h1><div class="entregas">${es.map(e => entregaCard(e, c, d)).join('') || '<p class="tenue">No hay entregas. Apúntalas con «+ Apuntar» o carga tu plan.</p>'}</div>
    ${ts.length ? `<h2 class="sub">Tareas apuntadas</h2><section class="panel"><ul class="pasos-e">${ts.map(t => `<li><button class="tick" data-act="task" data-id="${esc(t.id)}" aria-pressed="false"><span class="box"></span><span>${esc(t.n)}<small>${t.fecha ? ` · ${E.fmtShort(t.fecha, d)}` : ''}${t.cole ? ' · en el cole' : ''}</small></span></button></li>`).join('')}</ul></section>` : ''}
    <h2 class="sub">Exámenes</h2><section class="panel"><ul class="exs">${xs.map(x => `<li style="--c:${col(x.s)}"><span class="fecha">${E.fmtShort(x.fecha, d)}${x.hora ? ` · ${x.hora}` : ''}</span><span class="dot"></span><span class="n">${esc(x.n)}</span><span class="rel">${E.rel(d, x.fecha)}</span>${x.mio ? `<button class="mini" data-act="dismiss" data-id="${esc(x.id)}">Quitar</button>` : '<span></span>'}</li>`).join('') || '<li class="vacio">No hay exámenes apuntados. Usa «+ Apuntar».</li>'}</ul></section>
    <h2 class="sub">Reglas del diploma que no se pueden saltar</h2><section class="panel"><dl class="reglas">${C.CORE.map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`).join('')}</dl><p class="fuente">Fuente: guías oficiales del IB. Comprobado el 13 dic 2026.</p></section>`;
}
function vUsf() {
  const d = today(), c = ctx(d), k = E.diffDays(d, C.USF.limite), es = allEntregas().filter(e => e.s === 'usf');
  return `<h1 class="titulo">San Francisco</h1>
    <div class="usf-cab panel"><span class="num">${Math.max(0, k)}</span><span>${k > 0 ? `día${k === 1 ? '' : 's'} para el plazo de Early Decision II (15 de enero)` : k === 0 ? 'Hoy acaba el plazo de Early Decision II' : 'El plazo de Early Decision II ya pasó'}</span></div>
    <div class="entregas">${es.map(e => entregaCard(e, c, d)).join('') || '<p class="tenue">Carga tu plan para ver los pasos de la solicitud.</p>'}</div>
    <div class="dos"><section class="panel"><h2>Lo que dice USF</h2><dl class="reglas">${C.USF.facts.map(([a, b]) => `<dt>${a}</dt><dd>${b}</dd>`).join('')}</dl>
      <p class="fuente">Comprobado el ${C.USF.checked} en las ${C.USF.source} Por confirmar: ${C.USF.provisional.join(' y ')}.</p></section>
    <section class="panel"><h2>Duolingo English Test</h2><table class="tabla"><tbody>${C.USF.det.map(([a, b]) => `<tr><th scope="row">${a}</th><td>${b}</td></tr>`).join('')}</tbody></table><p>USF pide <b>100</b> como mínimo y prefiere <b>125</b>.</p></section></div>`;
}
function vAjustes() {
  const R = st.settings.ritmo, T = st.settings.tema, cps = S.copies();
  const radio = (name, val, cur, label, sub) => `<label class="radio"><input type="radio" name="${name}" value="${val}" data-chg="${name}"${cur === val ? ' checked' : ''}><span><b>${label}</b>${sub ? `<small>${sub}</small>` : ''}</span></label>`;
  const file = label => `<label class="btn sec">${label}<input type="file" accept=".json,application/json" data-chg="file" hidden></label>`;
  return `<h1 class="titulo">Ajustes</h1><div class="ajustes">${panel('ajustes')}
    <section class="panel"><h2>Ritmo</h2><p class="tenue">Cuánto de tu tiempo de estudio llena Rumbo.</p>${radio('ritmo', 'suave', R, 'Suave', '75 % del tiempo')}${radio('ritmo', 'normal', R, 'Normal', '90 % del tiempo')}${radio('ritmo', 'intenso', R, 'Intenso', 'Todo el tiempo')}</section>
    <section class="panel"><h2>Aspecto</h2>${radio('tema', 'auto', T, 'Automático', 'Como tu Mac')}${radio('tema', 'claro', T, 'Claro')}${radio('tema', 'oscuro', T, 'Oscuro')}</section>
    <section class="panel"><h2>Copias de seguridad</h2><p>Rumbo guarda una copia automática cada día (las 7 últimas). Además, una vez por semana, guarda una copia en un archivo.</p>
      <div class="row izqda"><button class="pri" data-act="export">Guardar copia en archivo</button>${file('Recuperar de un archivo')}</div>
      <p class="tenue">${st.lastExport ? `Última copia en archivo: ${fmtMid(st.lastExport)}.` : 'Todavía no has guardado ninguna copia en archivo.'}</p>
      ${cps.length ? `<h3>Copias automáticas</h3><ul class="copias">${cps.map(k => `<li><span>${E.fmtLong(k)}</span><button class="mini" data-act="restore" data-k="${k}">Recuperar</button></li>`).join('')}</ul>` : ''}</section>
    <section class="panel"><h2>Tu plan</h2><p>${st.plan ? `Plan personal cargado${st.plan.actualizado ? ` (versión del ${fmtMid(st.plan.actualizado)})` : ''}.` : 'Sin plan personal: Rumbo usa un horario estándar.'}</p>${file('Cargar otro plan')}</section>
    <section class="panel"><h2>Días libres</h2><ul class="libres">${libres().sort().map(x => `<li><span>${E.fmtLong(x)}</span>${st.libres.includes(x) ? `<button class="mini" data-act="libre" data-d="${x}">Quitar</button>` : ''}</li>`).join('') || '<li class="tenue">Ninguno.</li>'}</ul>
      <div class="row izqda"><input type="date" id="nuevo-libre" aria-label="Fecha del día libre"><button class="sec" data-act="addlibre">Añadir día libre</button></div></section>
    <section class="panel"><h2>Cómo funciona</h2><ul class="como">
      <li>Cada día Rumbo reparte tus ratos de estudio: primero lo que tiene fecha (entregas y exámenes) y después las asignaturas que más se han quedado atrás para lo que pesan.</li>
      <li>Mates tiene un ejercicio cada día. El repaso trae las tarjetas y los errores que te tocan.</li>
      <li>Al terminar una misión dices cómo lo llevas: lo que te cuesta vuelve antes.</li>
      <li>«+ Apuntar» entiende frases como «examen de mates el jueves».</li>
      <li>Nada sale de este ordenador: no hay cuentas ni servidores.</li></ul></section>
    <section class="panel peligro"><h2>Empezar de cero</h2><p>Borra tu progreso de este ordenador. Antes, guarda una copia.</p><button class="sec" data-act="reset">Borrar todo</button></section></div>`;
}
function vWelcome() {
  return `<main id="main" class="bienvenida" tabindex="-1"><div class="b-card"><h1>Rumbo</h1><p class="lead">Tu plan día a día hasta los exámenes de mayo: qué toca, cuánto tiempo y por qué.</p>
    <label class="soltar"><input type="file" accept=".json,application/json" data-chg="file" hidden><b>Arrastra aquí «Mi plan de Rumbo.json»</b><span>o haz clic para elegirlo. Está en la carpeta Rumbo de tu Escritorio.</span></label>
    <p class="tenue">Tu plan y tu progreso se guardan solo en este ordenador.</p>${panel('bienvenida') || '<button class="ghost" data-act="noplan">Empezar sin plan</button>'}</div></main>`;
}
function render() {
  const app = $('#app');
  if (!st.plan && !st.started && !PV[ui.view]) { app.innerHTML = vWelcome(); hook('afterRender', 'bienvenida'); return; }
  const v = { hoy: vHoy, plan: vPlan, asignaturas: vAsig, entregas: vEntregas, usf: vUsf, ajustes: vAjustes, ...PV }[ui.view] || vHoy;
  app.innerHTML = !st.plan && !st.started ? `<main id="main" tabindex="-1">${v()}</main>` : `${top()}<main id="main" tabindex="-1">${v()}</main>`;
  hook('afterRender', ui.view);
}

// ---------- Modo concentración ----------
const mkProb = (gid, seed) => ({ gid, seed, p: C.GENS[gid].make(C.makeRng(seed)), res: [], val: [], shown: false, err: false });
function nextProblem(f) { const gl = C.topicById(f.t).g; st.seed = (st.seed || 1000) + 1; f.prob = mkProb(gl[f.k % gl.length], st.seed); save(); }
function cardsFor(s, t) {
  const d = today();
  let list = C.CARDS.filter(c => c.t === t);
  if (list.length < 5) list = list.concat(C.CARDS.filter(c => c.s === s && c.t !== t));
  const k = c => { const x = st.cards[c.id]; return !x ? 1 : x.due <= d ? 0 : 2; };
  return list.map((c, i) => ({ c, i })).sort((a, b) => k(a.c) - k(b.c) || a.i - b.i).slice(0, 12).map(x => x.c);
}
function reviewQueue() { const x = dueItems(today()); return [...x.errs.map(e => ({ type: 'err', e })), ...x.cards.map(c => ({ type: 'card', c }))].slice(0, 20); }
function prepReview(f) {
  while (f.queue[f.i] && f.queue[f.i].type === 'err' && f.queue[f.i].e.kind === 'gen' && !C.GENS[f.queue[f.i].e.gid]) f.i++;
  const it = f.queue[f.i];
  if (it && it.type === 'err' && it.e.kind === 'gen') f.prob = mkProb(it.e.gid, it.e.seed);
}
function openFocus(m) {
  let tool = m.tool || 'guide', t = m.t, g = m.g;
  const s = m.s || 'otro';
  if (tool === 'mix') { const pk = C.TOPICS[s] ? C.pickMission(s, today(), m.min, st.topics) : { tool: 'guide', g: 'paso' }; tool = pk.tool; t = pk.t; g = pk.g; }
  if (tool === 'sim' && !(TOOLS.sim && TOOLS.sim.can && TOOLS.sim.can(s))) { tool = 'guide'; g = 'sim'; }
  if (!['gen', 'cards', 'review', 'guide'].includes(tool) && !TOOLS[tool]) { tool = 'guide'; }
  if (tool === 'gen' && !(C.topicById(t) || {}).g) tool = 'guide';
  if (tool === 'cards' && !t) tool = 'guide';
  if (tool === 'guide' && !C.GUIDES[g]) g = (C.topicById(t) || {}).guide || 'paso';
  const f = { m, tool, t, g, s, start: Date.now(), acc: 0, paused: false, total: m.min * 60, k: 0, ok: 0, i: 0, flip: false,
    key: m.ref && m.ref.p ? m.ref.p : `${m.id}@${today()}` };
  if (tool === 'gen') { f.n = m.kind === 'mates' ? 2 : Math.max(3, Math.round(m.min / 8)); nextProblem(f); }
  if (tool === 'cards') f.queue = cardsFor(s, t);
  if (tool === 'review') { f.queue = reviewQueue(); prepReview(f); }
  if (TOOLS[tool] && TOOLS[tool].init) TOOLS[tool].init(f);
  ui.focus = f; renderFocus(); focusFirst();
}
const focusFirst = () => setTimeout(() => { const el = $('#fbody input:not([disabled]), #fbody .pri, #fbody button'); if (el) el.focus(); }, 0);
function elapsed(f) { return f.acc + (f.paused ? 0 : Date.now() - f.start); }
function clock(f) {
  const rem = f.total - elapsed(f) / 1000, a = Math.abs(Math.round(rem));
  return `${rem < 0 ? '+' : ''}${Math.floor(a / 60)}:${E.pad(a % 60)}`;
}
function tickFocus() {
  const f = ui.focus; if (!f) return;
  const t = $('#ft'), l = $('#fl'), bar = $('#fp'), rem = f.total - elapsed(f) / 1000;
  if (t) t.textContent = clock(f);
  if (l) l.textContent = f.paused ? 'en pausa' : rem < 0 ? 'de más' : 'restantes';
  if (bar) bar.style.width = `${Math.min(100, (elapsed(f) / 10 / f.total))}%`;
  document.title = `${clock(f)} · Rumbo`;
}
function renderFocus() {
  const root = $('#focus-root'), f = ui.focus;
  if (!f) { root.innerHTML = ''; document.body.classList.remove('enfoque'); document.title = 'Rumbo'; return; }
  document.body.classList.add('enfoque');
  root.innerHTML = `<div class="focus" role="dialog" aria-modal="true" aria-labelledby="f-title" style="--c:${col(f.s)}">
    <header class="f-top"><div><p class="f-sj">${esc(sname(f.s))}</p><h2 id="f-title">${esc(f.m.n)}</h2></div>
    <div class="f-timer"><span class="f-t" id="ft">${clock(f)}</span><span class="f-l" id="fl">${f.paused ? 'en pausa' : 'restantes'}</span></div>
    <div class="f-btns"><button class="sec" data-act="pause">${f.paused ? 'Seguir' : 'Pausar'}</button><button class="pri" data-act="finish">Terminar misión</button><button class="ghost" data-act="exit">Salir</button></div></header>
    <div class="f-prog" aria-hidden="true"><span id="fp"></span></div><div class="f-body" id="fbody">${focusBody(f)}</div></div>`;
  tickFocus();
}
function renderFocusBody() { const b = $('#fbody'); if (b && ui.focus) b.innerHTML = focusBody(ui.focus); }
function fmtAns(pt, en) {
  const v = C.num(pt.answer, en ? 'en' : 'es', C.ansDec(pt));
  return pt.unit === '%' ? `${v}${en ? '%' : ' %'}` : pt.unit === '€' || pt.unit === '$' ? (en ? `${pt.unit}${v}` : `${v} ${pt.unit}`) : pt.unit ? `${v} ${pt.unit}` : v;
}
function genHTML(f, label, next) {
  const P0 = f.prob, p = P0.p, en = C.LANG[C.GENS[P0.gid].s] === 'en';
  const table = p.table ? `<table class="tabla"><thead><tr>${p.table.head.map(h => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${p.table.rows.map(r => `<tr>${r.map(c => `<td>${esc(c)}</td>`).join('')}</tr>`).join('')}</tbody></table>` : '';
  const parts = p.parts.map((pt, i) => {
    const r = P0.res[i];
    const fb = r === true ? `<p class="fb ok">Correcto${pt.type === 'choice' ? '' : `: ${esc(fmtAns(pt, en))}`}</p>` : r === false ? '<p class="fb no">Todavía no. Prueba otra vez o mira la solución.</p>' : '';
    if (pt.type === 'choice') return `<div class="parte"><p class="ask" lang="${en ? 'en' : 'es'}">${esc(pt.ask)}</p><div class="opc">${pt.options.map((o, j) => `<button class="sec${r === true && j === pt.correct ? ' bien' : ''}" data-act="choose" data-i="${i}" data-o="${j}" lang="${en ? 'en' : 'es'}">${esc(o)}</button>`).join('')}</div>${fb}</div>`;
    return `<div class="parte"><label for="pt${i}" lang="${en ? 'en' : 'es'}">${esc(pt.ask)}</label><div class="campo"><input id="pt${i}" data-part="${i}" inputmode="decimal" autocomplete="off" value="${esc(P0.val[i] || '')}"${r === true ? ' disabled' : ''}>${pt.unit ? `<span class="unidad">${esc(pt.unit)}</span>` : ''}<button class="sec" data-act="checkpart" data-i="${i}"${r === true ? ' disabled' : ''}>Comprobar</button></div>${fb}</div>`;
  }).join('');
  const sol = P0.shown ? `<ol class="pasos" lang="${en ? 'en' : 'es'}">${p.steps.map(x => `<li>${md(x)}</li>`).join('')}</ol>${p.casio ? `<div class="casio"><h4>Con la calculadora</h4>${p.casio.map(x => `<p>${md(x)}</p>`).join('')}</div>` : ''}${p.watch ? `<p class="ojo" lang="${en ? 'en' : 'es'}"><b>${en ? 'Watch out' : 'Ojo'}:</b> ${md(p.watch)}</p>` : ''}`
    : '<p class="tenue">La solución aparece al acertar o cuando la pidas.</p><button class="sec" data-act="showsol">Ver solución</button>';
  return `<div class="f-grid"><section class="f-main panel"><p class="eti">${label}</p><h3 class="gen-n" lang="${en ? 'en' : 'es'}">${esc(C.GENS[P0.gid].n)}</h3>${p.es ? `<p class="ayuda">${esc(p.es)}</p>` : ''}
    <div class="enunciado" lang="${en ? 'en' : 'es'}">${md(p.text)}</div>${table}${parts}<div class="row izqda">${next}</div></section><aside class="f-sol panel"><h3>Solución</h3>${sol}</aside></div>`;
}
function finHTML(title, sub, extra) {
  return `<div class="f-fin panel"><h3>${title}</h3><p>${sub}</p><div class="row">${extra || ''}<button class="pri" data-act="finish">Terminar misión</button></div></div>`;
}
function cardHTML(c, f, label) {
  const en = C.LANG[c.s] === 'en', lg = en ? 'en' : 'es';
  return `<div class="tarjeta panel"><p class="eti">${label}</p><p class="q" lang="${lg}">${esc(c.q)}</p>${en && c.es ? `<p class="ayuda">${esc(c.es)}</p>` : ''}
    ${f.flip ? `<p class="a" lang="${lg}">${esc(c.a)}</p><div class="row"><button class="sec" data-act="didnt">No la sabía</button><button class="pri" data-act="knew">La sabía</button></div>`
      : '<p class="tenue">Respóndela en voz alta o en un papel antes de mirar.</p><div class="row"><button class="pri" data-act="flip">Ver respuesta</button></div>'}</div>`;
}
function focusBody(f) {
  if (TOOLS[f.tool]) return TOOLS[f.tool].body(f);
  if (f.tool === 'gen') {
    if (f.k >= f.n) return finHTML(`${f.n} problemas hechos`, `${f.ok} a la primera.`, '<button class="sec" data-act="more">Uno más</button>');
    const all = f.prob.p.parts.every((_, j) => f.prob.res[j] === true) || f.prob.shown;
    return genHTML(f, `Problema ${f.k + 1} de ${f.n}`, all ? `<button class="pri" data-act="nextp">${f.k + 1 < f.n ? 'Siguiente problema' : 'Ver resumen'}</button>` : '<button class="ghost" data-act="nextp">Saltar este problema</button>');
  }
  if (f.tool === 'cards') {
    const c = f.queue[f.i];
    if (!c) return finHTML(`Tarjetas repasadas: ${f.queue.length}`, `${f.ok} de ${f.queue.length} las sabías.`, '<button class="sec" data-act="again">Otra vuelta</button>');
    return cardHTML(c, f, `Tarjeta ${f.i + 1} de ${f.queue.length} · ${esc((C.topicById(c.t) || {}).n || sname(c.s))}`);
  }
  if (f.tool === 'review') {
    const it = f.queue[f.i];
    if (!it) return finHTML(f.queue.length ? `Repaso hecho: ${f.queue.length}` : 'Nada pendiente', f.queue.length ? `${f.ok} de ${f.queue.length} bien.` : 'Hoy no tenías tarjetas ni errores para repasar.');
    const lab = `Repaso ${f.i + 1} de ${f.queue.length}`;
    if (it.type === 'card') return cardHTML(it.c, f, lab);
    if (it.e.kind === 'gen') {
      const all = f.prob.p.parts.every((_, j) => f.prob.res[j] === true) || f.prob.shown;
      return genHTML(f, `${lab} · error que fallaste el ${E.fmtShort(it.e.d)}`, all ? '<button class="pri" data-act="rnext">Siguiente</button>' : '<button class="ghost" data-act="rnext">Saltar</button>');
    }
    return `<div class="tarjeta panel"><p class="eti">${lab} · error apuntado</p><p class="q">${esc(it.e.txt)}</p><p class="tenue">¿Ya sabes hacerlo bien? Explícatelo en voz alta.</p><div class="row"><button class="sec" data-act="didnt">Aún no</button><button class="pri" data-act="knew">Ya lo tengo</button></div></div>`;
  }
  const G = C.GUIDES[f.g] || C.GUIDES.paso, nt = st.notes[f.key] || { txt: '', ticks: [] };
  const ent = f.m.ref && f.m.ref.e ? allEntregas().find(e => e.id === f.m.ref.e) : null;
  return `<div class="f-grid"><section class="f-main panel"><p class="eti">${esc(G.n)}</p>${ent && ent.nota ? `<p class="nota-e">${esc(ent.nota)}</p>` : ''}${G.info ? `<p class="info">${esc(G.info)}</p>` : ''}
    <ol class="check">${G.steps.map((x, i) => `<li><button class="tick${nt.ticks[i] ? ' on' : ''}" data-act="tick" data-i="${i}" aria-pressed="${!!nt.ticks[i]}"><span class="box"></span><span>${md(x)}</span></button></li>`).join('')}</ol></section>
    <aside class="f-sol panel"><h3>Notas</h3><textarea data-note="${esc(f.key)}" rows="12" aria-label="Notas" placeholder="Lo que te falta, dudas, palabras contadas…">${esc(nt.txt)}</textarea><p class="tenue">Se guardan solas en este ordenador.</p></aside></div>`;
}
function markErr(f) {
  if (f.prob.err) return;
  f.prob.err = true;
  if (f.tool !== 'review') st.errors.push({ id: uid('r'), kind: 'gen', gid: f.prob.gid, seed: f.prob.seed, s: C.GENS[f.prob.gid].s, t: f.t, d: today(), due: E.addDays(today(), 2), n: 0 });
  save();
}
function afterAnswer(f, ok) {
  if (!ok) markErr(f);
  const Q = f.prob;
  if (Q.p.parts.every((_, j) => Q.res[j] === true)) { Q.shown = true; if (f.tool === 'gen' && !Q.counted) { Q.counted = true; if (!Q.err) f.ok++; } }
  renderFocusBody();
}
function grade(c, knew) {
  const k = st.cards[c.id] || { box: -1 }, box = knew ? Math.min(4, k.box + 1) : 0;
  st.cards[c.id] = { box, due: E.addDays(today(), knew ? BOX[box] : 1), last: today() };
}
function updErr(e, ok) {
  const x = st.errors.find(y => y.id === e.id); if (!x) return;
  if (ok) { x.n = (x.n || 0) + 1; if (x.n >= 2) x.fixed = today(); else x.due = E.addDays(today(), 7); } else { x.n = 0; x.due = E.addDays(today(), 2); }
}
function gradeCurrent(ok) {
  const f = ui.focus;
  if (f.tool === 'cards') grade(f.queue[f.i], ok);
  else { const it = f.queue[f.i]; if (it.type === 'card') grade(it.c, ok); else updErr(it.e, ok); }
  if (ok) f.ok++;
  f.i++; f.flip = false;
  if (f.tool === 'review') prepReview(f);
  save(); renderFocusBody(); focusFirst();
}
function closeFocus() { ui.focus = null; renderFocus(); }
function feel(t, cb) {
  const tp = C.topicById(t);
  dialog(`<h2>¿Cómo llevas «${esc(tp.n)}»?</h2><p class="tenue">Lo que te cuesta vuelve antes al plan.</p><div class="opciones"><button class="sec" data-v="2">Lo domino</button><button class="sec" data-v="1">Regular</button><button class="sec" data-v="0">Me cuesta</button></div><div class="row"><button class="ghost" data-v="x">Saltar</button></div>`, v => {
    if (v !== 'x') { const lvl = +v, x = st.topics[t] || { n: 0 }; st.topics[t] = { lvl, due: E.addDays(today(), [2, 7, 21][lvl]), n: (x.n || 0) + 1, last: today() }; }
    setTimeout(cb, 0);
  });
}

// ---------- Ventanas, avisos y archivos ----------
function dialog(html, onPick) {
  const dl = document.createElement('dialog');
  dl.className = 'dlg'; dl.innerHTML = html; document.body.append(dl);
  dl.addEventListener('click', e => { const b = e.target.closest('[data-v]'); if (!b) return; e.preventDefault(); if (onPick && onPick(b.dataset.v, dl) === false) return; dl.close(); });
  dl.addEventListener('close', () => dl.remove());
  dl.showModal();
  return dl;
}
let toastT = 0;
function toast(msg, action, label = 'Deshacer', ms) {
  const t = $('#toast');
  t.innerHTML = `<span>${esc(msg)}</span>${action ? `<button type="button">${label}</button>` : ''}`;
  t.hidden = false;
  if (action) t.querySelector('button').onclick = () => { t.hidden = true; action(); };
  clearTimeout(toastT); toastT = setTimeout(() => { t.hidden = true; }, ms || (action ? 8000 : 4000));
}
function applyTheme() {
  const t = qs.get('tema') || st.settings.tema; // ?tema=claro solo para pruebas
  if (t === 'auto') delete document.documentElement.dataset.tema; else document.documentElement.dataset.tema = t;
  try { localStorage.setItem('rumbo.tema', t); } catch { /* nada */ }
}
function loadPlan(data) { st.plan = data; if (!st.started) st.started = today(); todayPlan(true); S.saveNow(st); render(); toast('Plan cargado.'); }
function handleJson(data) {
  if (data && data.rumbo === 1) return loadPlan(data);
  if (data && data.v === 1 && data.days) {
    return dialog(`<h2>¿Recuperar esta copia?</h2><p>Sustituye tu progreso de este ordenador por el de la copia${data.lastExport ? ` guardada el ${fmtMid(data.lastExport)}` : ''}.</p><div class="row"><button class="ghost" data-v="x">Cancelar</button><button class="pri" data-v="ok">Recuperar</button></div>`, v => {
      if (v === 'ok') { st = { ...S.blank(), ...data }; S.saveNow(st); applyTheme(); render(); toast('Copia recuperada.'); }
    });
  }
  toast('Ese archivo no es de Rumbo.');
}
function readFile(file) { if (file) file.text().then(t => handleJson(JSON.parse(t))).catch(() => toast('No he podido leer ese archivo.')); }
function quickAdd() {
  const d = today(), opts = Object.entries(C.SUBJ).filter(([k]) => k !== 'repaso').map(([k, v]) => `<option value="${k}">${k === 'otro' ? 'Ninguna (otra cosa)' : v.n}</option>`).join('');
  const dl = dialog(`<h2>Apuntar</h2><label class="lbl" for="qa-t">Escríbelo como lo dirías</label><div class="qa-linea"><input id="qa-t" class="qa-t" autocomplete="off" placeholder="examen de mates el jueves"></div>
    <p class="tenue">Por ejemplo: «entregar TOK el 21 a las 9:20» o «hablar con la orientadora mañana».</p>
    <div class="qa-f"><label>Qué<select id="qa-k"><option value="exam">Examen</option><option value="entrega">Entrega</option><option value="task" selected>Tarea</option></select></label><label>Asignatura<select id="qa-s">${opts.replace('value="otro"', 'value="otro" selected')}</select></label><label>Día<input type="date" id="qa-d"></label><label>Hora<input type="time" id="qa-h"></label></div>
    <p class="qa-p" id="qa-p" aria-live="polite"></p><div class="row"><button class="ghost" data-v="x">Cancelar</button><button class="pri" data-v="ok">Guardar</button></div>`, v => {
    if (v !== 'ok') return;
    const k = $('#qa-k', dl).value, s = $('#qa-s', dl).value, fecha = $('#qa-d', dl).value || null, hora = $('#qa-h', dl).value || null, raw = $('#qa-t', dl).value.trim();
    if (!raw) { $('#qa-p', dl).textContent = 'Escribe qué quieres apuntar.'; return false; }
    if (k === 'exam' && !fecha) { $('#qa-p', dl).textContent = 'Falta el día del examen.'; return false; }
    const n = cap(raw), id = uid(k[0]);
    if (k === 'exam') st.exams.push({ id, s, n, fecha, hora, tipo: 'examen', mio: true });
    else if (k === 'entrega') st.entregas.push({ id, s, n, fecha, hora, mio: true, pasos: [{ id: uid('p'), n: 'Preparar y hacer la mayor parte', min: 45 }, { id: uid('p'), n: 'Revisar y entregar', min: 30 }] });
    else st.tasks.push({ id, s, n, fecha: fecha || d, min: E.parseQuick(raw, d).min || 20, mio: true });
    if (!fecha || E.diffDays(d, fecha) <= 7) todayPlan(true);
    save(); render();
    toast(`Apuntado: ${n}`, () => { st.dismissed[id] = true; todayPlan(true); save(); render(); });
  });
  const upd = () => {
    const r = E.parseQuick($('#qa-t', dl).value, d);
    $('#qa-k', dl).value = r.kind; $('#qa-s', dl).value = C.SUBJ[r.s] ? r.s : 'otro'; $('#qa-d', dl).value = r.fecha || ''; $('#qa-h', dl).value = r.hora || '';
    preview();
  };
  const preview = () => {
    const f = $('#qa-d', dl).value, h = $('#qa-h', dl).value;
    $('#qa-p', dl).textContent = $('#qa-t', dl).value.trim() ? `${KIND[$('#qa-k', dl).value]} · ${sname($('#qa-s', dl).value)} · ${f ? E.fmtLong(f) : 'sin fecha'}${h ? ` a las ${h}` : ''}` : '';
  };
  $('#qa-t', dl).addEventListener('input', upd);
  Voz.microfono($('#qa-t', dl), msg => { $('#qa-p', dl).textContent = msg; });
  dl.querySelectorAll('select, input[type=date], input[type=time]').forEach(el => el.addEventListener('change', preview));
  $('#qa-t', dl).addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); $('[data-v=ok]', dl).click(); } });
}
function exportar() {
  st.lastExport = today(); S.saveNow(st);
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([JSON.stringify(st)], { type: 'application/json' }));
  a.download = `Rumbo copia ${today()}.json`; a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 3000);
  render(); toast('Copia guardada en Descargas.');
}
function toggleStep(id) {
  const m = findMission(`step:${id}`), d = today();
  if (m) { if (isDone(m, dayState(d))) uncomplete(m); else complete(m, m.min); return; }
  const e = allEntregas().find(x => x.pasos.some(p => p.id === id)), p = e && e.pasos.find(x => x.id === id);
  if (st.steps[id]) { delete st.steps[id]; st.log = st.log.filter(l => l.id !== `step:${id}`); }
  else { st.steps[id] = d; if (p) st.log.push({ d, s: e.s, min: p.min || 45, id: `step:${id}` }); }
  save();
}

// ---------- Qué hace cada botón ----------
const ACTS = {
  quick: () => quickAdd(),
  open: b => { const m = findMission(b.dataset.id); if (m) openFocus(m); },
  check: b => {
    const m = findMission(b.dataset.id); if (!m) return;
    if (isDone(m, dayState(today()))) uncomplete(m);
    else { complete(m, m.min); toast(`Hecha: ${m.n}`, () => { uncomplete(m); render(); }); }
    render();
  },
  change: b => {
    const m = todayPlan().missions.find(x => x.id === b.dataset.id); if (!m) return;
    m.skip = [...(m.skip || []), m.t].filter(Boolean);
    let pk = C.pickMission(m.s, today(), m.min, st.topics, m.skip);
    if (!pk.t) { m.skip = [m.t]; pk = C.pickMission(m.s, today(), m.min, st.topics, m.skip); }
    if (!pk.t) return;
    if (m.kind === 'mates') Object.assign(m, { n: `Ejercicio del día: ${C.topicById(pk.t).n.toLowerCase()}`, t: pk.t, tool: 'gen' });
    else Object.assign(m, { n: pk.n, t: pk.t, tool: pk.tool, g: pk.g, why: 'La has cambiado por otro tema de la misma asignatura.' });
    save(); render();
  },
  cantoday: () => {
    const d = today(), mon = E.addDays(d, -E.wd(d)), n = Object.keys(st.off).filter(k => k >= mon && k < d).length, jok = comodin(d);
    dialog(`<h2>Hoy no puedo</h2><p>Sin problema. ¿Qué hacemos con hoy?</p><div class="opciones"><button class="sec" data-v="15">Solo el ejercicio de Mates (15 min): la racha sigue</button><button class="sec" data-v="nada">Nada: hoy descanso${jok ? ' (comodín de la semana: la racha sigue)' : ' (ya usaste el comodín: la racha se corta)'}</button></div>
      ${n ? `<p class="tenue">Esta semana ya van ${n + 1}. Si pasa a menudo, prueba el ritmo suave en Ajustes.</p>` : '<p class="tenue">Lo que no hagas hoy se reparte solo en los próximos días.</p>'}<div class="row"><button class="ghost" data-v="x">Cancelar</button></div>`, v => {
      if (v === 'x') return;
      const prev = st.off[d];
      st.off[d] = v; todayPlan(true); save(); render(); badge();
      toast(v === 'nada' ? 'Hoy descansas.' : 'Hoy solo Mates.', () => { if (prev) st.off[d] = prev; else delete st.off[d]; todayPlan(true); save(); render(); });
    });
  },
  'undo-off': () => { delete st.off[today()]; todayPlan(true); save(); render(); },
  tarde: () => { todayPlan(true); save(); render(); badge(); toast('Recolocado: lo que queda empieza ahora.'); },
  mas: b => {
    const m = findMission(b.dataset.id); if (!m) return;
    const d = today(), ds = dayState(d), tom = E.addDays(d, 1), mov = m.ref && (m.ref.p || m.ref.t);
    const e = m.ref && m.ref.p ? allEntregas().find(x => x.id === m.ref.e) : null, max = e && e.fecha && e.fecha > tom ? e.fecha : '';
    dialog(`<h2>${esc(m.n)}</h2>${mov ? `<p>¿Qué día la haces?</p><div class="opciones"><button class="sec" data-v="man">Mañana</button></div>
      <label class="lbl" for="mas-d">Otro día</label><div class="row izqda"><input type="date" id="mas-d" min="${tom}"${max ? ` max="${max}"` : ''}><button class="sec" data-v="dia">Pasar a ese día</button></div><p class="qa-p" id="mas-p" aria-live="polite"></p>`
      : `<p>Si hoy no te encaja, quítala. El resto del plan de hoy no cambia y el reparto se equilibra solo en los próximos días.</p><div class="opciones"><button class="sec" data-v="quitar">Quitar de hoy</button>${['subj', 'mates'].includes(m.kind) && !isDone(m, ds) ? '<button class="sec" data-v="cambiar">Cambiar de tema</button>' : ''}</div>`}
      <div class="row"><button class="ghost" data-v="x">Cancelar</button></div>`, (v, dl) => {
      if (v === 'x') return;
      if (v === 'cambiar') return void ACTS.change(b);
      if (v === 'quitar') {
        (ds.removed || (ds.removed = {}))[m.id] = 1; ds.plan.missions = ds.plan.missions.filter(x => x.id !== m.id); save(); render(); badge();
        return void toast('Quitada de hoy.', () => { delete ds.removed[m.id]; todayPlan(true); save(); render(); badge(); });
      }
      const f = v === 'man' ? tom : $('#mas-d', dl).value;
      if (!f || f <= d) { $('#mas-p', dl).textContent = 'Elige un día a partir de mañana.'; return false; }
      const key = m.ref.p ? 'stepDates' : 'dates', id = m.ref.p || m.ref.t, prev = st[key][id];
      st[key][id] = f; todayPlan(true); save(); render(); badge();
      toast(`Hecho: la verás el ${fmtMid(f)}.`, () => { if (prev) st[key][id] = prev; else delete st[key][id]; todayPlan(true); save(); render(); badge(); });
    });
  },
  libre: b => {
    const d = b.dataset.d, i = st.libres.indexOf(d);
    if (i >= 0) st.libres.splice(i, 1); else st.libres.push(d);
    if (d === today()) todayPlan(true);
    save(); render();
  },
  addlibre: () => { const v = $('#nuevo-libre').value; if (v && !libres().includes(v)) { st.libres.push(v); if (v === today()) todayPlan(true); save(); render(); } },
  sel: b => { ui.sel = b.dataset.d; render(); },
  step: b => { toggleStep(b.dataset.id); render(); },
  task: b => {
    const id = b.dataset.id, m = findMission(`task:${id}`);
    if (m) complete(m, m.min); else { st.checks[id] = today(); save(); }
    render(); toast('Tarea hecha.', () => { if (m) uncomplete(m); else { delete st.checks[id]; save(); } render(); });
  },
  dismiss: b => { const id = b.dataset.id; st.dismissed[id] = true; save(); render(); toast('Quitado.', () => { delete st.dismissed[id]; save(); render(); }); },
  eguide: b => { const e = allEntregas().find(x => x.id === b.dataset.id); if (e) openFocus({ id: `free:${e.id}`, kind: 'free', s: e.s, n: e.n, min: 30, tool: 'guide', g: e.g, ref: { e: e.id } }); },
  free: b => { const t = C.topicById(b.dataset.t); if (t) openFocus({ id: `free:${t.id}:${b.dataset.tool}`, kind: 'free', s: C.subjectOfTopic(t.id), t: t.id, tool: b.dataset.tool, g: t.guide, n: t.n, min: 25 }); },
  review: () => openFocus({ id: 'free:review', kind: 'free', s: 'repaso', n: 'Repaso de tarjetas y errores', min: 10, tool: 'review' }),
  noplan: () => { st.started = today(); save(); render(); },
  export: () => exportar(),
  restore: b => {
    const k = b.dataset.k;
    dialog(`<h2>¿Recuperar la copia del ${fmtMid(k)}?</h2><p>Tu progreso volverá a como estaba ese día.</p><div class="row"><button class="ghost" data-v="x">Cancelar</button><button class="pri" data-v="ok">Recuperar</button></div>`, v => {
      const data = v === 'ok' && S.readCopy(k);
      if (data) { st = { ...S.blank(), ...data }; S.saveNow(st); applyTheme(); render(); toast('Copia recuperada.'); }
    });
  },
  reset: () => dialog('<h2>¿Borrar todo?</h2><p>Se borra tu progreso de este ordenador. No se puede deshacer, salvo que tengas una copia en archivo.</p><div class="row"><button class="ghost" data-v="x">Cancelar</button><button class="pri" data-v="ok">Borrar todo</button></div>', v => {
    if (v === 'ok') { st = S.blank(); S.saveNow(st); applyTheme(); location.hash = '#hoy'; render(); }
  }),
  // modo concentración
  pause: () => { const f = ui.focus; if (f.paused) { f.start = Date.now(); f.paused = false; } else { f.acc += Date.now() - f.start; f.paused = true; } renderFocus(); },
  finish: () => {
    const f = ui.focus; if (!f) return;
    if (!f.paused) { f.acc += Date.now() - f.start; f.paused = true; }
    const min = Math.max(1, Math.round(f.acc / 60000));
    const end = () => {
      if (f.m.kind === 'free') { st.log.push({ d: today(), s: f.s, min, id: f.m.id }); if (!st.started) st.started = today(); save(); } else complete(f.m, min);
      closeFocus(); render(); toast(`Misión hecha · ${E.fmtDur(min)}`);
    };
    if (f.t && C.topicById(f.t)) feel(f.t, end); else end();
  },
  exit: () => {
    if (elapsed(ui.focus) < 120000) return closeFocus();
    dialog('<h2>¿Salir sin terminar?</h2><p>El tiempo de esta misión no se guarda. Si ya has trabajado, mejor «Terminar misión».</p><div class="row"><button class="ghost" data-v="x">Seguir aquí</button><button class="sec" data-v="ok">Salir</button></div>', v => { if (v === 'ok') closeFocus(); });
  },
  checkpart: b => {
    const f = ui.focus, i = +b.dataset.i, pt = f.prob.p.parts[i], inp = $(`#pt${i}`), v = inp ? inp.value : f.prob.val[i];
    if (!String(v || '').trim()) return;
    f.prob.val[i] = v; const ok = C.check(v, pt); f.prob.res[i] = ok; afterAnswer(f, ok);
    const next = ok ? $('#fbody input[data-part]:not([disabled])') : $(`#pt${i}`);
    if (next) next.focus(); else { const nb = $('#fbody [data-act=nextp], #fbody [data-act=rnext]'); if (nb) nb.focus(); }
  },
  choose: b => { const f = ui.focus, i = +b.dataset.i, ok = +b.dataset.o === f.prob.p.parts[i].correct; f.prob.res[i] = ok; afterAnswer(f, ok); },
  showsol: () => { const f = ui.focus; f.prob.shown = true; if (!f.prob.p.parts.every((_, j) => f.prob.res[j] === true)) markErr(f); renderFocusBody(); },
  nextp: () => { const f = ui.focus; f.k++; if (f.k < f.n) nextProblem(f); renderFocusBody(); focusFirst(); },
  more: () => { const f = ui.focus; f.n++; nextProblem(f); renderFocusBody(); focusFirst(); },
  rnext: () => {
    const f = ui.focus, it = f.queue[f.i], ok = f.prob.p.parts.every((_, j) => f.prob.res[j] === true) && !f.prob.err;
    updErr(it.e, ok); if (ok) f.ok++;
    f.i++; prepReview(f); save(); renderFocusBody(); focusFirst();
  },
  flip: () => { ui.focus.flip = true; renderFocusBody(); const k = $('#fbody [data-act=knew]'); if (k) k.focus(); },
  knew: () => gradeCurrent(true),
  didnt: () => gradeCurrent(false),
  again: () => { const f = ui.focus; f.queue = cardsFor(f.s, f.t); f.i = 0; f.ok = 0; f.flip = false; renderFocusBody(); focusFirst(); },
  tick: b => { const f = ui.focus, nt = st.notes[f.key] || (st.notes[f.key] = { txt: '', ticks: [] }), i = +b.dataset.i; nt.ticks[i] = !nt.ticks[i]; save(); renderFocusBody(); },
};
const CHG = {
  file: el => { readFile(el.files[0]); el.value = ''; },
  ritmo: el => { st.settings.ritmo = el.value; todayPlan(true); save(); render(); toast('Ritmo cambiado. El plan de hoy se ha recolocado.'); },
  tema: el => { st.settings.tema = el.value; applyTheme(); save(); },
  setdate: el => { const id = el.dataset.id; if (el.value) st.dates[id] = el.value; else delete st.dates[id]; todayPlan(true); save(); render(); },
  stepdate: el => { const id = el.dataset.id; if (el.value) st.stepDates[id] = el.value; else delete st.stepDates[id]; todayPlan(true); save(); render(); toast(el.value ? `Paso colocado: ${fmtMid(el.value)}.` : 'Ese paso vuelve a repartirse solo.'); },
};
const FORMS = {
  err: f => {
    const txt = f.txt.value.trim(); if (!txt) return;
    st.errors.push({ id: uid('r'), kind: 'txt', txt, s: f.dataset.s, d: today(), due: E.addDays(today(), 2), n: 0 });
    save(); render(); toast('Error apuntado: volverá en tu repaso.');
  },
};

document.addEventListener('click', e => { const b = e.target.closest('[data-act]'); if (!b || b.closest('dialog')) return; const fn = ACTS[b.dataset.act]; if (fn) { e.preventDefault(); fn(b, e); } });
document.addEventListener('change', e => { const el = e.target.closest('[data-chg]'); if (el && CHG[el.dataset.chg]) CHG[el.dataset.chg](el); });
document.addEventListener('submit', e => { const f = e.target.closest('form[data-form]'); if (f) { e.preventDefault(); FORMS[f.dataset.form](f); } });
document.addEventListener('input', e => {
  const t = e.target;
  if (t.matches('[data-part]') && ui.focus && ui.focus.prob) ui.focus.prob.val[+t.dataset.part] = t.value;
  else if (t.matches('[data-note]')) { const k = t.dataset.note; (st.notes[k] || (st.notes[k] = { txt: '', ticks: [] })).txt = t.value; save(); }
});
document.addEventListener('keydown', e => {
  if (e.key === 'Enter' && e.target.matches('[data-part]')) { e.preventDefault(); const b = $(`[data-act=checkpart][data-i="${e.target.dataset.part}"]`); if (b) b.click(); }
});
window.addEventListener('dragover', e => { e.preventDefault(); document.body.classList.add('arrastrando'); });
window.addEventListener('dragleave', e => { if (!e.relatedTarget) document.body.classList.remove('arrastrando'); });
window.addEventListener('drop', e => { e.preventDefault(); document.body.classList.remove('arrastrando'); readFile(e.dataTransfer.files[0]); });
function route() {
  const [v, a] = (location.hash.slice(1) || 'hoy').split('/');
  ui.view = ['hoy', 'plan', 'asignaturas', 'entregas', 'usf', 'ajustes'].includes(v) || PV[v] ? v : 'hoy';
  ui.arg = a || null;
}
window.addEventListener('hashchange', () => { route(); render(); window.scrollTo(0, 0); const m = $('#main'); if (m) m.focus({ preventScroll: true }); });
window.addEventListener('pagehide', () => S.saveNow(st));

function prune() { // los días de hace más de un mes guardan solo lo hecho
  const lim = E.addDays(today(), -30);
  for (const [d, ds] of Object.entries(st.days)) if (d < lim && ds.plan) delete ds.plan;
}
// ---------- Módulos: semana.js, progreso.js y herramientas.js se enchufan aquí ----------
// Cada módulo exporta setup(api) y devuelve { views, acts, chg, forms, panels, tools, afterRender, init }.
const api = {
  get st() { return st; }, ui, qs, E, C, S, $, esc, md, cap, col, sname, uid, today, now, nowMin, fmtMid, fmtAns, RISK, LV, BOX,
  save, saveNow: () => S.saveNow(st), render, toast, dialog, go: h => { location.hash = h; },
  P, ctx, allEntregas, allExams, allTasks, libres, recentMin, dueItems, dayState, isDone, todayPlan, replan: () => todayPlan(true),
  complete, uncomplete, badge, bridge, dayStatus, streak: () => streak(today(), new Set(libres())), exportar,
  focus: () => ui.focus, openFocus, closeFocus, renderFocus, renderFocusBody, focusFirst, elapsed, grade, feel,
  addError: e => { st.errors.push({ id: uid('r'), d: today(), due: E.addDays(today(), 2), n: 0, ...e }); save(); },
};
const PV = {}, PANELS = [], TOOLS = {}, HOOKS = [];
for (const M of [Semana, Progreso, Herr, Ics]) {
  let r = {};
  try { r = (M.setup && M.setup(api)) || {}; } catch (err) { console.error('Rumbo: un módulo no ha arrancado', err); }
  Object.assign(PV, r.views || {}); Object.assign(ACTS, r.acts || {}); Object.assign(CHG, r.chg || {}); Object.assign(FORMS, r.forms || {}); Object.assign(TOOLS, r.tools || {});
  if (r.panels) PANELS.push(r.panels);
  HOOKS.push(r);
}
function panel(name, ...args) { return PANELS.map(p => { try { return p[name] ? p[name](...args) || '' : ''; } catch (err) { console.error(err); return ''; } }).join(''); }
function hook(name, ...args) { for (const h of HOOKS) if (h[name]) try { h[name](...args); } catch (err) { console.error(err); } }

// Solo para pruebas: con ?demo=1 se inventa progreso de las dos últimas semanas (no toca un perfil con datos reales).
function seedDemo() {
  if (st.demo || st.log.length) return;
  const r = C.makeRng(7), d0 = today(), subs = C.SUBJECT_LIST.map(x => x.id);
  st.started = E.addDays(d0, -13); st.demo = 1;
  for (let i = 13; i >= 1; i--) {
    const d = E.addDays(d0, -i); if (r.chance(0.15)) continue;
    const ds = st.days[d] = { done: {} };
    for (const s of [r.pick(subs), r.pick(subs), 'mates']) { const id = `demo:${s}:${i}`; ds.done[id] = 1; st.log.push({ d, s, min: s === 'mates' ? 15 : r.int(25, 50, 5), id }); }
  }
  Object.values(C.TOPICS).flat().forEach((t, i) => { if (i % 3 === 0) st.topics[t.id] = { lvl: i % 2, due: E.addDays(d0, i % 4), n: 1, last: E.addDays(d0, -3) }; });
  st.errors.push({ id: 'demo-e1', kind: 'txt', txt: 'Confundo margen bruto y margen de beneficio', s: 'business', d: E.addDays(d0, -3), due: d0, n: 0 });
  save();
}
function init() {
  ui.day = today(); if (qs.get('demo')) seedDemo(); prune(); S.dailyCopy(st, ui.day); applyTheme(); route(); render(); badge(); hook('init');
  if (qs.get('plan')) fetch(qs.get('plan')).then(r => r.json()).then(loadPlan).catch(() => toast('No he podido cargar el plan de prueba.'));
  setInterval(() => {
    const d = today();
    if (d !== ui.day) { ui.day = d; prune(); S.dailyCopy(st, d); }
    const busy = ui.focus || document.querySelector('dialog[open]') || (document.activeElement && document.activeElement.matches('input, textarea, select'));
    if (!busy && ui.view === 'hoy') { render(); badge(); }
  }, 30000);
  setInterval(tickFocus, 1000);
  try { if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {}); } catch { /* nada */ }
  if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
    let had = !!navigator.serviceWorker.controller;
    navigator.serviceWorker.register('sw.js').catch(() => {});
    navigator.serviceWorker.addEventListener('controllerchange', () => { if (had) toast('Nueva versión lista.', () => location.reload(), 'Actualizar', 60000); had = true; });
  }
}
init();
