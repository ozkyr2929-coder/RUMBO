// Rumbo · contenido de estudio. Original y genérico: aquí no hay nada personal.
// Business y Economics en inglés (se examinan en inglés) con una línea de ayuda en español; Mates, ESS y Lengua en español.

export const SUBJ = {
  business: { n: 'Business', lvl: 'NS', w: 1.3 }, economics: { n: 'Economics', lvl: 'NM', w: 1.1 }, lengua: { n: 'Lengua', lvl: 'NS', w: 1.3 },
  mates: { n: 'Mates', lvl: 'NM', w: 1 }, ingles: { n: 'Inglés', lvl: 'NS', w: 0.6 }, ess: { n: 'ESS', lvl: 'NM', w: 0.8 },
  tok: { n: 'TOK' }, ee: { n: 'Monografía' }, cas: { n: 'CAS' }, usf: { n: 'USF' }, det: { n: 'Duolingo' }, repaso: { n: 'Repaso rápido' }, otro: { n: 'Tarea' },
};
export const SUBJECT_LIST = ['business', 'economics', 'lengua', 'mates', 'ingles', 'ess'].map(id => ({ id, ...SUBJ[id] }));
export const LANG = { business: 'en', economics: 'en', ingles: 'en' };

// ---------- Números (en util.js) ----------
import { makeRng, num, dec3, es, en, es3, en3, par, sum, P, phi, hash } from './util.js';
export { makeRng, num, dec3 };
// Contenido extra, un archivo por asignatura (c-*.js).
import * as XB from './c-business.js';
import * as XE from './c-economics.js';
import * as XM from './c-mates.js';
import * as XS from './c-ess.js';
import * as XL from './c-lengua.js';
import * as XI from './c-ingles.js';
const EXTRA = [XB, XE, XM, XS, XL, XI];

