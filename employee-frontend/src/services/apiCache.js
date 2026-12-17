const DEFAULT_TTL_MS = 60_000;

const cache = new Map();
const inFlight = new Map();

export async function cachedFetch(key, fetcher, { ttlMs = DEFAULT_TTL_MS, forceRefresh = false } = {}) {
  if (!forceRefresh) {
    const entry = cache.get(key);
    if (entry && Date.now() - entry.timestamp < ttlMs) {
      return entry.data;
    }
  }

  if (inFlight.has(key)) {
    return inFlight.get(key);
  }

  const promise = Promise.resolve()
    .then(fetcher)
    .then((data) => {
      cache.set(key, { data, timestamp: Date.now() });
      return data;
    })
    .finally(() => {
      inFlight.delete(key);
    });

  inFlight.set(key, promise);
  return promise;
}

export function invalidateCacheByPrefix(prefix) {
  for (const key of cache.keys()) {
    if (key.startsWith(prefix)) {
      cache.delete(key);
    }
  }
}

