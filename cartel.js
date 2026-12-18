// Rumbo · los dibujos del aspecto «Cartel»: el puente del curso como una serigrafía, con un cable por día.
// El puente está en metros reales y se proyecta en perspectiva: X a los lados, Y sobre el agua, Z a lo largo.
const VANO = 1280, ALTO = 228, TAB = 70, CAM = 95, PLANO = 13.7;
const n = v => Math.round(v * 10) / 10;
const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

function camara({ xCerca, xLejos, r, yh, yAlto }) {
  const Z0 = VANO / (r - 1), S = (yh - yAlto) / (ALTO - CAM), K = (xLejos - xCerca) / (1 - 1 / r), VX = xCerca + K, D = K / S, F = S * Z0;
  return { p: (X, Y, Z) => { const s = F / (Z0 + Z); return [VX - (D - X) * s, yh - (Y - CAM) * s, s]; }, Z0, VX, D, F };
}
const cable = Z => 77 + 148 * (2 * Z / VANO - 1) ** 2; // parábola del vano central
const lateral = u => 77 + 148 * ((1 - u) ** 2 * 0.35 + (1 - u) * 0.65); // vanos de los lados

const pol = (pts, k) => `<path class="${k}" d="M${pts.map(q => `${n(q[0])} ${n(q[1])}`).join('L')}Z"/>`;
const cara = (c, v, k) => pol(v.map(q => c.p(...q)), k);
const frente = (c, x0, x1, y0, y1, z, k) => cara(c, [[x0, y0, z], [x1, y0, z], [x1, y1, z], [x0, y1, z]], k);
const lado = (c, x, y0, y1, z0, z1, k) => cara(c, [[x, y0, z0], [x, y0, z1], [x, y1, z1], [x, y1, z0]], k);
const llano = (c, x0, x1, y, z0, z1, k) => cara(c, [[x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1]], k);
const barra = (x0, x1, y, h, k) => `<rect class="${k}" x="${n(x0)}" y="${n(y)}" width="${n(Math.max(0, x1 - x0))}" height="${n(h)}" rx="${n(h / 2)}"/>`;
const plano = (y, W, H, k) => `<rect class="${k}" x="0" y="${n(y)}" width="${n(W)}" height="${n(Math.max(0, H - y))}"/>`;

function suave(P) { // curva que pasa por los puntos
  let d = `M${n(P[0][0])} ${n(P[0][1])}`;
  for (let i = 0; i < P.length - 1; i++) {
    const a = P[i - 1] || P[i], b = P[i], c = P[i + 1], e = P[i + 2] || c;
    d += `C${n(b[0] + (c[0] - a[0]) / 6)} ${n(b[1] + (c[1] - a[1]) / 6)} ${n(c[0] - (e[0] - b[0]) / 6)} ${n(c[1] - (e[1] - b[1]) / 6)} ${n(c[0])} ${n(c[1])}`;
  }
  return d;
}
const masa = (P, yb, k) => `<path class="${k}" d="${suave(P)}L${n(P[P.length - 1][0])} ${n(yb)}L${n(P[0][0])} ${n(yb)}Z"/>`;