// ---------- Ejercicios generados: números nuevos cada vez ----------
export const GENS = {
  'bus.be': { s: 'business', n: 'Break-even and margin of safety', make(r) {
    const c = r.int(4, 30), q = r.int(8, 60) * 50, vc = r.int(3, 40), p = vc + c, fc = c * q, sales = q + r.int(2, 20) * 50;
    const item = r.pick(['T-shirts', 'pizzas', 'phone cases', 'candles', 'notebooks']);
    return { text: `A firm sells ${item} at **€${p}** each. Variable cost per unit: **€${vc}**. Fixed costs: **€${en(fc)}** per month. It expects to sell **${en(sales)}** units a month.`, es: 'Punto muerto y margen de seguridad.',
      parts: [P('Break-even quantity', q, 'units', { exact: true }), P('Margin of safety', sales - q, 'units', { exact: true })],
      steps: [`Contribution per unit · contribución unitaria: ${p} − ${vc} = €${c}`, `Break-even quantity · punto muerto: ${en(fc)} ÷ ${c} = **${en(q)} units**`, `Margin of safety · margen de seguridad: ${en(sales)} − ${en(q)} = **${en(sales - q)} units**`],
      watch: 'Divide fixed costs by the contribution per unit, not by the price.' };
  } },
  'bus.profit': { s: 'business', n: 'Profit and target output', make(r) {
    const c = r.int(5, 25), vc = r.int(4, 30), p = vc + c, fc = r.int(10, 80) * 500, q = r.int(20, 120) * 50, tp = r.int(2, 20) * 1000;
    const profit = q * c - fc, qt = Math.ceil((fc + tp) / c);
    return { text: `Selling price: **€${p}** per unit. Variable cost: **€${vc}** per unit. Fixed costs: **€${en(fc)}**. The firm sells **${en(q)}** units.`, es: 'Beneficio y producción necesaria para un beneficio objetivo.',
      parts: [P('Profit (write a loss as a negative number)', profit, '€', { exact: true }), P(`Units needed for a profit of €${en(tp)}`, qt, 'units', { abs: 1 })],
      steps: [`Total contribution: ${en(q)} × ${c} = €${en(q * c)}`, `Profit · beneficio: ${en(q * c)} − ${en(fc)} = **€${en(profit)}**`, `Target output: (${en(fc)} + ${en(tp)}) ÷ ${c} = ${en((fc + tp) / c)} → **${en(qt)} units** (round up)`] };
  } },
  'bus.gpm': { s: 'business', n: 'Profitability ratios', make(r) {
    const rev = r.int(40, 400) * 1000, cogs = Math.round(rev * r.int(35, 70) / 10000) * 100, gp = rev - cogs, ex = Math.round(gp * r.int(30, 80) / 10000) * 100, pbit = gp - ex;
    return { text: `Sales revenue: **€${en(rev)}**. Cost of sales: **€${en(cogs)}**. Expenses: **€${en(ex)}**.`, es: 'Margen bruto y margen de beneficio.',
      parts: [P('Gross profit margin', gp / rev * 100, '%'), P('Profit margin', pbit / rev * 100, '%')],
      steps: [`Gross profit: ${en(rev)} − ${en(cogs)} = €${en(gp)}`, `GPM = ${en(gp)} ÷ ${en(rev)} × 100 = **${en3(gp / rev * 100)}%**`, `Profit before interest and tax: ${en(gp)} − ${en(ex)} = €${en(pbit)}`, `Profit margin = ${en(pbit)} ÷ ${en(rev)} × 100 = **${en3(pbit / rev * 100)}%**`],
      watch: 'Both margins divide by sales revenue.' };
  } },
  'bus.liq': { s: 'business', n: 'Liquidity ratios', make(r) {
    const cl = r.int(20, 120) * 1000, ca = Math.round(cl * r.int(80, 260) / 10000) * 100, inv = Math.round(ca * r.int(15, 55) / 10000) * 100;
    const cr = ca / cl, at = (ca - inv) / cl;
    return { text: `Current assets: **€${en(ca)}** (of which inventories: **€${en(inv)}**). Current liabilities: **€${en(cl)}**.`, es: 'Ratio de liquidez y prueba ácida.',
      parts: [P('Current ratio', cr, ':1', { abs: 0.01 }), P('Acid-test ratio', at, ':1', { abs: 0.01 })],
      steps: [`Current ratio = ${en(ca)} ÷ ${en(cl)} = **${en(cr)}:1**`, `Acid-test = (${en(ca)} − ${en(inv)}) ÷ ${en(cl)} = **${en(at)}:1**`, cr < 1 ? 'Below 1: the firm may struggle to pay its short-term debts.' : cr > 2 ? 'Above 2: possibly too much cash or stock tied up.' : 'Between 1 and 2: usually acceptable.'],
      watch: 'The acid test removes inventories: they may be hard to turn into cash quickly.' };
  } },
  'bus.roce': { s: 'business', n: 'ROCE', make(r) {
    const ncl = r.int(5, 60) * 10000, eq = r.int(10, 90) * 10000, ce = ncl + eq, pbit = Math.round(ce * r.int(4, 25) / 100000) * 1000;
    return { text: `Profit before interest and tax: **€${en(pbit)}**. Non-current liabilities: **€${en(ncl)}**. Equity: **€${en(eq)}**.`, es: 'Rentabilidad del capital empleado.',
      parts: [P('Capital employed', ce, '€', { exact: true }), P('ROCE', pbit / ce * 100, '%')],
      steps: [`Capital employed = ${en(ncl)} + ${en(eq)} = **€${en(ce)}**`, `ROCE = ${en(pbit)} ÷ ${en(ce)} × 100 = **${en3(pbit / ce * 100)}%**`] };
  } },
  'bus.payback': { s: 'business', n: 'Payback period', make(r) {
    let cost, f;
    do { cost = r.int(4, 12) * 10000; f = [0, 1, 2, 3].map(() => r.int(2, 8) * 5000); } while (sum(f) < cost * 1.15 || f[0] >= cost);
    let cum = 0, k = 0;
    while (cum + f[k] < cost) { cum += f[k]; k++; }
    const frac = (cost - cum) / f[k], pb = k + frac;
    return { text: `A project costs **€${en(cost)}**. Expected net cash flows are in the table.`, es: 'Periodo de recuperación.',
      table: { head: ['Year', 'Net cash flow (€)'], rows: f.map((x, i) => [i + 1, en(x)]) },
      parts: [P('Payback period (in years, with decimals)', pb, 'years', { abs: 0.01 })],
      steps: [`Cumulative after year ${k}: €${en(cum)}`, `Still needed: ${en(cost)} − ${en(cum)} = €${en(cost - cum)}`, `Months into year ${k + 1}: ${en(cost - cum)} ÷ ${en(f[k])} × 12 = ${en(frac * 12, 1)} months`, `Payback = **${k} years and ${en(frac * 12, 1)} months** (${en(pb)} years)`] };
  } },
  'bus.arr': { s: 'business', n: 'Average rate of return', make(r) {
    let cost, f;
    do { cost = r.int(5, 20) * 10000; f = [0, 1, 2, 3].map(() => r.int(2, 9) * 5000); } while (sum(f) <= cost * 1.05);
    const T = sum(f), avg = (T - cost) / 4, arr = avg / cost * 100;
    return { text: `A machine costs **€${en(cost)}** and is used for **4 years**. Expected net cash flows are in the table.`, es: 'Tasa de rendimiento media (ARR).',
      table: { head: ['Year', 'Net cash flow (€)'], rows: f.map((x, i) => [i + 1, en(x)]) },
      parts: [P('Total net return', T - cost, '€', { exact: true }), P('ARR', arr, '%')],
      steps: [`Total net cash flows: ${f.map(x => en(x)).join(' + ')} = €${en(T)}`, `Total net return: ${en(T)} − ${en(cost)} = **€${en(T - cost)}**`, `Average per year: ${en(T - cost)} ÷ 4 = €${en(avg)}`, `ARR = ${en(avg)} ÷ ${en(cost)} × 100 = **${en3(arr)}%**`] };
  } },
  'bus.npv': { s: 'business', n: 'Net present value', make(r) {
    const DF = [0.9091, 0.8264, 0.7513, 0.6830], cost = r.int(6, 20) * 10000, f = [0, 1, 2, 3].map(() => r.int(2, 8) * 5000);
    const pv = f.map((x, i) => x * DF[i]), npv = sum(pv) - cost;
    return { text: `A project costs **€${en(cost)}**. The discount rate is **10%** (discount factors from the table: 0.9091, 0.8264, 0.7513 and 0.6830 for years 1 to 4).`, es: 'Valor actual neto (VAN).',
      table: { head: ['Year', 'Net cash flow (€)'], rows: f.map((x, i) => [i + 1, en(x)]) },
      parts: [P('Net present value', npv, '€', { abs: 1 })],
      steps: [...pv.map((x, i) => `Year ${i + 1}: ${en(f[i])} × ${DF[i]} = €${en(x)}`), `Total present value: €${en(sum(pv))}`, `NPV = ${en(sum(pv))} − ${en(cost)} = **€${en(npv)}**`, npv >= 0 ? 'Positive NPV: worth doing at 10%.' : 'Negative NPV: not worth it at 10%.'] };
  } },
  'bus.depr': { s: 'business', n: 'Straight-line depreciation', make(r) {
    const cost = r.int(10, 80) * 1000, life = r.int(3, 8), res = Math.round(cost * r.int(5, 25) / 50000) * 500, ann = (cost - res) / life, k = r.int(1, life - 1);
    return { text: `A delivery van costs **€${en(cost)}**. It will be used for **${life} years** and then sold for **€${en(res)}**.`, es: 'Amortización lineal y valor contable.',
      parts: [P('Annual depreciation', ann, '€', { abs: 0.5 }), P(`Net book value after ${k} year${k > 1 ? 's' : ''}`, cost - k * ann, '€', { abs: 0.5 })],
      steps: [`Annual depreciation = (${en(cost)} − ${en(res)}) ÷ ${life} = **€${en(ann)}**`, `NBV after ${k} = ${en(cost)} − ${k} × ${en(ann)} = **€${en(cost - k * ann)}**`],
      watch: 'Take the residual value away before dividing by the years.' };
  } },
  'bus.eff': { s: 'business', n: 'Gearing and debtor days', make(r) {
    const ncl = r.int(5, 60) * 10000, eq = r.int(10, 90) * 10000, rev = r.int(20, 200) * 10000, debt = Math.round(rev * r.int(5, 20) / 10000) * 100;
    const g = ncl / (ncl + eq) * 100, dd = debt / rev * 365;
    return { text: `Non-current liabilities: **€${en(ncl)}**. Equity: **€${en(eq)}**. Sales revenue: **€${en(rev)}**. Debtors (trade receivables): **€${en(debt)}**.`, es: 'Endeudamiento y días de cobro.',
      parts: [P('Gearing ratio', g, '%'), P('Debtor days', dd, 'days', { abs: 0.5 })],
      steps: [`Capital employed = ${en(ncl)} + ${en(eq)} = €${en(ncl + eq)}`, `Gearing = ${en(ncl)} ÷ ${en(ncl + eq)} × 100 = **${en3(g)}%**${g > 50 ? ' (highly geared)' : ''}`, `Debtor days = ${en(debt)} ÷ ${en(rev)} × 365 = **${en(dd, 1)} days**`] };
  } },

  'mat.sa': { s: 'mates', n: 'Sucesión aritmética', make(r) {
    const a = r.int(12, 30), d = r.int(2, 6), n = r.int(15, 30), un = a + (n - 1) * d, sn = n * (2 * a + (n - 1) * d) / 2;
    return { text: `En un auditorio, la primera fila tiene **${a}** asientos y cada fila tiene **${d}** más que la anterior. Hay **${n}** filas.`,
      parts: [P('Asientos de la última fila', un, '', { exact: true }), P('Asientos en total', sn, '', { exact: true })],
      steps: [`Es aritmética: u₁ = ${a}, d = ${d}, n = ${n}.`, `uₙ = u₁ + (n − 1)·d = ${a} + ${n - 1}·${d} = **${un}**`, `Sₙ = n/2 · (2u₁ + (n − 1)·d) = ${n}/2 · (${2 * a} + ${(n - 1) * d}) = **${es(sn)}**`],
      casio: [`[[MENU]] Run-Matrix → [[OPTN]] CALC → Σ( ${a}+(X−1)×${d}, X, 1, ${n} ) [[EXE]]`],
      watch: 'Es (n − 1)·d: la primera fila todavía no suma ninguna diferencia.' };
  } },
  'mat.ic': { s: 'mates', n: 'Interés compuesto', make(r) {
    const Pv = r.int(10, 80) * 100, rate = r.pick([1.5, 2, 2.5, 3, 3.5, 4, 4.5, 5]), t = r.int(3, 10), k = r.pick([1, 4, 12]);
    const fv = Pv * Math.pow(1 + rate / (100 * k), k * t), per = k === 1 ? 'anual' : k === 4 ? 'trimestral' : 'mensual';
    return { text: `Inviertes **${es(Pv)} €** al **${es(rate)} %** anual con capitalización **${per}** durante **${t} años**.`,
      parts: [P('Valor final', fv, '€', { abs: 0.01 }), P('Intereses ganados', fv - Pv, '€', { abs: 0.01 })],
      steps: [`FV = PV · (1 + r/(100k))^(k·n), con k = ${k}`, `FV = ${es(Pv)} · (1 + ${es(rate)}/${100 * k})^${k * t} = **${es(fv)} €**`, `Intereses = ${es(fv)} − ${es(Pv)} = **${es(fv - Pv)} €**`],
      casio: ['[[MENU]] Financial → [[F2]] (CMPD)', `n = ${k * t}, I% = ${es(rate)}, PV = −${Pv}, PMT = 0, P/Y = ${k}, C/Y = ${k}`, 'Calcula FV con [[F5]]'],
      watch: 'PV va en negativo (es dinero que sale) y n es el número total de periodos.' };
  } },
  'mat.err': { s: 'mates', n: 'Error porcentual', make(r) {
    const ve = r.int(80, 400), va = ve + (r.chance(0.5) ? 1 : -1) * r.int(2, 25), e = Math.abs(va - ve) / ve * 100;
    return { text: `La longitud real de una pista es **${ve} m**. Midiéndola a pasos, la estimas en **${va} m**.`,
      parts: [P('Error porcentual', e, '%')],
      steps: ['ε = |v_A − v_E| ÷ |v_E| × 100', `ε = |${va} − ${ve}| ÷ ${ve} × 100 = **${es3(e)} %**`],
      watch: 'Se divide entre el valor exacto, no entre la estimación.' };
  } },
  'mat.prob': { s: 'mates', n: 'Probabilidad con tabla', make(r) {
    const a = r.int(8, 40), b = r.int(5, 30), c = r.int(5, 30), d = r.int(5, 30), N = a + b + c + d;
    return { text: 'En una encuesta se pregunta a alumnos de un instituto si hacen deporte y si aprobaron todo en junio.',
      table: { head: ['', 'Aprobó todo', 'No aprobó todo'], rows: [['Hace deporte', a, b], ['No hace deporte', c, d]] },
      parts: [P('P(aprobó todo)', (a + c) / N), P('P(aprobó todo | hace deporte)', a / (a + b)), P('P(hace deporte o aprobó todo)', (a + b + c) / N)],
      steps: [`Total: ${N} alumnos.`, `P(A) = ${a + c}/${N} = **${es3((a + c) / N)}**`, `P(A | D) = ${a}/${a + b} = **${es3(a / (a + b))}**: solo cuentan los que hacen deporte.`, `P(D ∪ A) = (${a} + ${b} + ${c})/${N} = **${es3((a + b + c) / N)}**`],
      watch: 'En la condicionada, el denominador es el grupo que ya conoces.' };
  } },
  'mat.normal': { s: 'mates', n: 'Distribución normal', make(r) {
    const mu = r.int(60, 200), sg = r.int(5, 25), k1 = Math.round(mu + sg * r.int(-20, 20) / 10), k2 = Math.round(mu + sg * r.int(1, 20) / 10);
    const p1 = phi((k1 - mu) / sg), p2 = 1 - phi((k2 - mu) / sg);
    return { text: `El peso de las manzanas de una finca sigue una distribución normal de media **${mu} g** y desviación típica **${sg} g**.`,
      parts: [P(`P(X < ${k1})`, p1), P(`P(X > ${k2})`, p2)],
      steps: [`X ~ N(${mu}, ${sg}²)`, `P(X < ${k1}) = **${es3(p1)}**`, `P(X > ${k2}) = 1 − P(X < ${k2}) = **${es3(p2)}**`],
      casio: ['[[MENU]] Statistics → [[F5]] (DIST) → [[F1]] (NORM) → [[F2]] (Ncd)', `P(X < ${k1}): Lower = −1E99, Upper = ${k1}, σ = ${sg}, μ = ${mu}`, `P(X > ${k2}): Lower = ${k2}, Upper = 1E99`],
      watch: 'En la calculadora σ es la desviación típica, no la varianza.' };
  } },
  'mat.trig': { s: 'mates', n: 'Teorema del coseno y área', make(r) {
    const b = r.int(5, 20), c = r.int(5, 20), A = r.int(30, 140), rad = A * Math.PI / 180;
    const a = Math.sqrt(b * b + c * c - 2 * b * c * Math.cos(rad)), area = b * c * Math.sin(rad) / 2;
    return { text: `En el triángulo ABC, **AC = ${b} cm**, **AB = ${c} cm** y el ángulo **BAC = ${A}°**.`,
      parts: [P('Longitud de BC', a, 'cm'), P('Área del triángulo', area, 'cm²')],
      steps: ['BC² = AC² + AB² − 2·AC·AB·cos A', `BC² = ${b}² + ${c}² − 2·${b}·${c}·cos ${A}° = ${es3(a * a)}`, `BC = **${es3(a)} cm**`, `Área = ½·AC·AB·sen A = ½·${b}·${c}·sen ${A}° = **${es3(area)} cm²**`],
      casio: ['Comprueba los grados: [[SHIFT]] [[MENU]] (SET UP) → Angle: Deg'],
      watch: 'Si sale un número raro, la calculadora está en radianes.' };
  } },
  'mat.vol': { s: 'mates', n: 'Volumen y superficie', make(r) {
    const rr = r.int(3, 15), h = r.int(5, 30), V = Math.PI * rr * rr * h, A = 2 * Math.PI * rr * rr + 2 * Math.PI * rr * h;
    return { text: `Una lata cilíndrica tiene **${rr} cm** de radio y **${h} cm** de altura.`,
      parts: [P('Volumen', V, 'cm³'), P('Superficie total', A, 'cm²'), P('Capacidad', V / 1000, 'L')],
      steps: [`V = π·r²·h = π·${rr}²·${h} = **${es3(V)} cm³**`, `A = 2πr² + 2πrh = 2π·${rr}² + 2π·${rr}·${h} = **${es3(A)} cm²**`, `1 L = 1000 cm³ → ${es3(V)} ÷ 1000 = **${es3(V / 1000)} L**`],
      watch: 'La superficie total lleva las dos tapas: 2πr².' };
  } },
  'mat.chi': { s: 'mates', n: 'Chi cuadrado: frecuencias esperadas', make(r) {
    const T = [0, 1].map(() => [0, 1, 2].map(() => r.int(10, 60)));
    const R = T.map(x => sum(x)), Cc = [0, 1, 2].map(j => T[0][j] + T[1][j]), N = R[0] + R[1], i = r.int(0, 1), j = r.int(0, 2), E = R[i] * Cc[j] / N;
    const rows = ['Chicos', 'Chicas'], cols = ['Fútbol', 'Baloncesto', 'Tenis'];
    return { text: 'Se pregunta a varios alumnos qué deporte prefieren, para estudiar si la preferencia depende del sexo.',
      table: { head: ['', ...cols], rows: rows.map((x, k) => [x, ...T[k]]) },
      parts: [P(`Frecuencia esperada de «${rows[i]} · ${cols[j]}»`, E), P('Grados de libertad', 2, '', { exact: true })],
      steps: [`Total de la fila: ${R[i]}; total de la columna: ${Cc[j]}; total: ${N}.`, `Esperada = fila × columna ÷ total = ${R[i]} × ${Cc[j]} ÷ ${N} = **${es3(E)}**`, 'Grados de libertad = (filas − 1)·(columnas − 1) = 1·2 = **2**'],
      casio: ['[[MENU]] Statistics → TEST → CHI → 2WAY: guarda la tabla en una matriz; las esperadas salen en otra matriz.'] };
  } },
  'mat.lin': { s: 'mates', n: 'Ecuación de una recta', make(r) {
    const m = r.pick([-3, -2, -1.5, -0.5, 0.5, 1, 2, 3, 4]), x1 = r.int(-5, 5), y1 = r.int(-10, 10), dx = r.pick([2, 4, 6]), x2 = x1 + dx, y2 = y1 + m * dx, c = y1 - m * x1;
    return { text: `Una recta pasa por los puntos **A(${es(x1)}, ${es(y1)})** y **B(${es(x2)}, ${es(y2)})**.`,
      parts: [P('Pendiente m', m, '', { abs: 0.001 }), P('Ordenada en el origen c', c, '', { abs: 0.001 })],
      steps: [`m = (y₂ − y₁) ÷ (x₂ − x₁) = (${es(y2)} − ${par(y1)}) ÷ (${es(x2)} − ${par(x1)}) = **${es(m)}**`, `c = y₁ − m·x₁ = ${es(y1)} − ${es(m)}·${par(x1)} = **${es(c)}**`, `Ecuación: y = ${es(m)}x ${c >= 0 ? '+ ' + es(c) : '− ' + es(-c)}`] };
  } },

  'eco.ped': { s: 'economics', n: 'Price elasticity of demand', make(r) {
    const item = r.pick(['cinema tickets', 'bus passes', 'coffees', 'concert tickets', 'phone cases']);
    const P1 = r.int(4, 40), pct = r.pick([10, 20, 25]), up = r.chance(0.6), sg = up ? 1 : -1, P2 = P1 * (1 + sg * pct / 100);
    const target = r.pick([-0.4, -0.5, -0.8, -1.2, -1.5, -2, -2.5]), Q1 = r.int(20, 200) * 10, Q2 = Math.round(Q1 * (1 + target * sg * pct / 100));
    const pq = (Q2 - Q1) / Q1 * 100, pp = (P2 - P1) / P1 * 100, ped = pq / pp, dtr = P2 * Q2 - P1 * Q1;
    return { text: `When the price of ${item} ${up ? 'rises' : 'falls'} from **$${en(P1)}** to **$${en(P2)}**, the quantity demanded ${up ? 'falls' : 'rises'} from **${en(Q1)}** to **${en(Q2)}** a week.`, es: 'Elasticidad precio de la demanda e ingreso total.',
      parts: [P('PED', ped, '', { absOk: true }), P('Change in total revenue', dtr, '$', { abs: 0.01 })],
      steps: [`%ΔQd = (${en(Q2)} − ${en(Q1)}) ÷ ${en(Q1)} × 100 = ${en(pq)}%`, `%ΔP = (${en(P2)} − ${en(P1)}) ÷ ${en(P1)} × 100 = ${en(pp)}%`, `PED = ${en(pq)} ÷ ${en(pp)} = **${en(ped)}**: ${Math.abs(ped) > 1 ? 'elastic (|PED| > 1)' : 'inelastic (|PED| < 1)'}`, `ΔTR = ${en(P2)} × ${en(Q2)} − ${en(P1)} × ${en(Q1)} = **$${en(dtr)}**`],
      watch: 'PED is negative; answers often give its absolute value. Both are accepted here.' };
  } },
  'eco.yed': { s: 'economics', n: 'Income elasticity of demand', make(r) {
    const Y1 = r.int(20, 60) * 1000, pct = r.pick([5, 10, 20]), up = r.chance(0.6), sg = up ? 1 : -1, Y2 = Y1 * (1 + sg * pct / 100);
    const target = r.pick([-0.8, -0.4, 0.4, 0.7, 1.5, 2.5]), Q1 = r.int(50, 300) * 10, Q2 = Math.round(Q1 * (1 + target * sg * pct / 100));
    const pq = (Q2 - Q1) / Q1 * 100, py = (Y2 - Y1) / Y1 * 100, yed = pq / py, kind = yed < 0 ? 0 : yed < 1 ? 1 : 2;
    return { text: `When average income ${up ? 'rises' : 'falls'} from **$${en(Y1)}** to **$${en(Y2)}** a year, the quantity demanded of a good changes from **${en(Q1)}** to **${en(Q2)}** units.`, es: 'Elasticidad renta y tipo de bien.',
      parts: [P('YED', yed), { ask: 'Type of good', type: 'choice', options: ['Inferior good', 'Normal good, income inelastic (necessity)', 'Normal good, income elastic (luxury)'], correct: kind }],
      steps: [`%ΔQ = ${en(pq)}%`, `%ΔY = ${en(py)}%`, `YED = ${en(pq)} ÷ ${en(py)} = **${en(yed)}**`, ['Negative YED: an inferior good.', 'Between 0 and 1: a normal good, a necessity.', 'Above 1: a normal good, a luxury.'][kind]] };
  } },
  'eco.macro': { s: 'economics', n: 'Inflation, real GDP and unemployment', make(r) {
    const c1 = r.int(1000, 1300) / 10, inf = r.int(10, 90) / 10, c2 = Math.round(c1 * (1 + inf / 100) * 10) / 10;
    const ngdp = r.int(200, 900), defl = r.int(102, 125), L = r.int(18, 48), U = Math.round(L * r.int(30, 150) / 100) / 10;
    const ir = (c2 - c1) / c1 * 100, real = ngdp / defl * 100, ur = U / L * 100;
    return { text: `The CPI was **${en(c1, 1)}** last year and is **${en(c2, 1)}** this year. Nominal GDP is **$${ngdp} billion** and the GDP deflator is **${defl}**. The labour force is **${L} million** people, of whom **${en(U, 1)} million** are unemployed.`, es: 'Inflación, PIB real y tasa de paro.',
      parts: [P('Inflation rate', ir, '%'), P('Real GDP', real, '$ billion'), P('Unemployment rate', ur, '%')],
      steps: [`Inflation = (${en(c2, 1)} − ${en(c1, 1)}) ÷ ${en(c1, 1)} × 100 = **${en3(ir)}%**`, `Real GDP = ${ngdp} ÷ ${defl} × 100 = **$${en3(real)} billion**`, `Unemployment rate = ${en(U, 1)} ÷ ${L} × 100 = **${en3(ur)}%**`] };
  } },
};

