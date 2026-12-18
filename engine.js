// Rumbo · fechas, motor del plan y lector de frases.
// Puro: sin pantalla ni guardado, para poder probarlo con JavaScriptCore (tests/rumbo.test.js).

export const pad = n => String(n).padStart(2, '0');
export const iso = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
export const fromIso = s => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d, 12); };
export const addDays = (s, n) => { const d = fromIso(s); d.setDate(d.getDate() + n); return iso(d); };
export const diffDays = (a, b) => Math.round((fromIso(b) - fromIso(a)) / 864e5);
export const wd = s => (fromIso(s).getDay() + 6) % 7; // 0 = lunes
export const toMin = t => { const [h, m] = String(t).split(':').map(Number); return h * 60 + (m || 0); };
export const hhmm = m => { const r = Math.round(m); return `${pad(Math.floor(r / 60) % 24)}:${pad(r % 60)}`; };

export const DIAS = ['lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado', 'domingo'];
export const DIAS_C = ['lun', 'mar', 'mié', 'jue', 'vie', 'sáb', 'dom'];
export const MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
export const MESES_C = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];
const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
export const fmtLong = s => { const d = fromIso(s); return `${cap(DIAS[wd(s)])} ${d.getDate()} de ${MESES[d.getMonth()]}`; };
export function fmtShort(s, today) {
  const d = fromIso(s), k = today ? diffDays(today, s) : 99;
  return k >= 0 && k <= 6 ? `${DIAS_C[wd(s)]} ${d.getDate()}` : `${d.getDate()} ${MESES_C[d.getMonth()]}`;
}
export function rel(today, s) {
  const k = diffDays(today, s);
  return k === 0 ? 'hoy' : k === 1 ? 'mañana' : k === -1 ? 'ayer' : k > 0 ? `en ${k} días` : `hace ${-k} días`;
}
export const fmtDur = m => (m < 60 ? `${m} min` : `${Math.floor(m / 60)} h${m % 60 ? ` ${m % 60} min` : ''}`);

// ---------- Horario por defecto (se cambia desde el plan personal) ----------
const W = (from, to, light) => (light ? { from, to, light: true } : { from, to });
export const DEFAULT_WEEK = [
  [W('18:20', '19:10'), W('22:15', '23:00', 1)], // lunes: antes del entreno y un rato ligero después de cenar
  [W('18:30', '21:20')],
  [W('18:20', '19:10'), W('22:15', '23:00', 1)],
  [W('18:30', '21:20')],
  [W('18:30', '20:30')],
  [W('10:00', '14:00')],
  [W('10:00', '14:00')],
];
export const HOLIDAY = [W('10:00', '14:00')];
export const DEFAULT_EVENTS = [
  { dias: [0, 1, 2, 3, 4], at: '18:00', n: 'Llegas a casa', cole: true },
  { dias: [0, 2], at: '19:30', n: 'Entreno hasta las 21:00', cole: true },
  { dias: [0, 1, 2, 3, 4, 5, 6], at: '21:30', n: 'Cena' },
  { dias: [0, 1, 2, 3, 4, 5, 6], at: '00:00', n: 'A dormir' },
];
export const FILL = { suave: 0.75, normal: 0.9, intenso: 1 };
const BLOCKS = [50, 40, 30, 45, 40, 30];

export function dayInfo(ctx, date) {
  const w = wd(date);
  const vac = (ctx.vacaciones || []).find(v => date >= v.desde && date <= v.hasta);
  const base = (ctx.libres || []).includes(date) ? 'libre' : vac ? 'vacaciones' : w >= 5 ? 'finde' : 'cole';
  const week = ctx.week || DEFAULT_WEEK;
  const windows = base === 'libre' ? [] : base === 'vacaciones' && vac.horario ? (vac.horario[w] || []) // p. ej. Navidad, con tardes
    : base === 'vacaciones' && w < 5 ? (ctx.holiday || HOLIDAY) : (week[w] || []);
  const events = (ctx.eventos || DEFAULT_EVENTS).filter(e => e.dias.includes(w) && (!e.cole || base === 'cole')).map(e => ({ at: e.at, n: e.n }));
  const off = (ctx.off && ctx.off[date]) || null;
  return { base, type: off ? 'off' : base, windows, events, off };
}

