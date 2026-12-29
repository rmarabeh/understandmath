const SITE_SERVICE_TEXT = {
  notConfigured: T('The suggestion box is unavailable until the feedback service is connected.', 'صندوق الاقتراحات غير متاح حتى تُربط خدمة الملاحظات.', 'El buzón de sugerencias no estará disponible hasta que se conecte el servicio de comentarios.', 'La boîte à suggestions n’est pas disponible tant que le service n’est pas connecté.'),
  visitsUnavailable: T('Visit count is temporarily unavailable.', 'عدد الزيارات غير متاح مؤقتاً.', 'El contador de visitas no está disponible por el momento.', 'Le nombre de visites est temporairement indisponible.'),
  sending: T('Sending…', 'جارٍ الإرسال…', 'Enviando…', 'Envoi…'),
  sent: T('Your feedback was sent.', 'أُرسلت ملاحظاتك.', 'Tus comentarios se enviaron.', 'Votre message a été envoyé.'),
  invalid: T('Enter a message and check the optional email address.', 'اكتب رسالة وتحقّق من عنوان البريد الإلكتروني الاختياري.', 'Escribe un mensaje y revisa la dirección de correo opcional.', 'Écrivez un message et vérifiez l’adresse e-mail facultative.'),
  limit: T('The feedback form has reached its daily limit. Please try again tomorrow.', 'بلغ النموذج حد الإرسال اليومي. حاول مرة أخرى غداً.', 'El formulario de comentarios alcanzó su límite diario. Inténtalo de nuevo mañana.', 'Le formulaire a atteint sa limite quotidienne. Veuillez réessayer demain.'),
  unavailable: T('We couldn’t confirm delivery. Your message is still here. Please try again.', 'لم نتمكن من تأكيد الإرسال. ما زالت رسالتك هنا. حاول مرة أخرى.', 'No pudimos confirmar el envío. Tu mensaje sigue aquí. Inténtalo de nuevo.', 'Nous n’avons pas pu confirmer l’envoi. Votre message est toujours là. Veuillez réessayer.')
};

function initSiteServices() {
  const endpoint = $('site-services').dataset.endpoint.trim();
  const visits = $('site-visits');
  const count = $('site-visit-count');
  const digits = $('site-visit-digits');
  const form = $('site-feedback');
  const feedback = $('site-feedback-status');
  let countValue;
  let feedbackStatus;
  let previousSubmission = {};

  function refreshText() {
    if (Number.isSafeInteger(countValue)) {
      count.textContent = new Intl.NumberFormat(language).format(countValue);
      const padded = new Intl.NumberFormat(language, { minimumIntegerDigits: 4, useGrouping: false }).format(countValue);
      digits.replaceChildren(...Array.from(padded, value => {
        const cell = document.createElement('span');
        cell.textContent = value;
        return cell;
      }));
    }
    feedback.textContent = feedbackStatus ? L(SITE_SERVICE_TEXT[feedbackStatus]) : '';
    $('site-visits-error').textContent = countValue === null ? L(SITE_SERVICE_TEXT.visitsUnavailable) : '';
  }
  $('lang').addEventListener('click', refreshText);

  if (!/^https:\/\/script\.google\.com\/macros\/s\/[A-Za-z0-9_-]+\/exec$/.test(endpoint)) {
    feedbackStatus = 'notConfigured';
    refreshText();
    return;
  }

  const request = async (payload) => {
    const url = payload ? endpoint : endpoint + '?action=visits';
    const response = await fetch(url, {
      method: payload ? 'POST' : 'GET',
      body: payload ? JSON.stringify(payload) : undefined,
      credentials: 'omit',
      cache: 'no-store',
      signal: AbortSignal.timeout(15000)
    });
    if (!response.ok) throw new Error('Request failed');
    return response.json();
  };

  async function loadCount() {
    let sessionId;
    let counted;
    try {
      sessionId = sessionStorage.getItem('um.visitId');
      counted = sessionStorage.getItem('um.countedEndpoint') === endpoint;
    } catch (_) { /* Storage is optional. */ }
    if (!sessionId) {
      sessionId = crypto.randomUUID();
      try { sessionStorage.setItem('um.visitId', sessionId); } catch (_) { /* Storage is optional. */ }
    }
    const { count: total, newsletter } = await request(counted ? undefined : { action: 'visit', id: sessionId });
    if (newsletter === true) initNewsletter(request);
    if (!Number.isSafeInteger(total) || total < 0) throw new Error('Invalid visit total');
    try { sessionStorage.setItem('um.countedEndpoint', endpoint); } catch (_) { /* Storage is optional. */ }
    countValue = total;
    visits.hidden = false;
    refreshText();
  }

  if (newsletterLink()) initNewsletter(request);
  loadCount().catch(() => {
    countValue = null;
    refreshText();
  });

  form.hidden = false;
  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    const send = $('site-feedback-send');
    if (send.disabled) return;
    const fields = new FormData(form);
    const message = fields.get('message').trim();
    const reply = fields.get('reply').trim();
    if (!message) {
      feedbackStatus = 'invalid';
      refreshText();
      return;
    }
    if (message !== previousSubmission.message || reply !== previousSubmission.reply) {
      previousSubmission = { id: crypto.randomUUID(), message, reply };
    }

    send.disabled = true;
    feedbackStatus = 'sending';
    refreshText();
    try {
      const result = await request({ action: 'feedback', ...previousSubmission, website: fields.get('website') });
      if (result.sent === true) {
        // Preserve edits a reader made while the previous message was sending.
        if (form.elements.message.value.trim() === message && form.elements.reply.value.trim() === reply) form.reset();
        previousSubmission = {};
        feedbackStatus = 'sent';
      } else {
        feedbackStatus = ['invalid', 'limit'].includes(result.error) ? result.error : 'unavailable';
      }
    } catch (_) {
      feedbackStatus = 'unavailable';
    } finally {
      send.disabled = false;
      refreshText();
    }
  });
}
