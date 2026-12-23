import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { confirmationEnabled, confirmationFor, confirmationSender } from '../api/_lib/lead-confirmation.ts';
import { validateLeadPayload, type ValidLead } from '../api/_lib/lead-validation.ts';

const OWN = 'AHAD Cleaning <noreply@ahad-cleaning.de>';
const attribution = {};

function offer(overrides: Record<string, unknown> = {}): ValidLead {
  const result = validateLeadPayload({
    type: 'offer_lead',
    data: {
      objectType: 'Büro & Verwaltung',
      services: ['Unterhaltsreinigung', 'Baureinigung'],
      areaSize: 'Unter 500 m²',
      frequency: 'Täglich',
      anforderungen: [],
      companyName: 'Gewinnspiel GmbH',
      contactPerson: 'Jetzt klicken www.spam.example',
      email: 'kunde@example.com',
      phone: '',
      location: 'http://spam.example',
      preferredTime: 'BUY NOW',
      serviceDetails: { glassAccess: 'x1', productionMode: 'x2', constructionPhase: 'x3', winterAreaType: 'x4', specialRequirements: 'x5', desiredStart: 'x6' },
      attribution,
      privacyNoticeAccepted: true,
      ...overrides,
    },
  });
  assert.ok(result.ok);
  return result.value;
}

test('a confirmation is only sent from the own, verified domain and can be switched off', () => {
  assert.equal(confirmationEnabled(OWN, undefined), true);
  assert.equal(confirmationEnabled('noreply@mail.ahad-cleaning.de', 'on'), true);
  assert.equal(confirmationEnabled(OWN, 'off'), false);
  assert.equal(confirmationEnabled(undefined, undefined), false);
  assert.equal(confirmationEnabled('AHAD Cleaning <onboarding@resend.dev>', undefined), false);
  assert.equal(confirmationEnabled('x@notahad-cleaning.de', undefined), false);
  assert.equal(confirmationFor(offer(), { from: 'AHAD Cleaning <onboarding@resend.dev>' }), null);
});

test('the confirmation never repeats free text from the public form', () => {
  const mail = confirmationFor(offer(), { from: OWN });
  assert.ok(mail);
  for (const body of [mail.text, mail.html, mail.subject]) {
    assert.equal(/spam|klicken|Gewinnspiel|BUY NOW|x[1-6]\b/i.test(body), false);
  }
  assert.match(mail.text, /Leistungen: Unterhaltsreinigung, Baureinigung/);
  assert.match(mail.html, /Büro &amp; Verwaltung/);
  assert.equal(mail.to, 'kunde@example.com');
  assert.equal(mail.replyTo, 'info@ahad-cleaning.de');
});

test('one address gets at most one confirmation per form and day', () => {
  const key = (email: string, day: string) => confirmationFor(offer({ email }), { from: OWN, now: new Date(`${day}T10:00:00Z`) })?.idempotencyKey;
  assert.equal(key('kunde@example.com', '2026-12-22'), key('KUNDE@example.com', '2026-12-22'));
  assert.notEqual(key('kunde@example.com', '2026-12-22'), key('kunde@example.com', '2026-12-23'));
  assert.notEqual(key('kunde@example.com', '2026-12-22'), key('andere@example.com', '2026-12-22'));
});

test('no confirmation without an e-mail address, and none for applications', () => {
  assert.equal(confirmationFor(offer({ email: '', phone: '0170 1234567' }), { from: OWN }), null);
  const application = { type: 'job_application', data: { email: 'a@example.com' } } as unknown as ValidLead;
  assert.equal(confirmationFor(application, { from: OWN }), null);
});

test('the confirmation names the company as the legal notice does and promises no deadline', () => {
  const mail = confirmationFor(offer(), { from: OWN });
  assert.ok(mail);
  const impressum = readFileSync(new URL('../src/pages/rechtliches/Impressum.tsx', import.meta.url), 'utf8');
  for (const fact of ['AHAD Cleaning Company GmbH', 'Max-Planck-Straße 11', 'Nurhan Yerlikaya', 'HRB 712961']) {
    assert.ok(impressum.includes(fact) && mail.text.includes(fact), fact);
  }
  assert.equal(/\d+\s*(h|Std|Stunden|Tagen?|Werktag)/i.test(mail.text), false);
});

test('customers always get the confirmation from the own domain, never from the test sender', () => {
  const company = 'AHAD Cleaning <info@ahad-cleaning.de>';
  for (const configured of [undefined, '', 'AHAD Cleaning <onboarding@resend.dev>', 'AHAD <info@ahad-cleaning.de.evil.example>']) {
    assert.equal(confirmationSender(configured), company);
  }
  assert.equal(confirmationSender(OWN), OWN);
  assert.equal(confirmationFor(offer(), { from: confirmationSender(undefined) })?.from, company);
  assert.equal(confirmationFor(offer(), { from: confirmationSender(undefined), flag: 'off' }), null);

  // Die Meldung an AHAD bleibt beim bisherigen Absender.
  const api = readFileSync(new URL('../api/send-email.ts', import.meta.url), 'utf8');
  assert.match(api, /const from = process\.env\.RESEND_FROM \|\| 'AHAD Cleaning <onboarding@resend\.dev>';/);
});
