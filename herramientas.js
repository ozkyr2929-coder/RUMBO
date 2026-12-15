// Rumbo · herramientas del modo concentración: dictados de inglés, comentario de texto guiado y simulacro con nota.
import { makeRng, hash } from './util.js';

// ---------- Dictado: comparar palabra a palabra (puro, con pruebas) ----------
const NUM = { zero: 0, one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9, ten: 10, eleven: 11, twelve: 12, thirteen: 13, fourteen: 14, fifteen: 15, sixteen: 16, seventeen: 17, eighteen: 18, nineteen: 19, twenty: 20, thirty: 30, forty: 40, fifty: 50, sixty: 60, seventy: 70, eighty: 80, ninety: 90, hundred: 100 };
const CONTR = [[/\bcan't\b/g, 'can not'], [/\bcannot\b/g, 'can not'], [/\bwon't\b/g, 'will not'], [/\bshan't\b/g, 'shall not'], [/n't\b/g, ' not'], [/'re\b/g, ' are'], [/'ve\b/g, ' have'], [/'ll\b/g, ' will'], [/'m\b/g, ' am'], [/'d\b/g, ' would'],
  [/\b(it|that|there|here|what|who|where|how|he|she)'s\b/g, '$1 is'], [/\blet's\b/g, 'let us']];
export function palabras(s) {
  let t = String(s || '').toLowerCase().replace(/[’‘`´]/g, "'").replace(/%/g, ' percent ').replace(/\bper cent\b/g, 'percent');
  for (const [re, r] of CONTR) t = t.replace(re, r);
  return t.replace(/'s\b/g, 's').replace(/[^a-z0-9\s]/g, ' ').split(/\s+/).filter(Boolean).map(w => (w in NUM ? String(NUM[w]) : w));
}
export function comparar(orig, escrito) {
  const a = palabras(orig), b = palabras(escrito), n = a.length, m = b.length;
  const L = Array.from({ length: n + 1 }, () => new Array(m + 1).fill(0));
  for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--) L[i][j] = a[i] === b[j] ? L[i + 1][j + 1] + 1 : Math.max(L[i + 1][j], L[i][j + 1]);
  const ops = []; let i = 0, j = 0;
  while (i < n || j < m) {
    if (i < n && j < m && a[i] === b[j]) { ops.push({ t: 'ok', w: a[i] }); i++; j++; }
    else if (j < m && (i === n || L[i][j + 1] >= L[i + 1][j])) { ops.push({ t: 'extra', w: b[j] }); j++; }
    else { ops.push({ t: 'falta', w: a[i] }); i++; }
  }
  const out = [];
  for (let k = 0; k < ops.length; k++) { // una que falta junto a una que sobra = palabra equivocada
    const o = ops[k], nx = ops[k + 1];
    if (nx && ((o.t === 'falta' && nx.t === 'extra') || (o.t === 'extra' && nx.t === 'falta'))) { out.push({ t: 'mal', w: o.t === 'falta' ? o.w : nx.w, puso: o.t === 'extra' ? o.w : nx.w }); k++; }
    else out.push(o);
  }
  const ok = out.filter(o => o.t === 'ok').length;
  return { ops: out, ok, total: n, pct: n ? Math.round((100 * ok) / Math.max(n, m)) : 0 };
}
// ---------- Simulacro: elegir ejercicios variados de una asignatura (puro, con pruebas) ----------
export function armarSimulacro(gids, n, seed) {
  const r = makeRng(seed), pool = [...gids];
  for (let i = pool.length - 1; i > 0; i--) { const j = Math.floor(r.next() * (i + 1)); [pool[i], pool[j]] = [pool[j], pool[i]]; }
  return Array.from({ length: n }, (_, i) => ({ gid: pool[i % pool.length], seed: seed * 31 + i }));
}
// Dictado: primero frases nunca oídas (en orden barajado), luego las que hace más tiempo que oíste.
export function elegirFrases(ids, vistos, n, seed) {
  const r = makeRng(seed), nuevas = ids.map((_, i) => i).filter(i => !vistos.includes(ids[i]));
  for (let i = nuevas.length - 1; i > 0; i--) { const j = Math.floor(r.next() * (i + 1)); [nuevas[i], nuevas[j]] = [nuevas[j], nuevas[i]]; }
  const viejas = vistos.map(h => ids.indexOf(h)).filter(i => i >= 0);
  return [...nuevas, ...viejas].slice(0, Math.min(n, ids.length));
}
export const estimar = (pct, cut) => (pct >= cut[1] ? 7 : pct >= cut[0] ? 6 : null);

let A, voz = null;
const hayVoz = () => typeof speechSynthesis !== 'undefined' && typeof SpeechSynthesisUtterance !== 'undefined';
function elegirVoz() {
  if (!hayVoz()) return null;
  const score = v => (/en[-_]GB/i.test(v.lang) ? 4 : /en[-_]US/i.test(v.lang) ? 3 : 1) + (/enhanced|premium|natural|neural/i.test(v.name) ? 2 : 0) + (v.localService ? 0.5 : 0);
  return speechSynthesis.getVoices().filter(v => /^en[-_]/i.test(v.lang)).sort((a, b) => score(b) - score(a))[0] || null;
}
function hablar(text, rate) {
  if (!hayVoz()) return;
  voz = voz || elegirVoz();
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  if (voz) u.voice = voz;
  u.lang = voz ? voz.lang : 'en-GB'; u.rate = rate;
  speechSynthesis.speak(u);
}
const F = () => A.focus();
const pintar = sel => { A.renderFocusBody(); setTimeout(() => { const el = document.querySelector(sel || '#fbody input:not([disabled]), #fbody textarea, #fbody .pri'); if (el) el.focus(); }, 0); };
const fin = (titulo, sub, extra = '') => `<div class="f-fin panel"><h3>${titulo}</h3><p>${sub}</p><div class="row">${extra}<button class="pri" data-act="finish">Terminar misión</button></div></div>`;
const topicOf = gid => (Object.values(A.C.TOPICS).flat().find(t => (t.g || []).includes(gid)) || {}).id;

// ---------- Dictado ----------
const dict = {
  init(f) {
    const all = A.C.DICT, seen = A.st.dictVistos || [], n = f.m.min >= 20 ? 8 : 5, id = i => hash(all[i].text);
    f.d = { list: elegirFrases(all.map(x => hash(x.text)), seen, n, (A.st.seed || 1) + seen.length), i: 0, res: [], txt: '', ver: false };
    A.st.dictVistos = [...seen.filter(h => !f.d.list.some(i => id(i) === h)), ...f.d.list.map(id)].slice(-300); A.save();
    voz = elegirVoz();
  },
  body(f) {
    const d = f.d, all = A.C.DICT;
    if (!all.length) return fin('Sin frases', 'Todavía no hay frases para el dictado.');
    if (d.i >= d.list.length) {
      const avg = Math.round(d.res.reduce((a, r) => a + r.pct, 0) / Math.max(1, d.res.length));
      return fin(`Dictado hecho: ${avg} % de acierto`, `${d.res.filter(r => r.pct >= 80).length} de ${d.res.length} frases casi perfectas. Las demás vuelven en tu repaso.`,
        `<ul class="her-res">${d.res.map(r => `<li><span lang="en">${A.esc(all[r.k].text)}</span><b>${r.pct} %</b></li>`).join('')}</ul>`);
    }
    const it = all[d.list[d.i]], r = d.res[d.i], sinVoz = !hayVoz() || !(voz || elegirVoz());
    const cab = `<p class="eti">Frase ${d.i + 1} de ${d.list.length}</p>`;
    if (!r) {
      return `<div class="f-grid"><section class="f-main panel her-dict">${cab}
        ${sinVoz ? `<p class="info">Este ordenador no tiene una voz en inglés. Plan B: pulsa «Ver la frase», léela 4 segundos y escríbela de memoria.</p>
          <div class="row izqda"><button class="sec" data-act="her-ver">Ver la frase</button></div>${d.ver ? `<p class="her-flash" lang="en">${A.esc(it.text)}</p>` : ''}`
        : `<p>Escucha y escribe exactamente lo que oyes. Puedes escucharla las veces que quieras.</p>
          <div class="row izqda"><button class="pri" data-act="her-oir" data-r="0.95">▶ Escuchar</button><button class="sec" data-act="her-oir" data-r="0.7">Más despacio</button></div>`}
        <label class="lbl" for="her-txt">Lo que has oído</label><textarea id="her-txt" rows="3" lang="en" spellcheck="false" autocomplete="off" data-her="txt">${A.esc(d.txt)}</textarea>
        <div class="row"><span class="tenue">[[Intro]] para comprobar</span><button class="pri" data-act="her-comprobar">Comprobar</button></div></section>
        <aside class="f-sol panel"><h3>Cómo sacarle partido</h3><ol class="pasos"><li>Escucha la frase entera una vez sin escribir.</li><li>Escríbela; deja huecos donde dudes.</li><li>Vuelve a escuchar y rellena los huecos.</li><li>Fíjate en lo que fallas: suelen ser palabras cortas («of», «the», «have»), números y finales en -s o -ed.</li></ol></aside></div>`.replace('[[Intro]]', '<kbd>Intro</kbd>');
    }
    const ops = r.cmp.ops.map(o => o.t === 'ok' ? `<span class="w ok">${A.esc(o.w)}</span>` : o.t === 'falta' ? `<span class="w falta" title="Te faltó">${A.esc(o.w)}</span>`
      : o.t === 'extra' ? `<span class="w extra" title="Sobra">${A.esc(o.w)}</span>` : `<span class="w mal" title="Escribiste «${A.esc(o.puso)}»"><s>${A.esc(o.puso)}</s> ${A.esc(o.w)}</span>`).join(' ');
    return `<div class="f-grid"><section class="f-main panel her-dict">${cab}<p class="her-pct ${r.pct >= 80 ? 'ok' : 'no'}">${r.pct} %</p>
      <p class="her-ops" lang="en">${ops}</p><p class="her-ley tenue"><span class="w ok">bien</span> <span class="w falta">te faltó</span> <span class="w mal"><s>escrito</s> correcto</span> <span class="w extra">sobra</span></p>
      <p class="her-orig" lang="en"><b>${A.esc(it.text)}</b></p><p class="ayuda">${A.esc(it.es)}</p>${it.tip ? `<p class="ojo"><b>Ojo:</b> ${A.md(it.tip)}</p>` : ''}
      <div class="row"><button class="sec" data-act="her-oir" data-r="0.95">▶ Escuchar otra vez</button><button class="pri" data-act="her-sig">${d.i + 1 < d.list.length ? 'Siguiente frase' : 'Ver resumen'}</button></div></section>
      <aside class="f-sol panel"><h3>Lo que has escrito</h3><p lang="en">${A.esc(r.txt) || '<i>(nada)</i>'}</p>${r.pct < 80 ? '<p class="tenue">Va a tu cuaderno de errores: volverá en el repaso.</p>' : ''}</aside></div>`;
  },
};

// ---------- Comentario de texto guiado (Lengua, Paper 1) ----------
const texto = {
  init(f) {
    const T = A.C.TEXTS, seen = A.st.textosVistos || (A.st.textosVistos = []);
    const t = T.find(x => !seen.includes(x.id)) || T.slice().sort((a, b) => seen.indexOf(a.id) - seen.indexOf(b.id))[0];
    f.tx = { id: t && t.id, claves: false };
    if (t) { A.st.textosVistos = [...seen.filter(x => x !== t.id), t.id].slice(-40); A.save(); }
    if (!f.g || !A.C.GUIDES[f.g]) f.g = 'len.p1';
    f.key = `texto:${t ? t.id : 'x'}`;
  },
  body(f) {
    const t = A.C.TEXTS.find(x => x.id === f.tx.id);
    if (!t) return fin('Sin textos', 'Todavía no hay textos para comentar.');
    const G = A.C.GUIDES[f.g] || A.C.GUIDES['len.p1'], nt = A.st.notes[f.key] || { txt: '', ticks: [] };
    const pars = t.texto.split(/\n+/).map((p, i) => `<p><span class="her-n" aria-label="Párrafo ${i + 1}">${i + 1}</span>${A.esc(p)}</p>`).join('');
    return `<div class="f-grid her-texto"><section class="f-main panel"><p class="eti">${f.simulacro ? 'Simulacro de Paper 1 · unos 65 minutos' : 'Comentario guiado'} · ${A.esc(t.tipo)}</p>
        <p class="her-preg"><b>Pregunta guía:</b> ${A.esc(t.pregunta)}</p><article class="her-doc"><h3>${A.esc(t.titulo)}</h3>${pars}</article>
        <p class="fuente">Texto original escrito para Rumbo. Cita por párrafos: (párr. 2).</p></section>
      <aside class="f-sol panel"><h3>Pasos</h3><ol class="check">${G.steps.map((x, i) => `<li><button class="tick${nt.ticks[i] ? ' on' : ''}" data-act="tick" data-i="${i}" aria-pressed="${!!nt.ticks[i]}"><span class="box"></span><span>${A.md(x)}</span></button></li>`).join('')}</ol>
        <h3>Tus notas</h3><textarea data-note="${A.esc(f.key)}" rows="9" aria-label="Notas del comentario" placeholder="Tesis, rasgos con su cita y su efecto…">${A.esc(nt.txt)}</textarea>
        ${f.tx.claves ? `<h3>Claves para comparar</h3><ul class="her-claves">${t.claves.map(c => `<li>${A.md(c)}</li>`).join('')}</ul>` : '<p class="tenue">Cuando termines tu comentario, compáralo con las claves.</p><div class="row izqda"><button class="sec" data-act="her-claves">Ver claves</button></div>'}
        <div class="row izqda"><button class="ghost" data-act="her-otro">Otro texto</button></div></aside></div>`;
  },
};

// ---------- Simulacro con nota ----------
const gensOf = s => Object.keys(A.C.GENS).filter(g => A.C.GENS[g].s === s);
const sim = {
  can: s => s === 'lengua' ? A.C.TEXTS.length > 0 : gensOf(s).length >= 3,
  init(f) {
    if (f.s === 'lengua') { f.tool = 'texto'; f.simulacro = true; texto.init(f); return; }
    A.st.seed = (A.st.seed || 1000) + 1; A.save();
    const n = Math.max(3, Math.min(12, Math.round(f.m.min / 6)));
    f.sm = { items: armarSimulacro(gensOf(f.s), n, A.st.seed).map(x => ({ ...x, p: A.C.GENS[x.gid].make(makeRng(x.seed)) })), val: {}, done: false };
  },
  body(f) {
    const S = f.sm, en = A.C.LANG[f.s] === 'en', lg = en ? 'en' : 'es';
    const probs = S.items.map((it, i) => {
      const p = it.p, mk = it.mk || [];
      const table = p.table ? `<table class="tabla"><thead><tr>${p.table.head.map(h => `<th>${A.esc(h)}</th>`).join('')}</tr></thead><tbody>${p.table.rows.map(r => `<tr>${r.map(c => `<td>${A.esc(c)}</td>`).join('')}</tr>`).join('')}</tbody></table>` : '';
      const parts = p.parts.map((pt, j) => {
        const k = `${i}:${j}`, v = S.val[k] ?? '', res = S.done ? (mk[j] ? ' bien' : ' mal') : '';
        if (pt.type === 'choice') return `<fieldset class="parte her-p${res}"><legend lang="${lg}">${A.esc(pt.ask)}</legend>${pt.options.map((o, q) => `<label class="radio"><input type="radio" name="sim${k}" value="${q}" data-sim="${k}"${String(v) === String(q) ? ' checked' : ''}${S.done ? ' disabled' : ''}><span lang="${lg}">${A.esc(o)}</span></label>`).join('')}
          ${S.done && !mk[j] ? `<p class="fb no">Era: ${A.esc(pt.options[pt.correct])}</p>` : ''}</fieldset>`;
        return `<div class="parte her-p${res}"><label for="sim${k}" lang="${lg}">${A.esc(pt.ask)}</label><div class="campo"><input id="sim${k}" data-sim="${k}" inputmode="decimal" autocomplete="off" value="${A.esc(v)}"${S.done ? ' disabled' : ''}>${pt.unit ? `<span class="unidad">${A.esc(pt.unit)}</span>` : ''}</div>
          ${S.done ? `<p class="fb ${mk[j] ? 'ok' : 'no'}">${mk[j] ? 'Bien' : `Era: ${A.esc(A.fmtAns(pt, en))}`}</p>` : ''}</div>`;
      }).join('');
      const sol = S.done && mk.some(x => !x) ? `<details class="her-sol"><summary>Ver la solución</summary><ol class="pasos" lang="${lg}">${p.steps.map(x => `<li>${A.md(x)}</li>`).join('')}</ol>${p.casio ? `<div class="casio"><h4>Con la calculadora</h4>${p.casio.map(x => `<p>${A.md(x)}</p>`).join('')}</div>` : ''}${p.watch ? `<p class="ojo" lang="${lg}"><b>${en ? 'Watch out' : 'Ojo'}:</b> ${A.md(p.watch)}</p>` : ''}</details>` : '';
      return `<section class="panel her-q"><p class="eti">${i + 1}. ${A.esc(A.C.GENS[it.gid].n)}</p>${p.es ? `<p class="ayuda">${A.esc(p.es)}</p>` : ''}<div class="enunciado" lang="${lg}">${A.md(p.text)}</div>${table}${parts}${sol}</section>`;
    }).join('');
    if (!S.done) return `<div class="her-sim"><p class="info">Modo examen: sin soluciones hasta que entregues. Calculadora y papel, como en el examen. Al entregar ves tu nota orientativa.</p>${probs}
      <div class="row"><button class="pri grande" data-act="her-entregar">Entregar</button></div></div>`;
    const ex = A.C.EXAMS[f.s], e = ex ? estimar(S.pct, ex.cut) : null;
    return `<div class="her-sim"><div class="panel her-nota"><p class="eti">Resultado</p><p><span class="num">${S.pct} %</span> <span class="her-est">${e ? `se parece a un ${e}` : 'por debajo del 6'}</span></p>
      <p>${S.ok} de ${S.tot} apartados bien. ${ex ? `Para un 6 hace falta en torno al ${ex.cut[0]} %; para un 7, el ${ex.cut[1]} %.` : ''} Los fallos van a tu cuaderno de errores.</p><p class="fuente">Orientativo: estos ejercicios no son un examen oficial.</p>
      <div class="row izqda"><button class="pri" data-act="finish">Terminar misión</button></div></div>${probs}</div>`;
  },
};

export function setup(api) {
  A = api;
  if (hayVoz()) speechSynthesis.addEventListener && speechSynthesis.addEventListener('voiceschanged', () => { voz = elegirVoz(); });
  const guardaSim = e => { const el = e.target.closest && e.target.closest('[data-sim]'); const f = F(); if (el && f && f.sm && !f.sm.done) f.sm.val[el.dataset.sim] = el.value; };
  document.addEventListener('input', e => { guardaSim(e); const f = F(); if (f && f.d && e.target.matches && e.target.matches('[data-her=txt]')) f.d.txt = e.target.value; });
  document.addEventListener('change', guardaSim);
  document.addEventListener('keydown', e => {
    const f = F(); if (!f || f.tool !== 'dict' || e.key !== 'Enter' || e.shiftKey) return;
    if (e.target.matches && e.target.matches('[data-her=txt]')) { e.preventDefault(); const b = document.querySelector('[data-act=her-comprobar]'); if (b) b.click(); }
  });
  const ir = (s, min) => api.openFocus({ id: `free:sim:${s}`, kind: 'free', s, n: `Simulacro de ${api.sname(s)}`, min, tool: 'sim' });
  return {
    tools: { dict, texto, sim },
    panels: {
      asignatura(s) {
        if (!sim.can(s)) return '';
        const lg = s === 'lengua';
        return `<section class="panel her-panel"><h2>Simulacro</h2><p>${lg ? 'Un Paper 1 con un texto nuevo y reloj de 65 minutos. Al final comparas con las claves.' : 'Un examen corto con reloj, con ejercicios de esta asignatura. Al entregar ves tu porcentaje y a qué nota se parece.'}</p>
          <div class="row izqda">${lg ? '<button class="sec" data-act="her-sim" data-min="65">Empezar (65 min)</button>' : '<button class="sec" data-act="her-sim" data-min="30">30 minutos</button><button class="sec" data-act="her-sim" data-min="60">60 minutos</button>'}</div></section>`;
      },
    },
    acts: {
      'her-sim': b => { const s = (location.hash.split('/')[1] || ''); if (A.C.SUBJ[s]) ir(s, +b.dataset.min); },
      'her-oir': b => { const f = F(); if (f && f.d) hablar(A.C.DICT[f.d.list[f.d.i]].text, +b.dataset.r || 0.95); },
      'her-ver': () => { const f = F(); if (!f) return; f.d.ver = true; pintar('#her-txt'); setTimeout(() => { if (F() === f) { f.d.ver = false; pintar('#her-txt'); } }, 4000); },
      'her-comprobar': () => {
        const f = F(), d = f && f.d; if (!d) return;
        const el = document.getElementById('her-txt'), txt = el ? el.value : d.txt;
        if (!txt.trim()) return A.toast('Escribe lo que has oído (aunque sea a medias).');
        const it = A.C.DICT[d.list[d.i]], cmp = comparar(it.text, txt);
        d.res[d.i] = { k: d.list[d.i], txt, cmp, pct: cmp.pct };
        if (cmp.pct < 80) A.addError({ kind: 'txt', s: 'ingles', txt: `Dictado: ${it.text}` });
        pintar('[data-act=her-sig]');
      },
      'her-sig': () => { const f = F(); f.d.i++; f.d.txt = ''; f.d.ver = false; pintar(); },
      'her-claves': () => { const f = F(); f.tx.claves = true; pintar('.her-claves'); },
      'her-otro': () => { const f = F(); texto.init(f); pintar('.her-doc'); },
      'her-entregar': () => {
        const f = F(), S = f && f.sm; if (!S || S.done) return;
        const blancos = S.items.reduce((a, it, i) => a + it.p.parts.filter((_, j) => !String(S.val[`${i}:${j}`] ?? '').trim()).length, 0);
        const go = () => {
          let ok = 0, tot = 0;
          S.items.forEach((it, i) => {
            it.mk = it.p.parts.map((pt, j) => { const v = S.val[`${i}:${j}`]; tot++; const r = v != null && String(v).trim() !== '' && (pt.type === 'choice' ? +v === pt.correct : A.C.check(v, pt)); if (r) ok++; return r; });
            if (it.mk.some(x => !x)) A.addError({ kind: 'gen', gid: it.gid, seed: it.seed, s: f.s, t: topicOf(it.gid) });
          });
          Object.assign(S, { done: true, ok, tot, pct: Math.round((100 * ok) / Math.max(1, tot)) });
          (A.st.sims || (A.st.sims = [])).push({ d: A.today(), s: f.s, pct: S.pct, n: S.items.length }); A.save();
          A.renderFocusBody(); const fx = document.querySelector('.focus'); if (fx) fx.scrollTop = 0;
        };
        if (!blancos) return go();
        A.dialog(`<h2>¿Entregar ya?</h2><p>Te quedan ${blancos} apartado${blancos === 1 ? '' : 's'} en blanco: contarán como fallo.</p><div class="row"><button class="ghost" data-v="x">Seguir</button><button class="pri" data-v="ok">Entregar</button></div>`, v => { if (v === 'ok') setTimeout(go, 0); });
      },
    },
  };
}