// ---------- Temas: con qué se practica cada uno ----------
export const TOPICS = {
  business: [
    { id: 'bus.be', n: 'Break-even y contribución', g: ['bus.be', 'bus.profit'], c: 1 },
    { id: 'bus.ratios', n: 'Ratios de rentabilidad y liquidez', g: ['bus.gpm', 'bus.liq', 'bus.roce'], c: 1 },
    { id: 'bus.inv', n: 'Inversión: payback, ARR y VAN', g: ['bus.payback', 'bus.arr', 'bus.npv'], c: 1 },
    { id: 'bus.depr', n: 'Amortización', g: ['bus.depr'], c: 1 },
    { id: 'bus.eff', n: 'Endeudamiento y eficiencia', g: ['bus.eff'], c: 1 },
    { id: 'bus.mkt', n: 'Marketing', c: 1 },
    { id: 'bus.hr', n: 'Recursos humanos', c: 1 },
    { id: 'bus.ops', n: 'Operaciones', c: 1 },
    { id: 'bus.p3', n: 'Paper 3: empresa social', c: 1, guide: 'bus.p3', task: 'Paper 3: plan de la pregunta de 17 puntos' },
  ],
  economics: [
    { id: 'eco.elast', n: 'Elasticidades', g: ['eco.ped', 'eco.yed'], c: 1 },
    { id: 'eco.macro', n: 'Inflación, PIB y paro', g: ['eco.macro'], c: 1 },
    { id: 'eco.mf', n: 'Fallos de mercado', c: 1, guide: 'eco.essay', task: 'Fallos de mercado: plan de una pregunta de 15 puntos' },
    { id: 'eco.trade', n: 'Comercio internacional', c: 1, guide: 'eco.essay', task: 'Comercio: plan de una pregunta de 15 puntos' },
    { id: 'eco.dg', n: 'Diagramas de memoria', c: 1, guide: 'eco.dg', task: 'Dibuja 3 diagramas de memoria y compáralos' },
    { id: 'eco.essay', n: 'Preguntas de 10 y 15 puntos', guide: 'eco.essay', task: 'Escribe una respuesta de 10 puntos con reloj' },
  ],
  lengua: [
    { id: 'len.p1', n: 'Comentario de texto no literario', c: 1, guide: 'len.p1', task: 'Comenta un texto no literario (anuncio, artículo, infografía…)' },
    { id: 'len.ling', n: 'Lingüística y gramática', c: 1 },
    { id: 'len.tipos', n: 'Tipos de texto', c: 1 },
    { id: 'len.p2', n: 'Paper 2: ensayo comparativo', guide: 'len.p2', task: 'Plan de un ensayo comparativo de Paper 2' },
  ],
  mates: [
    { id: 'mat.suc', n: 'Sucesiones', g: ['mat.sa'] },
    { id: 'mat.fin', n: 'Interés compuesto', g: ['mat.ic'] },
    { id: 'mat.err', n: 'Aproximación y error', g: ['mat.err'] },
    { id: 'mat.prob', n: 'Probabilidad', g: ['mat.prob'] },
    { id: 'mat.norm', n: 'Distribución normal', g: ['mat.normal'] },
    { id: 'mat.trig', n: 'Trigonometría', g: ['mat.trig'] },
    { id: 'mat.geo', n: 'Volúmenes y áreas', g: ['mat.vol'] },
    { id: 'mat.chi', n: 'Chi cuadrado', g: ['mat.chi'] },
    { id: 'mat.rect', n: 'Rectas', g: ['mat.lin'] },
  ],
  ingles: [
    { id: 'ing.oral', n: 'Oral individual', c: 1, guide: 'ing.oral', task: 'Ensaya el oral: 20 min de preparación y 4 de presentación' },
    { id: 'ing.writing', n: 'Paper 1: writing', guide: 'ing.writing', task: 'Writing: plan y primer párrafo con reloj' },
    { id: 'ing.err', n: 'Errores típicos', c: 1 },
    { id: 'ing.det', n: 'Duolingo English Test', guide: 'ing.det', task: 'Duolingo: un test de práctica gratis' },
  ],
  ess: [
    { id: 'ess.1', n: 'Fundamentos: sistemas y sostenibilidad', c: 1, guide: 'ess.doc' },
    { id: 'ess.2', n: 'Ecología', c: 1, guide: 'ess.doc' },
    { id: 'ess.3', n: 'Biodiversidad y conservación', c: 1, guide: 'ess.doc' },
    { id: 'ess.6', n: 'Atmósfera y cambio climático', c: 1, guide: 'ess.doc' },
    { id: 'ess.8', n: 'Poblaciones humanas y huella', c: 1, guide: 'ess.doc' },
  ],
};
for (const X of EXTRA) {
  for (const [s, list] of Object.entries(X.TOPICS || {})) (TOPICS[s] = TOPICS[s] || []).push(...list);
  Object.assign(GENS, X.GENS || {});
}
TOPICS.ess.sort((x, y) => x.id.localeCompare(y.id)); // temas 1–8 en orden
export const topicById = id => { for (const list of Object.values(TOPICS)) for (const t of list) if (t.id === id) return t; return null; };
export const subjectOfTopic = id => Object.keys(TOPICS).find(k => TOPICS[k].some(t => t.id === id)) || null;

