import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

const script = readFileSync(new URL('../public/early-tap.js', import.meta.url), 'utf8');

class FakeElement {
  attributes: Record<string, string>;
  constructor(value: string | null) {
    this.attributes = value === null ? {} : { 'data-early-tap': value };
  }
  closest() {
    return 'data-early-tap' in this.attributes ? this : null;
  }
  getAttribute(name: string) {
    return this.attributes[name] ?? null;
  }
  setAttribute(name: string, value: string) {
    this.attributes[name] = value;
  }
  removeAttribute(name: string) {
    delete this.attributes[name];
  }
}

function load(window: Record<string, any> = {}) {
  const listeners = new Set<(event: { target: unknown }) => void>();
  const document = {
    addEventListener: (_: string, listener: any) => listeners.add(listener),
    removeEventListener: (_: string, listener: any) => listeners.delete(listener),
  };
  vm.runInNewContext(script, { window, document, Element: FakeElement });
  return { window, listeners, click: (target: unknown) => listeners.forEach((listener) => listener({ target })) };
}

test('the last early tap wins and taps beside the choices are ignored', () => {
  const { window, click } = load();
  const [office, industry] = [new FakeElement('buero'), new FakeElement('industrie')];
  click(office);
  click(industry);
  click(new FakeElement(null));
  assert.equal(window.__earlyTap.value, 'industrie');
  assert.equal('data-tapped' in office.attributes, false);
  assert.equal('data-tapped' in industry.attributes, true);
});

test('the script stops when the form takes over and stays off when it loads too late', () => {
  const { window, listeners } = load();
  assert.equal(listeners.size, 1);
  window.__earlyTap.stop();
  assert.equal(listeners.size, 0);

  const late = load({ __earlyTap: { value: '', stop: () => undefined } });
  assert.equal(late.listeners.size, 0);
});
