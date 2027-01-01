import test from 'node:test';
import assert from 'node:assert/strict';
import { registerHooks } from 'node:module';

/** Was die Datenbank in diesem Test tut. Der Handler läuft sonst unverändert. */
const storage: { fails: boolean } = { fails: false };
(globalThis as { testStorage?: unknown }).testStorage = storage;

const FAKE_FIRESTORE = `
  export class StorageNotConfiguredError extends Error {}
  const ref = (path) => ({ id: path.split('/').at(-1), path, doc: (id) => ref(path + '/' + id), update: async () => {} });
  export const getAdminFirestore = () => {
    if (globalThis.testStorage.fails) throw new StorageNotConfiguredError('aus');
    return { collection: ref, runTransaction: (run) => run({ get: async () => ({ exists: false, data: () => undefined }), set() {}, create() {} }) };
  };`;

// Vercel übersetzt „./_lib/x.js“ in die .ts-Datei daneben; Node braucht dafür diese Zeile.
registerHooks({
  resolve(specifier, context, next) {
    if (specifier === './_lib/firebase-admin.js') return { url: `data:text/javascript,${encodeURIComponent(FAKE_FIRESTORE)}`, shortCircuit: true };
    return next(/^\.\/_lib\/.+\.js$/.test(specifier) ? specifier.replace(/js$/, 'ts') : specifier, context);
  },
});
const { default: handler } = await import('../api/send-email.ts');

const contact = { type: 'contact', data: { contactPerson: 'Lena Beispiel', company: '', email: '', phone: '07721 000003', serviceType: 'Noch offen', message: 'Bitte um Rückruf.', attribution: {}, privacyNoticeAccepted: true } };

/** Schickt eine Anfrage durch den echten Handler und liefert die Mail, die an Resend ginge. */
async function mailFor(payload: object, stored: boolean) {
  storage.fails = !stored;
  process.env.RESEND_API_KEY = 're_test';
  const sent: { subject: string; html: string }[] = [];
  const originalFetch = globalThis.fetch;
  globalThis.fetch = (async (_url: unknown, init?: { body?: unknown }) => {
    sent.push(JSON.parse(String(init?.body)));
    return new Response('{"id":"1"}', { status: 200, headers: { 'content-type': 'application/json' } });
  }) as typeof fetch;
  let answer: { success?: boolean; leadId?: string; stored?: boolean } = {};
  const res = { setHeader() {}, status: () => res, json: (value: typeof answer) => { answer = value; } };
  try {
    await handler(
      { method: 'POST', headers: { 'content-type': 'application/json' }, body: { ...payload, idempotencyKey: '4f9d2c1e-7a55-4c0e-9d5b-0c6f5a1b2c3d', formStartedAt: Date.now() - 60_000 } },
      res as never,
    );
  } finally {
    globalThis.fetch = originalFetch;
  }
  assert.equal(answer.success, true, JSON.stringify(answer));
  return { mail: sent[0], answer };
}

test('a stored request links to its entry in the admin area', async () => {
  const { mail, answer } = await mailFor(contact, true);
  assert.equal(mail.subject, 'Neue Kontaktanfrage: Lena Beispiel');
  assert.ok(mail.html.includes(`href="https://www.ahad-cleaning.de/admin#eintrag=nachrichten.${answer.leadId}"`), mail.html);
});

test('a request that was not stored carries no link: there would be nothing to open', async (t) => {
  t.mock.method(console, 'error', () => {});
  const { mail, answer } = await mailFor(contact, false);
  assert.equal(answer.stored, false);
  assert.match(mail.subject, /^\[Nicht gespeichert\] /);
  assert.equal(mail.html.includes('/admin#'), false);
});
