import { crearFlor } from './flor.js';
import { t, lang, fijar, registrar, reescribir, cajas } from './idioma.js';

const $ = (s) => document.querySelector(s), $$ = (s) => [...document.querySelectorAll(s)];
const quieto = matchMedia('(prefers-reduced-motion: reduce)'), angosto = matchMedia('(max-width: 800px)');
const lim = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), suave = (x) => { x = lim(x); return x * x * (3 - 2 * x); }, mezcla = (a, b, t) => a + (b - a) * t;
const MAIL = 'croma.marketing26@gmail.com';

/* ---------- Planes (datos del plan de marketing 2026) ---------- */
const consol = 'Para emprendimientos en etapa de consolidación.';
const PLANES = [
  { n: 'Brote', p: 120000, q: 'Para marcas emergentes que dan sus primeros pasos.', c: [3, 2, 1], an: false, x: ['Redacción de textos y hashtags', 'Publicación en fechas clave'] },
  { n: 'Capullo', p: 140000, q: consol, c: [4, 2, 1], an: false, x: ['Flexibilidad de formatos', 'Planificación de contenido'] },
  { n: 'Vivero', p: 160000, q: consol, c: [4, 2, 2], an: true, x: ['Flexibilidad de formatos', 'Planificación de contenido'] },
  { n: 'Florecer', p: 180000, q: consol, c: [6, 3, 3], an: true, x: ['Flexibilidad de formatos', 'Planificación de contenido'] },
  { n: 'Raíz', p: 200000, q: 'Gestión integral del ecosistema digital.', c: [8, 4, 3], an: true, x: ['Calendario de contenidos', 'Dirección creativa'] },
  { n: 'Enterprise', p: 0, q: 'Para empresas que necesitan un plan propio.', c: null, an: true, x: ['Elegís los servicios que necesitás', 'Presupuesto según tus objetivos'] }, // sin precio: a medida
], ULT = PLANES.length - 1;
const pesos = (n) => '$' + String(n).replace(/\B(?=(\d{3})+$)/g, lang === 'en' ? ',' : '.');
// El precio que vale es el de pesos; el de dólares es una referencia al blue (venta) y aparece solo si la API responde.
let blue = null;
const dolares = (x) => (blue && x.p ? `≈ US$${lang === 'en' ? '' : ' '}${Math.round(x.p / blue.venta)}` : '');
const nombrePlan = (x) => (lang === 'en' ? `${t(x.n)} plan` : `Plan ${x.n}`), alMes = (x) => (x.p ? `${nombrePlan(x)}, ${pesos(x.p)} ${t('por mes')}${blue ? ', ' + dolares(x) : ''}` : `${nombrePlan(x)}, ${t('a medida')}`);
registrar();

