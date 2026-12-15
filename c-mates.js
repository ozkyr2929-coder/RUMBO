// Rumbo · contenido extra de Matemáticas: Aplicaciones e Interpretación NM (temario oficial SL 1.1–5.8).
// En español, con los pasos de la Casio fx-CG50 y respuestas a 3 cifras significativas. Datos inventados.
import { es, es3, P, sum } from './util.js';

const SUP = { 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹', '-': '⁻' };
export const sup = n => String(n).split('').map(c => SUP[c]).join('');
export function poly(cs) { // coeficientes de mayor a menor grado → "2x³ − x + 5"
  const deg = cs.length - 1; let out = '';
  cs.forEach((c, i) => {
    if (!c) return;
    const p = deg - i, a = Math.abs(c), term = (a === 1 && p > 0 ? '' : es(a)) + (p > 1 ? `x${sup(p)}` : p === 1 ? 'x' : '');
    out += out ? (c < 0 ? ' − ' : ' + ') + term : (c < 0 ? '−' : '') + term;
  });
  return out || '0';
}
const binom = (n, k) => { let c = 1; for (let i = 1; i <= k; i++) c = c * (n - k + i) / i; return c; };
const rad = d => d * Math.PI / 180;
const DEG = 'Comprueba que la calculadora está en grados: [[SHIFT]] [[MENU]] (SET UP) → Angle: Deg.';

export const GENS = {
  'mat.sg': { s: 'mates', n: 'Sucesión geométrica', make(r) {
    const u1 = r.int(5, 40) * 100, pct = r.pick([3, 4, 5, 6, 8, 10, 12, 15]), k = 1 + pct / 100, n = r.int(6, 15);
    const un = u1 * Math.pow(k, n - 1), sn = u1 * (Math.pow(k, n) - 1) / (k - 1);
    return { text: `Una empresa vende **${es(u1)}** unidades el primer año y sus ventas aumentan un **${pct} %** cada año.`,
      parts: [P(`Ventas del año ${n}`, un, 'unidades'), P(`Ventas totales en los ${n} primeros años`, sn, 'unidades')],
      steps: [`Es geométrica: u₁ = ${es(u1)}, razón r = 1 + ${pct}/100 = ${es(k)}`, `uₙ = u₁·r^(n−1) = ${es(u1)}·${es(k)}${sup(n - 1)} = **${es3(un)}**`, `Sₙ = u₁(rⁿ − 1)/(r − 1) = ${es(u1)}(${es(k)}${sup(n)} − 1)/${es(k - 1)} = **${es3(sn)}**`],
      casio: [`[[MENU]] Run-Matrix → ${u1}×${k.toFixed(2)}^${n - 1} [[EXE]]`, `Suma: [[OPTN]] CALC → Σ( ${u1}×${k.toFixed(2)}^(X−1), X, 1, ${n} ) [[EXE]]`],
      watch: 'La razón de un aumento del p % es 1 + p/100, no p.' };
  } },
  'mat.dep': { s: 'mates', n: 'Depreciación anual', make(r) {
    const V = r.int(8, 40) * 1000, pct = r.pick([8, 10, 12, 15, 18, 20]), n = r.int(3, 8), f = r.pick([0.3, 0.4, 0.5]), X = V * f;
    const q = 1 - pct / 100, vn = V * Math.pow(q, n); let k = 0; while (V * Math.pow(q, k) >= X) k++;
    return { text: `Un coche cuesta **${es(V)} €** y pierde un **${pct} %** de su valor cada año.`,
      parts: [P(`Valor tras ${n} años`, vn, '€', { abs: 0.5 }), P(`Años completos hasta que vale menos de ${es(X)} €`, k, 'años', { exact: true })],
      steps: [`Cada año se multiplica por 1 − ${pct}/100 = ${es(1 - pct / 100)}`, `V = ${es(V)}·${es(1 - pct / 100)}${sup(n)} = **${es(vn)} €**`, `Busca el primer n con ${es(V)}·${es(1 - pct / 100)}ⁿ < ${es(X)}: con n = ${k - 1} vale ${es(V * Math.pow(1 - pct / 100, k - 1))} € y con n = ${k}, ${es(V * Math.pow(1 - pct / 100, k))} €. **${k} años**.`],
      casio: ['[[MENU]] Financial → [[F2]] (CMPD)', `n = ${n}, I% = −${pct}, PV = −${V}, PMT = 0, P/Y = 1, C/Y = 1 → FV con [[F5]]`, `Para el número de años: [[MENU]] Table con Y1 = ${V}×${q.toFixed(2)}^X y busca el primer valor menor que ${X}`],
      watch: 'En la calculadora, la depreciación es un I% negativo.' };
  } },
  'mat.loan': { s: 'mates', n: 'Préstamos y amortización', make(r) {
    const L = r.int(5, 40) * 1000, rate = r.pick([3, 3.5, 4, 4.5, 5, 6, 7]), y = r.pick([2, 3, 4, 5, 8, 10]), N = 12 * y, i = rate / 1200;
    const pmt = L * i / (1 - Math.pow(1 + i, -N)), tot = pmt * N;
    return { text: `Pides un préstamo de **${es(L)} €** al **${es(rate)} %** de interés anual, capitalizado mensualmente, y lo devuelves en **${y} años** con cuotas mensuales iguales.`,
      parts: [P('Cuota mensual', pmt, '€', { abs: 0.02 }), P('Total pagado', tot, '€', { abs: 1 }), P('Intereses pagados', tot - L, '€', { abs: 1 })],
      steps: [`n = 12 × ${y} = ${N} cuotas`, `Con la calculadora, PMT = **${es(pmt)} €** (sale negativo: es dinero que pagas)`, `Total = ${es(pmt)} × ${N} = **${es(tot)} €**`, `Intereses = ${es(tot)} − ${es(L)} = **${es(tot - L)} €**`],
      casio: ['[[MENU]] Financial → [[F2]] (CMPD)', `n = ${N}, I% = ${es(rate)}, PV = ${L}, FV = 0, P/Y = 12, C/Y = 12`, 'Calcula PMT con [[F4]]'],
      watch: 'P/Y y C/Y valen 12 porque se paga y se capitaliza cada mes.' };
  } },
  'mat.std': { s: 'mates', n: 'Notación científica', make(r) {
    const a = r.int(11, 99) / 10, p = r.int(-6, 12), b = r.int(11, 99) / 10, q = r.int(-6, 12);
    let m1 = a * b, e1 = p + q; if (m1 >= 10) { m1 /= 10; e1++; }
    let m2 = a / b, e2 = p - q; if (m2 < 1) { m2 *= 10; e2--; }
    const A = `${es(a)} × 10${sup(p)}`, B = `${es(b)} × 10${sup(q)}`;
    return { text: `Sean **A = ${A}** y **B = ${B}**. Da los resultados en la forma a × 10ᵏ con 1 ≤ a < 10.`,
      parts: [P('A × B: valor de a', m1, '', { abs: 0.006 }), P('A × B: valor de k', e1, '', { exact: true }), P('A ÷ B: valor de a', m2, '', { abs: 0.006 }), P('A ÷ B: valor de k', e2, '', { exact: true })],
      steps: [`A × B = (${es(a)} × ${es(b)}) × 10${sup(p + q)} = ${es(a * b)} × 10${sup(p + q)} = **${es3(m1)} × 10${sup(e1)}**`, `A ÷ B = (${es(a)} ÷ ${es(b)}) × 10${sup(p - q)} = ${es(a / b, 4)} × 10${sup(p - q)} = **${es3(m2)} × 10${sup(e2)}**`],
      casio: ['Escribe 10ˣ con [[SHIFT]] [[log]] o con la tecla [[×10ˣ]]', 'Si la pantalla da 5.2E30, en el examen escríbelo como 5,2 × 10³⁰: la notación E no se acepta.'],
      watch: 'Si a queda fuera de 1 ≤ a < 10, mueve la coma y corrige el exponente.' };
  } },
  'mat.exp': { s: 'mates', n: 'Modelo exponencial', make(r) {
    const Ta = r.int(15, 25), T0 = r.int(70, 95), k = r.pick([0.03, 0.04, 0.05, 0.06, 0.08]), t1 = r.int(5, 20), X = r.int(Ta + 8, Ta + 35);
    const T1 = Ta + (T0 - Ta) * Math.exp(-k * t1), tX = -Math.log((X - Ta) / (T0 - Ta)) / k;
    return { text: `La temperatura de un té, en °C, a los t minutos es **T(t) = ${Ta} + ${T0 - Ta}·e^(−${es(k)}t)**.`,
      parts: [P(`Temperatura a los ${t1} minutos`, T1, '°C'), P(`Minutos hasta que baja a ${X} °C`, tX, 'min'), P('Valor al que tiende la temperatura (asíntota horizontal)', Ta, '°C', { exact: true })],
      steps: [`T(${t1}) = ${Ta} + ${T0 - Ta}·e^(−${es(k)}·${t1}) = **${es3(T1)} °C**`, `${X} = ${Ta} + ${T0 - Ta}·e^(−${es(k)}t) → e^(−${es(k)}t) = ${X - Ta}/${T0 - Ta} → t = −ln(${X - Ta}/${T0 - Ta}) ÷ ${es(k)} = **${es3(tX)} min**`, `Cuando t crece, e^(−${es(k)}t) → 0, así que T → **${Ta} °C** (la temperatura de la habitación).`],
      casio: [`[[MENU]] Graph → Y1 = ${Ta}+${T0 - Ta}e^(−${k}X), Y2 = ${X}`, '[[F5]] G-Solve → ISCT (intersección)'],
      watch: 'La asíntota es el número que se suma fuera de la exponencial.' };
  } },
  'mat.seno': { s: 'mates', n: 'Teorema del seno', make(r) {
    const A = r.int(30, 80), B = r.int(30, Math.min(80, 150 - A)), a = r.int(5, 30), C = 180 - A - B;
    const b = a * Math.sin(rad(B)) / Math.sin(rad(A)), area = 0.5 * a * b * Math.sin(rad(C));
    return { text: `En el triángulo ABC, **Â = ${A}°**, **B̂ = ${B}°** y el lado opuesto a A mide **a = ${a} cm**.`,
      parts: [P('Ángulo Ĉ', C, '°', { exact: true }), P('Lado b', b, 'cm'), P('Área del triángulo', area, 'cm²')],
      steps: [`Ĉ = 180° − ${A}° − ${B}° = **${C}°**`, `b/sen B = a/sen A → b = ${a}·sen ${B}° / sen ${A}° = **${es3(b)} cm**`, `Área = ½·a·b·sen C = ½·${a}·${es3(b)}·sen ${C}° = **${es3(area)} cm²**`],
      casio: [DEG], watch: 'Cada lado va con el seno de su ángulo opuesto.' };
  } },
  'mat.elev': { s: 'mates', n: 'Ángulo de elevación', make(r) {
    const d = r.int(20, 120), t = r.int(15, 60), h = r.int(15, 18) / 10, H = h + d * Math.tan(rad(t)), s = d / Math.cos(rad(t));
    return { text: `Desde un punto a **${d} m** de la base de una torre, una persona cuyos ojos están a **${es(h)} m** del suelo ve lo alto de la torre con un ángulo de elevación de **${t}°**.`,
      parts: [P('Altura de la torre', H, 'm'), P('Distancia de los ojos a lo alto de la torre', s, 'm')],
      steps: [`tan ${t}° = altura sobre los ojos / ${d} → ${d}·tan ${t}° = ${es3(d * Math.tan(rad(t)))} m`, `Altura = ${es(h)} + ${es3(d * Math.tan(rad(t)))} = **${es3(H)} m**`, `Distancia = ${d} / cos ${t}° = **${es3(s)} m**`],
      casio: [DEG], watch: 'No olvides sumar la altura de los ojos.' };
  } },
  'mat.arc': { s: 'mates', n: 'Arco y sector circular', make(r) {
    const R = r.int(3, 25), t = r.int(20, 300), arc = t / 360 * 2 * Math.PI * R, A = t / 360 * Math.PI * R * R;
    return { text: `Un sector circular tiene radio **${R} cm** y ángulo central **${t}°**.`,
      parts: [P('Longitud del arco', arc, 'cm'), P('Área del sector', A, 'cm²'), P('Perímetro del sector', arc + 2 * R, 'cm')],
      steps: [`Arco = ${t}/360 · 2π·${R} = **${es3(arc)} cm**`, `Área = ${t}/360 · π·${R}² = **${es3(A)} cm²**`, `Perímetro = arco + 2 radios = ${es3(arc)} + ${2 * R} = **${es3(arc + 2 * R)} cm**`],
      watch: 'El perímetro del sector incluye los dos radios.' };
  } },
  'mat.3d': { s: 'mates', n: 'Distancia y punto medio en 3D', make(r) {
    const A = [r.int(-8, 12), r.int(-8, 12), r.int(-8, 12)], B = A.map(v => v + r.int(-9, 9)); if (B.every((v, i) => v === A[i])) B[0] += 3;
    const d = Math.sqrt(sum(A.map((v, i) => (B[i] - v) ** 2))), M = A.map((v, i) => (v + B[i]) / 2);
    const pt = p => `(${p.map(v => es(v)).join('; ')})`;
    return { text: `Sean los puntos **A${pt(A)}** y **B${pt(B)}**.`,
      parts: [P('Distancia AB', d), P('Coordenada x del punto medio', M[0], '', { abs: 0.001 }), P('Coordenada y del punto medio', M[1], '', { abs: 0.001 }), P('Coordenada z del punto medio', M[2], '', { abs: 0.001 })],
      steps: [`AB = √((${B[0]} − ${A[0]})² + (${B[1]} − ${A[1]})² + (${B[2]} − ${A[2]})²) = √${sum(A.map((v, i) => (B[i] - v) ** 2))} = **${es3(d)}**`, `M = ((${A[0]} + ${B[0]})/2; (${A[1]} + ${B[1]})/2; (${A[2]} + ${B[2]})/2) = **${pt(M)}**`],
      watch: 'Cuidado con los signos al restar coordenadas negativas.' };
  } },
  'mat.medi': { s: 'mates', n: 'Mediatriz de un segmento', make(r) {
    let A, B; do { A = [r.int(-6, 8), r.int(-6, 8)]; B = [r.int(-6, 8), r.int(-6, 8)]; } while (A[0] === B[0] || A[1] === B[1]);
    const m = (B[1] - A[1]) / (B[0] - A[0]), mp = -1 / m, M = [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2], c = M[1] - mp * M[0];
    return { text: `Halla la mediatriz del segmento que une **A(${A[0]}; ${A[1]})** y **B(${B[0]}; ${B[1]})**, en la forma y = mx + c.`,
      parts: [P('Pendiente de AB', m, '', { abs: 0.005 }), P('Pendiente m de la mediatriz', mp, '', { abs: 0.005 }), P('Valor de c', c, '', { abs: 0.005 })],
      steps: [`Pendiente AB = (${B[1]} − ${A[1]})/(${B[0]} − ${A[0]}) = **${es(m, 3)}**`, `Perpendicular: m = −1/${es(m, 3)} = **${es(mp, 3)}**`, `Punto medio M = (${es(M[0])}; ${es(M[1])})`, `c = ${es(M[1])} − (${es(mp, 3)})·${es(M[0])} = **${es(c, 3)}**`],
      watch: 'La mediatriz pasa por el punto medio y es perpendicular: m₁·m₂ = −1. Puedes escribir fracciones como -2/3.' };
  } },
  'mat.box': { s: 'mates', n: 'Cuartiles y valores atípicos', make(r) {
    const v = Array.from({ length: 12 }, () => r.int(8, 45)); if (r.chance(0.5)) v[r.int(0, 11)] = r.int(70, 95);
    const s = [...v].sort((a, b) => a - b), q1 = (s[2] + s[3]) / 2, q3 = (s[8] + s[9]) / 2, iqr = q3 - q1, up = q3 + 1.5 * iqr, out = s[11] > up;
    return { text: `Minutos que tardan 12 alumnos en llegar al colegio: **${v.join(', ')}**.`,
      parts: [P('Primer cuartil Q₁', q1, 'min', { abs: 0.001 }), P('Tercer cuartil Q₃', q3, 'min', { abs: 0.001 }), P('Límite superior para atípicos (Q₃ + 1,5·RIC)', up, 'min', { abs: 0.001 }), { ask: `¿Es ${s[11]} un valor atípico?`, type: 'choice', options: ['Sí', 'No'], correct: out ? 0 : 1 }],
      steps: [`Ordenados: ${s.join(', ')}`, `Q₁ = media del 3.º y 4.º = (${s[2]} + ${s[3]})/2 = **${es(q1)}**`, `Q₃ = media del 9.º y 10.º = (${s[8]} + ${s[9]})/2 = **${es(q3)}**`, `RIC = ${es(q3)} − ${es(q1)} = ${es(iqr)}; límite = ${es(q3)} + 1,5·${es(iqr)} = **${es(up)}**`, `${s[11]} ${out ? '>' : '≤'} ${es(up)}: **${out ? 'sí' : 'no'} es atípico**.`],
      casio: ['[[MENU]] Statistics → escribe los datos en List 1', '[[F2]] CALC → [[F6]] SET (1Var XList: List1) → [[F1]] 1-VAR: mira Q1 y Q3'],
      watch: 'Un valor es atípico si está a más de 1,5·RIC del cuartil más cercano.' };
  } },
  'mat.reg': { s: 'mates', n: 'Correlación y recta de regresión', make(r) {
    const xs = [], a0 = r.int(3, 9), b0 = r.int(20, 50), nz = r.int(1, 8);
    while (xs.length < 6) { const x = r.int(1, 12); if (!xs.includes(x)) xs.push(x); }
    xs.sort((a, b) => a - b);
    const ys = xs.map(x => a0 * x + b0 + r.int(-nz, nz)), n = 6, mx = sum(xs) / n, my = sum(ys) / n;
    const sxy = sum(xs.map((x, i) => (x - mx) * (ys[i] - my))), sxx = sum(xs.map(x => (x - mx) ** 2)), syy = sum(ys.map(y => (y - my) ** 2));
    const a = sxy / sxx, b = my - a * mx, rr = sxy / Math.sqrt(sxx * syy), x0 = r.int(xs[0] + 1, xs[5] - 1), pred = a * x0 + b;
    return { text: 'Horas de estudio (x) y nota sobre 100 (y) de 6 alumnos:', table: { head: ['x (horas)', ...xs], rows: [['y (nota)', ...ys]] },
      parts: [P('Coeficiente de correlación de Pearson r', rr, '', { abs: 0.005 }), P('Pendiente a de la recta y = ax + b', a, '', { abs: 0.01 }), P(`Nota estimada para ${x0} horas`, pred, '', { abs: 0.15 })],
      steps: [`Con la calculadora: r = **${es(rr, 3)}** (correlación ${rr < 0 ? 'negativa' : rr >= 0.75 ? 'positiva fuerte' : rr >= 0.5 ? 'positiva moderada' : 'positiva débil'})`, `Recta de regresión de y sobre x: y = ${es(a, 3)}x + ${es(b, 3)}`, `y(${x0}) = ${es(a, 3)}·${x0} + ${es(b, 3)} = **${es3(pred)}**`, `${x0} está dentro del rango de los datos: es una interpolación fiable.`],
      casio: ['[[MENU]] Statistics → x en List 1, y en List 2', '[[F2]] CALC → [[F3]] REG → [[F1]] X → [[F1]] ax+b: lee a, b y r'],
      watch: 'No uses la recta para predecir fuera del rango de los datos (extrapolar), y correlación no implica causalidad.' };
  } },
  'mat.spear': { s: 'mates', n: 'Correlación de Spearman', make(r) {
    let j1, j2;
    do { j1 = Array.from({ length: 6 }, () => r.int(40, 99)); const k = r.int(0, 3); j2 = j1.map(x => x + r.int(-12 - 6 * k, 12 + 6 * k)); } while (new Set(j1).size < 6 || new Set(j2).size < 6);
    const rank = a => a.map(x => 1 + a.filter(y => y > x).length), r1 = rank(j1), r2 = rank(j2), d2 = sum(r1.map((x, i) => (x - r2[i]) ** 2)), rs = 1 - 6 * d2 / (6 * 35);
    const cat = rs >= 0.75 ? 0 : rs >= 0.25 ? 1 : rs > -0.25 ? 2 : 3;
    return { text: 'Dos jueces puntúan a 6 bailarines:', table: { head: ['Bailarín', 'A', 'B', 'C', 'D', 'E', 'F'], rows: [['Juez 1', ...j1], ['Juez 2', ...j2]] },
      parts: [P('Coeficiente de Spearman rₛ', rs, '', { abs: 0.005 }), { ask: '¿Qué indica?', type: 'choice', options: ['Acuerdo fuerte (rₛ ≥ 0,75)', 'Acuerdo moderado o débil (0,25 ≤ rₛ < 0,75)', 'Casi ningún acuerdo (|rₛ| < 0,25)', 'Desacuerdo (rₛ ≤ −0,25)'], correct: cat }],
      steps: [`Rangos del juez 1 (1 = la mejor nota): ${r1.join(', ')}`, `Rangos del juez 2: ${r2.join(', ')}`, `Σd² = ${d2}; rₛ = 1 − 6·${d2}/(6·35) = **${es(rs, 3)}** (lo mismo que Pearson sobre los rangos)`],
      casio: ['Pon los rangos en List 1 y List 2 y calcula r con [[F2]] CALC → [[F3]] REG → ax+b: ese r es rₛ'],
      watch: 'Spearman usa rangos: sirve aunque la relación no sea lineal, mientras sea creciente o decreciente.' };
  } },
  'mat.bin': { s: 'mates', n: 'Distribución binomial', make(r) {
    const n = r.int(8, 20), p = r.pick([0.1, 0.15, 0.2, 0.25, 0.3, 0.4, 0.5, 0.6, 0.7]), mu = n * p, k = Math.max(1, Math.min(n - 1, Math.round(mu) + r.int(-2, 2)));
    const pk = binom(n, k) * p ** k * (1 - p) ** (n - k); let cum = 0; for (let j = 0; j <= k; j++) cum += binom(n, j) * p ** j * (1 - p) ** (n - j);
    return { text: `Una jugadora encesta el **${es(p * 100)} %** de sus tiros libres. Lanza **${n}** tiros, de forma independiente. X = número de canastas.`,
      parts: [P(`P(X = ${k})`, pk, ''), P(`P(X ≤ ${k})`, cum, ''), P('Número esperado de canastas E(X)', mu, '', { abs: 0.01 })],
      steps: [`X ~ B(${n}; ${es(p)})`, `P(X = ${k}) = **${es3(pk)}**`, `P(X ≤ ${k}) = **${es3(cum)}**`, `E(X) = n·p = ${n}·${es(p)} = **${es(mu)}**`],
      casio: ['[[MENU]] Statistics → [[F5]] DIST → [[F5]] BINOMIAL', `Bpd (puntual): x = ${k}, Numtrial = ${n}, p = ${p}`, 'Bcd (acumulada): Lower = 0, Upper = ' + k],
      watch: '«Como mucho k» es P(X ≤ k): usa la acumulada (Bcd), no la puntual.' };
  } },
  'mat.dist': { s: 'mates', n: 'Variable aleatoria discreta', make(r) {
    const k = r.pick([0.05, 0.1, 0.15]), rest = 1 - 3 * k, a = Math.round(r.int(1, Math.round(rest * 20) - 1) * 5) / 100, b = Math.round((rest - a) * 100) / 100;
    const E = 2 * k + 2 * b + 3 * k, pge = b + k;
    return { text: 'X es el número de goles de un equipo en un partido. Su distribución es:', table: { head: ['x', '0', '1', '2', '3'], rows: [['P(X = x)', es(a), '2k', es(b), 'k']] },
      parts: [P('Valor de k', k, '', { abs: 0.0001 }), P('E(X)', E, 'goles', { abs: 0.001 }), P('P(X ≥ 2)', pge, '', { abs: 0.0001 })],
      steps: [`Las probabilidades suman 1: ${es(a)} + 2k + ${es(b)} + k = 1 → 3k = ${es(rest)} → **k = ${es(k)}**`, `E(X) = 0·${es(a)} + 1·${es(2 * k)} + 2·${es(b)} + 3·${es(k)} = **${es(E, 3)}**`, `P(X ≥ 2) = ${es(b)} + ${es(k)} = **${es(pge)}**`],
      watch: 'E(X) = Σ x·P(X = x). Comprueba siempre que las probabilidades suman 1.' };
  } },
  'mat.venn': { s: 'mates', n: 'Diagrama de Venn y probabilidad condicionada', make(r) {
    const both = r.int(3, 15), a = both + r.int(5, 20), b = both + r.int(5, 20), U = a + b - both + r.int(2, 12), none = U - (a + b - both);
    return { text: `En una clase de **${U}** alumnos, **${a}** juegan al fútbol (F), **${b}** al baloncesto (B) y **${both}** a los dos.`,
      parts: [P('Alumnos que no juegan a ninguno', none, '', { exact: true }), P('P(F ∪ B)', (a + b - both) / U, '', { abs: 0.001 }), P('P(F | B): probabilidad de que juegue al fútbol si juega al baloncesto', both / b, '', { abs: 0.001 })],
      steps: [`Solo F = ${a} − ${both} = ${a - both}; solo B = ${b} − ${both} = ${b - both}; los dos = ${both}`, `Ninguno = ${U} − (${a - both} + ${b - both} + ${both}) = **${none}**`, `P(F ∪ B) = ${a + b - both}/${U} = **${es(((a + b - both) / U), 3)}**`, `P(F | B) = n(F ∩ B)/n(B) = ${both}/${b} = **${es(both / b, 3)}**`],
      watch: 'En la condicionada, el denominador es solo el grupo que ya sabes que cumple la condición.' };
  } },
  'mat.tan': { s: 'mates', n: 'Derivada, tangente y normal', make(r) {
    let a, b, c, d, x0, m;
    do { a = r.pick([-2, -1, 1, 2]); b = r.int(-4, 4); c = r.int(-6, 6); d = r.int(-8, 8); x0 = r.int(-3, 3); m = 3 * a * x0 * x0 + 2 * b * x0 + c; } while (m === 0);
    const y0 = a * x0 ** 3 + b * x0 ** 2 + c * x0 + d, k = y0 - m * x0;
    return { text: `Sea **f(x) = ${poly([a, b, c, d])}**. Trabaja en el punto de abscisa **x = ${x0}**.`,
      parts: [P(`f′(${x0})`, m, '', { exact: true }), P('Valor de c en la tangente y = mx + c', k, '', { exact: true }), P('Pendiente de la normal', -1 / m, '', { abs: 0.005 })],
      steps: [`f′(x) = ${poly([3 * a, 2 * b, c])}`, `f′(${x0}) = **${m}** = pendiente de la tangente`, `f(${x0}) = ${y0}, así que la tangente pasa por (${x0}; ${y0})`, `c = ${y0} − ${m}·(${x0}) = **${k}** → y = ${m}x ${k < 0 ? '−' : '+'} ${Math.abs(k)}`, `Normal: pendiente −1/${m} = **${es(-1 / m, 3)}**`],
      casio: ['[[MENU]] Graph → Y1 = f(x), dibújala → [[SHIFT]] [[F4]] (Sketch) → Tangent, escribe x = ' + x0 + ' y [[EXE]]'],
      watch: 'Tangente y normal son perpendiculares: m_tangente · m_normal = −1.' };
  } },
  'mat.opt': { s: 'mates', n: 'Optimización: caja sin tapa', make(r) {
    const L = r.int(20, 60), W = r.int(15, L), x = ((L + W) - Math.sqrt((L + W) ** 2 - 3 * L * W)) / 6, V = x * (L - 2 * x) * (W - 2 * x);
    return { text: `Con una lámina de **${L} cm × ${W} cm** se hace una caja sin tapa cortando un cuadrado de lado x en cada esquina y doblando los bordes.`,
      parts: [P('Valor de x que da el volumen máximo', x, 'cm', { abs: 0.01 }), P('Volumen máximo', V, 'cm³')],
      steps: [`V(x) = x(${L} − 2x)(${W} − 2x)`, `V′(x) = 12x² − ${4 * (L + W)}x + ${L * W}`, `V′(x) = 0 → x = ${es3(x)} cm (la otra solución no sirve: haría un lado negativo)`, `V(${es3(x)}) = **${es3(V)} cm³**`],
      casio: ['[[MENU]] Graph → Y1 = X(' + L + '−2X)(' + W + '−2X), ventana 0 ≤ x ≤ ' + W / 2, '[[F5]] G-Solve → [[F2]] MAX'],
      watch: 'x tiene que ser menor que la mitad del lado más corto.' };
  } },
  'mat.trap': { s: 'mates', n: 'Regla del trapecio', make(r) {
    const h = r.pick([0.5, 1, 2]), n = r.int(4, 6), ys = Array.from({ length: n + 1 }, (_, i) => (i === 0 || i === n ? r.int(0, 10) / 10 : r.int(8, 45) / 10));
    const A = h / 2 * (ys[0] + ys[n] + 2 * sum(ys.slice(1, n)));
    return { text: `Se mide la profundidad de un río (en m) cada **${es(h)} m** de una orilla a otra. Estima el área de la sección con la regla del trapecio.`,
      table: { head: ['Distancia (m)', ...ys.map((_, i) => es(i * h))], rows: [['Profundidad (m)', ...ys.map(y => es(y))]] },
      parts: [P('Área aproximada de la sección', A, 'm²', { abs: 0.01 })],
      steps: [`h = ${es(h)}, n = ${n} intervalos`, `Área ≈ h/2·[y₀ + yₙ + 2(y₁ + … + yₙ₋₁)] = ${es(h / 2)}·[${es(ys[0])} + ${es(ys[n])} + 2·(${ys.slice(1, n).map(y => es(y)).join(' + ')})] = **${es(A)} m²**`],
      watch: 'Los extremos cuentan una vez; los del medio, dos veces.' };
  } },
  'mat.int': { s: 'mates', n: 'Integrales: antiderivada y área', make(r) {
    const a = r.int(1, 3), b = r.int(-3, 4), c = r.int(-5, 5), x1 = r.int(-2, 3), y1 = r.int(-10, 15), C = y1 - (a * x1 ** 3 + b * x1 ** 2 + c * x1), m = r.int(2, 8);
    return { text: `**(a)** f′(x) = ${poly([3 * a, 2 * b, c])} y la gráfica de f pasa por (${x1}; ${y1}). **(b)** Halla el área entre la curva g(x) = ${poly([-1, m, 0])} y el eje x.`,
      parts: [P('(a) Constante C de f(x)', C, '', { exact: true }), P('(b) Área', m ** 3 / 6, 'u²', { abs: 0.01 })],
      steps: [`f(x) = ∫(${poly([3 * a, 2 * b, c])})dx = ${poly([a, b, c, 0])} + C`, `f(${x1}) = ${y1} → ${a * x1 ** 3 + b * x1 ** 2 + c * x1} + C = ${y1} → **C = ${C}**`, `g corta el eje x en x = 0 y x = ${m}`, `Área = ∫₀^${m} (${poly([-1, m, 0])})dx = [−x³/3 + ${es(m / 2)}x²]₀^${m} = **${es(m ** 3 / 6, 3)} u²**`],
      casio: ['[[MENU]] Run-Matrix → [[OPTN]] CALC → ∫dx: ∫(−X²+' + m + 'X, 0, ' + m + ') [[EXE]]'],
      watch: 'La C de la antiderivada solo se calcula si te dan un punto de la curva.' };
  } },
};

export const TOPICS = {
  mates: [
    { id: 'mat.func', n: 'Modelos exponenciales', g: ['mat.exp'] },
    { id: 'mat.est', n: 'Estadística: cuartiles, correlación y regresión', g: ['mat.box', 'mat.reg', 'mat.spear'] },
    { id: 'mat.bin', n: 'Distribución binomial y variables discretas', g: ['mat.bin', 'mat.dist'] },
    { id: 'mat.der', n: 'Derivadas, tangentes y optimización', g: ['mat.tan', 'mat.opt'] },
    { id: 'mat.int', n: 'Integrales y regla del trapecio', g: ['mat.int', 'mat.trap'] },
    { id: 'mat.form', n: 'Fórmulas y calculadora', c: 1 },
  ],
};
export const EXTEND = {
  'mat.suc': { g: ['mat.sg'] },
  'mat.fin': { g: ['mat.dep', 'mat.loan'] },
  'mat.err': { g: ['mat.std'] },
  'mat.trig': { g: ['mat.seno', 'mat.elev', 'mat.arc'] },
  'mat.geo': { g: ['mat.3d'] },
  'mat.rect': { g: ['mat.medi'] },
  'mat.prob': { g: ['mat.venn'] },
};
export const GUIDES = {};

const T = (q, a) => ['mat.form', q, a, ''];
export const CARDS = [
  T('Término general y suma de una sucesión aritmética', 'uₙ = u₁ + (n − 1)d; Sₙ = n/2·(2u₁ + (n − 1)d) = n/2·(u₁ + uₙ). Vienen en el cuadernillo de fórmulas.'),
  T('Término general y suma de una sucesión geométrica', 'uₙ = u₁·r^(n−1); Sₙ = u₁(rⁿ − 1)/(r − 1), con r ≠ 1.'),
  T('Interés compuesto en la calculadora: ¿qué signo lleva PV?', 'Negativo si es dinero que sale de tu bolsillo (inviertes); FV sale positivo. n es el número total de periodos.'),
  T('Error porcentual', 'ε = |valor aproximado − valor exacto| / |valor exacto| × 100 %.'),
  T('Cotas de un número redondeado a las unidades, p. ej. 30', 'Inferior 29,5 y superior 30,5: medio paso del redondeo hacia cada lado.'),
  T('¿Qué es «3 cifras significativas»?', 'Las 3 primeras cifras distintas de cero: 0,004567 → 0,00457; 12 345 → 12 300. Si no te dicen otra cosa, da los resultados así.'),
  T('Pendientes de rectas paralelas y perpendiculares', 'Paralelas: m₁ = m₂. Perpendiculares: m₁·m₂ = −1.'),
  T('Teorema del coseno', 'a² = b² + c² − 2bc·cos A. Úsalo con dos lados y el ángulo que forman, o con los tres lados.'),
  T('¿Cuándo usar el teorema del seno?', 'Cuando conoces un lado y su ángulo opuesto (más otro dato): a/sen A = b/sen B = c/sen C.'),
  T('Área de un triángulo con dos lados y el ángulo que forman', 'Área = ½·a·b·sen C.'),
  T('Volumen de cono, esfera y pirámide', 'Cono: ⅓πr²h. Esfera: ⁴⁄₃πr³. Pirámide: ⅓·área de la base·h.'),
  T('Diagrama de Voronoi: sitio, arista y vértice', 'Sitio: cada punto inicial. Arista: trozo de mediatriz entre dos sitios. Vértice: punto que equidista de tres o más sitios.'),
  T('¿Cuándo es atípico un valor?', 'Si está a más de 1,5 × RIC por debajo de Q₁ o por encima de Q₃.'),
  T('¿Qué significa r = −0,9?', 'Correlación lineal negativa fuerte: cuando x sube, y baja casi en línea recta. No prueba que una cause la otra.'),
  T('¿Para qué sirve la recta de regresión de y sobre x?', 'Para estimar y a partir de x dentro del rango de los datos. No sirve para estimar x a partir de y ni para extrapolar.'),
  T('Spearman frente a Pearson', 'Pearson mide relación lineal. Spearman usa rangos y mide si la relación es siempre creciente o decreciente (monótona), aunque no sea lineal.'),
  T('Condiciones de la binomial', 'Número fijo de ensayos n, independientes, cada uno con éxito o fracaso y la misma probabilidad p. E(X) = np; Var(X) = np(1 − p).'),
  T('Normal: ¿qué porcentaje cae a 1, 2 y 3 desviaciones de la media?', 'Unos 68 %, 95 % y 99,7 %. La curva es simétrica respecto a la media.'),
  T('χ² de independencia: grados de libertad', '(filas − 1)·(columnas − 1). En bondad de ajuste NM: n − 1.'),
  T('¿Cuándo rechazas H₀?', 'Si el p-valor es menor que el nivel de significación (o χ²calc > valor crítico). Si no, no hay pruebas suficientes para rechazarla.'),
  T('Derivada de axⁿ', 'naxⁿ⁻¹. La derivada de una constante es 0.'),
  T('¿Qué significa f′(x) = 0?', 'La tangente es horizontal: puede ser un máximo o un mínimo local. Mira el signo de f′ a cada lado.'),
  T('Antiderivada de axⁿ', 'a·xⁿ⁺¹/(n + 1) + C, para n ≠ −1.'),
  T('Regla del trapecio', 'Área ≈ h/2·[y₀ + yₙ + 2(y₁ + … + yₙ₋₁)], con h = (b − a)/n.'),
  T('Calculadora: ¿dónde resuelves un sistema o una ecuación polinómica?', '[[MENU]] Equation: F1 Simultaneous (sistemas de hasta 3 incógnitas) o F2 Polynomial (grado 2 a 6).'),
  T('Calculadora: máximo, mínimo o intersección de gráficas', '[[MENU]] Graph → dibuja → [[F5]] G-Solve: ROOT (ceros), MAX, MIN, ISCT (intersección).'),
  T('Paper 1 frente a Paper 2 de Mates AI NM', 'Los dos son de 1 h 30 con calculadora. Paper 1: preguntas cortas. Paper 2: preguntas largas por partes. Cada uno pesa 40 %.'),
];
