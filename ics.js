// Rumbo · llevar exámenes, entregas y fechas clave al calendario del Mac o del móvil (.ics).
// El archivo se crea en este ordenador y se guarda en Descargas: no se envía a ningún sitio.
const pad = n => String(n).padStart(2, '0');
const txt = s => String(s ?? '').replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\r?\n/g, '\\n');
const bytes = ch => { const c = ch.codePointAt(0); return c < 0x80 ? 1 : c < 0x800 ? 2 : c < 0x10000 ? 3 : 4; };
const dia = iso => iso.replace(/-/g, '');
export function nextDay(iso) { const [y, m, d] = iso.split('-').map(Number), t = new Date(Date.UTC(y, m - 1, d + 1)); return `${t.getUTCFullYear()}-${pad(t.getUTCMonth() + 1)}-${pad(t.getUTCDate())}`; }

// Las líneas de un .ics no pueden pasar de 75 bytes: las largas siguen en la línea de abajo tras un espacio.
export function fold(line) {
  const out = []; let cur = '', n = 0;
  for (const ch of line) {
    const b = bytes(ch);
    if (n + b > (out.length ? 74 : 75)) { out.push(cur); cur = ''; n = 0; }
    cur += ch; n += b;
  }
  out.push(cur);
  return out.join('\r\n ');
}

// items: [{ id, fecha: 'AAAA-MM-DD', hasta?, hora: 'HH:MM' | null, min, n, desc, aviso: días antes }]
export function buildIcs(items, stamp) {
  const L = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Rumbo//Planificador IB//ES', 'CALSCALE:GREGORIAN', 'METHOD:PUBLISH', 'X-WR-CALNAME:Rumbo'];
  for (const it of items) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(it.fecha || '')) continue;
    L.push('BEGIN:VEVENT', `UID:${String(it.id).replace(/[^\w.-]/g, '')}@rumbo`, `DTSTAMP:${stamp}`);
    const hm = /^(\d{1,2}):(\d{2})$/.exec(it.hora || '');
    if (hm) {
      const a = +hm[1] * 60 + +hm[2], b = Math.min(a + (it.min || 60), 23 * 60 + 59);
      L.push(`DTSTART:${dia(it.fecha)}T${pad(Math.floor(a / 60))}${pad(a % 60)}00`, `DTEND:${dia(it.fecha)}T${pad(Math.floor(b / 60))}${pad(b % 60)}00`);
    } else L.push(`DTSTART;VALUE=DATE:${dia(it.fecha)}`, `DTEND;VALUE=DATE:${dia(nextDay(it.hasta && it.hasta > it.fecha ? it.hasta : it.fecha))}`);
    L.push(`SUMMARY:${txt(it.n)}`);
    if (it.desc) L.push(`DESCRIPTION:${txt(it.desc)}`);
    if (it.aviso) L.push('BEGIN:VALARM', 'ACTION:DISPLAY', `DESCRIPTION:${txt(it.n)}`, `TRIGGER:-P${it.aviso}D`, 'END:VALARM');
    L.push('END:VEVENT');
  }
  L.push('END:VCALENDAR');
  return L.map(fold).join('\r\n') + '\r\n';
}
export const stampOf = d => d.toISOString().replace(/[-:]/g, '').replace(/\.\d+/, '');

// Qué va al calendario: exámenes, entregas y pasos con día elegido (de hoy en adelante) e hitos de San Francisco.
export function itemsFor({ examenes = [], entregas = [], hitos = [], sname = s => s, desde }) {
  const out = [];
  for (const x of examenes) if ((x.hasta || x.fecha) >= desde) out.push({ id: `ex-${x.id}`, fecha: x.fecha, hasta: x.hasta, hora: x.hora, min: x.min || 90, n: `Examen: ${x.n}`, desc: sname(x.s), aviso: 1 });
  for (const e of entregas) {
    const pend = (e.pasos || []).filter(p => !p.done);
    if (e.fecha && e.fecha >= desde && (pend.length || !(e.pasos || []).length)) out.push({ id: `en-${e.id}`, fecha: e.fecha, hora: e.hora, min: 30, n: `Entrega: ${e.n}`, desc: [sname(e.s), pend.length ? `Pasos pendientes: ${pend.map(p => p.n).join('; ')}` : ''].filter(Boolean).join('. '), aviso: 2 });
    for (const p of pend) if (p.fecha && p.fecha >= desde) out.push({ id: `pa-${p.id}`, fecha: p.fecha, n: `${e.n}: ${p.n}`, desc: `${p.min || 45} min` });
  }
  for (const h of hitos) if ((h.hasta || h.fecha) >= desde && !examenes.some(x => x.fecha === h.fecha)) out.push({ id: `hi-${h.fecha}-${h.n}`, fecha: h.fecha, hasta: h.hasta, n: h.n, aviso: 3 }); // sin repetir los exámenes
  return out.sort((a, b) => a.fecha.localeCompare(b.fecha));
}

export function setup(A) {
  const items = () => itemsFor({ examenes: A.allExams(), entregas: A.allEntregas(), hitos: A.P().hitos || [], sname: A.sname, desde: A.today() });
  return {
    panels: {
      ajustes: () => {
        const n = items().length;
        return `<section class="panel"><h2>Calendario</h2><p>Lleva tus exámenes, entregas y fechas de San Francisco al Calendario del Mac o del móvil, con aviso antes de cada una.</p>
          <div class="row izqda"><button class="sec" data-act="ics"${n ? '' : ' disabled'}>Descargar calendario (${n} fecha${n === 1 ? '' : 's'})</button></div>
          <p class="tenue">Se guarda en Descargas: ábrelo con doble clic y elige el calendario. Es una foto de hoy: si cambian las fechas, vuelve a descargarlo.</p></section>`;
      },
    },
    acts: {
      ics: () => {
        const list = items(); if (!list.length) return;
        const a = document.createElement('a');
        a.href = URL.createObjectURL(new Blob([buildIcs(list, stampOf(new Date()))], { type: 'text/calendar;charset=utf-8' }));
        a.download = `Rumbo fechas ${A.today()}.ics`; a.click();
        setTimeout(() => URL.revokeObjectURL(a.href), 3000);
        A.toast('Calendario guardado en Descargas: ábrelo para añadir las fechas.');
      },
    },
  };
}
