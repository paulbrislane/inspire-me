import type { Inspiration } from '../src/services/inspiration.js';
import type { BriefProvider, ReferenceProvider } from './providers.js';

const minute = 60_000;
const cacheLifetime = 15 * minute;
const requestsPerMinute = 3;

export function createGenerator(
  describe?: BriefProvider,
  source?: ReferenceProvider,
  now = Date.now,
) {
  const cache = new Map<
    string,
    { inspiration: Inspiration; expires: number }
  >();
  const pending = new Map<string, Promise<Inspiration>>();
  let calls: number[] = [];

  return async function generate(seed: Inspiration) {
    if (!describe) return seed;
    const time = now();
    const cached = cache.get(seed.id);
    if (cached && cached.expires > time) return cached.inspiration;
    const active = pending.get(seed.id);
    if (active) return active;

    calls = calls.filter((call) => call > time - minute);
    if (calls.length >= requestsPerMinute) return seed;
    calls.push(time);

    const work = Promise.resolve().then(async () => {
      try {
        const reference = source ? await source(seed) : seed.referenceImage;
        const inspiration = await describe(seed, reference);
        if (inspiration) {
          cache.set(seed.id, { inspiration, expires: now() + cacheLifetime });
          return inspiration;
        }
      } catch {
        // A provider outage falls back to the complete editorial pairing.
      } finally {
        pending.delete(seed.id);
      }
      cache.set(seed.id, { inspiration: seed, expires: now() + minute });
      return seed;
    });
    pending.set(seed.id, work);
    return work;
  };
}