// Torre art déco: patas escalonadas, acanaladuras y travesaños con ménsulas.
const TRAMOS = [[0, TAB, 5.7, 8.6], [TAB, 121, 5.2, 7.8], [121, 163.5, 4.7, 7], [163.5, 199, 4.2, 6.2], [199, 225, 3.7, 5.4]];
const TRAV = [[110, 121, 1], [154, 163.5, 2], [190.5, 199, 3], [216, 224.5, 4]];
function torre(c, Z, cerca) {
  const L = cerca ? 'pl' : 'll', M = cerca ? 'pm' : 'lm', O = cerca ? 'pd' : 'ld', xi = PLANO - 5.7;
  const pata = X => TRAMOS.map(([y0, y1, a, d]) => {
    let g = lado(c, X + a, y0, y1, Z - d, Z + d, L) + frente(c, X - a, X + a, y0, y1, Z - d, M);
    if (cerca) { for (const u of [-0.42, 0.42]) g += frente(c, X + a * u - 0.45, X + a * u + 0.45, y0, y1 - 2.2, Z - d, O); g += lado(c, X + a, y0, y1 - 2.2, Z - d * 0.16, Z + d * 0.16, M); }
    return g;
  }).join('') + lado(c, X + 2.5, 225, 229, Z - 4, Z + 4, L) + frente(c, X - 2.5, X + 2.5, 225, 229, Z - 4, M);
  let t = '';
  for (const [y0, y1] of [[14, 38], [38, 62]]) {
    const g = 1.5;
    t += cara(c, [[-xi, y0 - g, Z], [-xi, y0 + g, Z], [xi, y1 + g, Z], [xi, y1 - g, Z]], O) + cara(c, [[-xi, y1 - g, Z], [-xi, y1 + g, Z], [xi, y0 + g, Z], [xi, y0 - g, Z]], O) + frente(c, -xi, xi, y1 - 2, y1 + 1.6, Z, M);
  }
  for (const [y0, y1, i] of TRAV) {
    const x = PLANO - TRAMOS[i][2], d = TRAMOS[i][3] - 1.8;
    t += llano(c, -x, x, y0, Z - d, Z + d, O) + frente(c, -x, x, y0, y1, Z - d, M);
    if (cerca) { const m = 1.5, w = (2 * x - 2.4) / 9; t += frente(c, -x + 1.2, x - 1.2, y0 + m, y1 - m, Z - d, O); for (let k = 0; k < 9; k += 2) t += frente(c, -x + 1.2 + k * w, -x + 1.2 + (k + 1) * w, y0 + m, y1 - m, Z - d, M); }
    for (const [w, h] of [[3.4, 2.3], [1.7, 5]]) t += frente(c, -x, -x + w, y0 - h, y0, Z - d, M) + frente(c, x - w, x, y0 - h, y0, Z - d, M);
  }
  return pata(-PLANO) + t + pata(PLANO);
}
function cinta(c, f, z0, z1, X, g, k) { // el cable principal, más fino cuanto más lejos
  const A = [], B = [], N = 64;
  for (let i = 0; i <= N; i++) {
    const Z = z0 + (z1 - z0) * i / N, e = (z1 - z0) / N * 0.5, a = c.p(X, f(Z - e), Z - e), b = c.p(X, f(Z + e), Z + e), q = c.p(X, f(Z), Z);
    const dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1, w = Math.max(0.7, g * q[2]);
    A.push([q[0] - dy / l * w, q[1] + dx / l * w]); B.push([q[0] + dy / l * w, q[1] - dx / l * w]);
  }
  return pol(A.concat(B.reverse()), k);
}
function tablero(c, z0, z1, lejos, paso = 8) { // calzada y viga en celosía, con un panel por día
  const X = 15, L = lejos ? 'll' : 'pl', M = lejos ? 'lm' : 'pm', O = lejos ? 'ld' : 'pd';
  let g = llano(c, -X, X, TAB + 1.6, z0, z1, O) + lado(c, X, TAB - 8, TAB, z0, z1, O);
  if (!lejos) {
    let d = '';
    for (let Z = 40 - Math.ceil((40 - z0) / paso) * paso, i = 0; Z < Math.min(z1, 760); Z += paso, i++) {
      if (Z < z0) continue;
      const a = c.p(X, TAB, Z), b = c.p(X, TAB - 8, Z), m = c.p(X, i % 2 ? TAB : TAB - 8, Z + paso), q = i % 2 ? b : a;
      d += `M${n(a[0])} ${n(a[1])}L${n(b[0])} ${n(b[1])}M${n(q[0])} ${n(q[1])}L${n(m[0])} ${n(m[1])}`;
    }
    g += `<path class="trama" stroke-width="1.5" d="${d}"/>`;
  }
  return g + lado(c, X, TAB - 8.6, TAB - 7, z0, z1, M) + lado(c, X, TAB - 0.6, TAB + 2, z0, z1, L);
}
function farolas(c, z0) {
  let o = '';
  for (let Z = z0; Z < VANO; Z += 46) {
    const a = c.p(15, TAB + 2, Z), b = c.p(15, TAB + 9, Z); if (a[0] < 0) continue;
    o += `<path class="farola" stroke-width="${n(Math.max(0.6, 0.4 * a[2]))}" d="M${n(a[0])} ${n(a[1])}V${n(b[1])}"/><circle class="farol" cx="${n(b[0])}" cy="${n(b[1])}" r="${n(Math.max(1, 0.85 * a[2]))}"/>`;
  }
  return o;
}
function velero(x, y, h) {
  const k = h / 50;
  return `<g transform="translate(${n(x)} ${n(y)}) scale(${n(k * 10) / 10})"><path class="vela" d="M0 -50V-7H-19Z"/><path class="vela2" d="M3 -43V-7H17Z"/><path class="casco" d="M-22 -5H22L14 3H-15Z"/></g>`;
}
function ciudad(x0, y, k) { // San Francisco en bloques, con la Transamerica y la Salesforce
  const B = [[9, 12], [7, 18], [10, 14], [8, 24], [9, 19], [7, 30], [10, 25], [8, 36], [11, 28], ['p', 58], [8, 33], [12, 40], [7, 28], ['s', 66], [10, 44], [9, 32], [8, 38], [11, 24], [8, 29], [10, 18], [7, 22], [12, 14], [9, 17], [8, 10]];
  let x = x0, d = '', v = '', s = 7; const az = () => (s = (s * 16807) % 2147483647) / 2147483647;
  for (const [w, h0] of B) {
    const h = h0 * k;
    if (w === 'p') { const a = 19 * k; d += `M${n(x)} ${n(y)}L${n(x + a / 2)} ${n(y - h)}L${n(x + a)} ${n(y)}Z`; x += a * 0.82; continue; }
    if (w === 's') { const a = 13 * k; d += `M${n(x)} ${n(y)}V${n(y - h * 0.86)}Q${n(x)} ${n(y - h)} ${n(x + a / 2)} ${n(y - h)}Q${n(x + a)} ${n(y - h)} ${n(x + a)} ${n(y - h * 0.86)}V${n(y)}Z`; x += a; continue; }
    const a = w * k; d += `M${n(x)} ${n(y)}V${n(y - h)}H${n(x + a)}V${n(y)}Z`;
    for (let i = 0; i < 3; i++) if (az() > 0.35) v += `<rect class="ventana" x="${n(x + a * (0.18 + 0.5 * az()))}" y="${n(y - h + 3 + (h - 10) * az())}" width="1.8" height="2.2"/>`;
    x += a;
  }
  return `<path class="s-ciudad" d="${d}"/>${v}`;
}
const estrellas = (W, H, l) => l.map(([x, y, q]) => `<circle class="estrella" cx="${n(x * W)}" cy="${n(y * H)}" r="${q}"/>`).join('');
const medidas = svg => { const { width: W, height: H } = svg.getBoundingClientRect(); if (W) svg.setAttribute('viewBox', `0 0 ${n(W)} ${n(H)}`); return [W, H]; };