export function capacityOf(ctx, date) {
  const i = dayInfo(ctx, date);
  if (i.base === 'libre' || i.off === 'nada') return 0;
  if (i.off) return 15;
  return i.windows.filter(x => !x.light).reduce((a, x) => a + toMin(x.to) - toMin(x.from), 0);
}

function putHead(slots, m, put) {
  const fits = x => !x.light || m.light;
  let sl = slots.find(x => fits(x) && x.e - x.s >= m.min), min = m.min;
  if (!sl && m.must) {
    const big = slots.filter(fits).sort((a, b) => (b.e - b.s) - (a.e - a.s))[0];
    if (big && big.e - big.s >= 20) { sl = big; min = big.e - big.s; }
  }
  if (!sl) return null;
  const r = put({ ...m, min }, sl.s);
  sl.s += min + (min >= 45 ? 10 : 0); // descanso de 10 min tras un bloque largo
  return r;
}

// Mates y el repaso van juntos: en la ventana ligera si la hay, si no al final de la tarde.
function placeTail(slots, items, put, out) {
  const T = items.reduce((a, m) => a + m.min, 0);
  const sl = slots.find(x => x.light && x.e - x.s >= T) || [...slots].reverse().find(x => !x.light && x.e - x.s >= T);
  if (!sl) { for (const m of items) if (!putHead(slots, { ...m, must: true }, put)) out.overflow.push(m); return; }
  let at;
  if (sl.light) { at = sl.s; sl.s += T; } else { at = sl.e - T; sl.e -= T; }
  for (const m of items) { put(m, at); at += m.min; }
}

// ---------- Programas: un objetivo con horas cada día durante unas fechas (ahora, Duolingo) ----------
export const DESTREZAS = ['reading', 'listening', 'writing', 'speaking'];
const SES_N = { reading: 'Reading', listening: 'Listening', writing: 'Writing', speaking: 'Speaking', test: 'test de práctica completo', calentar: 'calentar, 7 min por destreza', floja: 'tu destreza más floja', vocab: 'vocabulario y errores' };
export const programasDe = (ctx, date) => (ctx.programas || []).filter(p => date >= p.desde && date <= p.hasta);
const metaDe = (pr, date, base) => (pr.examenes || []).includes(date) ? 0 : pr.dias && pr.dias[date] != null ? pr.dias[date] : (pr.min && pr.min[base]) || 0;
const misionDe = (ctx, pr, date, sesion, min, i) => ({ id: `prog:${pr.id}:${i}`, kind: 'prog', s: pr.s || 'otro', n: `${pr.n}: ${SES_N[sesion]}`, sesion, min, must: true, tool: pr.s === 'det' ? 'det' : 'guide', g: pr.g || 'paso', ref: { g: pr.id },
  why: `${pr.n} es la prioridad hasta el ${fmtShort(pr.hasta)}.`, ...(ctx.pickProg ? ctx.pickProg(pr, sesion, date, i) : {}) });
// Cuántos bloques tocan hoy: la meta del día, menos lo que ocupan las entregas; como poco, el 40 % de la meta.
function bloquesDe(ctx, pr, date, base, libre) {
  const mk = (sesion, min, i) => misionDe(ctx, pr, date, sesion, min, i);
  if ((pr.examenes || []).includes(date)) return [mk('calentar', 30, 0)];
  const meta = metaDe(pr, date, base), b = pr.bloque || 50;
  if (!meta) return [];
  const nMeta = Math.max(1, Math.round(meta / b)), largo = Math.min(b, Math.round(meta / nMeta / 5) * 5);
  const n = Math.min(nMeta, Math.max(Math.ceil(nMeta * 0.4), Math.floor((libre + 10) / (largo + 10))));
  const k = Math.max(0, diffDays(pr.desde, date)), dest = DESTREZAS.map((_, i) => DESTREZAS[(k + i) % 4]);
  const ses = [...((pr.tests || []).includes(date) ? ['test'] : []), ...dest, 'floja', 'vocab'].slice(0, n);
  return ses.map((x, i) => mk(x, x === 'test' ? Math.max(60, largo) : largo, i));
}
// Prioridad dentro del día: el examen de hoy, lo que se entrega hoy, lo de mañana, lo fijado o vencido y el resto.
const ordenar = list => list.map((m, i) => [m, i]).sort((a, b) => (a[0].r - b[0].r) || a[1] - b[1]).map(x => x[0]);

