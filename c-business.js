// Rumbo · contenido extra de Business Management NS (guía 2024). En inglés, con ayuda en español.
// Fórmulas de la hoja oficial y de los cálculos que pide el temario. Todos los datos son inventados.
import { en, en3, P, sum } from './util.js';

const months = r => { const M = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'], k = r.int(0, 9); return M.slice(k, k + 3); };
const fa = x => (x >= 0 ? 'favourable' : 'adverse');

export const GENS = {
  'bus.cash': { s: 'business', n: 'Cash flow forecast', make(r) {
    const M = months(r), open = r.int(1, 12) * 1000, rent = r.int(1, 4) * 1000;
    const cs = M.map(() => r.int(6, 20) * 1000), cr = M.map(() => r.int(2, 12) * 1000), raw = M.map(() => r.int(4, 14) * 1000), wag = M.map(() => r.int(4, 10) * 1000);
    const tin = M.map((_, i) => cs[i] + cr[i]), tout = M.map((_, i) => raw[i] + wag[i] + rent), net = M.map((_, i) => tin[i] - tout[i]);
    const op = [open], cl = [];
    M.forEach((_, i) => { cl[i] = op[i] + net[i]; op[i + 1] = cl[i]; });
    return { text: `A small firm has an opening balance of **$${en(open)}** at the start of ${M[0]}. Rent is **$${en(rent)}** a month. Complete the forecast.`, es: 'Previsión de tesorería: flujo neto y saldo final.',
      table: { head: ['$', ...M], rows: [['Cash sales', ...cs.map(x => en(x))], ['Receipts from credit customers', ...cr.map(x => en(x))], ['Raw materials', ...raw.map(x => en(x))], ['Wages', ...wag.map(x => en(x))], ['Rent', ...M.map(() => en(rent))]] },
      parts: [P(`Total cash outflows in ${M[1]}`, tout[1], '$', { exact: true }), P(`Net cash flow in ${M[1]}`, net[1], '$', { exact: true }), P(`Closing balance at the end of ${M[2]}`, cl[2], '$', { exact: true })],
      steps: M.map((m, i) => `${m}: inflows ${en(tin[i])} − outflows ${en(tout[i])} = net **${en(net[i])}**; closing = ${en(op[i])} + (${en(net[i])}) = **$${en(cl[i])}**`).concat(cl.some(x => x < 0) ? ['A negative closing balance means the firm needs an overdraft or must delay payments.'] : []),
      watch: 'The closing balance of one month is the opening balance of the next. Rent goes in every month.' };
  } },
  'bus.pl': { s: 'business', n: 'Statement of profit or loss', make(r) {
    const sales = r.int(40, 250) * 1000, cos = Math.round(sales * r.int(35, 65) / 100000) * 1000, gp = sales - cos;
    const exp = Math.round(gp * r.int(30, 75) / 100000) * 1000, pbit = gp - exp, intr = Math.max(1000, Math.round(pbit * r.int(5, 25) / 100000) * 1000);
    const pbt = pbit - intr, rate = r.pick([15, 20, 25, 30]), tax = pbt * rate / 100, pfp = pbt - tax;
    return { text: `Sales revenue: **$${en(sales)}**. Cost of sales: **$${en(cos)}**. Expenses: **$${en(exp)}**. Interest: **$${en(intr)}**. Tax is **${rate}%** of profit before tax.`, es: 'Cuenta de pérdidas y ganancias.',
      parts: [P('Gross profit', gp, '$', { exact: true }), P('Profit before interest and tax', pbit, '$', { exact: true }), P('Profit for the period', pfp, '$', { abs: 0.5 })],
      steps: [`Gross profit = ${en(sales)} − ${en(cos)} = **$${en(gp)}**`, `PBIT = ${en(gp)} − ${en(exp)} = **$${en(pbit)}**`, `Profit before tax = ${en(pbit)} − ${en(intr)} = $${en(pbt)}`, `Tax = ${rate}% × ${en(pbt)} = $${en(tax)}`, `Profit for the period = ${en(pbt)} − ${en(tax)} = **$${en(pfp)}**`],
      watch: 'Order matters: expenses come off gross profit, then interest, then tax.' };
  } },
  'bus.var': { s: 'business', n: 'Budget variances', make(r) {
    const nz = (a, b) => { let x = 0; while (!x) x = r.int(a, b); return x; };
    const bR = r.int(60, 200) * 1000, aR = bR + nz(-20, 20) * 1000, bM = r.int(15, 50) * 1000, aM = bM + nz(-8, 8) * 1000, bW = r.int(15, 40) * 1000, aW = bW + nz(-6, 6) * 1000;
    const vR = aR - bR, vM = bM - aM, vW = bW - aW, vP = vR + vM + vW;
    if (!vP) return GENS['bus.var'].make(r);
    return { text: 'Compare the budget with the actual figures for last quarter.', es: 'Desviaciones presupuestarias: favorables o desfavorables.',
      table: { head: ['$', 'Budget', 'Actual'], rows: [['Sales revenue', en(bR), en(aR)], ['Raw materials', en(bM), en(aM)], ['Wages', en(bW), en(aW)]] },
      parts: [P('Sales revenue variance (amount)', vR, '$', { exact: true, absOk: true }), { ask: 'The raw materials variance is…', type: 'choice', options: ['Favourable', 'Adverse'], correct: vM > 0 ? 0 : 1 },
        P('Profit variance (amount)', vP, '$', { exact: true, absOk: true }), { ask: 'The profit variance is…', type: 'choice', options: ['Favourable', 'Adverse'], correct: vP > 0 ? 0 : 1 }],
      steps: [`Revenue: actual − budget = ${en(aR)} − ${en(bR)} = ${en(Math.abs(vR))} **${fa(vR)}** (${vR > 0 ? 'more' : 'less'} revenue than planned)`, `Raw materials: ${en(Math.abs(vM))} **${fa(vM)}** (spent ${vM > 0 ? 'less' : 'more'} than planned)`, `Wages: ${en(Math.abs(vW))} **${fa(vW)}**`, `Profit variance = ${en(vR)} + (${en(vM)}) + (${en(vW)}) = **$${en(Math.abs(vP))} ${fa(vP)}**`],
      watch: 'For revenue, more than budget is favourable. For costs, more than budget is adverse.' };
  } },
  'bus.stock': { s: 'business', n: 'Stock turnover (HL)', make(r) {
    const o = r.int(10, 80) * 1000, c = r.int(10, 80) * 1000, avg = (o + c) / 2, cos = Math.round(avg * r.int(30, 150) / 10000) * 1000;
    const t = cos / avg, d = avg / cos * 365;
    return { text: `Opening stock: **€${en(o)}**. Closing stock: **€${en(c)}**. Cost of sales for the year: **€${en(cos)}**.`, es: 'Rotación de existencias en veces y en días (solo NS).',
      parts: [P('Average stock', avg, '€', { exact: true }), P('Stock turnover (number of times)', t, 'times', { abs: 0.01 }), P('Stock turnover (number of days)', d, 'days', { abs: 0.5 })],
      steps: [`Average stock = (${en(o)} + ${en(c)}) ÷ 2 = **€${en(avg)}**`, `Times = ${en(cos)} ÷ ${en(avg)} = **${en(t)} times**`, `Days = ${en(avg)} ÷ ${en(cos)} × 365 = **${en(d, 1)} days**`, 'A higher number of times (fewer days) usually means stock sells faster.'],
      watch: 'Use cost of sales, not sales revenue, and the average of opening and closing stock.' };
  } },
  'bus.cred': { s: 'business', n: 'Creditor days (HL)', make(r) {
    const cos = r.int(20, 150) * 10000, cred = Math.round(cos * r.int(4, 25) / 10000) * 100, cd = cred / cos * 365;
    let dd = r.int(15, 90); if (Math.abs(dd - cd) < 3) dd += 10;
    return { text: `Creditors (trade payables): **€${en(cred)}**. Cost of sales: **€${en(cos)}**. The firm's debtor days ratio is **${dd} days**.`, es: 'Días de pago a proveedores, comparados con los días de cobro.',
      parts: [P('Creditor days', cd, 'days', { abs: 0.5 }), { ask: 'What does the comparison with debtor days show?', type: 'choice', options: ['It collects cash from customers before it pays its suppliers', 'It pays its suppliers before it collects cash from customers'], correct: dd < cd ? 0 : 1 }],
      steps: [`Creditor days = ${en(cred)} ÷ ${en(cos)} × 365 = **${en(cd, 1)} days**`, dd < cd ? `Debtor days (${dd}) < creditor days (${en(cd, 1)}): cash comes in before it goes out. Good for liquidity.` : `Debtor days (${dd}) > creditor days (${en(cd, 1)}): cash goes out before it comes in. Pressure on cash flow.`],
      watch: 'Creditor days use cost of sales; debtor days use sales revenue.' };
  } },
  'bus.cap': { s: 'business', n: 'Capacity utilization and productivity (HL)', make(r) {
    const cap = r.int(20, 90) * 100, act = Math.round(cap * r.int(50, 98) / 1000) * 10, w = r.int(8, 60), h = r.pick([35, 38, 40]);
    const cu = act / cap * 100, lp = act / w;
    return { text: `A factory can produce **${en(cap)}** units a week. Last week it produced **${en(act)}** units with **${w}** workers, each working **${h} hours**.`, es: 'Utilización de la capacidad y productividad del trabajo.',
      parts: [P('Capacity utilization rate', cu, '%'), P('Labour productivity (units per worker per week)', lp, 'units', { abs: 0.05 }), P('Labour productivity (units per hour)', act / (w * h), 'units', { abs: 0.01 })],
      steps: [`Capacity utilization = ${en(act)} ÷ ${en(cap)} × 100 = **${en3(cu)}%**`, `Per worker = ${en(act)} ÷ ${w} = **${en(lp)} units**`, `Per hour = ${en(act)} ÷ (${w} × ${h}) = **${en(act / (w * h))} units**`, cu > 90 ? 'Above 90%: little room for extra orders; machines and staff under pressure.' : cu < 70 ? 'Low utilization: fixed costs are spread over few units, so unit costs are high.' : 'A healthy level, with some spare capacity for extra orders.'],
      watch: 'Capacity utilization uses productive capacity (the maximum), not last year\'s output.' };
  } },
  'bus.defect': { s: 'business', n: 'Defect rate (HL)', make(r) {
    const tot = r.int(20, 120) * 100, d = Math.max(1, Math.round(tot * r.int(5, 60) / 1000)), c = r.int(3, 40), t = r.pick([0.5, 1, 1.5]);
    const dr = d / tot * 100, target = tot * t / 100;
    return { text: `A bakery made **${en(tot)}** loaves last month and **${d}** were defective. Each defective loaf costs **€${c}** to replace.`, es: 'Tasa de defectos y su coste.',
      parts: [P('Defect rate', dr, '%'), P('Cost of the defective units', d * c, '€', { exact: true }), P(`Defective units if the defect rate were ${t}%`, target, 'units', { abs: 0.5 })],
      steps: [`Defect rate = ${d} ÷ ${en(tot)} × 100 = **${en3(dr)}%**`, `Cost = ${d} × ${c} = **€${en(d * c)}**`, `At ${t}%: ${t}% × ${en(tot)} = **${en(target)} units**`],
      watch: 'Divide the defective units by all the units produced, not by the good ones.' };
  } },
  'bus.ctm': { s: 'business', n: 'Make or buy (HL)', make(r) {
    const fc = r.int(4, 40) * 1000, vc = r.int(2, 30), q = r.int(5, 60) * 100;
    let pr = vc + Math.round(fc / q) + r.int(-4, 4); if (pr <= 0) pr = vc + 1;
    const ctm = fc + vc * q, ctb = pr * q; if (ctm === ctb) return GENS['bus.ctm'].make(r);
    return { text: `A firm needs **${en(q)}** components. Making them costs **€${en(fc)}** in fixed costs plus **€${vc}** per unit. A supplier offers them at **€${pr}** each.`, es: 'Fabricar o comprar: coste de hacerlo y de comprarlo.',
      parts: [P('Cost to make (CTM)', ctm, '€', { exact: true }), P('Cost to buy (CTB)', ctb, '€', { exact: true }), { ask: 'On cost alone, the firm should…', type: 'choice', options: ['Make the components', 'Buy them from the supplier'], correct: ctm < ctb ? 0 : 1 }],
      steps: [`CTM = ${en(fc)} + ${vc} × ${en(q)} = **€${en(ctm)}**`, `CTB = ${pr} × ${en(q)} = **€${en(ctb)}**`, `${ctm < ctb ? 'Making' : 'Buying'} is €${en(Math.abs(ctm - ctb))} cheaper.`, 'Also weigh qualitative factors: quality, the supplier\'s reliability, spare capacity and know-how.'],
      watch: 'Fixed costs only count in the cost to make.' };
  } },
  'bus.labt': { s: 'business', n: 'Labour turnover (HL)', make(r) {
    const a = r.int(40, 400), b = a + r.int(-30, 40), avg = (a + b) / 2, l = Math.max(2, Math.round(avg * r.int(4, 35) / 100)), lt = l / avg * 100;
    return { text: `A hotel chain had **${a}** employees at the start of the year and **${b}** at the end. **${l}** employees left during the year.`, es: 'Rotación de personal (solo NS).',
      parts: [P('Average number of employees', avg, '', { abs: 0.01 }), P('Labour turnover', lt, '%')],
      steps: [`Average = (${a} + ${b}) ÷ 2 = **${en(avg)}**`, `Labour turnover = ${l} ÷ ${en(avg)} × 100 = **${en3(lt)}%**`, lt > 20 ? 'High turnover: recruitment and training costs rise and morale may fall.' : 'Fairly low turnover: staff are staying.'],
      watch: 'Divide by the average number of staff, not by the number at the end.' };
  } },
  'bus.ms': { s: 'business', n: 'Market share and market growth', make(r) {
    const m1 = r.int(20, 200) * 100000, m2 = Math.round(m1 * (1 + r.int(-12, 25) / 100) / 100000) * 100000, s = Math.round(m2 * r.int(3, 40) / 100 / 10000) * 10000;
    const ms = s / m2 * 100, g = (m2 - m1) / m1 * 100;
    return { text: `The market for sports drinks was worth **$${en(m1)}** last year and **$${en(m2)}** this year. This year a firm sold **$${en(s)}**.`, es: 'Cuota de mercado y crecimiento del mercado.',
      parts: [P("The firm's market share", ms, '%'), P('Market growth', g, '%', { abs: 0.05 })],
      steps: [`Market share = ${en(s)} ÷ ${en(m2)} × 100 = **${en3(ms)}%**`, `Market growth = (${en(m2)} − ${en(m1)}) ÷ ${en(m1)} × 100 = **${en(g)}%**`],
      watch: 'Market share uses this year\'s market size.' };
  } },
  'bus.ma': { s: 'business', n: 'Moving averages (HL)', make(r) {
    const base = r.int(40, 120), tr = r.int(-2, 5), x = Array.from({ length: 7 }, (_, i) => base + tr * i + r.int(-8, 8)), k = r.int(1, 5);
    const ma = (x[k - 1] + x[k] + x[k + 1]) / 3, v = x[k] - ma;
    const M = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul'];
    return { text: `Monthly sales (in thousands of units) are shown below. Use a **three-month moving average**.`, es: 'Media móvil de tres periodos y variación respecto a la tendencia.',
      table: { head: ['Month', ...M], rows: [['Sales (000s)', ...x]] },
      parts: [P(`Three-month moving average centred on ${M[k]}`, ma, '', { abs: 0.01 }), P(`Variation for ${M[k]} (actual − trend)`, v, '', { abs: 0.01 })],
      steps: [`Moving average = (${x[k - 1]} + ${x[k]} + ${x[k + 1]}) ÷ 3 = **${en(ma)}**`, `Variation = ${x[k]} − ${en(ma)} = **${en(v)}**`, 'Moving averages smooth out short-term ups and downs to show the trend.'],
      watch: 'The average is centred on the middle month of the three.' };
  } },
  'bus.tree': { s: 'business', n: 'Decision tree', make(r) {
    const A = { c: r.int(5, 30) * 10000, p: r.int(3, 8) / 10, w: r.int(10, 40) * 10000, l: r.int(1, 12) * 10000 };
    const B = { c: r.int(2, 20) * 10000, p: r.int(3, 8) / 10, w: r.int(6, 30) * 10000, l: r.int(1, 10) * 10000 };
    for (const o of [A, B]) { o.ev = Math.round(o.p * o.w + (1 - o.p) * o.l); o.net = o.ev - o.c; }
    if (A.net === B.net) return GENS['bus.tree'].make(r);
    const row = (n, o) => [[n, en(o.c), 'Success', o.p, en(o.w)], ['', '', 'Failure', en(1 - o.p, 1), en(o.l)]];
    return { text: 'A firm must choose between **launching a new product (A)** and **renovating its shops (B)**. Costs, probabilities and expected returns ($):', es: 'Árbol de decisión: valor esperado y ganancia neta.',
      table: { head: ['Option', 'Cost', 'Outcome', 'Probability', 'Return'], rows: [...row('A', A), ...row('B', B)] },
      parts: [P('Net gain of option A', A.net, '$', { abs: 1 }), P('Net gain of option B', B.net, '$', { abs: 1 }), { ask: 'Which option should it choose on these figures?', type: 'choice', options: ['A: new product', 'B: renovate shops'], correct: A.net > B.net ? 0 : 1 }],
      steps: [`EV(A) = ${A.p} × ${en(A.w)} + ${en(1 - A.p, 1)} × ${en(A.l)} = ${en(A.ev)}; net = ${en(A.ev)} − ${en(A.c)} = **$${en(A.net)}**`, `EV(B) = ${B.p} × ${en(B.w)} + ${en(1 - B.p, 1)} × ${en(B.l)} = ${en(B.ev)}; net = ${en(B.ev)} − ${en(B.c)} = **$${en(B.net)}**`, `Choose **${A.net > B.net ? 'A' : 'B'}** (higher net gain). Probabilities are estimates, so the decision also needs judgement.`],
      watch: 'Probabilities on each chance node must add up to 1. Subtract the cost after finding the expected value.' };
  } },
  'bus.cpa': { s: 'business', n: 'Critical path (HL)', make(r) {
    let d, paths, L;
    do {
      d = { A: r.int(2, 8), B: r.int(2, 9), C: r.int(1, 7), D: r.int(2, 9), E: r.int(1, 6), F: r.int(1, 5) };
      paths = [['A', 'C', 'E', 'F'], ['A', 'D', 'F'], ['B', 'E', 'F']].map(p => ({ p, len: sum(p.map(x => d[x])) }));
      L = Math.max(...paths.map(x => x.len));
    } while (paths.filter(x => x.len === L).length > 1);
    const est = { A: 0, B: 0 }; est.C = d.A; est.D = d.A; est.E = Math.max(est.C + d.C, d.B); est.F = Math.max(est.D + d.D, est.E + d.E);
    const lft = { F: L }; lft.E = L - d.F; lft.D = L - d.F; lft.C = lft.E - d.E; lft.B = lft.E - d.E; lft.A = Math.min(lft.C - d.C, lft.D - d.D);
    const tf = k => lft[k] - d[k] - est[k], crit = paths.find(x => x.len === L).p.join('–'), nc = ['B', 'C', 'D', 'E'].filter(k => tf(k) > 0), k = nc.length ? r.pick(nc) : 'B';
    return { text: 'A small building project has these activities (durations in days):', es: 'Camino crítico: duración del proyecto y holgura total.',
      table: { head: ['Activity', 'Preceded by', 'Duration'], rows: [['A', '—', d.A], ['B', '—', d.B], ['C', 'A', d.C], ['D', 'A', d.D], ['E', 'B, C', d.E], ['F', 'D, E', d.F]] },
      parts: [P('Minimum project duration', L, 'days', { exact: true }), { ask: 'The critical path is…', type: 'choice', options: ['A–C–E–F', 'A–D–F', 'B–E–F'], correct: ['A–C–E–F', 'A–D–F', 'B–E–F'].indexOf(crit) }, P(`Total float of activity ${k}`, tf(k), 'days', { exact: true })],
      steps: [...paths.map(x => `${x.p.join('–')}: ${x.p.map(y => d[y]).join(' + ')} = ${x.len} days`), `Longest path = critical path: **${crit}**, ${L} days`, `Activity ${k}: EST ${est[k]}, LFT ${lft[k]}. Total float = LFT − duration − EST = ${lft[k]} − ${d[k]} − ${est[k]} = **${tf(k)}**`],
      watch: 'Critical activities have zero float: any delay delays the whole project.' };
  } },
  'bus.depr2': { s: 'business', n: 'Units of production depreciation (HL)', make(r) {
    const cost = r.int(20, 90) * 1000, res = Math.round(cost * r.int(5, 25) / 100000) * 1000, tot = r.int(10, 50) * 10000, y = Math.round(tot * r.int(10, 35) / 100 / 1000) * 1000;
    const pu = (cost - res) / tot, dep = pu * y;
    return { text: `A delivery truck costs **$${en(cost)}**. Its residual value is **$${en(res)}** and it is expected to cover **${en(tot)} km** in its life. This year it covered **${en(y)} km**.`, es: 'Amortización por unidades de producción (solo NS).',
      parts: [P('Depreciation per km', pu, '$', { abs: 0.005 }), P("This year's depreciation", dep, '$', { abs: 1 }), P('Net book value at the end of the year', cost - dep, '$', { abs: 1 })],
      steps: [`Per km = (${en(cost)} − ${en(res)}) ÷ ${en(tot)} = **$${en(pu, 3)}**`, `This year = ${en(pu, 3)} × ${en(y)} = **$${en(dep)}**`, `NBV = ${en(cost)} − ${en(dep)} = **$${en(cost - dep)}**`],
      watch: 'Unlike straight-line, the charge changes each year with how much the asset is used.' };
  } },
};

export const TOPICS = {
  business: [
    { id: 'bus.cash', n: 'Cash flow, cuentas anuales y presupuestos', g: ['bus.cash', 'bus.pl', 'bus.var'], c: 1 },
    { id: 'bus.tool', n: 'Toolkit: árboles de decisión, camino crítico y previsiones', g: ['bus.tree', 'bus.cpa', 'bus.ma'], c: 1 },
    { id: 'bus.u1', n: 'Unidad 1: empresa, objetivos y crecimiento', c: 1 },
    { id: 'bus.fin', n: 'Fuentes de financiación', c: 1 },
  ],
};
export const EXTEND = {
  'bus.eff': { g: ['bus.stock', 'bus.cred'] },
  'bus.ops': { g: ['bus.cap', 'bus.defect', 'bus.ctm'] },
  'bus.hr': { g: ['bus.labt'] },
  'bus.mkt': { g: ['bus.ms'] },
  'bus.depr': { g: ['bus.depr2'] },
};
export const GUIDES = {};

const T = (t, q, a, es) => [t, q, a, es];
export const CARDS = [
  // Unidad 1
  T('bus.u1', 'Mission statement vs vision statement?', 'Vision: where the organization wants to be in the long term. Mission: its purpose today, what it does and for whom.', 'Visión y misión.'),
  T('bus.u1', 'Aims, objectives, strategies and tactics?', 'Aims are broad long-term goals; objectives are specific, measurable targets; strategies are long-term plans to reach them; tactics are short-term actions.', 'Fines, objetivos, estrategias y tácticas.'),
  T('bus.u1', 'What does SMART stand for?', 'Specific, Measurable, Achievable, Realistic (or Relevant) and Time-bound.', 'Objetivos SMART.'),
  T('bus.u1', 'What is STEEPLE analysis?', 'An analysis of the external environment: Social, Technological, Economic, Environmental, Political, Legal and Ethical factors.', 'Análisis del entorno externo.'),
  T('bus.u1', 'The four strategies of the Ansoff matrix?', 'Market penetration (existing products, existing markets), product development, market development and diversification (new products, new markets: the riskiest).', 'Matriz de Ansoff.'),
  T('bus.u1', 'Internal vs external stakeholders?', 'Internal: employees, managers, shareholders. External: customers, suppliers, the government, competitors, the local community, pressure groups.', 'Grupos de interés.'),
  T('bus.u1', 'Give two internal economies of scale.', 'Purchasing (bulk buying), technical (better machinery), financial (cheaper loans), managerial (specialists), marketing.', 'Economías de escala internas.'),
  T('bus.u1', 'What causes diseconomies of scale?', 'Poor communication, lack of control and coordination, and low motivation when the firm becomes too big: average costs rise.', 'Deseconomías de escala.'),
  T('bus.u1', 'Merger vs takeover (acquisition)?', 'Merger: two firms agree to join into one. Takeover: one firm buys a controlling interest in another, sometimes against its will.', 'Fusión y adquisición.'),
  T('bus.u1', 'What is a joint venture?', 'Two or more firms set up a new, separate business together and share its costs, risks and profits.', 'Empresa conjunta.'),
  T('bus.u1', 'Two advantages of franchising for the franchisor?', 'Fast growth with the franchisee\'s money, and royalties; local owners are motivated to run the outlet well.', 'Franquicias.'),
  T('bus.u1', 'Sole trader: key disadvantage?', 'Unlimited liability: the owner\'s personal assets are at risk if the business fails.', 'Empresario individual.'),
  T('bus.u1', 'Privately held vs publicly held company?', 'Private: shares not sold to the public, owners keep control. Public: shares traded on a stock exchange, more capital but risk of takeover and more disclosure.', 'Sociedad limitada y anónima cotizada.'),
  T('bus.u1', 'Two impacts of a multinational company (MNC) on a host country?', 'Positive: jobs, investment, technology and tax revenue. Negative: profits sent abroad, pressure on local firms, possible environmental damage.', 'Multinacionales.'),
  // Finanzas
  T('bus.fin', 'Internal sources of finance?', 'Retained profit (personal funds for sole traders) and the sale of assets.', 'Fuentes internas.'),
  T('bus.fin', 'Share capital vs loan capital?', 'Share capital: selling shares, no repayment but owners give up control and dividends. Loan capital: borrowed money repaid with interest, owners keep control.', 'Acciones o préstamo.'),
  T('bus.fin', 'What is an overdraft for?', 'Short-term finance: the bank lets the account go below zero up to a limit. Flexible but expensive.', 'Descubierto bancario.'),
  T('bus.fin', 'What is trade credit?', 'Suppliers let the firm pay later (e.g. 30–90 days): helps cash flow at no direct cost.', 'Crédito comercial.'),
  T('bus.fin', 'Crowdfunding vs business angels?', 'Crowdfunding: many people each give small amounts online. Business angels: wealthy individuals invest their own money, often with advice, in exchange for a stake.', 'Financiación colectiva y business angels.'),
  T('bus.fin', 'Why might a firm lease instead of buying?', 'No large upfront payment and the asset can be upgraded, but it is more expensive in the long run and the firm never owns it.', 'Leasing.'),
  T('bus.cash', 'Profit vs cash flow?', 'Profit = revenue − costs over a period. Cash flow = money actually coming in and going out. A profitable firm can run out of cash, e.g. if customers pay late.', 'Beneficio no es caja.'),
  T('bus.cash', 'Three ways to fix a cash flow problem?', 'Reduce cash outflows (delay payments, cut costs), increase inflows (chase debtors, offer discounts for early payment) or find extra finance (overdraft).', 'Problemas de tesorería.'),
  T('bus.cash', 'Order of a statement of profit or loss?', 'Sales revenue − cost of sales = gross profit − expenses = PBIT − interest = profit before tax − tax = profit for the period − dividends = retained profit.', 'Estructura de la cuenta de resultados.'),
  T('bus.cash', 'Statement of financial position: what must balance?', 'Total assets − total liabilities (net assets) = equity (share capital + retained earnings).', 'Balance de situación.'),
  T('bus.cash', 'Favourable vs adverse variance?', 'Favourable: better for profit than budgeted (more revenue or lower costs). Adverse: worse (less revenue or higher costs).', 'Desviaciones (solo NS).'),
  T('bus.cash', 'Cost centre vs profit centre?', 'Cost centre: a part of the firm where costs are recorded (e.g. HR). Profit centre: one where both costs and revenues are recorded (e.g. a branch).', 'Centros de coste y de beneficio (NS).'),
  T('bus.eff', 'Formula for stock turnover (times)?', 'Cost of sales ÷ average stock, where average stock = (opening + closing stock) ÷ 2.', 'Rotación de existencias (NS).'),
  T('bus.eff', 'Formula for creditor days?', 'Creditors ÷ cost of sales × 365.', 'Días de pago (NS).'),
  T('bus.ratios', 'Formula for profit margin?', 'Profit before interest and tax ÷ sales revenue × 100.', 'Margen de beneficio.'),
  T('bus.ratios', 'Formula for ROCE and capital employed?', 'ROCE = PBIT ÷ capital employed × 100, where capital employed = non-current liabilities + equity.', 'Rentabilidad del capital empleado.'),
  T('bus.inv', 'Formula for ARR?', '[(Total returns − capital cost) ÷ years of use] ÷ capital cost × 100.', 'Tasa de rendimiento media.'),
  // Marketing
  T('bus.mkt', 'Market orientation vs product orientation?', 'Market orientation: start from what customers want (research). Product orientation: start from what the firm can make well and then sell it.', 'Orientación al mercado o al producto.'),
  T('bus.mkt', 'Segmentation, targeting and positioning?', 'Split the market into groups, choose which group(s) to serve, then build the image you want in their minds (often shown on a position map).', 'Segmentar, elegir público y posicionar.'),
  T('bus.mkt', 'Primary vs secondary market research?', 'Primary: new data collected by the firm (surveys, focus groups, observation). Secondary: data that already exists (reports, government statistics).', 'Investigación primaria y secundaria.'),
  T('bus.mkt', 'Quota vs stratified sampling?', 'Quota: a set number from each group, chosen by the researcher (not random). Stratified: random selection within each group, in proportion to the population.', 'Muestreo por cuotas y estratificado.'),
  T('bus.mkt', 'Stages of the product life cycle?', 'Development, introduction, growth, maturity, decline (extension strategies can delay decline).', 'Ciclo de vida del producto.'),
  T('bus.mkt', 'The four boxes of the BCG matrix?', 'Stars (high growth, high share), cash cows (low growth, high share), question marks (high growth, low share) and dogs (low growth, low share).', 'Matriz BCG.'),
  T('bus.mkt', 'Give two extension strategies.', 'New uses or markets, new packaging or design, price changes, extra promotion, new versions.', 'Estrategias de extensión.'),
  T('bus.mkt', 'What is cost-plus pricing?', 'Adding a percentage mark-up to the unit cost to set the price.', 'Precio con margen sobre coste.'),
  T('bus.mkt', 'What is a loss leader?', 'A product sold below cost to attract customers who then buy other, profitable products.', 'Producto gancho.'),
  T('bus.mkt', 'What is price discrimination?', 'Charging different groups different prices for the same product (e.g. students, peak and off-peak times).', 'Discriminación de precios.'),
  T('bus.mkt', 'What is a USP?', 'Unique selling point: the feature that makes a product different from competitors\' in the eyes of customers.', 'Propuesta única de venta.'),
  // Recursos humanos
  T('bus.hr', 'Labour turnover formula?', 'Number of staff leaving ÷ average number of staff × 100.', 'Rotación de personal (NS).'),
  T('bus.hr', 'Internal vs external recruitment?', 'Internal: cheaper, faster, motivating, known candidates. External: new ideas and a wider choice, but costlier and slower.', 'Reclutamiento interno y externo.'),
  T('bus.hr', 'On-the-job vs off-the-job training?', 'On-the-job: learning at work (coaching, job shadowing); cheap and practical. Off-the-job: away from the workplace (courses); broader but costlier.', 'Formación.'),
  T('bus.hr', 'Name four types of appraisal.', 'Formative, summative, 360-degree feedback and self-appraisal.', 'Evaluación del desempeño.'),
  T('bus.hr', 'Span of control and levels of hierarchy?', 'Span: number of people a manager directly supervises. A wide span usually means fewer levels (a flatter structure).', 'Tramo de control y niveles jerárquicos.'),
  T('bus.hr', 'What is delayering?', 'Removing levels of hierarchy: cuts costs and speeds communication, but widens spans of control and can hurt morale.', 'Eliminar niveles jerárquicos.'),
  T('bus.hr', 'Autocratic vs democratic leadership?', 'Autocratic: the leader decides alone; quick but can demotivate. Democratic: staff take part in decisions; more ideas and commitment, but slower.', 'Estilos de liderazgo.'),
  T('bus.hr', 'What did Taylor believe about motivation?', 'Workers are motivated mainly by money: piece rates and scientific management (one best way to do each task).', 'Taylor.'),
  T('bus.hr', 'Job enrichment vs job enlargement?', 'Enrichment: more responsibility and challenge (vertical). Enlargement: more tasks at the same level (horizontal).', 'Enriquecimiento y ampliación del puesto.'),
  T('bus.hr', 'Give three financial rewards.', 'Salary, wages (time or piece rate), commission, profit-related pay, performance-related pay, share ownership, fringe payments.', 'Incentivos económicos.'),
  // Operaciones
  T('bus.ops', 'Job, batch and mass production?', 'Job: one unique item. Batch: groups of identical items, then switch. Mass (flow): continuous output of standard products.', 'Métodos de producción.'),
  T('bus.ops', 'Just-in-time vs just-in-case?', 'JIT: stock arrives just when needed (less storage cost, but risky if supply fails). JIC: keep buffer stock in case of delays or extra demand.', 'Gestión de existencias (NS).'),
  T('bus.ops', 'On a stock control chart, what is the reorder level?', 'The stock level at which a new order is placed, so it arrives before buffer stock is used up (depends on usage and lead time).', 'Gráfico de control de existencias (NS).'),
  T('bus.ops', 'What is kaizen?', 'Continuous improvement through many small changes suggested by workers.', 'Mejora continua.'),
  T('bus.ops', 'What is TQM?', 'Total quality management: everyone in the organization is responsible for quality at every stage.', 'Calidad total.'),
  T('bus.ops', 'Capacity utilization formula?', 'Actual output ÷ productive capacity × 100.', 'Utilización de la capacidad (NS).'),
  T('bus.tool', 'How do you calculate total float?', 'Total float = latest finish time − duration − earliest start time.', 'Holgura total (NS).'),
  T('bus.tool', 'What is a decision tree for?', 'Comparing options under uncertainty using probabilities and expected values: squares are decisions, circles are chance nodes.', 'Árbol de decisión.'),
  T('bus.tool', 'Two limitations of decision trees?', 'Probabilities and returns are only estimates, and they ignore qualitative factors such as staff morale or ethics.', 'Límites de los árboles de decisión.'),
  T('bus.tool', 'What is a Gantt chart?', 'A bar chart that shows each activity of a project against time, so you can plan and track progress.', 'Diagrama de Gantt (NS).'),
];
