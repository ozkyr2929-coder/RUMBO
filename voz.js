// Rumbo · dictar con el micrófono en «+ Apuntar». Usa el dictado de Chrome (necesita Internet: Chrome
// convierte la voz en texto con su servicio). Si el navegador no puede dictar, el botón no aparece.
const SR = globalThis.SpeechRecognition || globalThis.webkitSpeechRecognition;
export const puedeDictar = () => !!SR;

const ERR = {
  'not-allowed': 'Chrome no tiene permiso para usar el micrófono. Dáselo en el candado de la barra de direcciones.',
  'service-not-allowed': 'Este Chrome no permite dictar. Escríbelo.',
  'no-speech': 'No he oído nada. Pulsa el micrófono y habla.',
  'audio-capture': 'No encuentro el micrófono.',
  network: 'Para dictar hace falta Internet.',
};
const ICON = '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path fill="currentColor" d="M12 14a3 3 0 0 0 3-3V5a3 3 0 1 0-6 0v6a3 3 0 0 0 3 3Zm5-3a5 5 0 0 1-10 0H5a7 7 0 0 0 6 6.92V21h2v-3.08A7 7 0 0 0 19 11h-2Z"/></svg>';

// Pone un botón de micrófono justo después de «input». Lo dictado se escribe en el campo como si lo tecleases.
export function microfono(input, aviso = () => {}) {
  if (!SR || !input) return null;
  const b = document.createElement('button');
  b.type = 'button'; b.className = 'mic'; b.innerHTML = ICON;
  b.setAttribute('aria-label', 'Dictar con el micrófono'); b.setAttribute('aria-pressed', 'false');
  b.title = 'Dictar (Chrome pasa tu voz a texto con su servicio de Internet)';
  let rec = null;
  const parar = () => { if (rec) try { rec.abort(); } catch { /* ya parado */ } };
  b.addEventListener('click', () => {
    if (rec) { rec.stop(); return; }
    const base = input.value.trim();
    rec = new SR(); rec.lang = 'es-ES'; rec.interimResults = true; rec.maxAlternatives = 1;
    rec.onresult = e => {
      let t = ''; for (let i = 0; i < e.results.length; i++) t += e.results[i][0].transcript;
      input.value = `${base ? `${base} ` : ''}${t.trim()}`;
      input.dispatchEvent(new Event('input', { bubbles: true }));
    };
    rec.onerror = e => aviso(ERR[e.error] || 'El micrófono no ha funcionado. Escríbelo.');
    rec.onend = () => { rec = null; b.classList.remove('on'); b.setAttribute('aria-pressed', 'false'); input.focus(); };
    try { rec.start(); b.classList.add('on'); b.setAttribute('aria-pressed', 'true'); aviso('Te escucho… Di qué es y cuándo.'); } catch { rec = null; aviso('El micrófono no ha funcionado. Escríbelo.'); }
  });
  input.insertAdjacentElement('afterend', b);
  const dl = input.closest('dialog'); if (dl) dl.addEventListener('close', parar);
  return b;
}
