import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

const source = readFileSync(new URL('../sw.js', import.meta.url), 'utf8');
const version = JSON.parse(readFileSync(new URL('../package.json', import.meta.url))).version;
const current = `empath-cache-v${version}`;
const scope = 'https://example.test/EMPATH-305/';
function worker() {
  const handlers = {}, stores = new Map(), deleted = [], precached = [];
  let fetcher = async () => new Response('network');
  let skipped = 0, claimed = 0, addAll = async () => {};
  const caches = {
    async keys() { return [...stores.keys()]; },
    async delete(name) { deleted.push(name); return stores.delete(name); },
    async open(name) {
      if (!stores.has(name)) stores.set(name, new Map());
      const store = stores.get(name);
      return {
        async addAll(requests) { precached.push(...requests); await addAll(); },
        async put(request, response) { store.set(request.url || request, response); },
        async match(request, options) {
          const key = request.url || request;
          const normalize = value => options?.ignoreSearch ? value.split('?')[0] : value;
          const entry = [...store].find(([url]) => normalize(url) === normalize(key));
          return entry?.[1].clone();
        }
      };
    }
  };
  vm.runInNewContext(source, { URL, Request, Response, caches, fetch: request => fetcher(request), self: {
    registration: { scope }, addEventListener: (name, handler) => { handlers[name] = handler; },
    skipWaiting: async () => { skipped++; }, clients: { claim: async () => { claimed++; } }
  }});
  async function dispatch(type, request) {
    const waits = []; let response;
    handlers[type]({ request, waitUntil: promise => waits.push(promise), respondWith: promise => { response = promise; } });
    const result = await response;
    await Promise.all(waits);
    return result;
  }
  return { dispatch, stores, deleted, precached, setFetch: fn => { fetcher = fn; },
    setInstall: fn => { addAll = fn; }, skipped: () => skipped, claimed: () => claimed };
}
const request = (path, mode = 'navigate', method = 'GET') => ({ url: new URL(path, scope).href, mode, method });

test('worker precaches fresh requests and activates only after successful installation', async () => {
  const w = worker(); let release;
  w.setInstall(() => new Promise(resolve => { release = resolve; }));
  const install = w.dispatch('install');
  await new Promise(resolve => setImmediate(resolve));
  assert.equal(w.skipped(), 0);
  assert(w.precached.length > 30);
  assert(w.precached.every(r => r.cache === 'reload' && r.url.startsWith(scope)));
  release(); await install; assert.equal(w.skipped(), 1);
  const failed = worker(); failed.setInstall(async () => { throw new Error('offline install'); });
  await assert.rejects(failed.dispatch('install'), /offline install/);
  assert.equal(failed.skipped(), 0);
});

test('activation removes only older EMPATH caches, preserving other apps and current data', async () => {
  const w = worker();
  for (const name of [current, 'empath-cache-v24.14.0', 'another-app-cache', 'user-documents']) w.stores.set(name, new Map());
  await w.dispatch('activate');
  assert.deepEqual(w.deleted, ['empath-cache-v24.14.0']);
  assert(w.stores.has(current)); assert(w.stores.has('another-app-cache')); assert(w.stores.has('user-documents'));
  assert.equal(w.claimed(), 1);
});

test('offline versioned assets and room URLs use only the current release cache', async () => {
  const w = worker(); w.setFetch(async () => { throw new Error('offline'); });
  w.stores.set('another-app-cache', new Map([[scope + 'styles.css', new Response('wrong app')]]));
  w.stores.set(current, new Map([[scope + 'styles.css', new Response('current css')], [scope + 'room-h.html', new Response('H page')]]));
  assert.equal(await (await w.dispatch('fetch', request('styles.css?v=24.17.0', 'cors'))).text(), 'current css');
  assert.equal(await (await w.dispatch('fetch', request('room-h.html?source=line'))).text(), 'H page');
  const missing = await w.dispatch('fetch', request('room-t.html'));
  assert.equal(missing.type, 'error');
});

test('worker leaves external services, other apps, private paths and writes to the browser', async () => {
  const w = worker(); w.setFetch(() => { throw new Error('must not intercept'); });
  for (const item of [request('https://firestore.googleapis.com/data'), request('/other/index.html'), request('admin.html'), request('unknown.html'), request('room-e.html', 'navigate', 'POST')]) {
    assert.equal(await w.dispatch('fetch', item), undefined);
  }
});

test('server outages fall back to the matching room; successful navigation refreshes cache', async () => {
  const w = worker();
  w.stores.set(current, new Map([[scope + 'room-a.html', new Response('cached A')]]));
  w.setFetch(async () => new Response('unavailable', {status:503}));
  assert.equal(await (await w.dispatch('fetch', request('room-a.html'))).text(), 'cached A');
  assert.equal((await w.dispatch('fetch', request('room-t.html'))).status, 503);
  w.setFetch(async () => new Response('not found', {status:404}));
  assert.equal((await w.dispatch('fetch', request('room-a.html'))).status, 404);
  w.setFetch(async () => new Response('fresh A'));
  assert.equal(await (await w.dispatch('fetch', request('room-a.html'))).text(), 'fresh A');
  assert.equal(await w.stores.get(current).get(scope + 'room-a.html').text(), 'fresh A');
});
