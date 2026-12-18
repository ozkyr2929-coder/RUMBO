// Rumbo · Progreso: tu semana, tus asignaturas, tus notas (con el diploma estimado) y el repaso de los domingos.
import { addDays, wd, diffDays, capacityOf, fmtDur, DIAS_C, MESES_C, fromIso } from './engine.js';

// ---------- Cálculos (puros: tienen pruebas en tests/progreso.test.js) ----------
export const lunesDe = d => addDays(d, -wd(d));
export function minutosSemana(log, lunes) {
  const out = [0, 0, 0, 0, 0, 0, 0];
  for (const l of log) { const k = diffDays(lunes, l.d); if (k >= 0 && k < 7) out[k] += l.min; }
  return out;
}
// Minutos por asignatura entre dos fechas [desde, hasta) frente a su parte justa según lo que pesa.
export function reparto(log, desde, hasta, subjects) {
  const min = {}; let tot = 0;
  for (const l of log) if (l.d >= desde && l.d < hasta && subjects.some(s => s.id === l.s)) { min[l.s] = (min[l.s] || 0) + l.min; tot += l.min; }
  const W = subjects.reduce((a, s) => a + s.w, 0);
  return { tot, rows: subjects.map(s => ({ s: s.id, n: s.n, min: min[s.id] || 0, meta: Math.round((tot * s.w) / W) })) };
}
// Nota orientativa de un porcentaje con los cortes aproximados [para un 6, para un 7].
export const estimar = (pct, cut) => (pct >= cut[1] ? 7 : pct >= cut[0] ? 6 : null);
const MATRIZ = { A: { A: 3, B: 3, C: 2, D: 2 }, B: { A: 3, B: 2, C: 2, D: 1 }, C: { A: 2, B: 2, C: 1, D: 0 }, D: { A: 2, B: 1, C: 0, D: 0 } };
export const bonoCore = (tok, ee) => (!tok || !ee ? null : tok === 'E' || ee === 'E' ? 0 : MATRIZ[ee][tok]);
const sum = a => a.reduce((x, y) => x + y, 0);
// Total estimado del diploma y condiciones que lo harían fallar (reglas del IB; CAS no se mide aquí).
export function diploma(g, tok, ee, subjects) {
  const vals = subjects.map(s => +g[s.id] || 0);
  if (vals.some(v => v < 1)) return null;
  const bonus = bonoCore(tok, ee), base = sum(vals), total = base + (bonus || 0), fails = [];
  if (total < 24) fails.push('Menos de 24 puntos en total.');
  if (vals.includes(1)) fails.push('Un 1 en alguna asignatura.');
  if (vals.filter(v => v === 2).length >= 3) fails.push('Tres o más doses.');
  if (vals.filter(v => v <= 3).length >= 4) fails.push('Cuatro o más notas de 3 o menos.');
  const ns = subjects.filter(s => s.lvl === 'NS').map(s => +g[s.id]).sort((a, b) => b - a), nm = subjects.filter(s => s.lvl === 'NM').map(s => +g[s.id]);
  if (ns.length >= 3 && sum(ns.slice(0, 3)) < 12) fails.push('Menos de 12 puntos entre las asignaturas de Nivel Superior.');
  if (nm.length >= 3 && sum(nm) < 9) fails.push('Menos de 9 puntos entre las asignaturas de Nivel Medio.');
  if (nm.length === 2 && sum(nm) < 5) fails.push('Menos de 5 puntos entre las asignaturas de Nivel Medio.');
  if (tok === 'E' || ee === 'E') fails.push('Una E en TOK o en la Monografía.');
  return { base, bonus, total, fails };
}
// Qué semana toca repasar: el domingo, la que acaba; el lunes, la anterior.
export const semanaARepasar = d => (wd(d) === 6 ? lunesDe(d) : wd(d) === 0 ? addDays(d, -7) : null);

