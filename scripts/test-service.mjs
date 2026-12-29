import assert from 'node:assert/strict';
import { createService } from './service-double.mjs';

const token = message => new URL(message.body.match(/https:\S+/)[0]).searchParams.get('token');
const subscribe = (service, email, extra) => service.send({ action: 'subscribe', email, language: 'en', website: '', ...extra });
const join = (service, email, language = 'en') => {
  assert.deepEqual(subscribe(service, email, { language }), { done: true });
  const key = token(service.mail.at(-1));
  assert.deepEqual(service.send({ action: 'confirm', token: key }), { done: true });
  return key;
};

// The suggestion box and visit count still work.
let service = createService();
assert.deepEqual(service.send({ action: 'visit' }), { count: 1, newsletter: true });
assert.deepEqual(service.get('visits'), { count: 1, newsletter: true });
assert.deepEqual(service.send({ action: 'feedback', message: 'Hello', reply: '', website: '' }), { sent: true });
assert.equal(service.mail[0].to, 'owner@example.com');

// Bad addresses, several addresses at once, unknown languages and bots are refused.
for (const email of ['', 'a', 'a@b', 'a@b.com,c@d.com', 'a@b.com;c@d.com', 'A <a@b.com>', 'a@b.com\nc@d.com', null, 5]) {
  assert.deepEqual(subscribe(service, email), { error: 'invalid' }, String(email));
}
assert.deepEqual(subscribe(service, 'a@b.com', { language: 'toString' }), { error: 'invalid' });
assert.deepEqual(subscribe(service, 'a@b.com', { website: 'x' }), { error: 'invalid' });
assert.equal(service.mail.length, 1);

// Nothing is stored before confirmation, and repeated requests send one message.
assert.deepEqual(subscribe(service, ' Student@Example.com '), { done: true });
assert.deepEqual(subscribe(service, 'student@example.com'), { done: true });
assert.equal(service.mail.length, 2);
assert.equal(service.mail[1].to, 'student@example.com');
assert.deepEqual(service.subscribers(), []);
const confirmation = token(service.mail[1]);
const [data, signature] = confirmation.split('.');
const forged = Buffer.from(JSON.stringify(['confirm', 'victim@example.com', 'en', Date.now()])).toString('base64url');
for (const bad of [undefined, '', 'x', data, `${data}.`, `${forged}.${signature}`]) {
  assert.deepEqual(service.send({ action: 'confirm', token: bad }), { error: 'expired' });
}
assert.deepEqual(service.send({ action: 'unsubscribe', token: confirmation }), { error: 'expired' });
assert.deepEqual(service.send({ action: 'confirm', token: confirmation }), { done: true });
assert.deepEqual(service.subscribers(), ['student@example.com']);

// Confirmation links expire, so an old one can't restore a deleted address.
service.state.now += 8 * 86400000;
assert.deepEqual(service.send({ action: 'confirm', token: confirmation }), { error: 'expired' });

// News goes once to each person, in their language or the first one written.
join(service, 'arabic@example.com', 'ar');
assert.throws(() => service.run('sendNews'), /Write the news/);
service.setNews({ ar: { subject: 'جديد', text: 'درس <جديد>\nhttps://example.com/a?b=1&c=2' } });
let before = service.mail.length;
service.run('testNews');
assert.deepEqual(service.mail.slice(before).map(message => message.to), ['owner@example.com']);
service.setNews({ ar: { subject: 'جديد', text: 'درس <جديد>' }, en: { subject: 'New', text: 'A new lesson' } });
before = service.mail.length;
service.run('sendNews');
service.run('sendNews');
const issue = service.mail.slice(before);
assert.deepEqual(issue.map(message => [message.to, message.subject]), [['student@example.com', 'New'], ['arabic@example.com', 'جديد']]);
assert.match(issue[1].htmlBody, /dir="rtl".*درس &lt;جديد&gt;/s);
assert.deepEqual(service.send({ action: 'unsubscribe', token: token(issue[0]) }), { done: true });
assert.deepEqual(service.subscribers(), ['arabic@example.com']);

// A long list continues the next day, leaving room for the site's forms.
service = createService({ quota: 1000 });
for (let i = 0; i < 25; i++) join(service, `reader${i}@example.com`);
service.setNews({ en: { subject: 'New', text: 'A new lesson' } });
service.state.quota = 30;
before = service.mail.length;
service.run('sendNews');
assert.equal(service.mail.length - before, 20);
assert.match(service.logs.at(-1), /5 left/);
service.state.quota = 100;
service.run('sendNews');
assert.equal(new Set(service.mail.slice(before).map(message => message.to)).size, 25);
assert.equal(service.mail.length - before, 25);

// Confirmation messages have a daily limit.
for (let i = 25; i < 40; i++) subscribe(service, `reader${i}@example.com`);
assert.deepEqual(subscribe(service, 'late@example.com'), { error: 'limit' });
service.state.now += 86400000;
assert.deepEqual(subscribe(service, 'late@example.com'), { done: true });
console.log('Feedback and news service checked.');