// Las misiones de un día: hora, duración y por qué. `from` (minutos) recoloca desde ese momento.
export function planDay(ctx, date, opts = {}) {
  const info = dayInfo(ctx, date);
  const out = { date, type: info.type, events: info.events.slice(), errands: [], missions: [], overflow: [] };
  for (const x of ctx.examenes || []) if (x.fecha === date) out.events.push({ at: x.hora || '09:00', n: `Examen: ${x.n}`, exam: true });
  if (info.base === 'libre' || info.off === 'nada') return out;
  const isToday = date === ctx.today;
  const due = f => !!f && (f === date || (isToday && f < date));

  if (info.base === 'cole') for (const t of ctx.tareas || []) {
    if (t.cole && !t.done && due(t.fecha)) out.errands.push({ id: `task:${t.id}`, kind: 'task', s: t.s || 'otro', n: t.n, min: 5, ref: { t: t.id }, why: 'Se hace en el cole.' });
  }

  const from = opts.from || 0;
  const slots = info.windows.map(x => ({ s: Math.max(toMin(x.from), from), e: toMin(x.to), light: !!x.light }))
    .filter(x => x.e - x.s >= 10).sort((a, b) => a.s - b.s);
  const placed = [], used = new Set();
  const put = (m, start) => { const r = { ...m, start, end: start + m.min }; placed.push(r); if (m.s) used.add(m.s); return r; };
  const capTotal = slots.filter(x => !x.light).reduce((a, x) => a + x.e - x.s, 0);

  const mates = { id: 'mates', kind: 'mates', s: 'mates', min: 15, light: true, tool: 'gen', why: 'Un ejercicio al día mantiene la mano para el Paper 1 y el Paper 2.',
    ...(ctx.pickMates ? ctx.pickMates(date) : { n: 'Ejercicio del día' }) };
  if (info.off === '15') {
    if (!putHead(slots, { ...mates, must: true }, put)) out.overflow.push(mates);
    out.missions = placed;
    return out;
  }
  const tail = [mates];
  const nDue = ctx.dueOn ? ctx.dueOn(date) : 0;
  if (nDue > 0) tail.push({ id: 'repaso', kind: 'repaso', s: 'repaso', n: `${nDue} ${nDue === 1 ? 'tarjeta o error' : 'tarjetas y errores'} que tocan hoy`, min: 10, light: true, tool: 'review', why: 'Recuperar justo a tiempo es lo que fija la memoria.' });
  placeTail(slots, tail, put, out);

  const head = [], opt = [], undated = [];
  for (const t of ctx.tareas || []) {
    if (!t.cole && !t.done && due(t.fecha)) head.push({ id: `task:${t.id}`, kind: 'task', r: 2, s: t.s || 'otro', n: t.n, min: t.min || 20, must: true, tool: 'guide', g: 'paso', ref: { t: t.id }, why: t.fecha < date ? 'Viene de un día anterior.' : 'La apuntaste para hoy.' });
  }
  for (const e of ctx.entregas || []) {
    const rest = (e.pasos || []).filter(p => !p.done);
    if (!rest.length) continue;
    const left = e.fecha ? diffDays(date, e.fecha) : null;
    const dueTxt = left === null ? 'fecha por confirmar' : left < 0 ? 'está vencida' : left === 0 ? (e.s === 'det' ? 'hoy es el último intento' : 'se entrega hoy') : `${e.s === 'det' ? 'último intento el' : 'se entrega'} ${fmtShort(e.fecha, date)}${e.hora ? ` a las ${e.hora}` : ''}`;
    const mk = (p, must) => ({ id: `step:${p.id}`, kind: 'step', r: p.pri ? -1 : left === 0 ? 0 : left === 1 ? 1 : p.fecha || left < 0 ? 2 : 3, s: e.s || 'otro', n: p.n, min: p.min || 45, must, tool: 'guide', g: p.g || e.g || 'paso', ref: { e: e.id, p: p.id }, note: e.nota, why: `${e.n}: ${dueTxt}.` });
    for (const p of rest) if (p.fecha && due(p.fecha)) head.push(mk(p, true));
    const wait = rest.findIndex(p => p.fecha && p.fecha > date); // un paso pasado a otro día: los que van detrás esperan
    const free = (wait < 0 ? rest : rest.slice(0, wait)).filter(p => !p.fecha);
    if (!free.length) continue;
    if (left === null) { undated.push(mk(free[0], false)); continue; }
    const U = Math.max(0, left - 1); // un día de margen
    for (let i = 0; i < free.length; i++) {
      const dl = U <= 0 ? 0 : Math.floor(U * (i + 1) / free.length) - 1;
      if (dl <= 0) head.push(mk(free[i], true));
      else { if (i === 0 && left <= 28) opt.push(mk(free[i], false)); break; }
    }
  }
  const progs = programasDe(ctx, date), prep = [];
  for (const x of ctx.examenes || []) {
    const k = x.fecha && x.prep !== false ? diffDays(date, x.fecha) : -1;
    if (k === 6 || k === 3 || k === 2 || k === 1) prep.push({ k, r: k === 1 ? 1 : 3, id: `exam:${x.id}:${k}`, kind: 'exam', s: x.s || 'otro', n: `Prepara: ${x.n}`, min: k === 1 ? 50 : 40, must: true, tool: 'mix', why: `Examen ${fmtShort(x.fecha, date)}: ${k === 1 ? 'es mañana' : `faltan ${k} días`}.` });
  }
  head.push(...prep.sort((a, b) => a.k - b.k).slice(0, Math.max(1, Math.floor(capTotal / 55)))); // con muchos exámenes juntos, primero los más cercanos
  if (wd(date) === 5 && ctx.sim && !progs.length) {
    const sm = ctx.sim(date);
    if (sm) head.push({ id: 'sim', kind: 'sim', r: 3, min: 60, must: true, tool: 'sim', g: 'sim', why: 'Sábado de simulacro: con reloj, como en el examen.', ...sm });
  }

  let cola = ordenar(head), stepMin = 0;
  if (progs.length) {
    const ocupado = head.reduce((a, m) => a + m.min + (m.min >= 45 ? 10 : 0), 0), libre = slots.filter(x => !x.light).reduce((a, x) => a + x.e - x.s, 0);
    const bl = progs.flatMap(pr => bloquesDe(ctx, pr, date, info.base, libre - ocupado)), calentar = bl.filter(m => m.sesion === 'calentar');
    const ya = cola.filter(m => m.r <= 1), resto = cola.filter(m => m.r > 1), bs = bl.filter(m => m.sesion !== 'calentar');
    cola = [...calentar, ...ya];
    for (let i = 0; i < Math.max(bs.length, resto.length); i++) { if (bs[i]) cola.push(bs[i]); if (resto[i]) cola.push(resto[i]); } // alterna: uno de Duolingo, uno de otra cosa
  }
  for (const m of cola) {
    const r = putHead(slots, m, put);
    if (!r) { if (m.kind !== 'prog' && m.kind !== 'exam') out.overflow.push(m); } else if (m.kind === 'step') stepMin += r.min;
  }
  for (const m of opt) {
    if (stepMin + m.min > 0.6 * capTotal) continue; // como mucho el 60 % de la tarde, salvo urgencia
    const r = putHead(slots, m, put); if (r) stepMin += r.min;
  }
  if (undated.length) {
    const m = undated[Math.abs(diffDays('2026-01-01', date)) % undated.length];
    if (stepMin + m.min <= 0.6 * capTotal) putHead(slots, m, put);
  }

  // Los huecos que quedan en un día de programa son para el programa, hasta llegar a su meta.
  for (const pr of progs) {
    const suyas = () => placed.filter(m => m.kind === 'prog' && m.ref.g === pr.id);
    for (const x of ['floja', 'vocab']) {
      const falta = metaDe(pr, date, info.base) - suyas().reduce((a, m) => a + m.min, 0), hueco = Math.max(0, ...slots.filter(q => !q.light).map(q => q.e - q.s)), z = Math.min(pr.bloque || 50, hueco, falta);
      if (z >= 30 && !suyas().some(m => m.sesion === x)) putHead(slots, misionDe(ctx, pr, date, x, z, suyas().length), put);
    }
  }

  // Reparto justo: minutos de los últimos 14 días entre el peso; nunca la misma asignatura dos veces.
  // El día de un examen, solo la mitad: se llega descansado y no se agota la cabeza después.
  const diaExamen = (ctx.examenes || []).some(x => x.fecha === date) || placed.some(m => /^EXAMEN/.test(m.n || ''));
  const target = (FILL[ctx.ritmo] || FILL.normal) * capTotal * (diaExamen ? 0.5 : 1);
  const planned = () => placed.reduce((a, m) => a + m.min, 0);
  const subs = (ctx.subjects || []).filter(x => x.w > 0 && x.id !== 'mates');
  const recent = ctx.recent || {};
  for (let k = 0; planned() < target; k++) {
    const room = Math.max(0, ...slots.filter(x => !x.light).map(x => x.e - x.s));
    const size = Math.min(BLOCKS[k % BLOCKS.length], room);
    if (size < 25) break;
    const cand = subs.filter(x => !used.has(x.id)).sort((a, b) => (recent[a.id] || 0) / a.w - (recent[b.id] || 0) / b.w || a.id.localeCompare(b.id));
    if (!cand.length) break;
    const sj = cand[0];
    const pk = ctx.pick ? ctx.pick(sj.id, date, size) : { n: `${sj.n}: estudio`, tool: 'guide', g: 'paso' };
    const why = !recent[sj.id] ? 'Aún no la has trabajado estas dos semanas.' : k === 0 ? 'La que más se ha quedado atrás para lo que pesa.' : 'Reparto justo entre asignaturas.';
    putHead(slots, { id: `subj:${sj.id}`, kind: 'subj', s: sj.id, min: size, n: pk.n, t: pk.t, g: pk.g, tool: pk.tool, why: [pk.why, why].filter(Boolean).join(' ') }, put);
  }
  out.missions = placed.sort((a, b) => a.start - b.start);
  return out;
}