// ---------- Pantallas ----------
let A, borr = null; // borr: lo escrito en el repaso si guardas una copia a mitad
const COMP = ['Paper 1', 'Paper 2', 'Paper 3', 'Mock', 'Interna', 'Examen del cole', 'Otro'];
const dm = d => { const x = fromIso(d); return `${x.getDate()} ${MESES_C[x.getMonth()]}`; };
const pctOf = n => Math.round((n.pts / n.max) * 1000) / 10;
const fmtPct = p => String(p).replace('.', ',');
const estTxt = (pct, s) => { const ex = A.C.EXAMS[s]; if (!ex) return ''; const e = estimar(pct, ex.cut); return e ? `≈ ${e}` : 'por debajo del 6'; };
const subs = () => A.C.SUBJECT_LIST;
const obj = s => A.st.objetivos[s] || {};

function grafSemana(lun) {
  const days = [0, 1, 2, 3, 4, 5, 6].map(i => addDays(lun, i)), td = A.today();
  const per = days.map(x => { const r = {}; for (const l of A.st.log) if (l.d === x) r[l.s] = (r[l.s] || 0) + l.min; return r; });
  const tot = per.map(r => sum(Object.values(r))), cap = days.map(x => capacityOf(A.ctx(x), x));
  const max = Math.max(60, ...tot, ...cap), H = 150, top = 22, sc = H / max, order = [...subs().map(s => s.id), 'repaso', 'tok', 'ee', 'cas', 'usf', 'det', 'otro'];
  const bars = days.map((x, i) => {
    const cx = 34 + i * 88; let y = top + H, seg = '';
    for (const s of Object.keys(per[i]).sort((a, b) => order.indexOf(a) - order.indexOf(b))) {
      const h = per[i][s] * sc; y -= h;
      seg += `<rect x="${cx - 17}" y="${y.toFixed(1)}" width="34" height="${h.toFixed(1)}" rx="3" style="fill:${A.col(s)}"><title>${A.esc(A.sname(s))}: ${fmtDur(per[i][s])}</title></rect>`;
    }
    const ch = cap[i] * sc;
    return `<rect class="pro-cap" x="${cx - 26}" y="${(top + H - ch).toFixed(1)}" width="52" height="${ch.toFixed(1)}" rx="5"/>${seg}
      ${tot[i] ? `<text class="pro-v" x="${cx}" y="${(top + H - tot[i] * sc - 6).toFixed(1)}" text-anchor="middle">${fmtDur(tot[i])}</text>` : ''}
      <text class="pro-d${x === td ? ' hoy' : ''}" x="${cx}" y="${top + H + 20}" text-anchor="middle">${DIAS_C[i].charAt(0).toUpperCase() + DIAS_C[i].slice(1)} ${+x.slice(8)}</text>`;
  }).join('');
  const label = days.map((x, i) => `${DIAS_C[i]}: ${tot[i] ? fmtDur(tot[i]) : 'nada'} de ${fmtDur(cap[i])} posibles`).join('; ');
  return { svg: `<svg class="pro-graf" viewBox="0 0 640 ${top + H + 30}" role="img" aria-label="Minutos estudiados cada día: ${label}">${bars}</svg>`, tot, cap, days };
}
function vProgreso() {
  const st = A.st, d = A.today(), lun = lunesDe(d), g = grafSemana(lun), hasta = A.E.addDays(d, 1);
  const hecho = sum(g.tot), posible = sum(g.cap.filter((_, i) => g.days[i] <= d));
  const sesiones = st.log.filter(l => l.d >= lun && l.d <= d).length;
  const completos = g.days.filter(x => x <= d && st.days[x] && st.days[x].plan && st.days[x].plan.missions.length && st.days[x].plan.missions.every(m => A.isDone(m, st.days[x]))).length;
  const frase = !hecho ? 'Esta semana todavía no hay misiones hechas.' : posible ? `Llevas ${fmtDur(hecho)}: el ${Math.round((hecho / posible) * 100)} % de tu tiempo de estudio hasta hoy.` : `Llevas ${fmtDur(hecho)} esta semana.`;
  const rp = reparto(st.log, A.E.addDays(d, -27), hasta, subs());
  const maxM = Math.max(60, ...rp.rows.map(r => Math.max(r.min, r.meta)));
  const atras = rp.tot >= 120 ? rp.rows.map(r => ({ ...r, falta: r.meta - r.min })).sort((a, b) => b.falta - a.falta)[0] : null;
  const filas = rp.rows.map(r => {
    const cnt = [0, 0, 0, 0]; A.C.TOPICS[r.s].forEach(t => { const x = st.topics[t.id]; cnt[x ? x.lvl : 3]++; });
    return `<li style="--c:${A.col(r.s)}"><a href="#asignaturas/${r.s}">${A.esc(r.n)}</a>
      <span class="pro-barra" role="img" aria-label="${fmtDur(r.min)} de unas ${fmtDur(r.meta)} que le tocarían"><span style="width:${((r.min / maxM) * 100).toFixed(1)}%"></span>${rp.tot ? `<i style="left:${((r.meta / maxM) * 100).toFixed(1)}%"></i>` : ''}</span>
      <span class="pro-min">${fmtDur(r.min)}</span><span class="semaforo pro-sem" title="${cnt[2]} lo dominas · ${cnt[1]} regular · ${cnt[0]} te cuestan · ${cnt[3]} sin empezar">${[2, 1, 0, 3].map(k => (cnt[k] ? `<span class="s${k}" style="flex:${cnt[k]}"></span>` : '')).join('')}</span></li>`;
  }).join('');
  return `<h1 class="titulo">Progreso</h1>${A.bridge()}
    <div class="dos pro">
      <section class="panel"><h2>Esta semana</h2><p class="pro-frase">${frase}</p>${g.svg}
        <p class="pro-ley tenue"><span><b class="pro-lb"></b>Tu tiempo de estudio de ese día</span><span>Colores: asignaturas</span></p>
        <dl class="pro-datos"><div><dt>Estudiado</dt><dd>${fmtDur(hecho)}</dd></div><div><dt>Misiones hechas</dt><dd>${sesiones}</dd></div><div><dt>Días completos</dt><dd>${completos}</dd></div><div><dt>Racha</dt><dd>${A.streak()} días</dd></div></dl></section>
      <section class="panel"><h2>Por asignatura</h2><p class="tenue">Últimas 4 semanas. La raya marca lo que le tocaría según lo que pesa cada una.</p>
        <ul class="pro-asig">${filas}</ul>${atras && atras.falta > 30 ? `<p class="pro-frase">La que más se ha quedado atrás: <b>${A.esc(atras.n)}</b> (le faltan unas ${fmtDur(Math.round(atras.falta / 5) * 5)}). Rumbo ya le está dando más misiones.</p>` : rp.tot ? '<p class="pro-frase">Vas equilibrado entre asignaturas.</p>' : ''}</section>
    </div>
    <div class="dos pro">${vNotas()}${vRegistro()}</div>
    <section class="panel pro-rep"><h2>Repaso semanal</h2><p>Cada domingo, 5 minutos: qué ha ido bien, qué ha costado y qué cambias. Rumbo te ajusta el ritmo de la semana siguiente.</p>
      <div class="row izqda"><a class="btn pri" href="#repaso">Hacer el repaso de la semana</a></div>
      ${Object.keys(st.reviews).length ? `<div class="pro-pasados">${Object.entries(st.reviews).sort((a, b) => b[0].localeCompare(a[0])).map(([k, r]) => `<details><summary>Semana del ${dm(k)} · ${fmtDur(r.min || 0)} · ritmo ${A.esc(r.ritmo)}</summary>
        <dl class="reglas"><dt>Bien</dt><dd>${A.esc(r.bien || '—')}</dd><dt>Ha costado</dt><dd>${A.esc(r.cuesta || '—')}</dd><dt>Cambio</dt><dd>${A.esc(r.cambio || '—')}</dd></dl></details>`).join('')}</div>` : ''}</section>`;
}
function vNotas() {
  const st = A.st, opts = (v, list) => list.map(x => `<option value="${x}"${String(v ?? '') === String(x) ? ' selected' : ''}>${x === '' ? '–' : x}</option>`).join('');
  const rows = subs().map(s => `<tr><th scope="row">${A.esc(s.n)} <small>${s.lvl}</small></th>
    <td><select data-chg="pro-obj" data-s="${s.id}" data-f="ahora" aria-label="Nota ahora en ${A.esc(s.n)}">${opts(obj(s.id).ahora, ['', 1, 2, 3, 4, 5, 6, 7])}</select></td>
    <td><select data-chg="pro-obj" data-s="${s.id}" data-f="meta" aria-label="Objetivo en ${A.esc(s.n)}">${opts(obj(s.id).meta || 6, [4, 5, 6, 7])}</select></td></tr>`).join('');
  const L = ['', 'A', 'B', 'C', 'D', 'E'];
  const now = diploma(Object.fromEntries(subs().map(s => [s.id, obj(s.id).ahora])), st.core.tok, st.core.ee, subs());
  const meta = diploma(Object.fromEntries(subs().map(s => [s.id, obj(s.id).meta || 6])), st.core.tok, st.core.ee, subs());
  const bon = bonoCore(st.core.tok, st.core.ee);
  const res = now ? `<p class="pro-total"><span class="num">${now.total}</span><span>puntos con tus notas de ahora<small>${now.base} de las asignaturas${bon != null ? ` + ${bon} de TOK y Monografía` : ' (falta TOK y Monografía)'}</small></span></p>`
    : '<p class="tenue">Pon tu nota de ahora en las seis (la predicha o la del último examen) para ver el total.</p>';
  return `<section class="panel"><h2>Mis notas y objetivo</h2><table class="tabla pro-notas"><thead><tr><th>Asignatura</th><th>Nota ahora</th><th>Objetivo</th></tr></thead><tbody>${rows}
    <tr><th scope="row">TOK</th><td><select data-chg="pro-core" data-f="tok" aria-label="Nota esperada en TOK">${opts(st.core.tok || '', L)}</select></td><td rowspan="2" class="tenue pro-bono">${bon != null ? `+${bon} punto${bon === 1 ? '' : 's'}` : ''}</td></tr>
    <tr><th scope="row">Monografía</th><td><select data-chg="pro-core" data-f="ee" aria-label="Nota esperada en la Monografía">${opts(st.core.ee || '', L)}</select></td></tr></tbody></table>
    ${res}${meta ? `<p>Con tus objetivos: <b>${meta.total} puntos</b>.</p>` : ''}
    ${now && now.fails.length ? `<ul class="avisos">${now.fails.map(x => `<li>Ojo: ${A.esc(x)} Con esto no se concede el diploma.</li>`).join('')}</ul>` : now ? '<p class="pro-ok">Con estas notas cumples todas las condiciones del diploma que se pueden medir aquí (CAS va aparte).</p>' : ''}
    <p class="fuente">Es una estimación. Reglas del IB: 24 puntos como mínimo, tabla de TOK y Monografía y condiciones de fallo (manual del IB 2025).</p></section>`;
}
function filaNota(n) {
  const p = pctOf(n);
  return `<li style="--c:${A.col(n.s)}"><span class="fecha">${dm(n.fecha)}</span><span class="dot"></span><span class="n">${A.esc(A.sname(n.s))} · ${A.esc(n.comp)}</span>
    <span class="pro-pts">${A.esc(String(n.pts))}/${A.esc(String(n.max))} · ${fmtPct(p)} %</span><span class="riesgo pro-est">${estTxt(p, n.s)}</span>
    <button class="mini" data-act="pro-borrar" data-id="${A.esc(n.id)}" aria-label="Borrar esta nota">Borrar</button></li>`;
}
function formNota(s) {
  return `<form data-form="pro-nota" class="pro-form">${s ? `<input type="hidden" name="s" value="${s}">` : `<label>Asignatura<select name="s">${subs().map(x => `<option value="${x.id}">${A.esc(x.n)}</option>`).join('')}</select></label>`}
    <label>Qué<select name="comp">${COMP.map(c => `<option>${c}</option>`).join('')}</select></label>
    <label>Puntos<input name="pts" type="number" min="0" step="0.5" required inputmode="decimal"></label><label>de<input name="max" type="number" min="1" step="0.5" required inputmode="decimal"></label>
    <label>Día<input name="fecha" type="date" value="${A.today()}"></label><button class="sec">Apuntar nota</button></form>`;
}
function hueco(s) { // lo que faltó en el último examen para llegar al objetivo
  const n = A.st.notas.filter(x => x.s === s && x.max > 0).sort((a, b) => b.fecha.localeCompare(a.fecha))[0], meta = obj(s).meta || 6, ex = A.C.EXAMS[s];
  if (!n || !ex || meta < 6) return '';
  const cut = ex.cut[meta - 6], need = Math.ceil((cut / 100) * n.max - n.pts);
  return need > 0 ? `<p class="pro-frase">Para el ${meta} te faltaron unos <b>${need} puntos de ${n.max}</b> en «${A.esc(n.comp)}» (hace falta ~${cut} %).</p>` : `<p class="pro-frase pro-ok">En «${A.esc(n.comp)}» ya estuviste en nota de ${meta} o más. ¡Así!</p>`;
}
function vRegistro() {
  const ns = [...A.st.notas].sort((a, b) => b.fecha.localeCompare(a.fecha)), sims = (A.st.sims || []).slice(-6).reverse();
  return `<section class="panel"><h2>Registro de notas</h2><p class="tenue">Apunta cada examen o mock con su puntuación: Rumbo te dice a qué nota se parece.</p>${formNota()}
    ${ns.length ? `<ul class="prox pro-lista">${ns.map(filaNota).join('')}</ul>` : '<p class="tenue">Todavía no has apuntado notas.</p>'}
    ${sims.length ? `<h3 class="pro-h3">Simulacros hechos en Rumbo</h3><ul class="prox pro-lista">${sims.map(x => `<li style="--c:${A.col(x.s)}"><span class="fecha">${dm(x.d)}</span><span class="dot"></span><span class="n">${A.esc(A.sname(x.s))} · ${x.n} problemas</span><span class="pro-pts">${fmtPct(Math.round(x.pct))} %</span><span class="riesgo pro-est">${estTxt(x.pct, x.s)}</span><span></span></li>`).join('')}</ul>` : ''}
    <p class="fuente">Orientativo: ${A.esc(A.C.SOURCE)} Por debajo del 6 no hay cortes oficiales en los datos.</p></section>`;
}

