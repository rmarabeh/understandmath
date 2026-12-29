/* Runs apps-script/Code.gs with stand-ins for the Google services it uses. */
import vm from 'node:vm';
import { createHmac, randomUUID } from 'node:crypto';
import { readFileSync } from 'node:fs';

const source = readFileSync(new URL('../apps-script/Code.gs', import.meta.url), 'utf8');

export function createService({ quota = 100 } = {}) {
  const store = new Map([['FEEDBACK_RECIPIENT', 'owner@example.com']]), cache = new Map(), mail = [], logs = [];
  const state = { quota, now: Date.now() };
  const properties = {
    getProperty: key => store.get(key) ?? null,
    setProperty: (key, value) => store.set(key, String(value)),
    setProperties: values => Object.entries(values).forEach(([key, value]) => store.set(key, String(value))),
    deleteProperty: key => store.delete(key),
    getKeys: () => [...store.keys()]
  };
  const context = vm.createContext({
    console: { log: text => logs.push(text) },
    Date: class extends Date {
      constructor(...args) { super(...(args.length ? args : [state.now])); }
      static now() { return state.now; }
    },
    PropertiesService: { getScriptProperties: () => properties },
    CacheService: { getScriptCache: () => ({ get: key => cache.get(key) ?? null, put: (key, value) => cache.set(key, value) }) },
    LockService: { getScriptLock: () => ({ waitLock() {}, releaseLock() {} }) },
    MailApp: {
      getRemainingDailyQuota: () => state.quota,
      sendEmail: message => { state.quota -= 1; mail.push(message); }
    },
    ContentService: {
      MimeType: { JSON: 'json' },
      createTextOutput: text => ({ setMimeType: () => JSON.parse(text) })
    },
    Utilities: {
      Charset: { UTF_8: 'utf8' },
      getUuid: randomUUID,
      base64EncodeWebSafe: value => Buffer.from(value).toString('base64').replace(/\+/g, '-').replace(/\//g, '_'),
      base64DecodeWebSafe: value => Buffer.from(value, 'base64url'),
      computeHmacSha256Signature: (text, key) => createHmac('sha256', key).update(text).digest(),
      newBlob: bytes => ({ getDataAsString: () => Buffer.from(bytes).toString('utf8') })
    }
  });
  vm.runInContext(source, context);
  const run = name => vm.runInContext(`${name}()`, context);
  return {
    store, cache, mail, logs, state, run,
    get: action => context.doGet({ parameter: { action } }),
    post: body => context.doPost({ postData: { contents: body } }),
    send: payload => context.doPost({ postData: { contents: JSON.stringify({ id: randomUUID(), ...payload }) } }),
    setNews: news => { context.news = news; vm.runInContext('Object.keys(NEWS).forEach(code => { NEWS[code] = news[code] || { subject: "", text: "" }; })', context); },
    subscribers: () => [...store.keys()].filter(key => key.startsWith('sub:')).map(key => key.slice(4))
  };
}