// ---------- Guías paso a paso ----------
export const GUIDES = {
  paso: { n: 'Paso de entrega', steps: ['Abre el documento y relee lo que te falta.', 'Haz solo este paso. Si te atascas, apunta la duda en Notas.', 'Guarda y, si toca, súbelo a la plataforma del cole.'] },
  sim: { n: 'Simulacro con reloj', steps: ['Coge un examen de años anteriores (te lo da el profe o está en la plataforma del cole).', 'Pon el reloj con el tiempo real del examen o de la parte que hagas.', 'Hazlo sin apuntes ni móvil.', 'Corrígelo con el esquema de corrección.', 'Apunta cada fallo en el cuaderno de errores (en Asignaturas).'] },
  'ee.recortar': { n: 'Recortar la monografía a 4.000 palabras', info: 'El examinador no lee nada después de la palabra 4.000 y la nota baja en todos los criterios.',
    steps: ['Cuenta solo lo que cuenta: introducción, cuerpo, conclusión, citas y notas al pie que no sean referencias.', 'No cuentan: índice, títulos, tablas, gráficos, ecuaciones, cálculos ni bibliografía.', 'Marca los párrafos que describen en vez de analizar: son los primeros en irse.', 'Quita repeticiones y frases de relleno; une ideas parecidas.', 'Comprueba que cada sección responde a la pregunta de investigación.', 'Vuelve a contar y apunta el número final en Notas.'] },
  'ee.rpf': { n: 'Reflexión final de la monografía', info: 'Máximo 500 palabras. Solo esta reflexión puntúa el criterio E (4 puntos).',
    steps: ['Relee tus notas de las dos primeras sesiones de reflexión.', 'Explica cómo cambió tu idea, qué decidiste y por qué.', 'Habla de lo que aprendiste del proceso, no solo del resultado.', 'Cuenta las palabras: 500 como máximo.'] },
  'tok.ensayo': { n: 'Ensayo de TOK', info: '1.600 palabras como máximo: el examinador deja de leer ahí.',
    steps: ['Copia el título tal cual, sin cambiar una palabra.', 'Define los términos clave del título.', 'Dos áreas de conocimiento, cada una con afirmación y contraafirmación.', 'Un ejemplo concreto y propio en cada párrafo.', 'Conclusión que responde al título y reconoce sus límites.', 'Cuenta las palabras: 1.600 como máximo.'] },
  'tok.expo': { n: 'Exposición de TOK', info: '3 objetos, una sola pregunta de la lista oficial y 950 palabras como máximo.',
    steps: ['Elige una sola pregunta de la lista oficial de 35.', 'Busca 3 objetos concretos, con un contexto real (mejor si son tuyos).', 'Para cada objeto: qué es, por qué está ahí y cómo se relaciona con la pregunta.', 'Justifica cada vínculo con referencias.', 'Cuenta las palabras: 950 como máximo.'] },
  'cas.proyecto': { n: 'Proyecto CAS', info: 'En grupo y de al menos un mes. Puede ser de creatividad, actividad o servicio: confírmalo con el coordinador.',
    steps: ['Busca al menos un compañero: tiene que ser en grupo.', 'Elige algo que dure un mes o más, contando desde que empiezas a planificarlo.', 'Confírmalo con el coordinador de CAS antes de empezar.', 'Planifica: investigar, preparar, actuar, reflexionar y mostrar.', 'Guarda pruebas cada día (fotos con permiso, mensajes, hojas) y apunta la fecha.', 'Escribe una reflexión por cada resultado de aprendizaje que toques: qué hiciste, qué te costó y qué cambió.'] },
  'usf.app': { n: 'Solicitud a USF', info: 'Early Decision II: hasta el 15 de enero. Es vinculante.',
    steps: ['Abre Common App y revisa la sección de hoy.', 'Escribe o corrige sin prisa; guarda al terminar.', 'Apunta en Notas lo que te falta o lo que tienes que pedir a alguien.'] },
  'usf.ensayo': { n: 'Ensayo personal', info: 'Un solo ensayo de 650 palabras como máximo. No es un currículum: cuenta algo tuyo que no se vea en las notas.',
    steps: ['Apunta tres momentos concretos que te cambiaron en algo. Elige el que solo podrías contar tú.', 'Empieza dentro de la escena, sin introducción.', 'Dedica un tercio a lo que pasó y dos tercios a lo que pensaste, hiciste y aprendiste.', 'Acaba en el presente: cómo se nota hoy en lo que haces.', 'Léelo en voz alta y quita todo lo que podría haber escrito otra persona.', 'Cuenta las palabras: 650 como máximo. Pide que lo lea alguien con buen inglés.'] },
  'len.p1': { n: 'Comentario guiado (Paper 1)', info: 'En el examen: 2 textos no literarios de tipos distintos en 2 h 15 (unos 65 min por texto).',
    steps: ['Lee la pregunta guía y subraya qué te pide.', 'Identifica tipo de texto, emisor, receptor, propósito y contexto.', 'Escribe tu tesis en una frase: qué hace el texto y cómo lo hace.', 'Localiza 3 o 4 rasgos (estructura, imagen, léxico, modalidad…) con una cita breve de cada uno.', 'Explica el efecto de cada rasgo en el lector: no basta con nombrarlo.', 'Ordena el análisis de lo global a lo concreto o por ideas.', 'Escribe: introducción con tesis, 3 párrafos de análisis y una conclusión que responda a la pregunta.', 'Revisa: ¿cada párrafo vuelve a la tesis? ¿Usas terminología?'] },
  'len.p2': { n: 'Ensayo comparativo (Paper 2)', info: 'Desde 2026 vale 25 puntos y el criterio B premia la comparación.',
    steps: ['Lee la pregunta y elige las dos obras que mejor la responden.', 'Tesis comparativa en una frase.', 'Tres puntos de comparación, cada uno con las dos obras.', 'Ejemplos concretos de cada obra: citas cortas o momentos clave.', 'Conclusión: qué revela la comparación.'] },
  'eco.essay': { n: 'Respuesta de 10 o 15 puntos', info: 'Paper 1: parte (a) de 10 puntos y parte (b) de 15, que pide un ejemplo real.',
    steps: ['Define los términos clave de la pregunta.', 'Dibuja el diagrama adecuado, con ejes y curvas rotulados.', 'Explica el diagrama paso a paso, con la cadena de causas.', '(15 puntos) Un ejemplo real concreto: país, año y dato.', '(15 puntos) Evalúa: a favor y en contra, partes afectadas, corto y largo plazo.', 'Conclusión justificada que responde a la pregunta.'] },
  'eco.dg': { n: 'Diagramas de memoria', steps: ['Elige 3 diagramas del tema (oferta y demanda, externalidades, arancel…).', 'Dibújalos de memoria: ejes, curvas, equilibrio y desplazamiento.', 'Compáralos con tus apuntes y marca lo que faltaba.', 'Apunta lo que olvidaste en el cuaderno de errores.'] },
  'bus.p3': { n: 'Paper 3 (solo NS)', info: 'Sobre una empresa social: 3 preguntas obligatorias de 2, 6 y 17 puntos en 1 h 15.',
    steps: ['Lee el caso: propósito de la empresa social y sus grupos de interés.', 'Pregunta de 2 puntos: corta y directa.', 'Pregunta de 6 puntos: explica con conceptos del curso y datos del caso.', 'Pregunta de 17 puntos: documento de decisión con dos opciones, datos del caso y una recomendación justificada.', 'Practica con reloj: 1 h 15.'] },
  'ing.oral': { n: 'Oral individual de English B', info: '20 min de preparación y 12–15 de oral, sobre un extracto literario de unas 300 palabras.',
    steps: ['Presentación (3–4 min): contexto del extracto, qué pasa y qué ideas muestra, con 2 o 3 detalles concretos.', 'Preguntas sobre el extracto (4–5 min): desarrolla cada respuesta con un ejemplo.', 'Conversación general (5–6 min) sobre los temas del curso.', 'Ensaya en voz alta con reloj y grábate si puedes.'] },
  'ing.writing': { n: 'Writing (Paper 1)', info: '450–600 palabras en 1 h 30; eliges 1 tarea de 3.',
    steps: ['Elige tarea y tipo de texto (email, artículo, blog, discurso…).', 'Registro y destinatario claros desde la primera línea.', 'Plan: 4 o 5 párrafos con una idea cada uno.', 'Escribe entre 450 y 600 palabras.', 'Revisa conectores, tiempos verbales y los errores típicos.'] },
  'ing.det': { n: 'Duolingo English Test', info: 'USF prefiere 125. La nota total es la media de Speaking, Writing, Reading y Listening.',
    steps: ['Cierra lo demás y quítate los auriculares, como el día del examen.', 'Abre el test de práctica oficial: pestaña «Duolingo», botón «Test oficial». Es gratis e ilimitado.', 'Hazlo entero y sin parar. Dura cerca de una hora.', 'Apunta las cuatro notas en la pestaña «Duolingo». Con ellas, Rumbo elige qué reforzar.', 'Escribe en Notas las dos pruebas que más te han costado.'] },
  'det.dia': { n: 'El día del examen de Duolingo', info: 'Se hace en casa, sin nadie más en la habitación. Dura cerca de una hora.',
    steps: ['Ten a mano un documento oficial sin caducar, mejor el pasaporte.', 'Habitación con luz, puerta cerrada y mesa vacía. Avisa en casa de que nadie entre.', 'Ordenador enchufado, buena conexión, una sola pantalla y la aplicación oficial instalada. Sin VPN ni texto predictivo.', 'Móvil cargado y colocado como segunda cámara, donde te lo pida la aplicación.', 'Sin auriculares, sin apuntes y sin mirar fuera de la pantalla: pueden anular el examen.', 'Calienta 30 minutos antes y para 10 minutos para beber agua.', 'Si una pregunta es muy difícil, es buena señal: contesta algo y sigue. Nunca la dejes en blanco.', 'Al acabar, apunta en Notas qué pruebas te salieron mejor y peor. La nota suele llegar en 2 días.'] },
  'ess.doc': { n: 'Estudiar con el documento del profe', steps: ['Abre el documento del profesor de este tema.', 'Resúmelo en una página: conceptos, ejemplos y datos.', 'Escribe 5 preguntas de examen y respóndelas sin mirar.', 'Repasa las tarjetas del tema.'] },
};

