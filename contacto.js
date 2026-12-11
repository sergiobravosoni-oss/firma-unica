/* Formulario de contacto de HazmeMiFirma. Envía a Web3Forms (la clave es un alias público; el correo de destino no aparece en el sitio). */
(() => {
  'use strict';
  const f = document.getElementById('cform'); if (!f) return;
  const $ = id => document.getElementById(id), stat = $('cStat'), send = $('cSend'), msg = $('cMsg'), cnt = $('cCnt');
  const t0 = Date.now(), WAIT = 60e3, KEY = 'hmf-contact-last';
  const fields = [['cName', 2, 80, 'Escribe tu nombre.'], ['cEmail', 6, 120, 'Escribe un correo válido.'], ['cSubj', 3, 120, 'Escribe un asunto.'], ['cMsg', 10, 3000, 'El mensaje debe tener al menos 10 caracteres.']];
  const EMAIL = /^[^\s@<>()[\]\\,;:"]{1,64}@[^\s@<>()[\]\\,;:"]+\.[a-z]{2,}$/i;
  const show = (t, ok) => { stat.textContent = t; stat.className = 'cstat ' + (ok ? 'ok' : 'err'); };
  const clean = s => s.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '').trim();
  msg.addEventListener('input', () => { cnt.textContent = msg.value.length + ' / 3000'; });
  f.addEventListener('input', e => { if (e.target.getAttribute('aria-invalid') === 'true') e.target.removeAttribute('aria-invalid'); });
  f.addEventListener('submit', async e => {
    e.preventDefault(); stat.textContent = '';
    for (const [id, min, max, err] of fields){
      const el = $(id), v = clean(el.value);
      const bad = v.length < min || v.length > max || (id === 'cEmail' && !EMAIL.test(v)) || (id !== 'cMsg' && /[\r\n]/.test(el.value));
      if (bad){ el.setAttribute('aria-invalid', 'true'); el.focus(); show(err, false); return; }
    }
    if (f.botcheck.checked) { show('Gracias, recibimos tu mensaje.', true); f.reset(); return; }       // robot: no se envía
    if (Date.now() - t0 < 3000) { show('Espera un momento y vuelve a intentarlo.', false); return; }
    let last = 0; try { last = +localStorage.getItem(KEY) || 0; } catch (er){}
    if (Date.now() - last < WAIT) { show('Ya enviaste un mensaje hace poco. Espera un minuto antes de mandar otro.', false); return; }
    const data = {
      access_key: f.access_key.value, from_name: 'HazmeMiFirma (contacto)',
      subject: '[HazmeMiFirma] ' + clean($('cSubj').value), name: clean($('cName').value),
      email: clean($('cEmail').value), message: clean(msg.value), botcheck: false
    };
    send.disabled = true; send.textContent = 'Enviando…';
    try {
      const ctl = new AbortController(), to = setTimeout(() => ctl.abort(), 15000);
      const r = await fetch('https://api.web3forms.com/submit', { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(data), signal: ctl.signal, credentials: 'omit', referrerPolicy: 'strict-origin-when-cross-origin' });
      clearTimeout(to);
      let j = {}; try { j = await r.json(); } catch (er){}
      if (r.ok && j.success){ try { localStorage.setItem(KEY, String(Date.now())); } catch (er){}
        f.reset(); cnt.textContent = '0 / 3000'; show('¡Gracias! Tu mensaje llegó. Te responderemos a tu correo lo antes posible.', true); }
      else show('No se pudo enviar el mensaje. Inténtalo de nuevo en unos minutos.', false);
    } catch (er){ show('No hay conexión o el servicio tardó demasiado. Inténtalo de nuevo.', false); }
    finally { send.disabled = false; send.textContent = 'Enviar mensaje'; }
  });
})();
