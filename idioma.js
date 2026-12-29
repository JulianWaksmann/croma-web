// El español es el texto original; acá va su traducción. Para cambiar un texto en español, actualizar también su clave.
const EN = {
  'Croma Marketing · Hacemos florecer tu marca': 'Croma Marketing · We make your brand bloom',
  'Estrategia, contenido y diseño. Acompañamos el crecimiento orgánico de tu marca desde sus primeras raíces hasta su máxima floración.': 'Strategy, content and design. We nurture your brand’s organic growth, from its first roots to full bloom.',
  'Ir a los planes': 'Skip to plans', 'Croma Marketing, inicio': 'Croma Marketing, home', 'Secciones': 'Sections',
  'Método': 'Method', 'Servicios': 'Services', 'Planes': 'Plans', 'Contacto': 'Contact',
  'Hacemos florecer tu marca': 'We make your brand bloom', 'Hacemos': 'We make', 'florecer': 'your', 'tu': 'brand', 'marca': 'bloom',
  'Acompañamos el crecimiento orgánico de tu marca desde sus primeras raíces hasta su máxima floración.': 'We nurture your brand’s organic growth, from its first roots to full bloom.',
  'Pedir diagnóstico gratuito': 'Get a free consultation',
  'Diagnóstico': 'Discovery', 'Escuchamos': 'We listen', 'Una reunión inicial para entender la esencia y las metas de tu negocio.': 'A first meeting to understand what your business stands for and where it wants to go.',
  'Estrategia': 'Strategy', 'Trazamos': 'We plan', 'Definimos pilares, tono de voz y calendario de contenidos.': 'We define your content pillars, tone of voice and content calendar.',
  'Creación': 'Creation', 'Creamos': 'We create', 'Diseño, redacción y producción del contenido, siempre con tu aprobación.': 'Design, copywriting and content production, always with your approval.',
  'Análisis': 'Analytics', 'Medimos': 'We measure', 'Miramos los resultados y optimizamos la pauta de forma continua.': 'We track results and keep optimizing your ads.',
  'Donde están tus clientes': 'Where your customers are', 'Servicio anterior': 'Previous service', 'Servicio siguiente': 'Next service',
  'Campañas en Instagram y Facebook para llegar a quienes te pueden comprar.': 'Instagram and Facebook campaigns that reach people likely to buy from you.',
  'Anuncios que aparecen justo cuando alguien busca lo que vendés.': 'Ads that show up right when someone searches for what you sell.',
  'Publicidad dentro de Mercado Libre para destacar tus productos.': 'Advertising inside Mercado Libre that makes your products stand out.',
  'Videos cortos pensados para que dejen de scrollear.': 'Short videos made to stop the scroll.',
  'Posteos, historias y reels con la identidad de tu marca.': 'Posts, stories and reels with your brand’s identity.',
  'Catálogo, respuestas rápidas y difusión para vender conversando.': 'Catalog, quick replies and broadcasts to sell through conversation.',
  'Posicionamiento orgánico para que te encuentren en Google.': 'Organic rankings so people find you on Google.',
  'Anuncios en video para el público que ya mira temas como el tuyo.': 'Video ads for people already watching topics like yours.',
  'Probamos, medimos y escalamos lo que hace crecer tu negocio.': 'We test, measure and scale what grows your business.',
  'Campañas para venderles a empresas y profesionales.': 'Campaigns to sell to companies and professionals.',
  'Ideas que inspiran y llevan a tu tienda.': 'Ideas that inspire and lead to your store.',
  'Medimos qué funciona y de dónde llegan tus clientes.': 'We measure what works and where your customers come from.',
  '¿Cuánto querés crecer?': 'How far will you grow?', 'por mes': 'ARS per month', 'Etapa de tu marca': 'Your brand’s stage',
  'Brote': 'Sprout', 'Capullo': 'Bud', 'Vivero': 'Nursery', 'Florecer': 'Bloom', 'Raíz': 'Root',
  'Para marcas emergentes que dan sus primeros pasos.': 'For emerging brands taking their first steps.', 'Para emprendimientos en etapa de consolidación.': 'For businesses finding their footing.', 'Gestión integral del ecosistema digital.': 'Full management of your digital ecosystem.',
  'Para empresas que necesitan un plan propio.': 'For companies that need a plan of their own.', 'A medida': 'Custom', 'a medida': 'custom', 'según tu proyecto': 'based on your project', 'Elegís los servicios que necesitás': 'You choose the services you need', 'Presupuesto según tus objetivos': 'A quote based on your goals',
  'Redacción de textos y hashtags': 'Copy and hashtags', 'Publicación en fechas clave': 'Posting on key dates', 'Flexibilidad de formatos': 'Flexible formats', 'Planificación de contenido': 'Content planning', 'Calendario de contenidos': 'Content calendar', 'Dirección creativa': 'Creative direction',
  'publicaciones': 'posts', 'historias': 'stories', 'reel': 'reel', 'reels': 'reels',
  'Posicionamiento en Meta Ads': 'Meta Ads positioning', 'Análisis y optimización': 'Analytics and optimization', 'Sin análisis de resultados': 'No results analysis',
  'Consultar por este plan': 'Ask about this plan', 'Comparar los seis planes': 'Compare all six plans', 'Comparativa de planes': 'Plan comparison',
  'Publicaciones': 'Posts', 'Historias': 'Stories', 'Por mes': 'ARS per month', 'Sí': 'Yes', 'No': 'No',
  'Todos los planes incluyen diseño, copywriting, programación y estrategia inicial, y se adaptan a tu marca. La inversión publicitaria corre por cuenta del cliente. ¿Querés sumar Google Ads, Mercado Ads u otro servicio? Te armamos un presupuesto a medida.': 'Every plan includes design, copywriting, scheduling and an initial strategy, and adapts to your brand. Ad spend is paid by the client. Want to add Google Ads, Mercado Ads or another service? We’ll put together a custom quote.',
  'Hola Croma, tengo': 'Hi Croma, I have', 'y quiero': 'and I want',
  'una tienda': 'a shop', 'un café': 'a café', 'un estudio': 'a studio', 'una marca nueva': 'a new brand',
  'vender más': 'to sell more', 'que me conozcan': 'to get known', 'verme mejor': 'to look better', 'que vuelvan': 'repeat clients', 'cambiar': 'change',
  'Tocá las palabras rosas para armar tu mensaje. La llamada de diagnóstico es gratuita.': 'Tap the pink words to build your message. The consultation call is free.',
  'Enviar este mensaje': 'Send this message',
};
const guardado = () => { try { return localStorage.getItem('croma-idioma'); } catch { return null; } };
const pedido = new URLSearchParams(location.search).get('lang') || guardado();
export let lang = pedido === 'en' ? 'en' : 'es';
export const t = (es) => (lang === 'en' ? EN[es] ?? es : es);
export function fijar(l) {
  lang = l; try { localStorage.setItem('croma-idioma', l); } catch {}
  const u = new URL(location.href); if (l === 'en') u.searchParams.set('lang', 'en'); else u.searchParams.delete('lang'); history.replaceState(null, '', u);
}
// Textos fijos de la página: se guardan una vez en español y se reescriben al cambiar.
const nodos = [], atributos = [];
export function registrar() {
  const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT); const lista = []; while (w.nextNode()) lista.push(w.currentNode);
  for (const n of lista) {
    const es = n.data.trim(); if (!(es in EN || es === 'Plan') || n.parentElement.closest('[data-letras], script')) continue;
    let caja = n.parentElement;
    if (caja.matches('.boton')) { const s = document.createElement('span'); s.className = 'txtBoton'; n.replaceWith(s); s.append(n); caja = s; }
    nodos.push({ n, es, a: n.data.match(/^\s*/)[0], b: n.data.match(/\s*$/)[0], plan: es === 'Plan' && caja.matches('.nombre') });
  }
  document.querySelectorAll('[aria-label]').forEach((e) => { const es = e.getAttribute('aria-label'); if (es in EN && !e.matches('h2')) atributos.push([e, es]); });
}
export function reescribir() {
  document.documentElement.lang = lang === 'en' ? 'en' : 'es-AR';
  for (const x of nodos) x.n.data = x.plan && lang === 'en' ? '' : x.a + t(x.es) + x.b;
  for (const [e, es] of atributos) e.setAttribute('aria-label', t(es));
  document.title = t('Croma Marketing · Hacemos florecer tu marca');
  document.querySelector('meta[name=description]').content = t('Estrategia, contenido y diseño. Acompañamos el crecimiento orgánico de tu marca desde sus primeras raíces hasta su máxima floración.');
}
export const cajas = () => [...new Set(nodos.map((x) => x.n.parentElement))];
export const falta = (es) => !(es in EN);