/* ---------- Estados de la planta ---------- */
const E = (h, leaf, fs, open, color, root) => ({ h, leaf, fs, open, color, root });
const ETAPAS = [E(.52, 2, 0, 0, 0, 0), E(1.5, 3, .82, 0, .12, 0), E(1.85, 4, .95, .46, .5, 0), E(2.15, 4, 1.12, 1, 1, 0), E(2.3, 4, 1.22, 1, 1, 1), E(2.3, 4, 1.22, 1, 1, 0)];
const mezclar = (a, b, t) => { const o = {}; for (const k in a) o[k] = mezcla(a[k], b[k], t); return o; };
let etapa = 1, etapaVista = 1;
const plantaPlan = () => { const i = Math.min(ULT - 1, Math.floor(etapaVista)); return mezclar(ETAPAS[i], ETAPAS[i + 1], suave(etapaVista - i)); };
const cam = (ty, dist, pitch, yaw, sx, tilt, field, garden, noche) => ({ ty, dist, pitch, yaw, sx, sy: 0, tilt, field, garden, noche });
function claves() {
  const m = angosto.matches, d = m ? 1.32 : 1, x = m ? 0 : 1, H = m ? .2 : 0;
  const k = [
    { ...E(2.2, 4, 1.18, .5, 0, 0), ...cam(-.92, 7.5 * (m ? 1.45 : 1), .13, 0, 0, .3, 1, 0, 1) },
    { ...E(.5, 2, 0, 0, 0, 0), ...cam(-2.02, 2.7 * d, .2, -.5, .42 * x, .3, 1, 0, 1) },
    { ...E(1.65, 3.6, .95, 0, 0, 0), ...cam(-1.15, 4.5 * d, .08, .45, -.42 * x, .3, 1, 0, 1) },
    { ...E(2.2, 4, 1.25, .95, 0, 0), ...cam(-.08, 4.6 * d, .42, -.35, .54 * x, .5, .8, 0, 1) },
    { ...E(2.2, 4, 1.3, 1, 1, 0), ...cam(-.02, 4.8 * d, .66, .3, -.56 * x, .55, .7, 0, 1) },
    { ...E(2.2, 4, 1.45, 1, 1, 0), ...cam(.05, .5, 1.02, 0, 0, .55, 0, 0, 0) },
    { ...E(2.2, 4, 1.2, 1, 1, 0), ...cam(-.95, m ? 13.5 : 9.6, .16, 0, 0, .42, .9, 0, 0) },
    { ...plantaPlan(), ...cam(-1.3, 7.8 * (m ? 1.15 : 1), .1, -.2 + etapaVista * .12, -.54 * x, .42, .9, suave(etapaVista - 4), 0) }, // Enterprise: la flor se vuelve jardín
    { ...E(2.1, 4, 1.15, 1, 1, 0), ...cam(m ? .5 : .75, m ? 10.5 : 8.6, .1, 0, 0, .45, 1, 1, 1) },
  ];
  const T = m ? [[0, -.72, 1.3, .42], ...Array(4).fill([0, -.62, 1.4, .55]), [0, 0, 1, 1], [0, -.72, 1.3, .45], [0, -.6, 1.3, .7], [0, 0, 1.3, .5]]
    : [[-.72, -.76, .5, .36], [-.55, -.05, .75, .5], [.42, -.05, .72, .5], [-.55, -.05, .75, .5], [.42, -.05, .72, .5], [0, 0, 1, 1], [0, -.72, .6, .42], [.4, -.5, .75, 1], [0, 0, .7, .5]];
  k.forEach((o, i) => { [o.hx, o.hy, o.hw, o.hh] = T[i]; o.flood = i === 5 ? 1 : 0; });
  if (m) { // En pantallas angostas la flor ocupa justo el lugar entre el titular y el texto.
    const h1 = $('.hero h1'), l2 = $('.hero .l2'), arriba = 1 - 2 * (h1.offsetTop + l2.offsetTop + l2.offsetHeight) / innerHeight, abajo = 1 - 2 * $('.pie').offsetTop / innerHeight;
    k[0].dist = Math.max(7, 8.05 / Math.max(.4, arriba - abajo - .03)); k[0].sy = arriba - .02 - 5 / k[0].dist; k[0].sx = .03;
  }
  // El jardín queda siempre por debajo de los botones de contacto.
  const sec = $('#contacto'), acc = $('.acciones'), finY = innerHeight - sec.offsetHeight + acc.offsetTop + acc.offsetHeight;
  k[8].sy = Math.min(m ? -.46 : -.52, 1 - 2 * (finY + 24) / innerHeight - .16); if (!m) k[0].sy = -.36;
  if (m) { [k[0].sy, .36, .3, .3, .3, 0, .04, .31].forEach((v, i) => (k[i].sy = v)); }
  if (m) k[7].dist = 10.6 * (1 + .35 * k[7].root);
  const j = k[7].garden; k[7].dist *= 1 + (m ? .3 : .5) * j; k[7].sy -= (m ? .06 : .3) * j; // el jardín entra debajo del título
  return k;
}