// ---------- Tarjetas: una idea cada una, para responder de memoria ----------
const CARD_DATA = [
  ['bus.be', 'What is contribution per unit?', 'Selling price per unit minus variable cost per unit: what each unit adds towards fixed costs and then profit.', 'Precio menos coste variable unitario.'],
  ['bus.be', 'What is the margin of safety?', 'Actual output minus break-even output: how far sales can fall before the firm makes a loss.', 'Lo que pueden caer las ventas antes de perder dinero.'],
  ['bus.be', 'Give two limitations of break-even analysis.', 'It assumes price and costs stay constant and that every unit produced is sold.', 'Supone precios y costes fijos y que se vende todo.'],
  ['bus.ratios', 'Formula for gross profit margin?', 'GPM = gross profit ÷ sales revenue × 100.', 'Margen bruto.'],
  ['bus.ratios', 'What does the current ratio measure?', 'Liquidity: current assets ÷ current liabilities. Around 1.5–2 is usually comfortable.', 'Liquidez a corto plazo.'],
  ['bus.ratios', 'Why is the acid-test ratio stricter than the current ratio?', 'It leaves out inventories, which may be hard to turn into cash quickly.', 'Quita las existencias.'],
  ['bus.inv', 'What is the payback period?', 'The time an investment takes to earn back its initial cost from net cash flows.', 'Periodo de recuperación.'],
  ['bus.inv', 'What does a positive NPV mean?', 'Discounted net cash flows are bigger than the cost: the project adds value at that discount rate.', 'VAN positivo: merece la pena.'],
  ['bus.inv', 'One weakness of the payback method?', 'It ignores cash flows after payback and, in its simple form, the time value of money.', 'Ignora lo que llega después.'],
  ['bus.depr', 'What is depreciation?', 'The fall in value of a non-current asset, spread as an expense over its useful life.', 'Amortización.'],
  ['bus.eff', 'Gearing ratio formula?', 'Non-current liabilities ÷ capital employed × 100. Above 50% is usually called highly geared.', 'Endeudamiento.'],
  ['bus.mkt', 'What are the 7 Ps of the extended marketing mix?', 'Product, price, promotion, place, people, processes and physical evidence.', 'Marketing mix ampliado.'],
  ['bus.mkt', 'Penetration pricing vs price skimming?', 'Penetration: low price to win market share fast. Skimming: high launch price, lowered later.', 'Precio de penetración y de descremado.'],
  ['bus.hr', "Maslow's five levels?", 'Physiological, safety, social (love and belonging), esteem and self-actualization.', 'Pirámide de Maslow.'],
  ['bus.hr', 'Herzberg: hygiene factors vs motivators?', 'Hygiene factors (pay, conditions) prevent dissatisfaction; motivators (achievement, recognition, responsibility) create satisfaction.', 'Factores higiénicos y motivadores.'],
  ['bus.ops', 'What is lean production?', 'Producing with as little waste as possible (time, materials, stock), e.g. just-in-time and kaizen.', 'Producción ajustada.'],
  ['bus.ops', 'Quality control vs quality assurance?', 'Control inspects output at the end; assurance builds quality into every stage of the process.', 'Control frente a aseguramiento de la calidad.'],
  ['bus.p3', 'What is a social enterprise?', 'An organization with a social or environmental purpose that earns revenue and reinvests surpluses in that purpose.', 'Empresa social.'],
  ['eco.elast', 'Define price elasticity of demand (PED).', 'How much quantity demanded responds to a change in price: %ΔQd ÷ %ΔP.', 'Elasticidad precio de la demanda.'],
  ['eco.elast', 'If demand is price elastic, what happens to total revenue when price falls?', 'It rises: quantity rises proportionally more than price falls.', 'Demanda elástica: bajar el precio sube el ingreso.'],
  ['eco.elast', 'What does a negative YED tell you?', 'The good is inferior: demand falls when income rises.', 'Bien inferior.'],
  ['eco.macro', 'Nominal vs real GDP?', 'Nominal GDP uses current prices; real GDP removes the effect of inflation.', 'PIB nominal y real.'],
  ['eco.macro', 'Name the main types of unemployment.', 'Structural, frictional, seasonal and cyclical (demand-deficient).', 'Tipos de paro.'],
  ['eco.macro', 'What is demand-pull inflation?', 'Inflation caused by aggregate demand growing faster than the economy can produce.', 'Inflación de demanda.'],
  ['eco.mf', 'Define a negative externality of production.', 'A cost imposed on third parties by production: MSC > MPC, so the market overproduces.', 'Externalidad negativa de producción.'],
  ['eco.mf', 'Where is the welfare loss in an externality diagram?', 'The triangle between MSC and MSB, from the market quantity to the socially optimal quantity.', 'Pérdida de bienestar.'],
  ['eco.mf', 'Two government responses to a negative externality?', 'An indirect (Pigouvian) tax, regulation, tradable permits or information campaigns.', 'Respuestas del gobierno.'],
  ['eco.trade', 'What is comparative advantage?', 'Producing a good at a lower opportunity cost than another country.', 'Ventaja comparativa.'],
  ['eco.trade', 'Effects of a tariff?', 'Domestic producers sell more at a higher price; consumers pay more and buy less; the government gets revenue; there is a welfare loss.', 'Efectos de un arancel.'],
  ['eco.dg', 'What must every diagram have?', 'Labelled axes and curves, equilibrium points marked, shifts shown with arrows, and a reference to it in your answer.', 'Lo que tiene que tener un diagrama.'],
  ['len.p1', '¿Qué lleva la introducción de un comentario de Paper 1?', 'Tipo de texto, contexto, propósito, público y una tesis que responda a la pregunta guía.', ''],
  ['len.ling', '¿Qué es la modalidad oracional y para qué sirve en un comentario?', 'La actitud del emisor (enunciativa, interrogativa, exclamativa, exhortativa…). Muestra si el texto informa, cuestiona, emociona o pide actuar.', ''],
  ['len.ling', 'Deixis personal: ejemplo y efecto', 'Pronombres y desinencias de 1.ª y 2.ª persona («tú», «nosotros»): acercan al receptor y lo implican.', ''],
  ['len.ling', '¿Qué es la función apelativa?', 'La que busca influir en el receptor: imperativos, vocativos y preguntas. Típica de la publicidad.', ''],
  ['len.ling', 'Denotación y connotación', 'Denotación: el significado objetivo. Connotación: los valores añadidos (emocionales, culturales) que el texto activa.', ''],
  ['len.ling', 'Tres mecanismos de cohesión léxica', 'Repetición, sinonimia, hiperonimia e hiponimia, y campos semánticos.', ''],
  ['len.tipos', 'Rasgos de un artículo de opinión', 'Tesis clara, argumentos y contraargumentos, primera persona, modalidad valorativa y un cierre que refuerza la tesis.', ''],
  ['len.tipos', 'Rasgos de un anuncio publicitario', 'Eslogan breve, imagen dominante, función apelativa, juego entre texto e imagen y público objetivo definido.', ''],
  ['len.tipos', 'Rasgos de una infografía', 'Datos jerarquizados, iconos y gráficos, titulares breves, recorrido visual guiado y fuente de los datos.', ''],
  ['ing.oral', 'How is the English B HL individual oral organised?', '20 min preparation, then a 3–4 min presentation on a literary extract, 4–5 min of questions on it and 5–6 min of conversation on the course themes.', 'Estructura del oral.'],
  ['ing.err', 'Correct it: "I have 17 years."', 'I am 17 (years old).', 'La edad va con «to be».'],
  ['ing.err', '"Depend of" or "depend on"?', 'Depend on.', ''],
  ['ing.err', 'Correct it: "People is worried."', 'People are worried.', '«People» es plural.'],
  ['ing.err', 'Correct it: "I am agree."', 'I agree.', '«Agree» es un verbo.'],
  ['ing.err', 'Does "actually" mean "actualmente"?', 'No: "actually" = en realidad. "Currently" = actualmente.', 'Falso amigo.'],
  ['ing.err', 'Correct it: "She explained me the problem."', 'She explained the problem to me.', ''],
  ['ing.err', '"Make" or "do" a mistake?', 'Make a mistake (but do homework).', ''],
  ['ing.err', 'Correct it: "I look forward to see you."', 'I look forward to seeing you.', 'Tras «to» de «look forward to», -ing.'],
  ['ess.1', '¿Qué es un sistema abierto?', 'El que intercambia materia y energía con su entorno, como un ecosistema.', ''],
  ['ess.1', 'Retroalimentación negativa y positiva', 'Negativa: contrarresta el cambio y estabiliza. Positiva: amplifica el cambio y aleja del equilibrio.', ''],
  ['ess.1', '¿Qué es un punto de inflexión (tipping point)?', 'Un umbral a partir del cual un cambio pequeño produce un cambio grande y a menudo irreversible.', ''],
  ['ess.1', '¿Qué es la sostenibilidad?', 'Usar los recursos a un ritmo que permita que se regeneren, sin comprometer a las generaciones futuras.', ''],
  ['ess.2', '¿Qué es la productividad primaria neta?', 'La productividad bruta menos lo que se pierde en la respiración: la energía disponible para el siguiente nivel.', ''],
  ['ess.2', '¿Por qué las cadenas tróficas son cortas?', 'En cada nivel se pierde la mayor parte de la energía (respiración, calor, partes no comidas): solo pasa en torno al 10 %.', ''],
  ['ess.2', '¿Qué es la capacidad de carga?', 'El número máximo de individuos de una especie que un hábitat puede sostener de forma indefinida.', ''],
  ['ess.3', 'Causas de pérdida de biodiversidad', 'Pérdida y fragmentación del hábitat, especies invasoras, sobreexplotación, contaminación y cambio climático.', ''],
  ['ess.3', 'Conservación in situ y ex situ', 'In situ: en su hábitat (reservas, parques). Ex situ: fuera de él (zoos, bancos de semillas).', ''],
  ['ess.6', '¿Qué es el efecto invernadero?', 'Los gases de efecto invernadero absorben y reemiten radiación infrarroja y calientan la superficie. Es natural; más gases lo intensifican.', ''],
  ['ess.6', 'Mitigación y adaptación', 'Mitigar: reducir emisiones o capturar carbono. Adaptarse: ajustarse a los efectos (diques, cultivos resistentes).', ''],
  ['ess.8', '¿Qué es la huella ecológica?', 'La superficie de tierra y agua que necesita una población para producir lo que consume y absorber sus residuos.', ''],
  ['ess.8', 'Tasa de crecimiento natural', '(Tasa de natalidad − tasa de mortalidad) ÷ 10, en %, con las tasas por mil habitantes.', ''],
  ['tok.r', 'Ensayo de TOK: límite y título', '1.600 palabras como máximo (no se lee más). El título se copia tal cual de los 6 oficiales.', ''],
  ['tok.r', 'Exposición de TOK', '3 objetos, una sola pregunta de la lista oficial y 950 palabras como máximo.', ''],
  ['tok.r', '¿Qué pasa con una E en TOK o en la monografía?', 'No hay diploma.', ''],
  ['ee.r', 'Monografía: límite de palabras', '4.000. Lo que pasa de ahí no se lee y la nota baja en todos los criterios.', ''],
  ['ee.r', '¿Qué cuenta en las 4.000 palabras?', 'Introducción, cuerpo, conclusión, citas y notas al pie que no sean referencias. No cuentan índice, tablas, gráficos, ecuaciones ni bibliografía.', ''],
  ['ee.r', 'Reflexión final de la monografía', '500 palabras como máximo. Solo ella puntúa el criterio E (4 puntos).', ''],
  ['cas.r', 'Proyecto CAS', 'En grupo, de al menos un mes; puede ser de creatividad, actividad o servicio.', ''],
  ['cas.r', '¿Qué hace falta para cumplir CAS?', 'Los 7 resultados de aprendizaje con pruebas, el proyecto y 3 entrevistas formales.', ''],
];
const PREFIX = { bus: 'business', eco: 'economics', len: 'lengua', mat: 'mates', ing: 'ingles', ess: 'ess', tok: 'tok', ee: 'ee', cas: 'cas' };
for (const X of EXTRA) { Object.assign(GUIDES, X.GUIDES || {}); CARD_DATA.push(...(X.CARDS || [])); }
for (const X of EXTRA) for (const [id, add] of Object.entries(X.EXTEND || {})) { // ampliar temas que ya existen
  const t = topicById(id); if (!t) continue;
  if (add.g) t.g = [...(t.g || []), ...add.g];
  for (const k of ['c', 'guide', 'task', 'tool']) if (add[k] != null && t[k] == null) t[k] = add[k];
}
export const DICT = EXTRA.flatMap(X => X.DICT || []); // dictados de inglés (voz del ordenador)
export const TEXTS = EXTRA.flatMap(X => X.TEXTS || []); // textos para comentar (Lengua)
export const CARDS = CARD_DATA.map(([t, q, a, help]) => ({ id: `${t}.${hash(q)}`, t, s: PREFIX[t.split('.')[0]], q, a, es: help }));

