// Rumbo · contenido extra de ESS NM (guía nueva, primera evaluación 2026: temas 1–8).
// En español. Conceptos generales de ESS; el documento del profe sigue siendo la fuente principal. Datos inventados.
import { es, es3, P, sum } from './util.js';

const simpson = c => { const N = sum(c); return N * (N - 1) / sum(c.map(n => n * (n - 1))); };

export const GENS = {
  'ess.lincoln': { s: 'ess', n: 'Índice de Lincoln (captura y recaptura)', make(r) {
    const N0 = r.int(150, 900), n1 = r.int(20, 80), n2 = r.int(30, 100), m2 = Math.max(2, Math.round(n1 * n2 / N0)), N = n1 * n2 / m2;
    return { text: `Se capturan y marcan **${n1}** escarabajos y se sueltan. Una semana después se capturan **${n2}**, de los cuales **${m2}** llevan marca.`,
      parts: [P('Tamaño estimado de la población', N, 'individuos', { abs: 0.5 }), { ask: '¿Qué supuesto necesita el método?', type: 'choice', options: ['Que las marcas no afecten a la supervivencia ni a la probabilidad de recaptura', 'Que la población sea muy pequeña', 'Que se capturen todos los individuos'], correct: 0 }],
      steps: [`N = (n₁ × n₂) / m₂ = (${n1} × ${n2}) / ${m2} = **${es(N, 1)} ≈ ${Math.round(N)} individuos**`, 'Supuestos: población cerrada (sin entradas ni salidas), los marcados se mezclan bien y las marcas no les afectan.'],
      watch: 'm₂ son solo los recapturados que ya estaban marcados.' };
  } },
  'ess.simpson': { s: 'ess', n: 'Índice de diversidad de Simpson', make(r) {
    let a, b, Da, Db;
    do { a = Array.from({ length: r.int(4, 5) }, () => r.int(2, 30)); b = Array.from({ length: r.int(4, 5) }, () => r.int(2, 30)); if (r.chance(0.5)) b[0] = r.int(40, 70); Da = simpson(a); Db = simpson(b); } while (Math.abs(Da - Db) < 0.1);
    const row = c => c.map(String).concat(c.length < 5 ? ['—'] : []);
    return { text: 'Número de individuos de cada especie en dos praderas. Usa el índice recíproco de Simpson D = N(N − 1) / Σn(n − 1).',
      table: { head: ['', 'Sp. 1', 'Sp. 2', 'Sp. 3', 'Sp. 4', 'Sp. 5'], rows: [['Pradera A', ...row(a)], ['Pradera B', ...row(b)]] },
      parts: [P('D de la pradera A', Da, '', { abs: 0.01 }), P('D de la pradera B', Db, '', { abs: 0.01 }), { ask: '¿Cuál es más diversa?', type: 'choice', options: ['La pradera A', 'La pradera B'], correct: Da > Db ? 0 : 1 }],
      steps: [`A: N = ${sum(a)}; Σn(n − 1) = ${sum(a.map(n => n * (n - 1)))}; D = ${sum(a)}·${sum(a) - 1}/${sum(a.map(n => n * (n - 1)))} = **${es(Da)}**`, `B: N = ${sum(b)}; Σn(n − 1) = ${sum(b.map(n => n * (n - 1)))}; D = **${es(Db)}**`, `Más diversa: **${Da > Db ? 'A' : 'B'}** (D más alto: más especies y repartidas de forma más equilibrada).`],
      watch: 'Una especie muy dominante baja mucho el índice aunque haya muchas especies.' };
  } },
  'ess.prod': { s: 'ess', n: 'Productividad primaria y secundaria', make(r) {
    const gpp = r.int(10, 50) * 1000, R = Math.round(gpp * r.int(40, 70) / 100), npp = gpp - R, F = Math.round(npp * r.int(5, 20) / 100), fe = Math.round(F * r.int(20, 60) / 100), gsp = F - fe, Rh = Math.round(gsp * r.int(50, 80) / 100), nsp = gsp - Rh;
    return { text: `En un pastizal, la productividad primaria bruta es **${es(gpp)} kJ m⁻² año⁻¹** y las plantas gastan **${es(R)}** en respiración. Los herbívoros comen **${es(F)}**, pierden **${es(fe)}** en las heces y **${es(Rh)}** en respiración (todo en kJ m⁻² año⁻¹).`,
      parts: [P('Productividad primaria neta (PPN)', npp, 'kJ m⁻² año⁻¹', { exact: true }), P('Productividad secundaria bruta (PSB)', gsp, 'kJ m⁻² año⁻¹', { exact: true }), P('Productividad secundaria neta (PSN)', nsp, 'kJ m⁻² año⁻¹', { exact: true })],
      steps: [`PPN = PPB − R = ${es(gpp)} − ${es(R)} = **${es(npp)}**`, `PSB = alimento ingerido − heces = ${es(F)} − ${es(fe)} = **${es(gsp)}**`, `PSN = PSB − R = ${es(gsp)} − ${es(Rh)} = **${es(nsp)}**`],
      watch: 'Lo que sale en las heces nunca se asimiló: se resta antes de la respiración.' };
  } },
  'ess.eff': { s: 'ess', n: 'Eficiencia de transferencia entre niveles tróficos', make(r) {
    const e1 = r.int(5, 50) * 1000, e2 = Math.round(e1 * r.int(5, 20) / 100), e3 = Math.max(1, Math.round(e2 * r.int(5, 20) / 100));
    return { text: `Energía en cada nivel trófico (kJ m⁻² año⁻¹): productores **${es(e1)}**, consumidores primarios **${es(e2)}**, consumidores secundarios **${es(e3)}**.`,
      parts: [P('Eficiencia de productores a consumidores primarios', e2 / e1 * 100, '%', { abs: 0.05 }), P('Eficiencia de consumidores primarios a secundarios', e3 / e2 * 100, '%', { abs: 0.05 }), P('Energía que no pasa de los productores a los consumidores primarios', e1 - e2, 'kJ m⁻² año⁻¹', { exact: true })],
      steps: [`Eficiencia = energía del nivel siguiente / energía del nivel × 100 = ${es(e2)}/${es(e1)} × 100 = **${es(e2 / e1 * 100, 1)} %**`, `${es(e3)}/${es(e2)} × 100 = **${es(e3 / e2 * 100, 1)} %**`, `No pasa: ${es(e1)} − ${es(e2)} = **${es(e1 - e2)}** (respiración y calor, partes no comidas, heces)`],
      watch: 'Suele rondar el 10 %: por eso las cadenas tróficas son cortas.' };
  } },
  'ess.pop': { s: 'ess', n: 'Natalidad, mortalidad y tiempo de duplicación', make(r) {
    const Pn = r.int(20, 900) * 10000, cdr = r.int(5, 14), cbr = cdr + r.int(3, 28), B = Math.round(Pn * cbr / 1000), D = Math.round(Pn * cdr / 1000);
    const CBR = B / Pn * 1000, CDR = D / Pn * 1000, nir = (CBR - CDR) / 10, dt = 70 / nir;
    return { text: `Un país tiene **${es(Pn)}** habitantes. En un año hay **${es(B)}** nacimientos y **${es(D)}** defunciones (sin migración).`,
      parts: [P('Tasa bruta de natalidad', CBR, '‰', { abs: 0.05 }), P('Tasa de crecimiento natural', nir, '%', { abs: 0.01 }), P('Tiempo de duplicación', dt, 'años', { abs: 0.5 })],
      steps: [`TBN = ${es(B)}/${es(Pn)} × 1000 = **${es(CBR, 1)} ‰**; TBM = ${es(D)}/${es(Pn)} × 1000 = ${es(CDR, 1)} ‰`, `Crecimiento natural = (TBN − TBM)/10 = **${es(nir)} %**`, `Duplicación ≈ 70 / ${es(nir)} = **${es(dt, 1)} años**`],
      watch: 'Las tasas brutas van por mil (‰); el crecimiento natural, en %.' };
  } },
  'ess.res': { s: 'ess', n: 'Balance hídrico y tiempo de residencia', make(r) {
    const V = r.int(5, 120), pr = r.int(2, 20) / 10, inR = r.int(5, 60) / 10, ev = r.int(2, 25) / 10, out = r.int(5, 60) / 10, d = pr + inR - ev - out, t = V / out;
    return { text: `Un lago almacena **${V} km³** de agua. Cada año recibe **${es(pr)} km³** de lluvia y **${es(inR)} km³** de los ríos; pierde **${es(ev)} km³** por evaporación y **${es(out)} km³** por el río de salida.`,
      parts: [P('Cambio anual en el almacenamiento', d, 'km³', { abs: 0.01 }), P('Tiempo de residencia (volumen ÷ salida por el río)', t, 'años', { abs: 0.05 })],
      steps: [`Entradas − salidas = (${es(pr)} + ${es(inR)}) − (${es(ev)} + ${es(out)}) = **${es(d)} km³/año** (${d >= 0 ? 'el lago gana agua' : 'el lago pierde agua'})`, `Tiempo de residencia = ${V} / ${es(out)} = **${es(t, 1)} años**`],
      watch: 'Un tiempo de residencia largo hace que la contaminación tarde mucho en salir.' };
  } },
  'ess.co2': { s: 'ess', n: 'Concentración de CO₂', make(r) {
    const y1 = r.int(1960, 2000), c1 = Math.round((317 + (y1 - 1960) * 1.5) * 10) / 10, y2 = r.int(2015, 2025), c2 = Math.round((400 + (y2 - 2015) * 2.4) * 10) / 10;
    return { text: `La concentración de CO₂ era unos **280 ppm** antes de la Revolución Industrial, **${es(c1, 1)} ppm** en ${y1} y **${es(c2, 1)} ppm** en ${y2}.`,
      parts: [P(`Aumento porcentual desde la época preindustrial hasta ${y2}`, (c2 - 280) / 280 * 100, '%', { abs: 0.05 }), P(`Aumento medio por año entre ${y1} y ${y2}`, (c2 - c1) / (y2 - y1), 'ppm/año', { abs: 0.01 })],
      steps: [`(${es(c2, 1)} − 280)/280 × 100 = **${es((c2 - 280) / 280 * 100, 1)} %**`, `(${es(c2, 1)} − ${es(c1, 1)})/(${y2} − ${y1}) = **${es((c2 - c1) / (y2 - y1))} ppm/año**`],
      watch: 'El aumento porcentual se divide entre el valor inicial.' };
  } },
};