/* ---------- Letras ---------- */
const titulares = $$('[data-letras]').map((el) => [el, el.textContent]);
function armarLetras(el, txt) {
  if (el.tagName === 'H2') el.setAttribute('aria-label', txt);
  el.innerHTML = txt.split(' ').map((w) => `<span style="white-space:nowrap">${[...w].map((c) => `<span class="l" aria-hidden="true"><i>${c}</i></span>`).join('')}</span>`).join(' ');
  el.querySelectorAll('i').forEach((i, n) => i.style.setProperty('--i', n));
  if (el.closest('.planes, .servicios')) el.style.whiteSpace = 'normal';
}
titulares.forEach(([el, es]) => armarLetras(el, t(es)));
const mira = new IntersectionObserver((es) => es.forEach((e) => e.target.classList.toggle('ver', e.isIntersecting || quieto.matches)), { rootMargin: '0px 0px -10%' });
$$('h2[data-letras]').forEach((e) => { e.classList.toggle('ver', quieto.matches); mira.observe(e); });

/* Cambia una palabra en su lugar: la vieja sube y la nueva entra desde abajo. */
function rodar(el, txt) {
  const viejo = el.lastElementChild; if (viejo && viejo.textContent === txt) return;
  const n = document.createElement('span'); n.textContent = txt;
  [...el.children].slice(0, -1).forEach((x) => x.remove());
  const de = el.offsetWidth; el.append(n);
  if (!viejo) return;
  if (quieto.matches) { viejo.remove(); return; }
  viejo.style.position = 'absolute'; const a = n.offsetWidth; viejo.style.position = '';
  const o = { duration: 380, easing: 'cubic-bezier(.22,.8,.2,1)' };
  if (el.id !== 'servNombre') el.animate([{ width: de + 'px' }, { width: a + (de - viejo.offsetWidth) + 'px' }], o);
  viejo.animate([{ transform: 'none' }, { transform: 'translateY(-110%)' }], { ...o, fill: 'forwards' }).finished.then(() => viejo.remove(), () => {});
  n.animate([{ transform: 'translateY(110%)' }, { transform: 'none' }], o);
}