// Reparte los hitos en las filas de la niebla sin que se pisen y sin que la guía de uno tache el texto de otro.
let lapiz = null;
const ancho = (t, f) => { lapiz = lapiz || document.createElement('canvas').getContext('2d'); lapiz.font = `${f} 13.5px "Public Sans", sans-serif`; return lapiz.measureText(t).width; };
function coloca(hs, W, F) {
  const a = 0.345 * W, b = W - 9, O = hs.map(h => {
    const l = [], x = h.q[0];
    for (let r = 0; r < F; r++) for (const [al, x0, c] of [['middle', x - h.w / 2, 0], ['start', x - 1, 1], ['end', x + 1 - h.w, 1.2]]) if (x0 >= a && x0 + h.w <= b) l.push({ r, al, x0, x1: x0 + h.w, c: r * 3 + c });
    return l.length ? l : [{ r: F - 1, al: 'end', x0: b - h.w, x1: b, c: 9 }];
  });
  let mejor = null, coste = 1e9, pasos = 0;
  (function prueba(i, s, c) {
    if (c >= coste || (mejor && ++pasos > 40000)) return;
    if (i === hs.length) { coste = c; mejor = s; return; }
    for (const o of O[i]) {
      let k = c + o.c;
      s.forEach((p, j) => {
        if (p.r === o.r && o.x0 < p.x1 + 12 && p.x0 < o.x1 + 12) k += 500;
        if (p.r > o.r && hs[j].q[0] > o.x0 - 5 && hs[j].q[0] < o.x1 + 5) k += 40;
        if (o.r > p.r && hs[i].q[0] > p.x0 - 5 && hs[i].q[0] < p.x1 + 5) k += 40;
      });
      prueba(i + 1, [...s, o], k);
    }
  })(0, [], 0);
  return mejor;
}