// ---------- Repaso semanal ----------
function vRepaso() {
  const st = A.st, d = A.today(), k = semanaARepasar(d) || addDays(lunesDe(d), -7), fin = addDays(k, 6), hasta = addDays(fin, 1);
  const rp = reparto(st.log, k, hasta, subs()), extra = st.log.filter(l => l.d >= k && l.d < hasta && !subs().some(s => s.id === l.s)).reduce((a, l) => a + l.min, 0);
  let plan = 0, hechas = 0;
  for (let i = 0; i < 7; i++) { const x = addDays(k, i), ds = st.days[x]; if (ds && ds.plan) { plan += ds.plan.missions.length; hechas += ds.plan.missions.filter(m => A.isDone(m, ds)).length; } }
  const off = Object.keys(st.off).filter(x => x >= k && x <= fin).length, total = rp.tot + extra;
  const prox = [...A.allExams().filter(x => x.fecha >= d && x.fecha <= addDays(d, 7)).map(x => ({ f: x.fecha, n: x.n, s: x.s })),
    ...A.allEntregas().filter(e => e.fecha && e.fecha >= d && e.fecha <= addDays(d, 7)).map(e => ({ f: e.fecha, n: e.n, s: e.s }))].sort((a, b) => a.f.localeCompare(b.f));
  const sug = off >= 2 ? 'suave' : plan && hechas / plan >= 0.9 && !off ? 'intenso' : 'normal';
  const why = { suave: 'Has tenido varios días sin poder: mejor una semana más ligera.', intenso: 'Lo has hecho casi todo: puedes con una semana más intensa.', normal: 'Sigue con el ritmo normal.' }[sug];
  const R = st.settings.ritmo, prev = borr || st.reviews[k] || {};
  const radio = (v, l, sub) => `<label class="radio"><input type="radio" name="ritmo" value="${v}"${(prev.ritmo || sug) === v ? ' checked' : ''}><span><b>${l}${v === sug ? ' · te lo recomiendo' : ''}</b><small>${sub}${R === v ? ' · el que tienes ahora' : ''}</small></span></label>`;
  const copiaVieja = !st.lastExport || diffDays(st.lastExport, d) >= 7;
  return `<p class="miga"><a href="#progreso">Progreso</a> / Repaso semanal</p><h1 class="titulo">Repaso de la semana</h1>
    <p class="tenue intro">Semana del ${dm(k)} al ${dm(fin)}. Cinco minutos y listo.</p>
    <div class="dos pro">
      <section class="panel"><h2>Tu semana</h2><dl class="pro-datos"><div><dt>Estudiado</dt><dd>${fmtDur(total)}</dd></div><div><dt>Misiones</dt><dd>${plan ? `${hechas} de ${plan}` : hechas}</dd></div><div><dt>Días sin poder</dt><dd>${off}</dd></div></dl>
        <ul class="pro-asig">${rp.rows.map(r => `<li style="--c:${A.col(r.s)}"><span>${A.esc(r.n)}</span><span class="pro-barra"><span style="width:${rp.tot ? ((r.min / Math.max(...rp.rows.map(x => x.min), 1)) * 100).toFixed(1) : 0}%"></span></span><span class="pro-min">${fmtDur(r.min)}</span><span></span></li>`).join('')}</ul>
        <h3 class="pro-h3">Lo que viene en 7 días</h3><ul class="prox">${prox.map(x => `<li style="--c:${A.col(x.s)}"><span class="fecha">${A.E.fmtShort(x.f, d)}</span><span class="dot"></span><span class="n">${A.esc(x.n)}</span><span class="rel">${A.E.rel(d, x.f)}</span><span></span></li>`).join('') || '<li class="vacio">Nada con fecha esta semana.</li>'}</ul></section>
      <form class="panel pro-preg" data-form="pro-repaso" data-k="${k}"><h2>Tres preguntas</h2>
        <label class="lbl" for="pr-bien">¿Qué ha ido bien?</label><textarea id="pr-bien" name="bien" rows="3">${A.esc(prev.bien || '')}</textarea>
        <label class="lbl" for="pr-cuesta">¿Qué te ha costado?</label><textarea id="pr-cuesta" name="cuesta" rows="3">${A.esc(prev.cuesta || '')}</textarea>
        <label class="lbl" for="pr-cambio">¿Qué cambias la semana que viene?</label><textarea id="pr-cambio" name="cambio" rows="3">${A.esc(prev.cambio || '')}</textarea>
        <fieldset class="pro-ritmo"><legend class="lbl">Ritmo de la semana que viene</legend><p class="tenue">${why}</p>${radio('suave', 'Suave', '75 % de tu tiempo')}${radio('normal', 'Normal', '90 % de tu tiempo')}${radio('intenso', 'Intenso', 'Todo tu tiempo')}</fieldset>
        ${copiaVieja ? '<p class="recordatorio">Hace más de una semana que no guardas una copia de tu progreso. <button type="button" class="mini" data-act="pro-copia">Guardar copia ahora</button></p>' : ''}
        <div class="row"><a class="ghost" href="#progreso">Ahora no</a><button class="pri">Guardar el repaso</button></div></form>
    </div>`;
}

