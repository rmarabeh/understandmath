/*
  Latest updates shown on the home page, newest first. The page shows the first five.
  To announce something, add an entry at the top: date as YYYY-MM-DD, the text in every
  language, and optionally the address of the page it is about.
*/
const SITE_UPDATES = [
  { date: '2026-12-28', text: T(
    'The whole site is now available in French.',
    'أصبح الموقع كله متاحاً بالفرنسية.',
    'Todo el sitio está disponible en francés.', 'Tout le site est désormais disponible en français.') },
  { date: '2026-12-28', text: T(
    'The whole site is now available in Spanish.',
    'أصبح الموقع كله متاحاً بالإسبانية.',
    'Todo el sitio está disponible en español.', 'Tout le site est désormais disponible en espagnol.') },
  { date: '2026-12-28', href: '#lesson/trigonometric-functions', text: T(
    'The sine wave now marks the known angles, with new unit circle examples.',
    'يُظهر منحنى الجيب الآن الزوايا الشهيرة، مع أمثلة جديدة على دائرة الوحدة.',
    'La onda del seno ahora marca los ángulos notables, con nuevos ejemplos del círculo unitario.', 'La courbe du sinus indique désormais les angles remarquables, avec de nouveaux exemples sur le cercle trigonométrique.') },
  { date: '2026-12-28', href: '#history', text: T(
    'Read 15 new stories from the history of mathematics.',
    'اقرأ 15 قصة جديدة من تاريخ الرياضيات.',
    'Lee 15 nuevas historias de la historia de las matemáticas.', 'Lisez 15 nouveaux récits de l’histoire des mathématiques.') },
  { date: '2026-12-28', href: '#lessons', text: T(
    'Seven learning paths show which lesson to take next.',
    'سبعة مسارات تعلّم توضّح لك الدرس التالي.',
    'Siete rutas de aprendizaje te muestran qué lección sigue.', 'Sept parcours d’apprentissage vous indiquent la leçon suivante.') },
  { date: '2026-12-27', href: '#lesson/angles-triangles', text: T(
    'New worked examples cover the angles of a triangle, circle area and dividing by a fraction.',
    'أمثلة محلولة جديدة عن زوايا المثلث ومساحة الدائرة والقسمة على كسر.',
    'Nuevos ejemplos resueltos sobre los ángulos de un triángulo, el área del círculo y la división entre una fracción.', 'De nouveaux exemples résolus portent sur les angles d’un triangle, l’aire du disque et la division par une fraction.') }
];

function renderUpdates() {
  const date = new Intl.DateTimeFormat(language, { dateStyle: 'long', timeZone: 'UTC' });
  $('updates-list').innerHTML = SITE_UPDATES.slice(0, 5).map(update => {
    const text = esc(L(update.text));
    return `<li><time datetime="${update.date}">${esc(date.format(new Date(update.date)))}</time>
      ${update.href ? `<a href="${esc(update.href)}">${text}</a>` : `<span>${text}</span>`}</li>`;
  }).join('');
}

const NEWSLETTER_TEXT = {
  sending: T('Signing you up…', 'جارٍ تسجيل اشتراكك…', 'Registrando tu suscripción…', 'Inscription en cours…'),
  sent: T('Thank you. Your email is on the list.', 'شكراً لك. أُضيف بريدك إلى القائمة.', 'Gracias. Tu correo está en la lista.', 'Merci. Votre adresse e-mail est dans la liste.'),
  invalid: T('Check the email address.', 'تحقّق من عنوان البريد الإلكتروني.', 'Revisa la dirección de correo.', 'Vérifiez l’adresse e-mail.'),
  unavailable: T('We couldn’t sign you up. Please try again.', 'لم نتمكن من تسجيل اشتراكك. حاول مرة أخرى.', 'No pudimos registrar tu suscripción. Inténtalo de nuevo.', 'Nous n’avons pas pu vous inscrire. Réessayez.')
};

/** Sign-ups are collected by Netlify Forms. Netlify removes data-netlify from the form when it
    connects it, so the box stays hidden on copies of the site that have nowhere to send an address. */
function initNewsletter() {
  const form = $('newsletter-form');
  if (form.hasAttribute('data-netlify')) return;
  const status = $('newsletter-status');
  const send = $('newsletter-send');
  let state;
  const refresh = () => { status.textContent = state ? L(NEWSLETTER_TEXT[state]) : ''; };
  const show = next => { state = next; refresh(); };
  $('lang').addEventListener('change', refresh);
  $('newsletter').hidden = false;

  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (send.disabled) return;
    form.elements.language.value = language;
    form.elements.email.value = form.elements.email.value.trim();
    if (!form.elements.email.value || !form.checkValidity()) return show('invalid');
    const body = new URLSearchParams(new FormData(form));
    body.set('form-name', form.getAttribute('name'));
    send.disabled = true;
    show('sending');
    try {
      const response = await fetch('/', { method: 'POST', body, signal: AbortSignal.timeout(15000) });
      if (!response.ok) throw new Error('Sign-up failed');
      form.reset();
      show('sent');
    } catch (_) {
      show('unavailable');
    } finally {
      send.disabled = false;
    }
  });
}