/* ---------- Tablero de planes ---------- */
const rango = $('#etapa'), digitos = [];
{
  const p = $('#precio');
  for (const c of '$000.000') {
    if (c !== '0') { const s = document.createElement('span'); s.textContent = c; if (c === '.') s.id = 'miles'; p.append(s); continue; }
    const d = document.createElement('span'), s = document.createElement('span'); d.className = 'dig'; s.innerHTML = [...'0123456789'].map((x) => `<i>${x}</i>`).join(''); d.append(s); p.append(d); digitos.push(s);
  }
  $('#piezas').innerHTML = [['post', 8], ['hist', 4], ['reel', 3]].map(([k, n]) => `<div class="grupo"><div>${Array.from({ length: n }, (_, i) => `<span class="pz ${k}" style="--i:${i}"></span>`).join('')}</div><p></p></div>`).join('');
}
function pintarTabla() {
  $('#miles').textContent = lang === 'en' ? ',' : '.';
  $('#topes').innerHTML = PLANES.map((x, i) => `<button type="button" data-i="${i}">${t(x.n)}</button>`).join('');
  $('#tabla').innerHTML = PLANES.map((x) => `<tr><th scope="row">${t(x.n)}</th>${(x.c || Array(3).fill(t('A medida'))).map((v) => `<td>${v}</td>`).join('')}<td>${t('Sí')}</td><td>${t(x.an ? 'Sí' : 'No')}</td><td>${x.p ? pesos(x.p) : t('A medida')}${blue && x.p ? `<small>${dolares(x)}</small>` : ''}</td></tr>`).join('');
}
let plan = -1;
function pintarPlan() {
  $('.regla').style.setProperty('--p', `calc(20px + (100% - 40px) * ${etapa / ULT})`);
  const i = Math.round(etapa); if (i === plan) return; plan = i;
  const x = PLANES[i]; rodar($('#nombre'), lang === 'en' ? nombrePlan(x) : x.n); $('#quien').textContent = t(x.q); $('#precioTxt').textContent = alMes(x);
  $('.precio').classList.toggle('amedida', !x.p); rodar($('#usd'), x.p ? dolares(x) : t('según tu proyecto'));
  if (x.p) [...String(x.p)].forEach((d, k) => (digitos[k].style.transform = `translateY(${-d * 10}%)`));
  $$('.grupo').forEach((g, k) => { g.querySelectorAll('.pz').forEach((z, n) => z.classList.toggle('si', !x.c || n < x.c[k])); const que = t(k === 0 ? 'publicaciones' : k === 1 ? 'historias' : x.c && x.c[k] === 1 ? 'reel' : 'reels'); g.lastElementChild.textContent = x.c ? `${x.c[k]} ${que}` : lang === 'en' ? `custom ${que}` : `${que} a medida`; });
  $('#incluye').innerHTML = `<li class="solo-lector">${$$('.grupo p').map((e) => e.textContent).join(', ')}</li><li>${t('Posicionamiento en Meta Ads')}</li><li class="${x.an ? '' : 'no'}">${t(x.an ? 'Análisis y optimización' : 'Sin análisis de resultados')}</li>` + x.x.map((v) => `<li>${t(v)}</li>`).join('');
  $$('.topes button').forEach((b, k) => b.setAttribute('aria-pressed', k === i));
  rango.setAttribute('aria-valuetext', alMes(x));
  const original = t(x.n) === x.n ? '' : ` (${x.n})`;
  $('#consultar').href = `mailto:${MAIL}?subject=${encodeURIComponent(lang === 'en' ? `About the ${nombrePlan(x)}${original}` : 'Consulta por el Plan ' + x.n)}&body=${encodeURIComponent(lang === 'en' ? `Hi Croma, I'm interested in the ${nombrePlan(x)}${original}. Can we schedule a consultation call?` : `Hola Croma, me interesa el Plan ${x.n}. ¿Coordinamos una llamada de diagnóstico?`)}`;
}
let viaje = 0;
function irA(i) {
  cancelAnimationFrame(viaje); const de = etapa, t0 = performance.now(), dur = quieto.matches ? 1 : 420;
  const paso = (t) => { const f = lim((t - t0) / dur); etapa = mezcla(de, i, suave(f)); rango.value = etapa; pintarPlan(); if (f < 1) viaje = requestAnimationFrame(paso); };
  viaje = requestAnimationFrame(paso);
}
rango.addEventListener('input', () => { cancelAnimationFrame(viaje); etapa = +rango.value; pintarPlan(); });
rango.addEventListener('change', () => irA(Math.round(etapa)));
rango.addEventListener('keydown', (e) => {
  const d = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[e.key], f = { Home: 0, End: ULT }[e.key];
  if (d === undefined && f === undefined) return; e.preventDefault(); irA(f ?? lim(plan + d, 0, ULT));
});
$('#topes').addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) irA(+b.dataset.i); });
pintarTabla(); pintarPlan();
function pintarCambio() {
  const p = $('#cambio'); p.hidden = !blue; if (!blue) return;
  const f = new Date(blue.fechaActualizacion).toLocaleDateString(lang === 'en' ? 'en-US' : 'es-AR', { day: 'numeric', month: 'long', timeZone: 'America/Argentina/Buenos_Aires' });
  p.textContent = lang === 'en' ? `Prices are set in Argentine pesos (ARS). The US dollar amount is for reference: ${pesos(blue.venta)} per dollar, ${f}.` : `El precio que vale es el de pesos. El valor en dólares es de referencia: ${pesos(blue.venta)} por dólar, ${f}.`;
}
fetch('https://dolarapi.com/v1/dolares/blue', { signal: AbortSignal.timeout?.(8000), referrerPolicy: 'no-referrer' }).then((r) => (r.ok ? r.json() : null)).then((d) => {
  if (!(d && Number.isFinite(d.venta) && d.venta > 0 && !isNaN(new Date(d.fechaActualizacion)))) return;
  blue = { venta: Math.round(d.venta), fechaActualizacion: d.fechaActualizacion }; pintarTabla(); plan = -1; pintarPlan(); pintarCambio(); medir();
}).catch(() => {}); // Sin cotización quedan solo los pesos.

