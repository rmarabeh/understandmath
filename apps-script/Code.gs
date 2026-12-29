/* ===== News for subscribers =====
   1. Write the news below. Leave a language empty to send its readers the first one you filled in.
   2. Save, choose testNews above and press Run. The message comes only to you.
   3. Choose sendNews and press Run. If the log says some people are left, run it again tomorrow.
      Nobody gets the same news twice. listSubscribers shows who is subscribed. */
const NEWS = {
  ar: { subject: '', text: `` },
  en: { subject: '', text: `` },
  es: { subject: '', text: `` },
  fr: { subject: '', text: `` }
};

const SITE_URL = 'https://understandmath.raedmaraabeh.workers.dev/';
const MAX_CONFIRMATIONS_PER_DAY = 40;
const MAX_SUBSCRIBERS = 2000;
const CONFIRM_DAYS = 7;
// Google limits how many people a personal account can write to in a day. News leaves this many for the site's forms.
const MAIL_RESERVE = 10;
const MAX_FEEDBACK_PER_DAY = 30;
const CACHE_SECONDS = 21600;

function doGet(e) {
  if (e.parameter.action !== 'visits') return respond_({ error: 'invalid' });
  return respond_({ count: readVisits_(PropertiesService.getScriptProperties()), newsletter: true });
}

function doPost(e) {
  try {
    const body = e.postData && e.postData.contents;
    if (!body || body.length > 15000) return respond_({ error: 'invalid' });
    const request = JSON.parse(body);
    if (!request || typeof request !== 'object' ||
        typeof request.id !== 'string' ||
        !/^[a-f0-9-]{36}$/i.test(request.id)) {
      return respond_({ error: 'invalid' });
    }
    if (request.action === 'visit') return respond_(recordVisit_(request.id));
    if (request.action === 'feedback') return respond_(sendFeedback_(request));
    if (request.action === 'subscribe') return respond_(subscribe_(request));
    if (request.action === 'confirm') return respond_(confirm_(request.token));
    if (request.action === 'unsubscribe') return respond_(unsubscribe_(request.token));
    return respond_({ error: 'invalid' });
  } catch (error) {
    // Feedback may contain personal information. Log no request contents.
    return respond_({ error: 'unavailable' });
  }
}

function readVisits_(properties) {
  return Number(properties.getProperty('TOTAL_VISITS')) || 0;
}

function recordVisit_(id) {
  return withLock_((properties, cache) => {
    const key = 'visit:' + id;
    let count = readVisits_(properties);
    if (!cache.get(key)) {
      count += 1;
      properties.setProperty('TOTAL_VISITS', String(count));
      cache.put(key, '1', CACHE_SECONDS);
    }
    return { count, newsletter: true };
  });
}

function sendFeedback_({ id, reply, message, website }) {
  if (website || typeof message !== 'string' || typeof reply !== 'string') return { error: 'invalid' };
  const text = message.trim();
  const email = reply.trim();
  if (!text || text.length > 3000 || email.length > 254 ||
      (email && !/^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(email))) {
    return { error: 'invalid' };
  }

  return withLock_((properties, cache) => {
    const key = 'feedback:' + id;
    if (cache.get(key)) return { sent: true };

    const recipient = properties.getProperty('FEEDBACK_RECIPIENT');
    if (!recipient) return { error: 'unavailable' };

    const today = new Date().toISOString().slice(0, 10);
    const lastDay = properties.getProperty('FEEDBACK_DAY');
    const sent = lastDay === today ? Number(properties.getProperty('FEEDBACK_SENT')) || 0 : 0;
    if (sent >= MAX_FEEDBACK_PER_DAY || MailApp.getRemainingDailyQuota() < 1) return { error: 'limit' };

    const mail = {
      to: recipient,
      subject: 'Understand Math website feedback',
      body: text
    };
    if (email) mail.replyTo = email;
    MailApp.sendEmail(mail);
    cache.put(key, '1', CACHE_SECONDS);
    properties.setProperties({ FEEDBACK_DAY: today, FEEDBACK_SENT: String(sent + 1) });
    return { sent: true };
  });
}

