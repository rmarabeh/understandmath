/*
  News by email. apps-script/Code.gs stores the addresses, asks each person to confirm, and sends
  the news. The box shows only when the deployed service says it supports sign-ups. Links in the
  messages open the home page with ?news=confirm or ?news=unsubscribe and a signed token.
*/
const NEWSLETTER_TEXT = {
  confirmIntro: T('Press the button to confirm that you want news from the site.', 'اضغط الزر لتأكيد رغبتك في تلقي أخبار الموقع.', 'Pulsa el botón para confirmar que quieres recibir noticias del sitio.', 'Appuyez sur le bouton pour confirmer que vous voulez recevoir les nouvelles du site.'),
  confirm: T('Confirm my subscription', 'تأكيد الاشتراك', 'Confirmar mi suscripción', 'Confirmer mon abonnement'),
  confirmed: T('You’re subscribed. We’ll write when there is something new.', 'تم اشتراكك. سنكتب إليك عند إضافة أي جديد.', 'Tu suscripción está confirmada. Te escribiremos cuando haya algo nuevo.', 'Votre abonnement est confirmé. Nous vous écrirons quand il y aura du nouveau.'),
  unsubscribeIntro: T('Press the button to stop receiving news from the site.', 'اضغط الزر لإيقاف رسائل الموقع.', 'Pulsa el botón para dejar de recibir noticias del sitio.', 'Appuyez sur le bouton pour ne plus recevoir les nouvelles du site.'),
  unsubscribe: T('Unsubscribe', 'إلغاء الاشتراك', 'Darme de baja', 'Me désabonner'),
  unsubscribed: T('You’re unsubscribed and your address was deleted.', 'أُلغي اشتراكك وحُذف عنوانك.', 'Te diste de baja y se eliminó tu dirección.', 'Vous êtes désabonné et votre adresse a été supprimée.'),
  sending: T('Sending…', 'جارٍ الإرسال…', 'Enviando…', 'Envoi…'),
  sent: T('Almost done. Open the message we sent you and confirm. If you don’t see it, check your spam folder.', 'بقيت خطوة واحدة. افتح الرسالة التي أرسلناها إليك وأكّد اشتراكك. إن لم تجدها فابحث في البريد غير المرغوب.', 'Falta un paso. Abre el mensaje que te enviamos y confirma. Si no lo ves, revisa la carpeta de spam.', 'Encore une étape. Ouvrez le message que nous vous avons envoyé et confirmez. S’il n’apparaît pas, regardez dans les indésirables.'),
  invalid: T('Check the email address.', 'تحقّق من عنوان البريد الإلكتروني.', 'Revisa la dirección de correo.', 'Vérifiez l’adresse e-mail.'),
  expired: T('This link no longer works. Enter your email on the home page to get a new one.', 'لم يعد هذا الرابط صالحاً. اكتب بريدك في الصفحة الرئيسية لتحصل على رابط جديد.', 'Este enlace ya no funciona. Escribe tu correo en la página de inicio para recibir otro.', 'Ce lien ne fonctionne plus. Saisissez votre adresse sur la page d’accueil pour en recevoir un autre.'),
  limit: T('We can’t accept more sign-ups today. Please try again tomorrow.', 'لا يمكننا قبول اشتراكات أخرى اليوم. حاول مرة أخرى غداً.', 'Hoy no podemos aceptar más suscripciones. Inténtalo de nuevo mañana.', 'Nous ne pouvons plus accepter d’inscriptions aujourd’hui. Veuillez réessayer demain.'),
  unavailable: T('Something went wrong. Please try again.', 'حدث خطأ. حاول مرة أخرى.', 'Algo salió mal. Inténtalo de nuevo.', 'Un problème est survenu. Veuillez réessayer.')
};

/** The action and token of a link opened from a message, or null. */
function newsletterLink() {
  const params = new URLSearchParams(location.search);
  const action = params.get('news'), token = params.get('token');
  return token && ['confirm', 'unsubscribe'].includes(action) ? { action, token } : null;
}

function initNewsletter(request) {
  if (!$('newsletter').hidden) return;
  const link = newsletterLink();
  const form = $('newsletter-form');
  const act = $('newsletter-act');
  const send = link ? act : $('newsletter-send');
  let status;

  function refresh() {
    $('newsletter-status').textContent = status ? L(NEWSLETTER_TEXT[status]) : '';
    if (!link) return;
    $('newsletter-text').textContent = L(NEWSLETTER_TEXT[link.action + 'Intro']);
    act.textContent = L(NEWSLETTER_TEXT[link.action]);
  }
  const show = next => { status = next; refresh(); };

  async function submit(payload, done) {
    send.disabled = true;
    show('sending');
    try {
      const result = await request({ id: crypto.randomUUID(), ...payload });
      if (result.done !== true) {
        return show(['invalid', 'limit', 'expired'].includes(result.error) ? result.error : 'unavailable');
      }
      show(done);
      return true;
    } catch (_) {
      show('unavailable');
    } finally {
      send.disabled = false;
    }
  }

  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (send.disabled) return;
    const { email, website } = form.elements;
    email.value = email.value.trim();
    if (!email.value || !email.checkValidity()) return show('invalid');
    if (await submit({ action: 'subscribe', email: email.value, language, website: website.value }, 'sent')) form.reset();
  });
  act.addEventListener('click', async () => {
    if (!await submit(link, link.action === 'confirm' ? 'confirmed' : 'unsubscribed')) return;
    act.hidden = true;
    $('newsletter-text').hidden = true;
    // Drop the used token so that a reload or a copied address doesn't carry it.
    const url = new URL(location.href);
    url.searchParams.delete('news');
    url.searchParams.delete('token');
    history.replaceState(history.state, '', url);
  });

  $('lang').addEventListener('change', refresh);
  form.hidden = Boolean(link);
  act.hidden = !link;
  $('newsletter').hidden = false;
  refresh();
  if (link) $('newsletter').scrollIntoView({ block: 'center' });
}