/* ---------- Servicios: un anillo que gira alrededor de la flor ---------- */
const SERV = [
  ['meta', 'Meta Ads', 'Campañas en Instagram y Facebook para llegar a quienes te pueden comprar.'],
  ['google-ads', 'Google Ads', 'Anuncios que aparecen justo cuando alguien busca lo que vendés.'],
  ['mercado-libre', 'Mercado Ads', 'Publicidad dentro de Mercado Libre para destacar tus productos.'],
  ['tiktok', 'TikTok Ads', 'Videos cortos pensados para que dejen de scrollear.'],
  ['instagram', 'Instagram', 'Posteos, historias y reels con la identidad de tu marca.'],
  ['whatsapp', 'WhatsApp Business', 'Catálogo, respuestas rápidas y difusión para vender conversando.'],
  ['google', 'SEO', 'Posicionamiento orgánico para que te encuentren en Google.'],
  ['youtube', 'YouTube Ads', 'Anuncios en video para el público que ya mira temas como el tuyo.'],
  ['growth', 'Growth', 'Probamos, medimos y escalamos lo que hace crecer tu negocio.'],
  ['linkedin', 'LinkedIn Ads', 'Campañas para venderles a empresas y profesionales.'],
  ['pinterest', 'Pinterest Ads', 'Ideas que inspiran y llevan a tu tienda.'],
  ['google-analytics', 'Google Analytics', 'Medimos qué funciona y de dónde llegan tus clientes.'],
];
const NS = SERV.length, escenario = $('.escenario'), anillo = $('#anillo');
anillo.innerHTML = SERV.map((x, i) => `<button type="button" class="logo" data-i="${i}" aria-label="${x[1]}"><img src="assets/servicios/${x[0]}.svg" alt="" draggable="false"></button>`).join('');
const logos = [...anillo.children];
let giro = -2, giroMeta = 0, elegido = -1, arrastre = null, pausa = 0, ultimoAvance = 0;
const vuelta = (n) => ((n % NS) + NS) % NS;
function mostrarServicio() {
  const i = vuelta(Math.round(giroMeta)); if (i === elegido) return; elegido = i;
  rodar($('#servNombre'), SERV[i][1]); $('#servTexto').textContent = t(SERV[i][2]);
  logos.forEach((l, k) => { l.classList.toggle('elegido', k === i); l.setAttribute('aria-pressed', k === i); });
}
const tocar = () => { pausa = performance.now() + 9000; };
const girarA = (n) => { tocar(); giroMeta = n; mostrarServicio(); };
const irALogo = (i) => { let d = vuelta(i - giroMeta); if (d > NS / 2) d -= NS; girarA(Math.round(giroMeta + d)); };
$('#previo').addEventListener('click', () => girarA(Math.round(giroMeta) - 1));
$('#proximo').addEventListener('click', () => girarA(Math.round(giroMeta) + 1));
anillo.addEventListener('click', (e) => { const l = e.target.closest('.logo'); if (l && e.detail === 0) irALogo(+l.dataset.i); });
anillo.addEventListener('keydown', (e) => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (d) { e.preventDefault(); girarA(Math.round(giroMeta) + d); logos[vuelta(giroMeta)].focus({ preventScroll: true }); } });
// El arrastre sigue al dedo o al mouse, y al soltar cae en el logo más cercano.
for (const zona of [escenario, anillo]) {
  zona.addEventListener('pointerdown', (e) => {
    if (e.button || e.target.closest('.flecha')) return;
    arrastre = { id: e.pointerId, x: e.clientX, x0: e.clientX, v: 0, t: e.timeStamp, logo: e.target.closest('.logo') }; tocar(); zona.setPointerCapture(e.pointerId);
  });
  zona.addEventListener('pointermove', (e) => {
    if (!arrastre || e.pointerId !== arrastre.id) return; const paso = -(e.clientX - arrastre.x) / (radio() * 2 * Math.PI / NS), dt = Math.max(1, e.timeStamp - arrastre.t);
    if (Math.abs(e.clientX - arrastre.x0) < 6 && !arrastre.mueve) return; arrastre.mueve = true;
    giroMeta += paso; giro += paso; arrastre.v = mezcla(arrastre.v, paso / dt, .5); arrastre.x = e.clientX; arrastre.t = e.timeStamp; mostrarServicio();
  });
  const soltar = (e) => {
    if (!arrastre || e.pointerId !== arrastre.id) return; const a = arrastre; arrastre = null;
    if (a.mueve) girarA(Math.round(giroMeta + (e.timeStamp - a.t < 80 ? lim(a.v * 220, -4, 4) : 0))); else if (a.logo && e.type === 'pointerup') irALogo(+a.logo.dataset.i);
  };
  zona.addEventListener('pointerup', soltar); zona.addEventListener('pointercancel', soltar);
}
const radio = () => Math.min(innerWidth * (angosto.matches ? .4 : .37), 580);
function moverAnillo(ahora, s, calma) {
  const sale = lim((q - 6) * 2.4), entra = calma ? +(q > 5.5) : lim((q - 5.6) / .38), ver = entra > 0 && sale < 1;
  anillo.style.visibility = ver ? 'visible' : 'hidden'; if (!ver) return;
  if (!calma && !arrastre && entra === 1 && sale === 0 && ahora > pausa && ahora - ultimoAvance > 2600 && !anillo.matches(':hover, :focus-within')) { ultimoAvance = ahora; giroMeta = Math.round(giroMeta) + 1; mostrarServicio(); }
  if (!arrastre) giro += (giroMeta - giro) * (calma ? 1 : s * .75);
  const R = radio(), alto = innerHeight * (angosto.matches ? .1 : .13);
  logos.forEach((l, i) => {
    // Nacen del centro de la flor, uno tras otro, y se cierran al pasar a los planes.
    const p = suave(entra * 1.7 - i / NS * .7) * (1 - suave(sale)), an = (i - giro) / NS * 2 * Math.PI + (1 - p) * 1.6, z = Math.cos(an), cerca = Math.max(0, 1 - Math.abs(vuelta(i - giro + NS / 2) - NS / 2));
    const x = Math.sin(an) * R * p, y = (z * alto + innerHeight * .03) * p - (1 - p) * innerHeight * .06, e = (.6 + .2 * (z + 1) + .22 * cerca) * p;
    l.style.transform = `translate(-50%,-50%) translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,0) scale(${Math.max(.001, e).toFixed(3)})`;
    l.style.zIndex = z >= 0 ? 3 + Math.round(z * 5) : 0; l.style.opacity = lim(p * 2);
  });
}
mostrarServicio();

