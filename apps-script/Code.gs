const MAX_FEEDBACK_PER_DAY = 30;
const CACHE_SECONDS = 21600;

function doGet(e) {
  if (e.parameter.action !== 'visits') return respond_({ error: 'invalid' });
  return respond_({ count: readVisits_(PropertiesService.getScriptProperties()) });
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
    return { count };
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