export const TOPICS = {
  ess: [
    { id: 'ess.4', n: 'Agua', c: 1, guide: 'ess.doc', g: ['ess.res'] },
    { id: 'ess.5', n: 'Suelo y producción de alimentos', c: 1, guide: 'ess.doc' },
    { id: 'ess.7', n: 'Recursos naturales', c: 1, guide: 'ess.doc' },
  ],
};
export const EXTEND = {
  'ess.2': { g: ['ess.prod', 'ess.eff', 'ess.lincoln'] },
  'ess.3': { g: ['ess.simpson'] },
  'ess.6': { g: ['ess.co2'] },
  'ess.8': { g: ['ess.pop'] },
};
export const GUIDES = {};

const T = (t, q, a) => [t, q, a, ''];
export const CARDS = [
  // 1 Fundamentos
  T('ess.1', 'Sistemas de valores ambientales: ecocéntrico, antropocéntrico y tecnocéntrico', 'Ecocéntrico: la naturaleza tiene valor propio; vivir con menos. Antropocéntrico: gestionar la naturaleza para las personas. Tecnocéntrico: la tecnología resolverá los problemas.'),
  T('ess.1', 'Transferencia frente a transformación', 'Transferencia: materia o energía cambia de lugar sin cambiar de forma (agua que baja por un río). Transformación: cambia de forma o de estado (evaporación, fotosíntesis).'),
  T('ess.1', 'Partes de un diagrama de sistemas', 'Almacenes (cajas), flujos (flechas), entradas y salidas, y los límites del sistema.'),
  T('ess.1', 'Sistema abierto, cerrado y aislado', 'Abierto: intercambia materia y energía. Cerrado: solo energía (la Tierra, casi). Aislado: nada (solo existe en teoría).'),
  T('ess.1', 'Ventajas y límites de un modelo', 'Simplifica y permite predecir y comunicar; pero omite factores, puede ser inexacto y depende de sus supuestos.'),
  T('ess.1', 'Capital natural y renta natural', 'Capital natural: las reservas de la naturaleza (bosques, acuíferos). Renta natural: lo que producen de forma sostenible (la madera que crece cada año).'),
  T('ess.1', '¿Qué es el modelo de los límites planetarios?', 'Nueve procesos de la Tierra (clima, biodiversidad, ciclos de nitrógeno y fósforo, agua dulce…) con un umbral seguro; cruzarlo arriesga cambios bruscos.'),
  T('ess.1', '¿Qué es el modelo del dónut?', 'Un espacio seguro y justo entre un suelo social (lo mínimo que necesita cada persona) y un techo ecológico (los límites planetarios).'),
  T('ess.1', '¿Qué es una evaluación de impacto ambiental (EIA)?', 'Un estudio antes de un proyecto que predice sus efectos sobre el medio y propone cómo reducirlos; compara con una línea de base.'),
  T('ess.1', 'Justicia ambiental', 'Reparto justo de los beneficios y de los daños ambientales: los más pobres suelen sufrir más contaminación y riesgos.'),
  // 2 Ecología
  T('ess.2', 'Nicho fundamental y nicho realizado', 'Fundamental: todo lo que una especie podría ocupar. Realizado: lo que ocupa de verdad por la competencia y otras interacciones.'),
  T('ess.2', 'Factores limitantes y curvas de crecimiento', 'Sin límites, la población crece en J (exponencial). Con factores limitantes, frena y se estabiliza en la capacidad de carga: curva en S.'),
  T('ess.2', 'Estrategas r y K', 'r: muchas crías, poco cuidado, vida corta (insectos). K: pocas crías, mucho cuidado, vida larga (elefantes).'),
  T('ess.2', 'Especie clave (keystone)', 'Una especie con un efecto enorme en su ecosistema respecto a su abundancia: si desaparece, el ecosistema cambia mucho (p. ej., la nutria marina).'),
  T('ess.2', 'Bioacumulación y biomagnificación', 'Bioacumulación: una sustancia se acumula en un organismo con el tiempo. Biomagnificación: su concentración aumenta en cada nivel trófico (p. ej., DDT, mercurio).'),
  T('ess.2', 'Ecuaciones de la fotosíntesis y la respiración', 'Fotosíntesis: CO₂ + agua + luz → glucosa + O₂. Respiración: glucosa + O₂ → CO₂ + agua + energía (se libera calor).'),
  T('ess.2', 'Sucesión primaria y secundaria', 'Primaria: empieza sin suelo (roca desnuda, lava), con especies pioneras. Secundaria: sobre suelo que ya existía (tras un incendio). Termina en una comunidad clímax.'),
  T('ess.2', 'Fijación, nitrificación y desnitrificación', 'Fijación: N₂ del aire → amonio (bacterias, rayos). Nitrificación: amonio → nitritos → nitratos. Desnitrificación: nitratos → N₂ (suelos sin oxígeno).'),
  T('ess.2', 'Pirámide de energía: ¿por qué nunca está invertida?', 'Porque en cada nivel se pierde energía (respiración, calor, heces): el nivel siguiente siempre recibe menos.'),
  T('ess.2', '¿Qué determina el bioma de una zona?', 'Sobre todo la temperatura y las precipitaciones (y la insolación), que dependen de la latitud y de la circulación atmosférica (modelo de tres células).'),
  // 3 Biodiversidad
  T('ess.3', 'Tres niveles de biodiversidad', 'Diversidad genética, de especies y de hábitats (ecosistemas).'),
  T('ess.3', '¿Qué es un punto caliente de biodiversidad?', 'Una zona con muchas especies endémicas y muy amenazada (ha perdido gran parte de su vegetación original).'),
  T('ess.3', 'Criterios de la Lista Roja de la UICN', 'Tamaño de la población, ritmo de declive, área de distribución, grado de fragmentación y probabilidad de extinción.'),
  T('ess.3', 'Diseño de una reserva: ¿grande o pequeña, conectada o aislada?', 'Mejor grande, redonda (menos efecto borde) y unida a otras por corredores; varias pequeñas pueden proteger más hábitats distintos.'),
  T('ess.3', '¿Cómo se forma una especie nueva?', 'Por aislamiento (geográfico o reproductivo) y selección natural: las poblaciones separadas acumulan diferencias hasta no poder cruzarse.'),
  T('ess.3', '¿Qué es CITES?', 'Un acuerdo internacional que controla el comercio de especies amenazadas y de sus productos.'),
  // 4 Agua
  T('ess.4', 'Flujos del ciclo del agua', 'Evaporación, transpiración, condensación, advección (el viento mueve el vapor), precipitación, infiltración, percolación y escorrentía.'),
  T('ess.4', 'Escasez física y escasez económica de agua', 'Física: no hay agua suficiente en la zona. Económica: hay agua, pero falta dinero o infraestructura para usarla.'),
  T('ess.4', 'Pasos de la eutrofización', 'Exceso de nitratos y fosfatos → proliferación de algas → menos luz y mueren plantas → los descomponedores gastan el oxígeno → mueren peces (zona muerta).'),
  T('ess.4', '¿Qué es la DBO?', 'Demanda bioquímica de oxígeno: el oxígeno que necesitan los microorganismos para descomponer la materia orgánica. Alta DBO = agua contaminada.'),
  T('ess.4', '¿Qué es una especie indicadora?', 'Una especie cuya presencia o ausencia revela el estado del medio, p. ej., larvas de efímera en agua limpia o gusanos tubifex en agua contaminada.'),
  T('ess.4', 'Rendimiento máximo sostenible (RMS)', 'La mayor captura que se puede sacar cada año sin reducir la población a largo plazo.'),
  T('ess.4', 'Acidificación del océano', 'El océano absorbe CO₂, que forma ácido carbónico: baja el pH y a corales y moluscos les cuesta formar sus caparazones de carbonato.'),
  T('ess.4', 'Ventajas e inconvenientes de la acuicultura', 'Más alimento y menos presión sobre peces salvajes; pero contaminación por residuos y fármacos, escapes, enfermedades y destrucción de manglares.'),
  // 5 Suelo y alimentos
  T('ess.5', 'Componentes del suelo', 'Minerales de la roca madre, materia orgánica (humus), agua, aire y organismos vivos.'),
  T('ess.5', 'Textura del suelo: arena, limo y arcilla', 'Arena: drena bien pero retiene pocos nutrientes. Arcilla: retiene agua y nutrientes pero se encharca. Franco (mezcla): el mejor para cultivar.'),
  T('ess.5', 'Causas de la degradación del suelo', 'Sobrepastoreo, deforestación, monocultivo y arado excesivo, riego que saliniza; lleva a erosión y desertificación.'),
  T('ess.5', 'Cuatro técnicas de conservación del suelo', 'Terrazas, arado siguiendo las curvas de nivel, cultivos de cobertura, cortavientos y rotación de cultivos.'),
  T('ess.5', 'Agricultura intensiva frente a extensiva', 'Intensiva: mucha producción por hectárea con muchos insumos (fertilizantes, máquinas). Extensiva: pocos insumos en grandes superficies.'),
  T('ess.5', 'Agricultura comercial y de subsistencia', 'Comercial: produce para vender. De subsistencia: para alimentar a la propia familia.'),
  T('ess.5', 'Formas de hacer más sostenible la producción de alimentos', 'Comer más vegetales (menos niveles tróficos), reducir el desperdicio, producir cerca, usar menos fertilizantes y pesticidas.'),
  // 6 Atmósfera
  T('ess.6', 'Capa de ozono: causa del daño y solución', 'Los CFC liberan cloro en la estratosfera, que destruye el ozono y deja pasar más UV-B. El Protocolo de Montreal (1987) los prohibió.'),
  T('ess.6', '¿Cómo se forma el smog fotoquímico?', 'Óxidos de nitrógeno y compuestos orgánicos volátiles de los coches reaccionan con la luz del sol y forman ozono troposférico; la inversión térmica lo atrapa.'),
  T('ess.6', 'Lluvia ácida: causas y efectos', 'SO₂ y NOₓ de centrales y coches forman ácidos sulfúrico y nítrico; dañan bosques, acidifican lagos y corroen edificios.'),
  T('ess.6', 'Retroalimentación del hielo y el albedo', 'Positiva: menos hielo → la superficie refleja menos → absorbe más calor → se derrite más hielo.'),
  T('ess.6', '¿Qué fija el Acuerdo de París (2015)?', 'Limitar el calentamiento muy por debajo de 2 °C y esforzarse por no pasar de 1,5 °C, con planes nacionales de reducción de emisiones.'),
  // 7 Recursos
  T('ess.7', 'Recurso renovable y no renovable', 'Renovable: se regenera a escala humana si no se sobreexplota (bosques, peces). No renovable: se agota (petróleo, minerales).'),
  T('ess.7', 'Seguridad energética', 'Tener acceso fiable y asequible a la energía. Depende de la variedad de fuentes, de la dependencia exterior y de la estabilidad política.'),
  T('ess.7', 'Jerarquía de residuos', 'Primero reducir, después reutilizar, luego reciclar, después recuperar energía, y en último lugar vertedero.'),
  T('ess.7', '¿Qué es la economía circular?', 'Diseñar productos para que los materiales se usen una y otra vez (reparar, reutilizar, reciclar) en lugar de usar y tirar.'),
  T('ess.7', 'Vertedero frente a incineración', 'Vertedero: barato, pero ocupa suelo y emite metano y lixiviados. Incineración: reduce el volumen y genera energía, pero emite gases y cenizas tóxicas.'),
  // 8 Poblaciones humanas
  T('ess.8', 'Fases del modelo de transición demográfica', '1: natalidad y mortalidad altas. 2: baja la mortalidad (crecimiento rápido). 3: baja la natalidad. 4: las dos bajas. 5: la natalidad cae por debajo de la mortalidad.'),
  T('ess.8', '¿Qué muestra una pirámide de población de base ancha?', 'Muchos jóvenes y alta natalidad: población que crecerá (fases 1–2 del modelo de transición).'),
  T('ess.8', 'Factores de expulsión y de atracción de la urbanización', 'Expulsión del campo: pocas oportunidades, sequías. Atracción de la ciudad: empleo, educación, servicios de salud.'),
  T('ess.8', 'Isla de calor urbana', 'La ciudad está más caliente que el campo: asfalto y edificios absorben calor, hay menos vegetación y más calor de coches y aires acondicionados.'),
  T('ess.8', 'Rasgos de una ciudad sostenible', 'Transporte público y bici, zonas verdes, edificios eficientes, energías renovables, gestión del agua y de los residuos.'),
];