// ---------- «Hoy»: el puente entero, con los hitos sobre la niebla ----------
// d: { total, hoy, estado(i), hitos: [{ f, t, a, b, pasado }], desde, hasta, banda: alto de la franja de abajo, limite: hasta dónde baja el texto }
let geo = null;
export function pintaHoy(svg, d) {
  const [W, H] = medidas(svg); if (!W || !H) return;
  const k = Math.min(1.25, W / 960), yb = H - d.banda, yh = yb - Math.max(178, yb * 0.298), T = Math.max(2, d.total), paso = (VANO - 64) / (T - 1), zDia = i => 40 + i * paso;
  const c = camara({ xCerca: 0.138 * W, xLejos: 0.865 * W, r: 3, yh, yAlto: H * 0.112 }), P = c.p, e = [yh - H * 0.088, yh - H * 0.052, yh - H * 0.022];
  let o = plano(e[0], W, H, 's-cielo2') + barra(-40, 0.24 * W, e[0] - 12, 24, 's-cielo2') + barra(0.62 * W, W + 40, e[0] - 12, 24, 's-cielo2')
    + plano(e[1], W, H, 's-cielo3') + barra(0.3 * W, 0.72 * W, e[1] - 9, 18, 's-cielo3') + plano(e[2], W, H, 's-cielo4');
  o += estrellas(W, H, [[0.33, 0.12, 1.6], [0.40, 0.2, 1.2], [0.29, 0.245, 1], [0.06, 0.15, 1.3], [0.93, 0.36, 1.4], [0.97, 0.17, 1.1], [0.82, 0.43, 1.2], [0.36, 0.33, 1.4]]);
  const rs = Math.min(0.088 * W, 0.12 * H), ys = Math.min(yh + rs * 0.25, Math.max(yh - 0.075 * H, (d.limite || 0) + 10 + rs)); // el sol, por debajo del texto
  o += `<circle class="s-astro" cx="${n(0.842 * W)}" cy="${n(ys)}" r="${n(rs)}"/>`;
  o += masa([[-10, yh - 16], [0.09 * W, yh - 24], [0.19 * W, yh - 12], [0.3 * W, yh - 3], [0.42 * W, yh - 9], [0.55 * W, yh - 22], [0.64 * W, yh - 16], [0.735 * W, yh - 44 * k], [0.785 * W, yh - 34 * k], [0.845 * W, yh - 50 * k], [0.93 * W, yh - 30 * k], [W + 10, yh - 34 * k]], yb, 's-sierra');
  o += ciudad(0.475 * W, yh + 32, k) + masa([[0.40 * W, yh + 31], [0.5 * W, yh + 20], [0.62 * W, yh + 17], [0.72 * W, yh + 6], [0.82 * W, yh - 6], [0.92 * W, yh - 20], [W + 10, yh - 26]], yb, 's-orilla');
  const ya = yh + 0.037 * H;
  o += plano(ya, W, H, 's-agua') + `<rect class="s-agua2" x="0" y="${n(ya)}" width="${n(W)}" height="14"/>`;

  // El puente, del fondo hacia delante.
  const zIni = -(c.Z0 - c.F * (c.D - PLANO) / (c.VX + 60));
  o += tablero(c, VANO + 8, VANO + 343, true);
  for (const X of [-PLANO, PLANO]) o += cinta(c, Z => lateral((Z - VANO) / 343), VANO, VANO + 343, X, 1.2, 'lm');
  o += torre(c, VANO, false) + cinta(c, cable, 0, VANO, -PLANO, 0.9, 'pd') + tablero(c, 8, VANO - 8, false, paso);
  const gr = { futuro: '', hecho: '', libre: '' }; geo = null;
  for (let i = 0; i < T; i++) {
    const Z = zDia(i), a = P(PLANO, cable(Z), Z), b = P(PLANO, TAB + 2, Z), es = d.estado(i);
    if (i === d.hoy) { geo = { svg, x: a[0], y0: a[1], y1: b[1] }; continue; }
    const q = es === 'hecho' ? 'hecho' : es === 'libre' && i < d.hoy ? 'libre' : 'futuro';
    gr[q] += `<path d="M${n(a[0])} ${n(a[1])}V${n(b[1])}" stroke-width="${(q === 'futuro' ? 0.63 * Math.sqrt(a[2] / 2) : 2.6).toFixed(2)}"/>`;
  }
  o += `<g class="dia-futuro">${gr.futuro}</g><g class="dia-libre">${gr.libre}</g><g class="dia-hecho">${gr.hecho}</g>` + cinta(c, cable, 0, VANO, PLANO, 1.2, 'pm');
  o += torre(c, 0, true) + tablero(c, zIni, -8, false, paso) + cinta(c, Z => lateral(-Z / 343), zIni, 0, PLANO, 1.2, 'pm') + farolas(c, -92);

  // Hitos: cada uno busca sitio en una de las tres filas de la niebla.
  const bajo = i => P(15, TAB - 8.6, zDia(i)), hs = d.hitos.slice(0, 8).map(h => ({ ...h, q: bajo(h.b != null ? (h.a + h.b) / 2 : h.a), w: Math.max(ancho(h.f, 700), ancho(h.t, 500)) + 2 }));
  const base = Math.max(yh + 0.066 * H + 40, ...hs.map(h => h.q[1] + 26));
  if (hs.length) coloca(hs, W, Math.min(3, Math.max(1, Math.floor((yb - base - 22) / 38) + 1))).forEach((s, i) => Object.assign(hs[i], s));
  const filas = Math.max(0, ...hs.map(h => h.r)), fin = base + filas * 38 + 26, f0 = yh + 0.066 * H;
  if (hs.length) {
    o += barra(0.50 * W, W + 60, f0 - 10, 24, 's-bruma2');
    const izq = [0.40, 0.325, 0.345, 0.335, 0.42, 0.47], N = Math.max(2, Math.ceil((fin - f0 - 6) / 24));
    for (let i = 0; i < N; i++) o += barra(izq[i % 6] * W, W + 60, f0 + i * 24, 30, 's-bruma');
    o += barra(0.56 * W, 0.86 * W, f0 + N * 24, 12, 's-bruma');
  }
  o += barra(0.80 * W, W + 60, yh - 0.052 * H, 11, 's-bruma') + barra(0.86 * W, W + 60, yh - 0.04 * H, 11, 's-bruma');
  if (yb - fin > 14) for (const [x, y, w] of [[0.70, -34, 0.07], [0.73, -25, 0.05], [0.69, -16, 0.04]]) if (yb + y > fin + 4) o += barra(x * W, (x + w) * W, yb + y, 4, 's-reflejo');
  if (yb - fin > 30) o += velero(0.50 * W, yb - 12, 44 * Math.max(0.8, k)) + velero(0.63 * W, yb - 26, 22);
  o += masa([[-10, yb - 84], [0.05 * W, yb - 92], [0.12 * W, yb - 72], [0.2 * W, yb - 40], [0.32 * W, yb - 12], [0.46 * W, yb], [0.7 * W, yb + 2], [0.88 * W, yb - 4], [W + 10, yb - 18]], H, 's-frente');
  o += `<text class="lugar" x="${n(0.025 * W + 12)}" y="${n(yb - 34)}">${esc(d.desde)}</text><text class="lugar" x="${n(W - 36)}" y="${n(yb + 13)}" text-anchor="end">${esc(d.hasta)}</text>`;
  for (const h of hs) {
    const y = base + h.r * 38, x = h.al === 'middle' ? h.q[0] : h.al === 'start' ? h.x0 : h.x1;
    if (h.b != null) o += lado(c, 15.2, TAB - 9, TAB + 2, zDia(h.a), zDia(h.b), 's-astro');
    o += `<g${h.pasado ? ' class="ya"' : ''}><path class="guia" d="M${n(h.q[0])} ${n(h.q[1] + 1)}V${n(y - 13)}"/><text class="hito" text-anchor="${h.al}" x="${n(x)}" y="${n(y)}"><tspan class="fch">${esc(h.f)}</tspan><tspan x="${n(x)}" dy="17">${esc(h.t)}</tspan></text></g>`;
  }
  if (geo) o += '<g class="cable-hoy"><path class="hoy-halo" stroke-width="11"/><path class="hoy-alma" stroke-width="4"/><g><path class="banderin" d="M0 -16H62L53 0L62 16H0Z"/><text class="banderin-t" x="12" y="6">Hoy</text></g></g>';
  svg.innerHTML = o;
  tensa(0);
}
// El cable de hoy vibra al entrar y cada vez que terminas una misión.
function tensa(a) {
  const g = geo && geo.svg.querySelector('.cable-hoy'); if (!g) return;
  const { x, y0, y1 } = geo, m = y0 + (y1 - y0) * 0.42, d = `M${n(x)} ${n(y0)}Q${n(x + a * 2)} ${n(m)} ${n(x)} ${n(y1)}`;
  g.children[0].setAttribute('d', d); g.children[1].setAttribute('d', d); g.children[2].setAttribute('transform', `translate(${n(x + a)} ${n(m)})`);
}
export function vibra(fuerza = 30) {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches || document.hidden) return;
  const t0 = performance.now();
  (function paso(t) {
    const s = Math.max(0, (t - t0) / 1000);
    if (s > 1.7 || !geo) return tensa(0);
    tensa(fuerza * Math.exp(-3.1 * s) * Math.cos(2 * Math.PI * 2.6 * s)); requestAnimationFrame(paso);
  })(t0);
}

