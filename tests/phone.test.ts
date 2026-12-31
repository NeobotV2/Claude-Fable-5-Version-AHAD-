import test from 'node:test';
import assert from 'node:assert/strict';
import { dialable, plainDigits, whatsappNumber } from '../src/lib/phone.ts';

test('a call link is built from the first number in a free text field', () => {
  assert.equal(dialable('0170 1234567 ab 16 Uhr'), '01701234567');
  assert.equal(dialable('+49 (0)7721 944 79-15'), '+4977219447915');
  assert.equal(dialable('Tel. 07721/9447915'), '077219447915');
  assert.equal(dialable('0170 1234567 / 07721 9447915'), '01701234567');
  assert.equal(dialable('0170/1234567/07721/9447915'), '01701234567');
  assert.equal(dialable('0170 1234567 (16-20 Uhr)'), '01701234567');
  assert.equal(dialable('0049 7721 / 944 79 15'), '004977219447915');
  assert.equal(dialable('+49 (7721) 944 79 15'), '+4977219447915');
  // Ohne Trennzeichen ist nicht zu erkennen, wo die erste Nummer endet.
  assert.equal(dialable('0170 1234567 07721 9447915'), null);
  assert.equal(dialable('bitte mailen'), null);
  assert.equal(dialable('ab 16 Uhr'), null);
});

test('WhatsApp gets the number in international form without signs', () => {
  assert.equal(whatsappNumber('0170 1234567'), '491701234567');
  assert.equal(whatsappNumber('+48 512 345 678'), '48512345678');
  assert.equal(whatsappNumber('0049 170 1234567'), '491701234567');
  assert.equal(whatsappNumber(''), null);
});

test('digits from Arabic keyboards and hidden marks from copied numbers become plain digits', () => {
  assert.equal(plainDigits('٠١٧٠ ١٢٣٤٥٦٧'), '0170 1234567');
  assert.equal(plainDigits('\u202a+49 170 1234567\u202c'), '+49 170 1234567');
  assert.equal(plainDigits('0170\u20111234567'), '0170-1234567');
  assert.equal(plainDigits('0170 1234567 (mobil)'), '0170 1234567 (mobil)');
});
