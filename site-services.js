const SITE_SERVICE_TEXT = {
  emailDraft: T('Your email app will open with a draft. Send it there when ready.', 'سيفتح تطبيق البريد مسوّدة. أرسلها منه عندما تكون جاهزة.'),
  visitsUnavailable: T('Visit count is temporarily unavailable.', 'عدد الزيارات غير متاح مؤقتاً.'),
  sending: T('Sending…', 'جارٍ الإرسال…'),
  sent: T('Your feedback was sent.', 'أُرسلت ملاحظاتك.'),
  invalid: T('Enter a message and check the optional email address.', 'اكتب رسالة وتحقّق من عنوان البريد الإلكتروني الاختياري.'),
  limit: T('The feedback form has reached its daily limit. Please try again tomorrow.', 'بلغ النموذج حد الإرسال اليومي. حاول مرة أخرى غداً.'),
  unavailable: T('We couldn’t confirm delivery. Your message is still here. Please try again.', 'لم نتمكن من تأكيد الإرسال. ما زالت رسالتك هنا. حاول مرة أخرى.')
};

function initSiteServices() {
  const endpoint = $('site-services').dataset.endpoint.trim();
  const visits = $('site-visits');
  const count = $('site-visit-count');
  const form = $('site-feedback');
  const feedback = $('site-feedback-status');
  let countValue;
  let feedbackStatus;
  let previousSubmission = {};

  function refreshText() {
    if (Number.isSafeInteger(countValue)) count.textContent = new Intl.NumberFormat(language).format(countValue);
    feedback.textContent = feedbackStatus ? L(SITE_SERVICE_TEXT[feedbackStatus]) : '';
    $('site-visits-error').textContent = countValue === null ? L(SITE_SERVICE_TEXT.visitsUnavailable) : '';
  }
  $('lang').addEventListener('click', refreshText);

  if (!/^https:\/\/script\.google\.com\/macros\/s\/[A-Za-z0-9_-]+\/exec$/.test(endpoint)) {
    const send = $('site-feedback-send');
    const setDraftLabel = () => {
      send.textContent = L(T('Open email draft', 'افتح مسوّدة بريد'));
    };
    form.hidden = false;
    setDraftLabel();
    $('lang').addEventListener('click', setDraftLabel);
    form.addEventListener('submit', event => {
      event.preventDefault();
      const fields = new FormData(form);
      const message = fields.get('message').trim();
      if (!message) {
        feedbackStatus = 'invalid';
        refreshText();
        return;
      }
      const reply = fields.get('reply').trim();
      const contact = document.querySelector('.contact-email').href;
      const body = reply ? message + '\n\n' + L(T('Reply to', 'عنوان الرد')) + ' ' + reply : message;
      const subject = L(T('Understand Math feedback', 'ملاحظات على موقع افهم الرياضيات'));
      feedbackStatus = 'emailDraft';
      refreshText();
      location.href = contact + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
    });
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
    const { count: total } = await request(counted ? undefined : { action: 'visit', id: sessionId });
    if (!Number.isSafeInteger(total) || total < 0) throw new Error('Invalid visit total');
    try { sessionStorage.setItem('um.countedEndpoint', endpoint); } catch (_) { /* Storage is optional. */ }
    countValue = total;
    visits.hidden = false;
    refreshText();
  }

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