// ---------- Elegir qué toca de cada asignatura ----------
const dayNum = date => Math.round(Date.UTC(+date.slice(0, 4), +date.slice(5, 7) - 1, +date.slice(8, 10)) / 864e5);
function rankTopics(list, date, ts) {
  const d = dayNum(date);
  return list.map((t, i) => { const st = ts[t.id]; const due = !st || st.due <= date; return { t, k: (due ? 0 : 10) + (st ? st.lvl : 0.5) + ((i + d) % list.length) / 100 }; })
    .sort((a, b) => a.k - b.k).map(x => x.t);
}
export function pickMission(s, date, size, ts = {}, skip = null) {
  const sk = [].concat(skip || []);
  const list = (TOPICS[s] || []).filter(t => !sk.includes(t.id));
  if (!list.length) return { n: `${(SUBJ[s] || SUBJ.otro).n}: estudio`, tool: 'guide', g: 'paso' };
  const t = rankTopics(list, date, ts)[0], st = ts[t.id];
  const modes = [t.g && 'gen', t.c && 'cards', t.tool, t.guide && !t.tool && 'guide'].filter(Boolean);
  const mode = modes[((st && st.n) || 0) % modes.length]; // alterna práctica y teoría según las veces que lo has hecho
  const why = !st ? 'Tema que aún no has trabajado aquí.' : st.lvl === 0 ? 'Tema en rojo: toca reforzarlo.' : st.due <= date ? 'Le toca repaso.' : '';
  if (mode === 'gen') return { n: `${t.n}: ${Math.max(3, Math.round(size / 8))} problemas`, t: t.id, tool: 'gen', why };
  if (mode === 'cards') return { n: `${t.n}: teoría y tarjetas`, t: t.id, tool: 'cards', why };
  if (mode === t.tool) return { n: t.task || t.n, t: t.id, tool: t.tool, g: t.guide, why };
  return { n: t.task || `${t.n}: ${GUIDES[t.guide].n.toLowerCase()}`, t: t.id, tool: 'guide', g: t.guide, why };
}
export function pickMates(date, ts = {}) {
  const t = rankTopics(TOPICS.mates.filter(x => x.g && x.g.length), date, ts)[0]; // solo temas con ejercicios
  return { n: `Ejercicio del día: ${t.n.toLowerCase()}`, t: t.id, tool: 'gen' };
}
const SIM_ORDER = ['business', 'economics', 'lengua', 'mates', 'ess', 'ingles'];
const SIM_N = { business: 'Business, una pregunta de Paper 2', economics: 'Economics, Paper 1 (10 + 15 puntos)', lengua: 'Lengua, Paper 1 con un texto', mates: 'Mates, medio Paper 1', ess: 'ESS, Paper 2 sección A', ingles: 'English B, Paper 1 (writing)' };
export function simFor(date) { const s = SIM_ORDER[Math.floor(dayNum(date) / 7) % SIM_ORDER.length]; return { s, n: `Simulacro: ${SIM_N[s]}` }; }

