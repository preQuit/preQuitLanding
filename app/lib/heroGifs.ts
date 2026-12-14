import { giphyConfig } from '../config/giphy';

const DEVICE_KEY = '@prequit/deviceId';
const POOL_KEY = '@prequit/landing/heroGifs/v1';
const LOCK_KEY = 'prequit-landing-hero-gifs';
const CACHE_PREFIX = 'prequit-landing-gifs-';
const WEEK_MS = 7 * 24 * 60 * 60 * 1000;

export interface HeroGif {
  id: string;
  url: string;
}

interface GifPool {
  device: string;
  startedAt: number;
  calls: number;
  gifs: HeroGif[];
}

interface GiphyResponse {
  data?: {
    id?: string;
    images?: {
      downsized_medium?: { url?: string };
      fixed_width?: { url?: string };
      original?: { url?: string };
    };
  };
}

const validGif = (value: unknown): value is HeroGif => {
  if (!value || typeof value !== 'object') return false;
  const gif = value as HeroGif;
  if (typeof gif.id !== 'string' || typeof gif.url !== 'string') return false;
  try {
    const url = new URL(gif.url);
    return url.protocol === 'https:' && /^(media\d*|i)\.giphy\.com$/.test(url.hostname);
  } catch { return false; }
};

const savePool = (pool: GifPool): boolean => {
  try {
    // The allowance must survive tabs and browser restarts, unlike sessionStorage.
    localStorage.setItem(POOL_KEY, JSON.stringify(pool));
  } catch { return false; }
  try { sessionStorage.setItem(POOL_KEY, JSON.stringify(pool)); } catch { /* Optional session mirror. */ }
  return true;
};

const readPool = (): GifPool | null => {
  try {
    let device = localStorage.getItem(DEVICE_KEY);
    if (!device) {
      device = crypto.randomUUID();
      localStorage.setItem(DEVICE_KEY, device);
    }
    const raw = localStorage.getItem(POOL_KEY);
    if (raw) {
      const pool = JSON.parse(raw) as GifPool;
      // Corrupt or mismatched quota data fails closed, rather than buying another ten requests.
      if (pool.device !== device || !Number.isFinite(pool.startedAt) ||
          !Number.isInteger(pool.calls) || pool.calls < 0 || !Array.isArray(pool.gifs)) return null;
      if (Date.now() - pool.startedAt < WEEK_MS) {
        return { ...pool, gifs: pool.gifs.filter(validGif).slice(0, giphyConfig.weeklyLimit) };
      }
    }
    const fresh: GifPool = { device, startedAt: Date.now(), calls: 0, gifs: [] };
    return savePool(fresh) ? fresh : null;
  } catch { return null; }
};

const cacheName = (pool: GifPool) => `${CACHE_PREFIX}${pool.device}-${pool.startedAt}`;

const cacheMedia = async (gif: HeroGif, pool: GifPool): Promise<void> => {
  try {
    const name = cacheName(pool);
    const cache = await caches.open(name);
    if (await cache.match(gif.url)) return;
    const response = await fetch(gif.url, { signal: AbortSignal.timeout(12_000), cache: 'force-cache' });
    if (response.ok) await cache.put(gif.url, response);
  } catch { /* The image can still use the browser's regular HTTP cache. */ }
};

const pruneMedia = async (pool: GifPool): Promise<void> => {
  try {
    const current = cacheName(pool);
    const names = await caches.keys();
    await Promise.all(names.filter(name => name.startsWith(CACHE_PREFIX) && name !== current).map(name => caches.delete(name)));
  } catch { /* Cache Storage is optional; persistent quota storage is not. */ }
};

const pick = (pool: GifPool | null, previousId: string | null): HeroGif | null => {
  const all = pool?.gifs ?? [];
  const alternatives = all.filter(gif => gif.id !== previousId);
  const candidates = alternatives.length ? alternatives : all;
  return candidates[Math.floor(Math.random() * candidates.length)] ?? null;
};

export const nextHeroGif = async (
  previousId: string | null = null,
  discover = false,
): Promise<HeroGif | null> => {
  if (typeof window === 'undefined') return null;
  // Web Locks serializes the read/reserve/write across tabs and Strict Mode mounts.
  // Without it, reuse an existing pool but do not risk overspending the device quota.
  if (!navigator.locks) return pick(readPool(), previousId);
  return navigator.locks.request(LOCK_KEY, async () => {
    let pool = readPool();
    if (!pool) return null;
    void pruneMedia(pool);
    if (pool.gifs.length && !discover) {
      try { sessionStorage.setItem(POOL_KEY, JSON.stringify(pool)); } catch { /* Optional. */ }
      return pick(pool, previousId);
    }
    if (!giphyConfig.apiKey || pool.calls >= giphyConfig.weeklyLimit) return pick(pool, previousId);

    // Reserve BEFORE the request. Failures, duplicates and interrupted requests count too.
    pool = { ...pool, calls: pool.calls + 1 };
    if (!savePool(pool)) return pick(pool, previousId);
    try {
      const tag = giphyConfig.tags[Math.floor(Math.random() * giphyConfig.tags.length)];
      const params = new URLSearchParams({ api_key: giphyConfig.apiKey, rating: giphyConfig.rating, tag });
      const response = await fetch(`https://api.giphy.com/v1/gifs/random?${params}`, {
        signal: AbortSignal.timeout(8_000),
        cache: 'no-store',
      });
      if (!response.ok) return pick(pool, previousId);
      const body = await response.json() as GiphyResponse;
      const gif = {
        id: body.data?.id,
        url: body.data?.images?.downsized_medium?.url ??
          body.data?.images?.fixed_width?.url ?? body.data?.images?.original?.url,
      };
      if (!validGif(gif)) return pick(pool, previousId);
      if (!pool.gifs.some(entry => entry.id === gif.id)) {
        pool = { ...pool, gifs: [...pool.gifs, gif] };
        if (!savePool(pool)) return pick(pool, previousId);
      }
      await cacheMedia(gif, pool);
      return gif;
    } catch { return pick(pool, previousId); }
  }).catch(() => pick(readPool(), previousId));
};

export const heroGifSource = async (gif: HeroGif): Promise<string> => {
  try {
    const pool = readPool();
    if (pool) {
      const cache = await caches.open(cacheName(pool));
      const response = await cache.match(gif.url);
      if (response) return URL.createObjectURL(await response.blob());
    }
  } catch { /* Fall back to the same URL, never another discovery request. */ }
  return gif.url;
};