/* ---------- Mensaje de contacto ---------- */
const PAL = { a: ['una tienda', 'un café', 'un estudio', 'una marca nueva'], b: ['vender más', 'que me conozcan', 'verme mejor', 'que vuelvan'] }, idx = { a: 0, b: 0 };
function mensaje() {
  $$('.palabra').forEach((b) => { const s = b.dataset.slot, p = t(PAL[s][idx[s]]); rodar(b, p); b.setAttribute('aria-label', `${p}, ${t('cambiar')}`); });
  const a = t(PAL.a[idx.a]), b = t(PAL.b[idx.b]), en = lang === 'en';
  $('#enviar').href = `mailto:${MAIL}?subject=${encodeURIComponent(en ? 'Free consultation' : 'Diagnóstico gratuito')}&body=${encodeURIComponent(en ? `Hi Croma, I have ${a} and I want ${b}. Can we schedule a call?` : `Hola Croma, tengo ${a} y quiero ${b}. ¿Coordinamos una llamada?`)}`;
}
$$('.palabra').forEach((b) => b.addEventListener('click', () => { const s = b.dataset.slot; idx[s] = (idx[s] + 1) % PAL[s].length; mensaje(); }));
mensaje();

/* ---------- Menú: una sola guía que se desliza ---------- */
const guia = $('.guia'), enlaces = $$('.riel a'); let activo = null;
function guiar(a) { enlaces.forEach((e) => e.classList.toggle('on', e === a)); guia.style.opacity = a && a.offsetWidth ? 1 : 0; if (a) { guia.style.width = a.offsetWidth + 'px'; guia.style.transform = `translateX(${a.offsetLeft}px)`; } }
enlaces.forEach((a) => { a.addEventListener('pointerenter', () => guiar(a)); a.addEventListener('focus', () => guiar(a)); });
$('.riel').addEventListener('pointerleave', () => guiar(activo));

