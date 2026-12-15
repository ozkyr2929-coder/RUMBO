// Rumbo · contenido extra de Economics NM (guía con primera evaluación 2022). En inglés, con ayuda en español.
// Solo cálculos de NM (los "HL only" de la guía quedan fuera). Todos los datos son inventados.
import { en, en3, P, sum } from './util.js';

export const GENS = {
  'eco.pes': { s: 'economics', n: 'Price elasticity of supply', make(r) {
    const P1 = r.int(5, 60), pct = r.pick([10, 20, 25, 50]), P2 = P1 * (1 + pct / 100), k = r.pick([0.3, 0.5, 0.8, 1.4, 2, 2.5]);
    const Q1 = r.int(10, 90) * 100, Q2 = Math.round(Q1 * (1 + k * pct / 100)), pq = (Q2 - Q1) / Q1 * 100, pes = pq / pct;
    return { text: `When the price of fresh strawberries rises from **$${en(P1)}** to **$${en(P2)}** a box, the quantity supplied rises from **${en(Q1)}** to **${en(Q2)}** boxes a week.`, es: 'Elasticidad precio de la oferta.',
      parts: [P('PES', pes, '', { abs: 0.01 }), { ask: 'Supply is…', type: 'choice', options: ['Price inelastic (PES < 1)', 'Price elastic (PES > 1)'], correct: pes > 1 ? 1 : 0 }],
      steps: [`%ΔQs = (${en(Q2)} − ${en(Q1)}) ÷ ${en(Q1)} × 100 = ${en(pq)}%`, `%ΔP = (${en(P2)} − ${en(P1)}) ÷ ${en(P1)} × 100 = ${pct}%`, `PES = ${en(pq)} ÷ ${pct} = **${en(pes)}**: ${pes > 1 ? 'elastic' : 'inelastic'}`],
      watch: 'PES is positive: price and quantity supplied move in the same direction.' };
  } },
  'eco.gdp': { s: 'economics', n: 'GDP, GNI and real GDP per capita', make(r) {
    const C = r.int(150, 600), I = r.int(30, 150), G = r.int(50, 250), X = r.int(40, 250), M = r.int(40, 250), inc = r.int(5, 40), out = r.int(5, 40);
    const gdp = C + I + G + X - M, gni = gdp + inc - out, defl = r.int(102, 130), pop = r.int(5, 80), real = gdp / defl * 100, pc = real / pop * 1000;
    return { text: `National data ($ billion): consumption **${C}**, investment **${I}**, government spending **${G}**, exports **${X}**, imports **${M}**. Income received from abroad **${inc}**, income paid abroad **${out}**. The GDP deflator is **${defl}** and the population is **${pop} million**.`, es: 'PIB por el método del gasto, RNB y PIB real per cápita.',
      parts: [P('Nominal GDP', gdp, '$ billion', { exact: true }), P('Nominal GNI', gni, '$ billion', { exact: true }), P('Real GDP per capita', pc, '$', { abs: 1 })],
      steps: [`GDP = C + I + G + (X − M) = ${C} + ${I} + ${G} + (${X} − ${M}) = **${gdp}**`, `GNI = GDP + income from abroad − income paid abroad = ${gdp} + ${inc} − ${out} = **${gni}**`, `Real GDP = ${gdp} ÷ ${defl} × 100 = ${en(real)} billion`, `Per capita = ${en(real)} billion ÷ ${pop} million = **$${en(pc, 0)}**`],
      watch: 'Billions ÷ millions = thousands: multiply by 1,000 to get dollars per person.' };
  } },
  'eco.growth': { s: 'economics', n: 'Economic growth rate', make(r) {
    const n1 = r.int(300, 900), d1 = r.int(100, 115), g = r.int(-20, 60) / 10, inf = r.int(5, 60) / 10, d2 = Math.round(d1 * (1 + inf / 100) * 10) / 10;
    const r1 = n1 / d1 * 100, r2t = r1 * (1 + g / 100), n2 = Math.round(r2t * d2 / 100), r2 = n2 / d2 * 100, gr = (r2 - r1) / r1 * 100;
    return { text: `Nominal GDP was **$${n1} billion** in year 1 (GDP deflator **${d1}**) and **$${n2} billion** in year 2 (GDP deflator **${en(d2, 1)}**).`, es: 'Tasa de crecimiento económico (PIB real).',
      parts: [P('Real GDP in year 1', r1, '$ billion'), P('Real GDP in year 2', r2, '$ billion'), P('Economic growth rate', gr, '%', { abs: 0.05 })],
      steps: [`Real GDP 1 = ${n1} ÷ ${d1} × 100 = **${en(r1)}**`, `Real GDP 2 = ${n2} ÷ ${en(d2, 1)} × 100 = **${en(r2)}**`, `Growth = (${en(r2)} − ${en(r1)}) ÷ ${en(r1)} × 100 = **${en(gr)}%**`],
      watch: 'Growth is measured with real GDP: nominal GDP can rise just because prices rose.' };
  } },
  'eco.cpi': { s: 'economics', n: 'Weighted CPI and inflation', make(r) {
    const items = [['Bread (loaves)', r.int(8, 30), r.int(150, 400) / 100], ['Bus tickets', r.int(10, 40), r.int(100, 300) / 100], ['Cinema tickets', r.int(1, 6), r.int(600, 1400) / 100]];
    const cur = items.map(([, , p]) => Math.round(p * (1 + r.int(-30, 120) / 1000) * 100) / 100);
    const c1 = sum(items.map(([, q, p]) => q * p)), c2 = sum(items.map(([, q], i) => q * cur[i])), cpi = c2 / c1 * 100;
    return { text: 'A typical household buys this monthly basket. Year 1 is the base year.', es: 'IPC ponderado con las cantidades del año base e inflación.',
      table: { head: ['Item', 'Quantity', 'Price year 1 ($)', 'Price year 2 ($)'], rows: items.map(([n, q, p], i) => [n, q, p.toFixed(2), cur[i].toFixed(2)]) },
      parts: [P('Cost of the basket in year 1', c1, '$', { abs: 0.01 }), P('CPI in year 2', cpi, '', { abs: 0.05 }), P('Inflation rate between year 1 and year 2', cpi - 100, '%', { abs: 0.05 })],
      steps: [`Year 1: ${items.map(([, q, p]) => `${q} × ${p.toFixed(2)}`).join(' + ')} = **$${en(c1)}**`, `Year 2: ${items.map(([, q], i) => `${q} × ${cur[i].toFixed(2)}`).join(' + ')} = $${en(c2)}`, `CPI = ${en(c2)} ÷ ${en(c1)} × 100 = **${en(cpi)}** (base year = 100)`, `Inflation = **${en(cpi - 100)}%**`],
      watch: 'Keep the base-year quantities as the weights for both years.' };
  } },
  'eco.rir': { s: 'economics', n: 'Real interest rate', make(r) {
    const nom = r.int(5, 80) / 10, inf = r.int(0, 90) / 10; if (nom === inf) return GENS['eco.rir'].make(r);
    const real = nom - inf;
    return { text: `A bank pays a nominal interest rate of **${en(nom, 1)}%** on savings. Inflation is **${en(inf, 1)}%**.`, es: 'Tipo de interés real.',
      parts: [P('Real interest rate', real, '%', { abs: 0.01 }), { ask: 'What happens to the purchasing power of savers?', type: 'choice', options: ['It rises', 'It falls'], correct: real > 0 ? 0 : 1 }],
      steps: [`Real interest rate = nominal − inflation = ${en(nom, 1)} − ${en(inf, 1)} = **${en(real, 1)}%**`, real > 0 ? 'Positive: savings grow faster than prices.' : 'Negative: prices grow faster than savings, so savers lose purchasing power.'],
      watch: 'A positive nominal rate can still be a negative real rate.' };
  } },
  'eco.fx': { s: 'economics', n: 'Exchange rates', make(r) {
    const e1 = r.int(80, 160) / 100, ch = r.pick([-15, -10, -8, -5, 4, 5, 8, 10, 12, 20]), e2 = Math.round(e1 * (1 + ch / 100) * 100) / 100, pr = r.int(20, 900);
    if (e2 === e1) return GENS['eco.fx'].make(r);
    const pct = (e2 - e1) / e1 * 100;
    return { text: `The exchange rate moves from **€1 = $${e1.toFixed(2)}** to **€1 = $${e2.toFixed(2)}**. A European bike costs **€${pr}**.`, es: 'Precio en otra moneda y apreciación o depreciación.',
      parts: [P('Price of the bike in dollars at the new rate', pr * e2, '$', { abs: 0.01 }), P('Percentage change in the value of the euro', pct, '%', { abs: 0.05, absOk: true }), { ask: 'The euro has…', type: 'choice', options: ['Appreciated', 'Depreciated'], correct: pct > 0 ? 0 : 1 }],
      steps: [`Price in $ = ${pr} × ${e2.toFixed(2)} = **$${en(pr * e2)}**`, `Change = (${e2.toFixed(2)} − ${e1.toFixed(2)}) ÷ ${e1.toFixed(2)} × 100 = **${en(pct)}%**`, pct > 0 ? 'The euro buys more dollars: it has appreciated, so European exports become dearer in dollars.' : 'The euro buys fewer dollars: it has depreciated, so European exports become cheaper in dollars.'],
      watch: 'Read which currency is on the "1" side: that is the one whose value you are measuring.' };
  } },
  'eco.bop': { s: 'economics', n: 'Current account of the balance of payments', make(r) {
    const xg = r.int(40, 200), mg = r.int(40, 200), xs = r.int(10, 80), ms = r.int(10, 80), pi = r.int(-25, 25), si = r.int(-15, 10);
    const tg = xg - mg, ca = tg + (xs - ms) + pi + si; if (!ca) return GENS['eco.bop'].make(r);
    return { text: 'Balance of payments data for a country ($ billion):', es: 'Balanza comercial y cuenta corriente.',
      table: { head: ['Item', '$ billion'], rows: [['Exports of goods', xg], ['Imports of goods', mg], ['Exports of services', xs], ['Imports of services', ms], ['Net primary income (investment income)', pi], ['Net secondary income (current transfers)', si]] },
      parts: [P('Balance of trade in goods', tg, '$ billion', { exact: true }), P('Current account balance', ca, '$ billion', { exact: true }), { ask: 'The current account is in…', type: 'choice', options: ['Surplus', 'Deficit'], correct: ca > 0 ? 0 : 1 }],
      steps: [`Trade in goods = ${xg} − ${mg} = **${tg}**`, `Trade in services = ${xs} − ${ms} = ${xs - ms}`, `Current account = ${tg} + (${xs - ms}) + (${pi}) + (${si}) = **${ca}**`, ca > 0 ? 'Positive: a current account surplus.' : 'Negative: a current account deficit, financed by a surplus on the capital and financial accounts.'],
      watch: 'The current account includes goods, services, primary income and secondary income.' };
  } },
};

