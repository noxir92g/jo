import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

test('service worker precache bypasses the HTTP cache', async () => {
  const listeners = {};
  let added = null;
  const ctx = {
    Request: class { constructor(url, init = {}) { this.url = url; this.cache = init.cache; } },
    caches: { open: async () => ({ addAll: async (reqs) => { added = reqs; } }) },
    self: { addEventListener: (t, fn) => { listeners[t] = fn; }, skipWaiting: () => {} },
  };
  vm.runInNewContext(readFileSync(new URL('../sw.js', import.meta.url), 'utf8'), ctx);
  let done;
  listeners.install({ waitUntil: (p) => { done = p; } });
  await done;
  assert.ok(added.length > 0);
  for (const r of added) assert.equal(r.cache, 'reload', `${r.url ?? r} must use cache: 'reload'`);
});