/* ---------- Idioma: las letras salen, la flor se cierra, y todo vuelve a abrirse traducido ---------- */
const CIERRE = 1250; let cambios = 0, cambioT0 = -1e9, turno = 0;
const botones = $$('.idioma button'), gota = $('.gota');
const marcarIdioma = () => { botones.forEach((b) => b.setAttribute('aria-pressed', b.lang === lang)); $('.idioma').dataset.l = lang; };
const visibles = () => [...cajas(), ...$$('#quien, #usd, #cambio, #servTexto, .grupo p, #incluye li, .topes button, #tabla td, #tabla th')].filter((e) => { const r = e.getBoundingClientRect(); return r.width && r.bottom > 0 && r.top < innerHeight; });
function traducir() {
  reescribir(); titulares.forEach(([el, es]) => armarLetras(el, t(es)));
  pintarTabla(); plan = -1; pintarPlan(); pintarCambio(); elegido = -1; mostrarServicio(); mensaje(); medir(); if (activo) guiar(activo);
}
function cambiarIdioma(l) {
  if (l === lang) return; const yo = ++turno; fijar(l); marcarIdioma();
  if (quieto.matches) { traducir(); return; }
  gota.animate([{ transform: `translateX(${l === 'en' ? 0 : 38}px)`, width: '38px' }, { transform: 'translateX(0)', width: '76px', offset: .42 }, { transform: `translateX(${l === 'en' ? 38 : 0}px)`, width: '38px' }], { duration: 460, easing: 'cubic-bezier(.22,.8,.2,1)' });
  cambios++; cambioT0 = performance.now();
  const enPantalla = titulares.map(([el]) => el).filter((el) => el.classList.contains('ver')); enPantalla.forEach((el) => el.classList.add('sale'));
  const salen = visibles().map((e, i) => e.animate([{ opacity: 1, transform: 'none' }, { opacity: 0, transform: 'translateY(-.45em)' }], { duration: 220, delay: Math.min(i * 8, 120), easing: 'ease-in', fill: 'forwards' }));
  setTimeout(() => {
    salen.forEach((a) => a.cancel()); if (yo !== turno) return;
    $$('.sale').forEach((el) => el.classList.remove('sale', 'ver')); const anchos = $$('.boton').map((b) => [b, b.offsetWidth]);
    traducir(); void document.body.offsetWidth; enPantalla.forEach((el) => el.classList.add('ver'));
    anchos.forEach(([b, de]) => { const a = b.offsetWidth; if (a !== de) b.animate([{ width: de + 'px' }, { width: a + 'px' }], { duration: 380, easing: 'cubic-bezier(.22,.8,.2,1)' }); });
    visibles().forEach((e, i) => e.animate([{ opacity: 0, transform: 'translateY(.6em)' }, { opacity: 1, transform: 'none' }], { duration: 420, delay: Math.min(i * 16, 260), easing: 'cubic-bezier(.22,.8,.2,1)', fill: 'backwards' }));
  }, 380);
}
botones.forEach((b) => b.addEventListener('click', () => cambiarIdioma(b.lang)));
marcarIdioma();