export const TOPICS = {
  economics: [
    { id: 'eco.micro', n: 'Demanda, oferta y equilibrio', c: 1 },
    { id: 'eco.gov', n: 'Intervención: impuestos, subvenciones y precios', c: 1, guide: 'eco.essay', task: 'Intervención del Estado: plan de una pregunta de 15 puntos' },
    { id: 'eco.pol', n: 'Política monetaria, fiscal y de oferta', g: ['eco.rir'], c: 1 },
    { id: 'eco.fx', n: 'Tipos de cambio y balanza de pagos', g: ['eco.fx', 'eco.bop'], c: 1 },
    { id: 'eco.dev', n: 'Desarrollo económico', c: 1 },
  ],
};
export const EXTEND = {
  'eco.elast': { g: ['eco.pes'] },
  'eco.macro': { g: ['eco.gdp', 'eco.growth', 'eco.cpi'] },
};
export const GUIDES = {};

const T = (t, q, a, es) => [t, q, a, es];
export const CARDS = [
  // Micro
  T('eco.micro', 'State the law of demand.', 'Ceteris paribus, as price falls, quantity demanded rises (and vice versa): an inverse relationship.', 'Ley de la demanda.'),
  T('eco.micro', 'Movement along vs shift of the demand curve?', 'A change in the good\'s own price moves along the curve; a change in any other factor (income, tastes, related goods) shifts it.', 'Movimiento o desplazamiento.'),
  T('eco.micro', 'Give four non-price determinants of demand.', 'Income, tastes and preferences, prices of substitutes and complements, number of consumers (and expectations).', 'Determinantes de la demanda.'),
  T('eco.micro', 'Give three non-price determinants of supply.', 'Costs of factors of production, technology, prices of related goods, expectations, indirect taxes and subsidies, number of firms, shocks.', 'Determinantes de la oferta.'),
  T('eco.micro', 'What happens when price is above equilibrium?', 'Excess supply (a surplus): firms cut prices until quantity demanded equals quantity supplied.', 'Exceso de oferta.'),
  T('eco.micro', 'What is allocative efficiency?', 'Producing the combination of goods society values most: where marginal social benefit = marginal social cost (MSB = MSC).', 'Eficiencia asignativa.'),
  T('eco.micro', 'Define consumer surplus and producer surplus.', 'Consumer surplus: the difference between what consumers are willing to pay and what they pay. Producer surplus: the difference between the price received and the lowest price firms would accept.', 'Excedentes del consumidor y del productor.'),
  T('eco.elast', 'Determinants of PED?', 'Number and closeness of substitutes, necessity vs luxury, share of income spent on it, time to adjust.', 'De qué depende la PED.'),
  T('eco.elast', 'Determinants of PES?', 'Time, spare capacity, ease of storing stock, mobility of factors of production.', 'De qué depende la PES.'),
  T('eco.elast', 'Why do primary products often have low PED and PES?', 'Food and raw materials have few substitutes (low PED) and take time to grow or extract (low PES), so their prices are volatile.', 'Productos primarios.'),
  // Intervención
  T('eco.gov', 'Specific tax vs ad valorem tax?', 'Specific: a fixed amount per unit (parallel shift of supply). Ad valorem: a percentage of the price (supply pivots, the gap widens at higher prices).', 'Impuesto específico y ad valorem.'),
  T('eco.gov', 'Who pays more of an indirect tax?', 'The side of the market that is more inelastic: if demand is inelastic, consumers bear most of the burden.', 'Incidencia del impuesto.'),
  T('eco.gov', 'Effects of a subsidy to producers?', 'Supply shifts right (down): lower price, higher quantity, more revenue for firms, cost to the government, possible overproduction.', 'Subvenciones.'),
  T('eco.gov', 'Effects of a price ceiling (maximum price)?', 'Set below equilibrium: a shortage, queues, black markets; some consumers gain, producers lose.', 'Precio máximo.'),
  T('eco.gov', 'Effects of a price floor (minimum price)?', 'Set above equilibrium: a surplus; e.g. a minimum wage may create unemployment, and farm price floors create stockpiles the state buys.', 'Precio mínimo.'),
  T('eco.mf', 'What are merit goods?', 'Goods that are good for people but underconsumed, often due to positive consumption externalities or poor information (education, healthcare): MSB > MPB.', 'Bienes preferentes.'),
  T('eco.mf', 'Public goods: two characteristics?', 'Non-rivalrous (one person\'s use does not reduce another\'s) and non-excludable (people cannot be stopped from using them): free-rider problem.', 'Bienes públicos.'),
  T('eco.mf', 'What are common pool resources?', 'Rivalrous but non-excludable resources (fish stocks, forests): they tend to be overused, threatening sustainability.', 'Recursos comunes.'),
  T('eco.mf', 'What is asymmetric information?', 'When one side of a deal knows more than the other (e.g. a used-car seller): a market failure that can be tackled with regulation or information.', 'Información asimétrica.'),
  // Macro
  T('eco.macro', 'Phases of the business cycle?', 'Expansion (boom), peak, contraction (recession: two consecutive quarters of negative growth), trough.', 'Ciclo económico.'),
  T('eco.macro', 'Components of aggregate demand?', 'AD = C + I + G + (X − M).', 'Demanda agregada.'),
  T('eco.macro', 'What shifts SRAS?', 'Changes in costs of production: wages, raw material and energy prices, indirect taxes and subsidies, supply shocks.', 'Oferta agregada a corto plazo.'),
  T('eco.macro', 'Keynesian vs monetarist/new classical LRAS?', 'Keynesian: AS is flat at low output, then rises, then vertical at full employment. Monetarist/new classical: LRAS is vertical at potential output.', 'Dos visiones de la oferta agregada.'),
  T('eco.macro', 'What is cost-push inflation?', 'Inflation caused by rising costs of production (wages, oil): SRAS shifts left, prices rise and output falls.', 'Inflación de costes.'),
  T('eco.macro', 'Two costs of high inflation?', 'Loss of purchasing power, uncertainty that hurts investment, menu and shoe-leather costs, loss of export competitiveness, redistribution from savers to borrowers.', 'Costes de la inflación.'),
  T('eco.macro', 'Why is deflation dangerous?', 'Consumers delay spending, firms cut output and jobs, the real burden of debt rises: a deflationary spiral.', 'Deflación.'),
  T('eco.macro', 'What is hidden unemployment?', 'People not counted as unemployed: discouraged workers, part-timers who want full-time jobs, people in jobs below their skills.', 'Paro oculto.'),
  T('eco.macro', 'Lorenz curve and Gini coefficient?', 'The Lorenz curve shows the share of income received by each share of the population; the further from the line of equality, the higher the Gini (0 = equal, 1 = totally unequal).', 'Desigualdad.'),
  T('eco.macro', 'Progressive vs regressive tax?', 'Progressive: the average tax rate rises with income (income tax). Regressive: it takes a larger share from the poor (many indirect taxes).', 'Impuestos progresivos y regresivos.'),
  T('eco.pol', 'How does expansionary monetary policy work?', 'The central bank lowers interest rates: borrowing is cheaper and saving less attractive, so C and I rise and AD shifts right.', 'Política monetaria expansiva.'),
  T('eco.pol', 'Two weaknesses of monetary policy?', 'Time lags, interest rates cannot fall much below zero, low confidence may stop people borrowing anyway.', 'Límites de la política monetaria.'),
  T('eco.pol', 'What is fiscal policy?', 'Using government spending and taxation to influence aggregate demand.', 'Política fiscal.'),
  T('eco.pol', 'What are automatic stabilizers?', 'Taxes and benefits that change by themselves with the cycle: in a recession tax revenue falls and benefits rise, cushioning AD.', 'Estabilizadores automáticos.'),
  T('eco.pol', 'Market-based vs interventionist supply-side policies?', 'Market-based: deregulation, privatization, lower income tax, weaker trade unions. Interventionist: spending on education, infrastructure, research.', 'Políticas de oferta.'),
  T('eco.pol', 'Main advantage of supply-side policies?', 'They raise potential output (LRAS shifts right), giving growth without inflation, but they take a long time to work.', 'Ventaja de las políticas de oferta.'),
  // Global
  T('eco.trade', 'Four types of protectionism?', 'Tariffs, quotas, production subsidies and administrative barriers (standards, paperwork).', 'Proteccionismo.'),
  T('eco.trade', 'Arguments for protection?', 'Protect infant industries, jobs, national security, avoid dumping, protect health standards, raise government revenue.', 'Argumentos a favor.'),
  T('eco.trade', 'Types of economic integration, from least to most?', 'Preferential trade agreement, free trade area, customs union, common market, monetary union.', 'Integración económica.'),
  T('eco.trade', 'Free trade area vs customs union?', 'Both remove trade barriers between members; a customs union also has a common external tariff against non-members.', 'Zona de libre comercio y unión aduanera.'),
  T('eco.fx', 'Effects of an appreciation of the currency?', 'Exports become more expensive abroad and imports cheaper: the current account may worsen, imported inflation falls.', 'Apreciación.'),
  T('eco.fx', 'What can make a currency appreciate?', 'Higher demand for exports, higher interest rates (hot money), inward investment, speculation, central bank buying it.', 'Causas de una apreciación.'),
  T('eco.fx', 'Floating vs fixed exchange rate?', 'Floating: set by supply and demand. Fixed: the central bank keeps it at a set value by buying or selling currency and using interest rates.', 'Tipo flotante y fijo.'),
  T('eco.fx', 'Four parts of the current account?', 'Trade in goods, trade in services, primary income (investment income) and secondary income (current transfers).', 'Cuenta corriente.'),
  T('eco.fx', 'Why can a persistent current account deficit be a problem?', 'It must be financed by borrowing or selling assets abroad, it can push the currency down and it may show weak competitiveness.', 'Déficit persistente.'),
  // Desarrollo
  T('eco.dev', 'Three dimensions of the Human Development Index?', 'A long and healthy life (life expectancy), knowledge (years of schooling) and a decent standard of living (GNI per capita, PPP).', 'IDH.'),
  T('eco.dev', 'Growth vs development?', 'Growth is an increase in real GDP; development is a broad improvement in living standards: health, education, freedom, less poverty.', 'Crecimiento y desarrollo.'),
  T('eco.dev', 'Give four barriers to development.', 'Poverty traps, weak institutions and corruption, poor infrastructure, low education and health, dependence on primary products, debt.', 'Obstáculos al desarrollo.'),
  T('eco.dev', 'What is microfinance?', 'Small loans and savings services for poor people without access to banks, often to start small businesses.', 'Microcréditos.'),
  // Diagramas
  T('eco.dg', 'What to draw: negative production externality?', 'Demand = MPB = MSB, supply = MPC, MSC above MPC. Market Q (MPB = MPC) is above the optimum Q (MSB = MSC). Shade the welfare loss triangle.', 'Externalidad negativa de producción.'),
  T('eco.dg', 'What to draw: indirect tax?', 'Supply shifts up by the tax. Show the new price for consumers, the price firms keep, the lower quantity and the government revenue rectangle.', 'Impuesto indirecto.'),
  T('eco.dg', 'What to draw: price ceiling?', 'A horizontal line below equilibrium; mark Qs and Qd at that price: the gap is the shortage.', 'Precio máximo.'),
  T('eco.dg', 'What to draw: demand-pull inflation?', 'AD/AS: AD shifts right along an upward-sloping SRAS; the price level and real GDP both rise.', 'Inflación de demanda.'),
  T('eco.dg', 'What to draw: tariff?', 'Domestic S and D with the world price; a tariff raises it to Pw + t: domestic output rises, imports fall, mark the tariff revenue rectangle.', 'Arancel.'),
  T('eco.dg', 'What to draw: currency appreciation?', 'Price of the currency on the y-axis, quantity on the x-axis; demand for the currency shifts right, so the exchange rate rises.', 'Apreciación de la moneda.'),
];