// Previsión de varios días: lo planificado un día se da por hecho en los siguientes.
export function forecast(ctx, from, n, assumeDone = []) {
  const c = { ...ctx, recent: { ...(ctx.recent || {}) },
    entregas: (ctx.entregas || []).map(e => ({ ...e, pasos: (e.pasos || []).map(p => ({ ...p, done: p.done || assumeDone.includes(p.id) })) })),
    tareas: (ctx.tareas || []).map(t => ({ ...t })) };
  const out = [];
  for (let i = 0; i < n; i++) {
    const date = addDays(from, i);
    const p = planDay({ ...c, today: date }, date);
    for (const m of [...p.missions, ...p.errands]) {
      if (m.ref && m.ref.p) for (const e of c.entregas) for (const q of e.pasos) if (q.id === m.ref.p) q.done = true;
      if (m.ref && m.ref.t) for (const t of c.tareas) if (t.id === m.ref.t) t.done = true;
      if (m.s) c.recent[m.s] = (c.recent[m.s] || 0) + m.min;
    }
    out.push(p);
  }
  return out;
}

// «¿Llego?»: minutos previstos por grupo entre dos fechas y los pasos con plazo que no caben.
export function balance(ctx, from, to) {
  const min = { det: 0, usf: 0, cas: 0, cole: 0, estudio: 0 }, hechos = new Set(), dias = forecast(ctx, from, diffDays(from, to) + 1);
  for (const d of dias) for (const m of d.missions) {
    if (m.ref && m.ref.p) hechos.add(m.ref.p);
    min[m.s === 'det' || m.s === 'usf' || m.s === 'cas' ? m.s : ['step', 'task'].includes(m.kind) ? 'cole' : 'estudio'] += m.min;
  }
  const fuera = (ctx.entregas || []).flatMap(e => (e.pasos || []).filter(p => !p.done && !hechos.has(p.id) && ((p.fecha && p.fecha <= to) || (e.fecha && e.fecha <= to))).map(p => ({ e: e.n, p: p.n, min: p.min || 45 })));
  return { min, total: Object.values(min).reduce((a, x) => a + x, 0), fuera, dias };
}