const MAIL_TEXT = {
  en: {
    dir: 'ltr', name: 'Understand Math', subject: 'Confirm your subscription',
    text: 'Someone, probably you, asked to receive news from Understand Math at this address. Open the link to confirm. If it wasn’t you, ignore this message and we won’t write again.',
    confirm: 'Confirm my subscription', unsubscribe: 'Unsubscribe'
  },
  ar: {
    dir: 'rtl', name: 'افهم الرياضيات', subject: 'أكّد اشتراكك في أخبار الموقع',
    text: 'وصلنا طلب لإرسال أخبار موقع «افهم الرياضيات» إلى هذا العنوان. افتح الرابط لتأكيد الاشتراك. إن لم يكن الطلب منك فتجاهل هذه الرسالة، ولن نكتب إليك مرة أخرى.',
    confirm: 'تأكيد الاشتراك', unsubscribe: 'إلغاء الاشتراك'
  },
  es: {
    dir: 'ltr', name: 'Entiende las Matemáticas', subject: 'Confirma tu suscripción',
    text: 'Alguien, probablemente tú, pidió recibir en esta dirección las noticias de Entiende las Matemáticas. Abre el enlace para confirmar. Si no fuiste tú, ignora este mensaje y no volveremos a escribirte.',
    confirm: 'Confirmar mi suscripción', unsubscribe: 'Darme de baja'
  },
  fr: {
    dir: 'ltr', name: 'Comprendre les Mathématiques', subject: 'Confirmez votre abonnement',
    text: 'Quelqu’un, sans doute vous, a demandé à recevoir les nouvelles du site à cette adresse. Ouvrez le lien pour confirmer. Si ce n’était pas vous, ignorez ce message et nous ne vous écrirons plus.',
    confirm: 'Confirmer mon abonnement', unsubscribe: 'Me désabonner'
  }
};

