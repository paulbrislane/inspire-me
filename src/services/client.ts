import {
  readInspiration,
  type Inspiration,
  type ReferenceImage,
} from './inspiration';

export function apiEnabled() {
  const setting = import.meta.env.VITE_USE_INSPIRATION_API;
  return setting ? setting === '1' : __HOSTED_API__;
}

export async function requestInspiration(local: Inspiration, useApi: boolean) {
  if (!useApi) return local;
  try {
    const query = new URLSearchParams({ id: local.id });
    const response = await fetch(`/api/inspiration?${query}`, {
      signal: AbortSignal.timeout(5200),
      headers: { accept: 'application/json' },
    });
    if (!response.ok) return local;
    return readInspiration(await response.json(), local) ?? local;
  } catch {
    return local;
  }
}

export function imageSizes(reference: ReferenceImage) {
  const width = Math.min(reference.width / reference.height, 1.5) / 1.5;
  if (width < 0.9) {
    return `(min-width: 90rem) ${46 * width}rem, (min-width: 54rem) ${55 * width}vw, ${95 * width}vw`;
  }
  return '(min-width: 90rem) 46rem, (min-width: 54rem) 55vw, 95vw';
}

/** Preload a replacement within a bounded window while the current brief stays readable. */
export async function prepareReference(reference: ReferenceImage) {
  const image = new Image();
  if (!image.decode) return true;
  image.sizes = imageSizes(reference);
  if (reference.srcSet) image.srcset = reference.srcSet;
  image.src = reference.src;

  let timeout: ReturnType<typeof setTimeout> | undefined;
  try {
    return await Promise.race([
      image.decode().then(
        () => true,
        () => false,
      ),
      new Promise<boolean>((resolve) => {
        timeout = setTimeout(() => resolve(false), 1100);
      }),
    ]);
  } finally {
    clearTimeout(timeout);
  }
}