// ---------- Concentración: el sol baja con el tiempo de la misión ----------
let sol = null;
export function pintaFoco(svg, min) {
  const [W, H] = medidas(svg); if (!W || !H) return;
  const yh = H * 0.69, y0 = H * 0.31, c = camara({ xCerca: -0.62 * W, xLejos: 0.72 * W, r: 3, yh, yAlto: yh - H * 0.66 });
  const salto = min <= 20 ? 5 : min <= 40 ? 10 : min <= 60 ? 15 : min <= 80 ? 20 : 30, marcas = [];
  for (let m = Math.ceil(min / salto) * salto - salto; m > 0; m -= salto) if (m < min * 0.94) marcas.push([m, y0 + (yh - y0) * (1 - m / min)]);
  let o = '';
  marcas.forEach(([, y], i) => { o += plano(y, W, H, `s-cielo${Math.min(4, i + 2 + Math.max(0, 3 - marcas.length))}`); });
  o += estrellas(W, H, [[0.82, 0.20, 1.5], [0.91, 0.27, 1.1], [0.70, 0.29, 1.2], [0.12, 0.36, 1.3], [0.86, 0.37, 1]]);
  o += `<circle class="s-astro" id="astro" cx="${n(0.36 * W)}" cy="${n(y0)}" r="${n(0.13 * W)}"/>`;
  o += masa([[-10, yh - 10], [0.16 * W, yh - 24], [0.34 * W, yh - 14], [0.5 * W, yh - 46], [0.6 * W, yh - 36], [0.72 * W, yh - 60], [0.88 * W, yh - 30], [W + 10, yh - 36]], H, 's-sierra');
  o += ciudad(0.02 * W, yh + 38, 0.95) + masa([[-10, yh + 38], [0.2 * W, yh + 24], [0.45 * W, yh + 14], [0.7 * W, yh - 10], [0.86 * W, yh - 26], [W + 10, yh - 34]], H, 's-orilla');
  const ya = yh + 0.045 * H, zIni = 8;
  o += plano(ya, W, H, 's-agua') + `<rect class="s-agua2" x="0" y="${n(ya)}" width="${n(W)}" height="16"/>` + tablero(c, VANO + 8, VANO + 343, true);
  for (const X of [-PLANO, PLANO]) o += cinta(c, Z => lateral((Z - VANO) / 343), VANO, VANO + 343, X, 1.2, 'lm');
  o += torre(c, VANO, false) + cinta(c, cable, 0, VANO, -PLANO, 0.9, 'pd') + tablero(c, zIni, VANO - 8, false);
  let fut = '';
  for (let Z = 40; Z < VANO - 20; Z += 8.05) { const a = c.p(PLANO, cable(Z), Z), b = c.p(PLANO, TAB + 2, Z); if (a[0] > -4) fut += `<path d="M${n(a[0])} ${n(a[1])}V${n(b[1])}" stroke-width="${(0.63 * Math.sqrt(a[2] / 2)).toFixed(2)}"/>`; }
  o += `<g class="dia-futuro">${fut}</g>` + cinta(c, cable, 0, VANO, PLANO, 1.2, 'pm') + farolas(c, -92);
  for (const [a, b, y, h] of [[0.30, 1.2, 0, 22], [0.16, 1.2, 18, 22], [0.42, 1.2, 36, 16]]) o += barra(a * W, b * W, yh + 0.07 * H + y, h, 's-bruma');
  for (const [x, y, w] of [[0.30, 0.83, 0.12], [0.27, 0.845, 0.17], [0.32, 0.86, 0.08]]) o += barra(x * W, (x + w) * W, H * y, 5, 's-reflejo');
  o += velero(0.62 * W, H * 0.872, 50) + masa([[-10, H - 128], [0.14 * W, H - 134], [0.36 * W, H - 112], [0.6 * W, H - 104], [0.82 * W, H - 112], [W + 10, H - 130]], H, 's-frente');
  for (const [m, y] of marcas) { const w = ancho(`${m} min`, 600) + 18; o += barra(W - 12 - w, W - 12, y - 25, 22, 's-bruma') + `<text class="minutos" x="${n(W - 21)}" y="${n(y - 9.5)}" text-anchor="end">${m} min</text>`; } // con fondo: a veces caen sobre la torre
  svg.innerHTML = o; sol = { svg, y0, y1: yh + 4, r: 0.13 * W };
}
export function mueveSol(p) { // p: parte del tiempo que ha pasado; al pasarse, se pone detrás de las montañas
  const a = sol && sol.svg.querySelector('#astro'); if (!a) return;
  a.setAttribute('cy', n(sol.y0 + (sol.y1 - sol.y0) * Math.min(1, p) + (p > 1 ? Math.min(1, (p - 1) * 4) * sol.r * 1.6 : 0)));
}