// ---------- Datos oficiales (con fuente y fecha de comprobación) ----------
export const EXAMS = {
  business: { parts: [['Paper 1 (caso con texto previo)', '1 h 30', '25 %'], ['Paper 2 (cálculos y análisis)', '1 h 45', '30 %'], ['Paper 3 (empresa social)', '1 h 15', '25 %'], ['Interna (1.800 palabras)', '', '20 %']], cut: [63, 74] },
  economics: { parts: [['Paper 1 (10 + 15 puntos)', '1 h 15', '30 %'], ['Paper 2 (datos)', '1 h 45', '40 %'], ['Portfolio (3 × 800 palabras)', '', '30 %']], cut: [64, 76] },
  lengua: { parts: [['Paper 1 (2 textos)', '2 h 15', '35 %'], ['Paper 2 (comparativo)', '1 h 45', '25 %'], ['Ensayo NS', '', '20 %'], ['Oral individual', '15 min', '20 %']], cut: [67, 80] },
  ingles: { parts: [['Paper 1 (writing)', '1 h 30', '25 %'], ['Paper 2 (lectura y escucha)', '2 h', '50 %'], ['Oral individual', '12–15 min', '25 %']], cut: [71, 88] },
  mates: { parts: [['Paper 1', '1 h 30', '40 %'], ['Paper 2', '1 h 30', '40 %'], ['Exploración', '', '20 %']], cut: [56, 69] },
  ess: { parts: [['Paper 1 (caso con datos)', '1 h', '25 %'], ['Paper 2', '2 h', '50 %'], ['Interna (3.000 palabras)', '', '25 %']], cut: [56, 66] },
};
export const SOURCE = 'Guías oficiales del IB y notas de corte de mayo de 2025 y 2026 (media, zona 2). Comprobado el 13 dic 2026. Las notas de corte cambian cada año: tómalas como orientación.';
export const CORE = [
  ['Diploma', '24 puntos como mínimo. No hay diploma con una E en TOK o en la monografía, un 1, tres 2, cuatro notas de 3 o menos, menos de 12 puntos en NS o 9 en NM, o CAS sin cumplir.'],
  ['Monografía', '4.000 palabras como máximo: lo que pasa de ahí no se lee y la nota baja en todos los criterios. Se puntúa sobre 30; la reflexión final (500 palabras) es el criterio E.'],
  ['Ensayo de TOK', '1.600 palabras como máximo y 10 puntos: dos tercios de la nota de TOK. El título se copia tal cual de los 6 oficiales.'],
  ['Exposición de TOK', '3 objetos y una sola pregunta de la lista oficial, 950 palabras como máximo: un tercio de la nota de TOK.'],
  ['TOK y monografía', 'Juntas dan de 0 a 3 puntos extra según las dos letras (A y A, 3; C y D, 0).'],
  ['CAS', 'Al menos 18 meses, los 7 resultados de aprendizaje con pruebas, 3 entrevistas formales y un proyecto en grupo de un mes como mínimo.'],
  ['Plazos del IB', 'Monografía y ensayo de TOK, antes del 15 de marzo; exposición e internas, antes del 20 de abril. El colegio pone sus fechas antes.'],
];
export const USF = {
  limite: '2027-01-15', checked: '17 dic 2026', source: 'páginas oficiales de admisión, costes y becas de USF.',
  facts: [
    ['Early Decision II', 'Solicitud hasta el 15 de enero; documentos hasta el 29 de enero; respuesta a mediados de febrero.'],
    ['Si te admiten', 'Es vinculante: confirmas y pagas el depósito (750 $, no reembolsable) antes del 1 de marzo y retiras las demás solicitudes.'],
    ['Acuerdo ED', 'Lo firman el alumno, el padre o la madre y el orientador.'],
    ['Cómo se envía', 'Por Common App, USF Direct o Coalition: valen lo mismo. Ensayo personal de 650 palabras como máximo, sin ensayos extra salvo en Enfermería. El SAT es opcional.'],
    ['Notas del cole', 'De todos los centros donde has estudiado. Si no están en inglés, con traducción certificada. Para empezar vale un PDF no oficial.'],
    ['Inglés', 'Duolingo: 125 preferido y 100 como mínimo. Entre 100 y 120 se entra con el programa Academic English. La nota de English B no sirve para librarse.'],
    ['Visado', 'Certificado económico: hay que demostrar 94.692 $ con un extracto del banco de hace menos de 12 meses.'],
    ['Becas', 'Automáticas para internacionales, de 20.000 a 36.000 $ al año según la media; solo cubren matrícula.'],
    ['Coste 2026-27', 'Unos 93.800 $ al año con seguro médico.'],
    ['Llegada', 'Orientación del 18 al 23 de agosto de 2027; clases desde el 24 de agosto.'],
    ['Derecho 3+3', 'Grado en 3 años y Derecho en otros 3: media de 3,5 y LSAT en la mediana. Hay que apuntarse antes de acabar el primer semestre.'],
  ],
  provisional: ['tasa del visado F-1', 'plazo de alojamiento de 2027 (en 2026 fue el 8 de mayo)'],
};