export function setup(api) {
  A = api;
  return {
    views: { progreso: vProgreso, repaso: vRepaso },
    panels: {
      hoy() {
        const d = A.today(), k = semanaARepasar(d);
        if (!k || A.st.reviews[k] || !A.st.started || A.st.started > addDays(k, 6)) return '';
        return `<div class="pro-aviso panel"><p><b>Repaso de la semana: 5 minutos.</b> Mira cómo ha ido y elige el ritmo de la que viene.</p><a class="btn sec" href="#repaso">Hacer el repaso</a></div>`;
      },
      asignatura(s) {
        const ns = A.st.notas.filter(x => x.s === s).sort((a, b) => b.fecha.localeCompare(a.fecha)).slice(0, 3), o = obj(s);
        return `<section class="panel pro-mias"><h2>Mis notas de ${A.esc(A.sname(s))}</h2><p>${o.ahora ? `Ahora: <b>${o.ahora}</b> · ` : ''}Objetivo: <b>${o.meta || 6}</b> <a class="pro-link" href="#progreso">cambiar</a></p>
          ${ns.length ? `<ul class="prox pro-lista">${ns.map(filaNota).join('')}</ul>${hueco(s)}` : '<p class="tenue">Apunta aquí tus exámenes y mocks de esta asignatura.</p>'}${formNota(s)}</section>`;
      },
    },
    acts: {
      'pro-borrar': b => {
        const i = A.st.notas.findIndex(x => x.id === b.dataset.id); if (i < 0) return;
        const [n] = A.st.notas.splice(i, 1); A.save(); A.render();
        A.toast('Nota borrada.', () => { A.st.notas.push(n); A.save(); A.render(); });
      },
      'pro-copia': () => {
        const f = document.querySelector('form[data-form="pro-repaso"]');
        if (f) borr = { bien: f.bien.value, cuesta: f.cuesta.value, cambio: f.cambio.value, ritmo: (f.querySelector('input[name=ritmo]:checked') || {}).value };
        A.exportar();
      },
    },
    chg: {
      'pro-obj': el => { const s = el.dataset.s, o = A.st.objetivos[s] || (A.st.objetivos[s] = {}); if (el.value === '') delete o[el.dataset.f]; else o[el.dataset.f] = +el.value; A.save(); A.render(); },
      'pro-core': el => { if (el.value) A.st.core[el.dataset.f] = el.value; else delete A.st.core[el.dataset.f]; A.save(); A.render(); },
    },
    forms: {
      'pro-nota': f => {
        const pts = parseFloat(String(f.pts.value).replace(',', '.')), max = parseFloat(String(f.max.value).replace(',', '.'));
        if (!(max > 0) || !(pts >= 0) || pts > max) return A.toast('Revisa los puntos: tienen que estar entre 0 y el máximo.');
        const n = { id: A.uid('n'), s: f.s.value, comp: f.comp.value, pts, max, fecha: f.fecha.value || A.today() };
        A.st.notas.push(n); A.save(); A.render();
        A.toast(`Nota apuntada: ${fmtPct(pctOf(n))} % (${estTxt(pctOf(n), n.s)}).`);
      },
      'pro-repaso': f => {
        const k = f.dataset.k, ritmo = (f.querySelector('input[name=ritmo]:checked') || {}).value || A.st.settings.ritmo;
        const min = A.st.log.filter(l => l.d >= k && l.d <= addDays(k, 6)).reduce((a, l) => a + l.min, 0);
        borr = null; A.st.reviews[k] = { fecha: A.today(), bien: f.bien.value.trim(), cuesta: f.cuesta.value.trim(), cambio: f.cambio.value.trim(), ritmo, min };
        const cambia = ritmo !== A.st.settings.ritmo; A.st.settings.ritmo = ritmo;
        if (cambia) A.replan();
        A.save(); A.go('#progreso'); A.toast(cambia ? `Repaso guardado. Ritmo ${ritmo} desde ahora.` : 'Repaso guardado. ¡Buena semana!');
      },
    },
  };
}