// ---------- Cabecera de las demás pantallas: el puente de lado, saliendo de la niebla ----------
// libre: hasta dónde llegan el título y el menú. Lo que está a la derecha del 40 % se aprieta para no taparlos.
// tope: dónde empiezan «+ Apuntar» y «Ajustes»: la torre de delante no se mete debajo.
export function pintaCab(svg, pos, libre = 0, tope = 0) {
  const [W, H] = medidas(svg); if (!W || !H) return;
  const x0 = Math.min(0.72 * W, Math.max(0.4 * W, libre + 24)), k = (W - x0) / (0.6 * W), X = f => (f <= 0.4 ? f * W : x0 + (f - 0.4) * W * k);
  let xc = X(0.64), ya = 0.1 * H;
  if (tope && xc > tope - 26) { if (tope - 26 > x0 + 40) xc = tope - 26; else ya = 0.36 * H; }
  const yh = 0.60 * H, c = camara({ xCerca: xc, xLejos: X(0.93), r: 1.5, yh, yAlto: ya }), sx = X(0.47 + 0.46 * pos);
  let o = plano(0.34 * H, W, H, 's-cielo2') + barra(-30, 0.16 * W, 0.34 * H - 9, 18, 's-cielo2') + barra(X(0.50), X(0.76), 0.34 * H - 9, 18, 's-cielo2')
    + plano(0.50 * H, W, H, 's-cielo3') + barra(0.24 * W, X(0.45), 0.50 * H - 8, 16, 's-cielo3') + barra(X(0.8), W + 30, 0.50 * H - 8, 16, 's-cielo3') + plano(0.64 * H, W, H, 's-cielo4');
  o += estrellas(W, H, [[0.30, 0.40, 1.3], [0.41, 0.47, 1], [0.56, 0.37, 1.2], [0.72, 0.44, 1], [0.86, 0.38, 1.3], [0.97, 0.46, 1]].map(([f, y, q]) => [X(f) / W, y, q])); // debajo del menú
  o += `<circle class="s-astro" cx="${n(sx)}" cy="${n(0.56 * H)}" r="${n(0.25 * H)}"/>`; // por debajo del menú
  o += masa([[0.30 * W, H * 0.92], [X(0.40), yh + 14], [X(0.47), yh - 2], [X(0.55), yh + 8], [X(0.66), yh - 12], [X(0.74), yh - 2], [X(0.83), yh - 16], [X(0.92), yh - 4], [W + 10, yh - 14]], H, 's-sierra');
  o += ciudad(X(0.60), 0.78 * H, H / 190) + masa([[X(0.42), H], [X(0.55), 0.80 * H], [X(0.7), 0.76 * H], [X(0.86), 0.72 * H], [W + 10, 0.66 * H]], H, 's-orilla') + plano(0.80 * H, W, H, 's-agua2');
  o += tablero(c, VANO + 8, VANO + 500, true);
  for (const X of [-PLANO, PLANO]) o += cinta(c, Z => lateral((Z - VANO) / 343), VANO, VANO + 343, X, 1.2, 'lm');
  o += torre(c, VANO, false) + cinta(c, cable, 0, VANO, -PLANO, 0.9, 'pd') + tablero(c, 8, VANO - 8, true);
  let pe = ''; for (let Z = 24; Z < VANO - 14; Z += 15) { const a = c.p(PLANO, cable(Z), Z), b = c.p(PLANO, TAB + 2, Z); pe += `<path d="M${n(a[0])} ${n(a[1])}V${n(b[1])}" stroke-width=".8"/>`; }
  o += `<g class="dia-futuro">${pe}</g>` + cinta(c, cable, 0, VANO, PLANO, 1.5, 'pm') + torre(c, 0, true) + tablero(c, -420, -8, true) + cinta(c, Z => lateral(-Z / 343), -343, 0, PLANO, 1.5, 'pm') + farolas(c, -330);
  o += masa([[X(0.42), H + 4], [X(0.47), 0.82 * H], [X(0.515), 0.68 * H], [X(0.55), 0.71 * H], [X(0.59), 0.90 * H], [X(0.62), H + 4]], H + 4, 's-frente');
  for (const [a, b, y, h] of [[0.45, 0.53, 0.82, 12], [0.57, 0.72, 0.80, 14], [0.52, 0.78, 0.87, 16], [0.80, 1.1, 0.83, 13], [0.76, 1.1, 0.89, 14]]) o += barra(X(a), X(b), y * H, h, 's-hoja');
  svg.innerHTML = o + barra(-30, 0.36 * W, H - 13, 18, 's-hoja') + `<rect class="s-hoja" x="0" y="${n(H - 5)}" width="${n(W)}" height="6"/>`;
}

// Un puentecito con un cable por problema: hechos, el de ahora y los que faltan.
export function mini(total, k) {
  const N = Math.min(12, Math.max(1, total)), y = x => 6 + 18 * (1 - ((x - 52) / 44) ** 2); let d = '', o = '';
  for (let x = 8; x <= 96; x += 4) d += `${d ? 'L' : 'M'}${x} ${n(y(x))}`;
  for (let i = 0; i < N; i++) { const x = 8 + (88 * (i + 1)) / (N + 1); o += `<path class="${i < k ? 'he' : i === k ? 'ah' : 'fu'}" d="M${n(x)} ${n(y(x))}V30"/>`; }
  return `<svg class="mini-p" width="104" height="34" viewBox="0 0 104 34" aria-hidden="true"><path class="ca" d="${d}"/>${o}<path class="to" d="M8 3V34M96 3V34M2 30H102"/></svg>`;
}
