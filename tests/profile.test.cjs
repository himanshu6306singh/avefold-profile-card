const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const html = fs.readFileSync(require('node:path').join(__dirname, '../index.html'), 'utf8');
const scripts = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m => m[1]);

function setup(saved = null, prefersDark = false) {
  const elements = {};
  const storage = new Map(saved ? [['profile-theme', saved]] : []);
  const element = id => elements[id] ??= {
    dataset: {}, style: {}, attributes: {}, textContent: '',
    setAttribute(k, v) { this.attributes[k] = v; },
    addEventListener(type, fn) { this[type] = fn; },
    focus() {}, select() {}, remove() {}
  };
  let copied;
  const document = {
    documentElement: element('root'),
    getElementById: element, createElement: () => element('textarea'),
    querySelector(selector) {
      const patterns = {
        '#name': /id="name"[^>]*>([^<]+)/,
        '.role': /class="role"[^>]*>([^<]+)/,
        '.status': /class="status"[^>]*>[\s\S]*?<\/span>\s*([^<]+)/,
        '.focus': /class="focus"[^>]*>([^<]+)/
      };
      return { textContent: html.match(patterns[selector])[1] };
    },
    querySelectorAll() {
      return [...html.matchAll(/class="tag"[^>]*>([^<]+)/g)].map(match => ({ textContent: match[1] }));
    },
    body: { appendChild() {} }, execCommand: () => true
  };
  document.documentElement.dataset.theme = 'light';
  const context = vm.createContext({
    document, localStorage: {
      getItem: k => storage.get(k), setItem: (k, v) => storage.set(k, v)
    },
    matchMedia: () => ({ matches: prefersDark }),
    navigator: { clipboard: { writeText: async value => { copied = value; } } },
    setTimeout: () => 1, clearTimeout() {}
  });
  scripts.forEach(script => vm.runInContext(script, context));
  return { element, document, storage, context, getCopied: () => copied };
}

test('initial theme follows system or saved preference', () => {
  assert.equal(setup(null, true).document.documentElement.dataset.theme, 'dark');
  assert.equal(setup('light', true).document.documentElement.dataset.theme, 'light');
});
test('theme toggles and persists with accessible state', () => {
  const { element, document, storage } = setup();
  element('theme').click();
  assert.equal(document.documentElement.dataset.theme, 'dark');
  assert.equal(element('theme').attributes['aria-pressed'], 'true');
  assert.equal(storage.get('profile-theme'), 'dark');
  element('theme').click();
  assert.equal(document.documentElement.dataset.theme, 'light');
});
test('copy action writes profile and reports success', async () => {
  const state = setup();
  await state.element('copy').click();
  assert.equal(state.getCopied(), 'Himanshu Singh — Backend Software Engineer\n1.5+ years of experience\nSkills: Node.js, TypeScript, PostgreSQL\nProfessional focus: Scalable backend systems, microservices and API development.');
  assert.match(state.element('feedback').textContent, /copied/);
});
test('copy fallback reports success when clipboard is unavailable', async () => {
  const state = setup();
  state.context.navigator.clipboard = undefined;
  await state.element('copy').click();
  assert.match(state.element('feedback').textContent, /copied/);
});

test('copy failure is reported accurately', async () => {
  const state = setup();
  state.context.navigator.clipboard = undefined;
  state.document.execCommand = () => false;
  await state.element('copy').click();
  assert.match(state.element('feedback').textContent, /unavailable/);
});

test('saved theme overrides system preference on a fresh load', () => {
  assert.equal(setup('dark', false).document.documentElement.dataset.theme, 'dark');
});

test('clipboard rejection uses the fallback', async () => {
  const state = setup();
  state.context.navigator.clipboard.writeText = async () => { throw new Error('Denied'); };
  await state.element('copy').click();
  assert.match(state.element('feedback').textContent, /copied/);
});