// ---------- Corregir respuestas: acepta coma o punto, miles, fracciones y unidades ----------
export function readNumber(raw) {
  const s = String(raw == null ? '' : raw).trim().replace(/[\s  €$£%]/g, '').replace(/[−–]/g, '-').replace(/:1$/, '').replace(/[a-zA-Z²³:]+$/, '').replace(/^:/, '');
  if (!s) return [];
  if (s.includes('/')) { const [a, b] = s.split('/'); const out = []; for (const x of readNumber(a)) for (const y of readNumber(b)) if (y) out.push(x / y); return out; }
  const c = [];
  if (s.includes(',') && s.includes('.')) c.push(s.replace(/,/g, ''));
  else if (s.includes(',')) { c.push(s.replace(',', '.')); if (/^-?[1-9]\d{0,2}(,\d{3})+$/.test(s)) c.push(s.replace(/,/g, '')); }
  else c.push(s);
  return c.filter(x => /^-?(\d+\.?\d*|\.\d+)$/.test(x)).map(Number);
}
// Decimales con los que se enseña una respuesta: los suficientes para que se acepte si la copias.
export const ansDec = pt => (pt.exact ? 0 : Math.max(dec3(pt.answer), pt.abs != null ? Math.max(0, Math.ceil(-Math.log10(pt.abs * 2) - 1e-9)) : 0));
export function check(raw, part) {
  const a = part.answer;
  return readNumber(raw).some(v0 => {
    const v = part.absOk ? Math.sign(a) * Math.abs(v0) : v0;
    if (part.exact) return Math.abs(v - a) < 1e-9;
    if (part.abs != null) return Math.abs(v - a) <= part.abs + 1e-9;
    return Math.abs(v - a) <= Math.max(Math.abs(a) * 0.005, 1e-9);
  });
}