export function riskOf(ctx, e, today) {
  const need = (e.pasos || []).filter(p => !p.done).reduce((a, p) => a + (p.min || 45), 0);
  if (!need) return { lvl: 'hecha', need: 0 };
  if (!e.fecha) return { lvl: 'sin fecha', need };
  const left = diffDays(today, e.fecha);
  if (left < 0) return { lvl: 'vencida', need };
  let avail = 0;
  for (let d = 0; d < Math.max(left, 1); d++) avail += capacityOf(ctx, addDays(today, d)) * 0.6;
  const r = need / Math.max(avail, 1);
  return { lvl: r > 1 ? 'alto' : r > 0.6 ? 'medio' : 'bajo', need, avail: Math.round(avail) };
}

// ---------- Lector de frases: «examen de mates el jueves», «entregar TOK el 21 a las 9:20» ----------
const norm = s => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
const SUBJ_RX = [
  ['business', /\b(business|empresa|bm)\b/], ['economics', /\b(econ\w*|eco)\b/], ['lengua', /\b(lengua|espanol|castellano|literatura)\b/],
  ['mates', /\b(mates|matematicas|maths?)\b/], ['ingles', /\b(ingles|english)\b/], ['ess', /\b(ess|ambientales)\b/],
  ['tok', /\b(tok|teoria del conocimiento)\b/], ['ee', /\b(monografia|ee)\b/], ['cas', /\bcas\b/], ['det', /\bduolingo\b/], ['usf', /\b(usf|universidad|san francisco)\b/],
];
const MES_N = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
const DIA_N = ['lunes', 'martes', 'miercoles', 'jueves', 'viernes', 'sabado', 'domingo'];
function mkDate(y, m, d) { const t = new Date(y, m, d, 12); return t.getMonth() === m && t.getDate() === d ? iso(t) : null; }
function nextDate(today, m, d, y) {
  if (y) return mkDate(y < 100 ? 2000 + y : y, m, d);
  const ty = fromIso(today).getFullYear(), a = mkDate(ty, m, d);
  return a && a >= today ? a : mkDate(ty + 1, m, d);
}
export function parseDate(text, today) {
  const n = norm(text).replace(/\b(por|de|a) la manana\b/g, ' ');
  let m;
  if (/\bpasado manana\b/.test(n)) return addDays(today, 2);
  if (/\bmanana\b/.test(n)) return addDays(today, 1);
  if (/\bhoy\b/.test(n)) return today;
  if ((m = n.match(/\bdentro de (\d{1,3}) dias?\b/))) return addDays(today, +m[1]);
  if ((m = n.match(new RegExp(`\\b(\\d{1,2}) de (${MES_N.join('|')})(?: de (\\d{4}))?\\b`)))) return nextDate(today, MES_N.indexOf(m[2]), +m[1], m[3] && +m[3]);
  if ((m = n.match(/\b(\d{1,2})\/(\d{1,2})(?:\/(\d{2,4}))?\b/))) return nextDate(today, +m[2] - 1, +m[1], m[3] && +m[3]);
  if ((m = n.match(new RegExp(`\\b(${DIA_N.join('|')})\\b`)))) return addDays(today, (DIA_N.indexOf(m[1]) - wd(today) + 7) % 7 || 7);
  if ((m = n.match(/\bel (\d{1,2})\b/))) {
    const t = fromIso(today), a = mkDate(t.getFullYear(), t.getMonth(), +m[1]);
    if (a && a >= today) return a;
    const nx = new Date(t.getFullYear(), t.getMonth() + 1, 1, 12);
    return mkDate(nx.getFullYear(), nx.getMonth(), +m[1]);
  }
  if (/\b(la semana que viene|la proxima semana)\b/.test(n)) return addDays(today, 7);
  return null;
}
export function parseQuick(text, today) {
  const n = norm(text);
  const tm = n.match(/\ba las (\d{1,2})(?:[:.h](\d{2}))?h?\b/);
  const hora = tm ? `${pad(+tm[1])}:${tm[2] || '00'}` : null;
  const du = (tm ? n.replace(tm[0], ' ') : n).match(/\b(\d{1,3}) ?(min|minutos|h|horas?)\b/);
  const kind = /\b(examen(es)?|control|prueba|mocks?|test|paper|oral)\b/.test(n) ? 'exam'
    : /\b(entrega[rs]?|presentar|subir|plazo|deadline|borrador|ensayo|comentario|trabajo)\b/.test(n) ? 'entrega' : 'task';
  const hit = SUBJ_RX.find(([, rx]) => rx.test(n));
  const clean = text.trim().replace(/\s+/g, ' ');
  return { kind, s: hit ? hit[0] : 'otro', fecha: parseDate(text, today), hora, min: du ? (du[2].startsWith('h') ? +du[1] * 60 : +du[1]) : null, n: cap(clean) };
}
