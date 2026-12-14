const { test, beforeEach, afterEach } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const ts = require('typescript');

// Exercise the real TypeScript cache service using the project's existing compiler.
require.extensions['.ts'] = (module, filename) => module._compile(ts.transpileModule(
  fs.readFileSync(filename, 'utf8'),
  { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 } },
).outputText, filename);
process.env.NEXT_PUBLIC_GIPHY_API_KEY = 'test-key';
const { nextHeroGif, heroGifSource } = require('../app/lib/heroGifs.ts');
const POOL = '@prequit/landing/heroGifs/v1';
const WEEK = 7 * 24 * 60 * 60 * 1000;
const originalNow = Date.now;
let calls, fail, duplicate, now, cacheStores;
const memoryStorage = () => {
  const data = new Map();
  return { getItem: key => data.get(key) ?? null, setItem: (key, value) => data.set(key, value), clear: () => data.clear() };
};

beforeEach(() => {
  calls = 0; fail = false; duplicate = false; now = 1_800_000_000_000;
  Date.now = () => now;
  global.window = {};
  global.localStorage = memoryStorage();
  global.sessionStorage = memoryStorage();
  let queue = Promise.resolve();
  Object.defineProperty(global, 'navigator', { configurable: true, value: { locks: {
    request: (_name, callback) => {
      const result = queue.then(callback);
      queue = result.catch(() => {});
      return result;
    },
  } } });
  cacheStores = new Map();
  global.caches = {
    keys: async () => [...cacheStores.keys()],
    delete: async name => cacheStores.delete(name),
    open: async name => {
      if (!cacheStores.has(name)) cacheStores.set(name, new Map());
      const store = cacheStores.get(name);
      return { match: async url => store.get(url)?.clone(), put: async (url, response) => store.set(url, response.clone()) };
    },
  };
  global.fetch = async url => {
    if (String(url).startsWith('https://api.giphy.com/')) {
      calls++;
      if (fail) return new Response('', { status: 503 });
      const id = duplicate ? 'same' : 'gif-' + calls;
      return Response.json({ data: { id, images: { downsized_medium: { url: 'https://media.giphy.com/media/' + id + '/giphy.gif' } } } });
    }
    return new Response('GIF89a', { headers: { 'Content-Type': 'image/gif' } });
  };
});
afterEach(() => { Date.now = originalNow; });

test('concurrent tabs share a strict ten-request allowance and session cache', async () => {
  await Promise.all(Array.from({ length: 25 }, () => nextHeroGif(null, true)));
  assert.equal(calls, 10);
  const pool = JSON.parse(localStorage.getItem(POOL));
  assert.equal(pool.calls, 10);
  assert.equal(pool.gifs.length, 10);
  assert.equal(JSON.parse(sessionStorage.getItem(POOL)).gifs.length, 10);
});

test('reloads and a new browser session reuse the saved pool without discovery', async () => {
  const first = await nextHeroGif();
  sessionStorage.clear();
  const again = await nextHeroGif();
  assert.deepEqual(again, first);
  assert.equal(calls, 1);
  assert.equal(JSON.parse(sessionStorage.getItem(POOL)).gifs.length, 1);
});

test('cached media is served as a local blob without a new network request', async () => {
  const gif = await nextHeroGif();
  global.fetch = async () => { throw new Error('Network must not be used'); };
  const source = await heroGifSource(gif);
  assert.ok(source.startsWith('blob:'));
  URL.revokeObjectURL(source);
});

test('failed and duplicate discoveries still spend the weekly allowance', async () => {
  fail = true;
  for (let i = 0; i < 15; i++) await nextHeroGif(null, true);
  assert.equal(calls, 10);
  assert.equal(JSON.parse(localStorage.getItem(POOL)).gifs.length, 0);
  now += WEEK;
  fail = false; duplicate = true;
  for (let i = 0; i < 15; i++) await nextHeroGif(null, true);
  assert.equal(calls, 20);
  assert.equal(JSON.parse(localStorage.getItem(POOL)).gifs.length, 1);
});

test('allowance renews after seven days, never on a reload or before expiry', async () => {
  for (let i = 0; i < 10; i++) await nextHeroGif(null, true);
  const device = localStorage.getItem('@prequit/deviceId');
  now += WEEK - 1;
  await nextHeroGif(null, true);
  assert.equal(calls, 10);
  now++;
  await nextHeroGif(null, true);
  assert.equal(calls, 11);
  assert.equal(JSON.parse(localStorage.getItem(POOL)).calls, 1);
  assert.equal(localStorage.getItem('@prequit/deviceId'), device);
});

test('quota is persisted before the external request starts', async () => {
  const fetch = global.fetch;
  global.fetch = async url => {
    if (String(url).startsWith('https://api.giphy.com/')) assert.equal(JSON.parse(localStorage.getItem(POOL)).calls, 1);
    return fetch(url);
  };
  await nextHeroGif();
  assert.equal(calls, 1);
});

test('storage failure and corrupt quota fail closed', async () => {
  localStorage.setItem(POOL, '{broken');
  assert.equal(await nextHeroGif(), null);
  assert.equal(calls, 0);
  localStorage.clear();
  localStorage.setItem = () => { throw new Error('Storage blocked'); };
  assert.equal(await nextHeroGif(), null);
  assert.equal(calls, 0);
});

test('browsers without cross-tab locks only reuse already cached GIFs', async () => {
  const gif = await nextHeroGif();
  navigator.locks = undefined;
  assert.deepEqual(await nextHeroGif(null, true), gif);
  assert.equal(calls, 1);
});

test('denied lock access falls back to cached GIFs without another request', async () => {
  const gif = await nextHeroGif();
  navigator.locks.request = async () => { throw new Error('Lock access denied'); };
  assert.deepEqual(await nextHeroGif(null, true), gif);
  assert.equal(calls, 1);
});