/* ---------- Película: el scroll es la línea de tiempo ---------- */
const VINO = [.439, .129, .224], ROSA = [1, .871, .949], TINTA = [1, .835, .9];
const escenas = $$('.esc'); let centros = [];
const medir = () => { centros = escenas.map((e) => { const r = e.getBoundingClientRect(), y = r.top + scrollY; return e.classList.contains('servicios') ? [y + innerHeight / 2, y + r.height - innerHeight / 2] : e.classList.contains('planes') ? [y + innerHeight * .42, y + r.height - innerHeight * .4] : [y + r.height / 2, y + r.height / 2]; }); centros[8] = [centros[8][0] - innerHeight * .1, 1e9]; };
new ResizeObserver(medir).observe(document.body); addEventListener('resize', medir); medir();
function posicion() {
  const y = scrollY + innerHeight / 2; if (y <= centros[0][1]) return 0;
  for (let i = 0; i < centros.length; i++) { if (y <= centros[i][1] && y >= centros[i][0]) return i; if (i < 8 && y < centros[i + 1][0]) return i + (y - centros[i][1]) / (centros[i + 1][0] - centros[i][1]); }
  return 8;
}
let render = null; try { render = crearFlor($('#escena')); } catch (e) { console.error(e); }
let q = posicion(), px = 0, pz = 9, tx = 0, tz = 9, mx = 0, my = 0, gx = 0, gy = 0, antes = 0, ini = 0, tema = '';
addEventListener('pointermove', (e) => { if (e.pointerType === 'touch') return; gx = e.clientX / innerWidth * 2 - 1; gy = e.clientY / innerHeight * 2 - 1; tx = gx * 4.4; tz = mezcla(-5, 2.6, lim((gy + .1) / 1.1)); }, { passive: true });
const textos = $$('.txt'), pal = $$('.hero .l2 b'), raiz = document.documentElement.style;
if (lang === 'en') traducir();
function cuadro(ahora) {
  if (!ini) ini = ahora; const dt = Math.min(64, ahora - antes || 16); antes = ahora;
  const calma = quieto.matches, s = calma ? 1 : 1 - Math.exp(-dt / 130), seg = calma ? 0 : ahora / 1000;
  q += (posicion() - q) * s; etapaVista += (etapa - etapaVista) * (calma ? 1 : 1 - Math.exp(-dt / 150));
  px += (tx - px) * s * .6; pz += (tz - pz) * s * .6; mx += (gx - mx) * s * .5; my += (gy - my) * s * .5;
  const K = claves(), i = Math.min(7, Math.floor(q)), f = suave((q - i - .1) / .8), e = mezclar(K[i], K[i + 1], f);
  if (i === 4) { e.dist = Math.exp(mezcla(Math.log(K[4].dist), Math.log(K[5].dist), f)); }
  if (i === 5) { e.dist = mezcla(K[5].dist, K[6].dist, Math.pow(f, 1.6)); }
  // Apertura: las palabras se separan y la planta crece en el hueco.
  const a = calma ? 1 : suave((ahora - ini - 350) / 2300), hero = lim(1 - q * 1.6);
  if (q < 1) { e.h *= mezcla(.12, 1, a); e.fs *= suave(a * 1.4 - .3); e.open *= suave(a * 1.8 - .8); e.leaf *= a; }
  if (hero > 0) { const en = lang === 'en', g = (angosto.matches ? .5 * (1 - hero) : (en ? .17 : .19) * suave(a * 1.3) * mezcla(1.5, 1, hero)) * innerWidth; pal[0].style.transform = `translate(${-g * (angosto.matches || en ? 1 : .8)}px,${-q * 40}vh)`; pal[1].style.transform = `translate(${g * (angosto.matches || en ? 1 : 1.3)}px,${-q * 40}vh)`; }
  textos.forEach((el, j) => (el.style.opacity = calma ? 1 : lim(1 - (Math.abs(q - j - 1) - .3) / .2)));
  const n = suave((e.noche - .32) / .36);
  const base = VINO.map((v, k) => mezcla(ROSA[k], v, n)); e.base = base; e.ink = TINTA.map((v, k) => mezcla(VINO[k], v, n));
  raiz.setProperty('--fondo', `rgb(${base.map((v) => Math.round(v * 255)).join(' ')})`);
  const nt = n > .5 ? '#fff' : '#702139'; if (nt !== tema) { tema = nt; raiz.setProperty('--tinta', nt); }
  e.px = px; e.pz = pz; e.spin = calma ? .4 : seg * .06 + q * .9;
  const c = lim((ahora - cambioT0) / CIERRE); if (cambios) { e.spin += 1.05 * (cambios - 1 + suave(c)); e.open *= 1 - .8 * Math.sin(Math.PI * c); }
  e.yaw += mx * .16 * (i === 5 || i === 4 ? 1 - f * .8 : 1); e.pitch += -my * .05 + .02;
  if (render) render(e, seg);
  moverAnillo(ahora, s, calma);
  const o = q < .6 ? null : q < 5.4 ? enlaces[0] : q < 6.5 ? enlaces[1] : q < 7.5 ? enlaces[2] : enlaces[3]; if (o !== activo) { activo = o; if (!$('.riel:hover')) guiar(o); }
  requestAnimationFrame(cuadro);
}
document.fonts.ready.then(() => { medir(); $$('.hero [data-letras]').forEach((e) => e.classList.add('ver')); requestAnimationFrame(cuadro); });