/** Asks the address to confirm. Nothing is stored until its owner opens the link. */
function subscribe_({ email, language, website }) {
  const address = typeof email === 'string' ? email.trim().toLowerCase() : '';
  if (website || !Object.keys(MAIL_TEXT).includes(language) || address.length > 254 ||
      !/^[a-z0-9._%+'-]+@[a-z0-9-]+(\.[a-z0-9-]+)+$/.test(address)) {
    return { error: 'invalid' };
  }
  return withLock_((properties, cache) => {
    // The answer is the same for a current subscriber, so the form can't be used to look people up.
    const key = 'subscribe:' + address;
    if (cache.get(key) || properties.getProperty('sub:' + address)) return { done: true };

    const today = new Date().toISOString().slice(0, 10);
    const sent = properties.getProperty('CONFIRM_DAY') === today ? Number(properties.getProperty('CONFIRM_SENT')) || 0 : 0;
    if (sent >= MAX_CONFIRMATIONS_PER_DAY || MailApp.getRemainingDailyQuota() < 1 ||
        subscribers_(properties).length >= MAX_SUBSCRIBERS) return { error: 'limit' };

    const words = MAIL_TEXT[language];
    sendMail_(address, language, words.subject, words.text, words.confirm, link_(properties, 'confirm', address, language));
    cache.put(key, '1', CACHE_SECONDS);
    properties.setProperties({ CONFIRM_DAY: today, CONFIRM_SENT: String(sent + 1) });
    return { done: true };
  });
}

function confirm_(token) {
  return withLock_((properties) => {
    const [address, language, time] = readToken_(properties, 'confirm', token);
    if (!address || Date.now() - time > CONFIRM_DAYS * 86400000) return { error: 'expired' };
    if (!properties.getProperty('sub:' + address)) {
      properties.setProperty('sub:' + address, JSON.stringify({ language }));
    }
    return { done: true };
  });
}

function unsubscribe_(token) {
  return withLock_((properties) => {
    const [address] = readToken_(properties, 'unsubscribe', token);
    if (!address) return { error: 'expired' };
    properties.deleteProperty('sub:' + address);
    return { done: true };
  });
}

/** Sends the news to your own address, as its Arabic, English, Spanish and French readers will see it. */
function testNews() {
  const properties = PropertiesService.getScriptProperties();
  const to = properties.getProperty('FEEDBACK_RECIPIENT');
  if (!to) throw new Error('Set FEEDBACK_RECIPIENT in Project Settings, under Script properties.');
  const languages = Object.keys(NEWS).filter(language => NEWS[language].text.trim());
  if (!languages.length) throw new Error('Write the news at the top of this file first.');
  languages.forEach(language => sendNewsTo_(properties, to, language));
  console.log('Sent to you only: ' + languages.join(', '));
}

/** Sends the news to every subscriber who hasn't had it yet. */
function sendNews() {
  const properties = PropertiesService.getScriptProperties();
  newsFor_('en');
  const issue = sign_(properties, JSON.stringify(NEWS));
  let sent = 0;
  let left = 0;
  subscribers_(properties).forEach(address => {
    // Read again: someone may have unsubscribed since the list was made.
    const saved = properties.getProperty('sub:' + address);
    if (!saved) return;
    const { language, issue: last } = JSON.parse(saved);
    if (last === issue) return;
    if (MailApp.getRemainingDailyQuota() <= MAIL_RESERVE) {
      left += 1;
      return;
    }
    sendNewsTo_(properties, address, language);
    sent += 1;
    withLock_(() => {
      if (properties.getProperty('sub:' + address)) {
        properties.setProperty('sub:' + address, JSON.stringify({ language, issue }));
      }
    });
  });
  console.log('Sent to ' + sent + '. ' + (left ? left + ' left: run sendNews again tomorrow without changing the news.' : 'Everyone has it.'));
}

function listSubscribers() {
  const list = subscribers_(PropertiesService.getScriptProperties());
  console.log(list.length + ' subscribed\n' + list.join('\n'));
}

function subscribers_(properties) {
  return properties.getKeys().filter(key => key.startsWith('sub:')).map(key => key.slice(4));
}

/** The news in a language, or in the first language that has any. */
function newsFor_(language) {
  const found = [language, ...Object.keys(NEWS)].find(code => NEWS[code].text.trim());
  if (!found) throw new Error('Write the news at the top of this file first.');
  if (!NEWS[found].subject.trim()) throw new Error('Add a subject to the news in: ' + found);
  return { language: found, ...NEWS[found] };
}

function sendNewsTo_(properties, address, language) {
  const news = newsFor_(language);
  sendMail_(address, news.language, news.subject.trim(), news.text.trim(), MAIL_TEXT[news.language].unsubscribe,
    link_(properties, 'unsubscribe', address, news.language));
}

function sendMail_(to, language, subject, text, label, url) {
  const { dir, name } = MAIL_TEXT[language];
  const escape = value => value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const content = escape(text).replace(/https?:\/\/[^\s<]+/g, '<a href="$&">$&</a>').replace(/\n/g, '<br>');
  MailApp.sendEmail({
    to, subject, name,
    body: text + '\n\n' + label + ':\n' + url,
    htmlBody: '<div dir="' + dir + '" lang="' + language + '" style="font-family:Arial,sans-serif;font-size:16px;line-height:1.7">' +
      '<p>' + content + '</p><p><a href="' + escape(url) + '">' + label + '</a></p></div>'
  });
}

/** Links carry the address and a signature, so only someone who got the message can use them. */
function link_(properties, action, address, language) {
  const data = Utilities.base64EncodeWebSafe(JSON.stringify([action, address, language, Date.now()]), Utilities.Charset.UTF_8);
  const token = data + '.' + sign_(properties, data);
  return SITE_URL + '?lang=' + language + '&news=' + action + '&token=' + encodeURIComponent(token) + '#home';
}

function readToken_(properties, action, token) {
  const [data, signature] = typeof token === 'string' ? token.split('.') : [];
  if (!data || signature !== sign_(properties, data)) return [];
  const [signedAction, ...rest] = JSON.parse(Utilities.newBlob(Utilities.base64DecodeWebSafe(data)).getDataAsString());
  return signedAction === action ? rest : [];
}

function sign_(properties, text) {
  let secret = properties.getProperty('LINK_SECRET');
  if (!secret) {
    secret = Utilities.getUuid() + Utilities.getUuid();
    properties.setProperty('LINK_SECRET', secret);
  }
  return Utilities.base64EncodeWebSafe(Utilities.computeHmacSha256Signature(text, secret, Utilities.Charset.UTF_8));
}

function withLock_(callback) {
  const lock = LockService.getScriptLock();
  lock.waitLock(5000);
  try {
    return callback(PropertiesService.getScriptProperties(), CacheService.getScriptCache());
  } finally {
    lock.releaseLock();
  }
}

function respond_(result) {
  return ContentService.createTextOutput(JSON.stringify(result)).setMimeType(ContentService.MimeType.JSON);
}
