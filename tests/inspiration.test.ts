// @vitest-environment node
import { afterEach, describe, expect, it, vi } from 'vitest';
import endpoint from '../api/inspiration';
import { createGenerator } from '../server/generate';
import { openAiBrief, wikimediaReference } from '../server/providers';
import { inspirations } from '../src/data/inspirations';
import { drawBrief } from '../src/services/deck';
import { isBriefText, readInspiration } from '../src/services/inspiration';

const [first, second, third, fourth] = inspirations;
const oryx = inspirations.find(({ id }) => id === 'oryx')!;

afterEach(() => vi.unstubAllGlobals());

describe('curated deck', () => {
  it('covers the collection before reshuffling and excludes the last displayed brief', () => {
    const ids = inspirations.map(({ id }) => id);
    let remaining = ids.slice(1);
    let current = first.id;
    const seen = new Set([first.id]);
    for (let draw = 1; draw < ids.length; draw++) {
      const next = drawBrief(ids, remaining, current, () => 0.99)!;
      expect(seen.has(next.id)).toBe(false);
      remaining = next.remaining;
      current = next.id;
      seen.add(current);
    }
    expect(seen.size).toBe(ids.length);
    expect(drawBrief(ids, remaining, current, () => 0)?.id).not.toBe(current);
    expect(drawBrief([], [], undefined)).toBeNull();
  });

  it('validates each brief and rejects a mismatched or unsafe API response', () => {
    expect(inspirations.every(isBriefText)).toBe(true);
    expect(
      readInspiration({ ...first, title: 'Another title' }, first)?.title,
    ).toBe('Another title');
    expect(readInspiration(first, second!)).toBeUndefined();
    expect(
      readInspiration(
        {
          ...first,
          referenceImage: {
            ...first.referenceImage,
            src: 'javascript:alert(1)',
          },
        },
        first,
      ),
    ).toBeUndefined();
  });
});

describe('Vercel Function', () => {
  const url = 'https://example.com/api/inspiration';

  it('serves a valid curated brief without credentials', async () => {
    const response = await endpoint.fetch(new Request(`${url}?id=lake`));
    expect(response.status).toBe(200);
    expect(response.headers.get('cache-control')).toContain('s-maxage');
    expect(await response.json()).toEqual(first);
  });

  it('rejects unknown IDs, duplicate IDs and unsupported methods', async () => {
    for (const query of ['', '?id=unknown', '?id=lake&id=lake']) {
      expect((await endpoint.fetch(new Request(url + query))).status).toBe(400);
    }
    const response = await endpoint.fetch(new Request(url, { method: 'POST' }));
    expect(response.status).toBe(405);
    expect(response.headers.get('allow')).toBe('GET');
  });
});

describe('provider orchestration', () => {
  it('shares in-flight work, caches results and limits paid calls per instance', async () => {
    const revised = { ...first, title: 'Blue from the shore' };
    const provider = vi.fn().mockResolvedValue(revised);
    const now = vi.fn().mockReturnValue(100);
    const generate = createGenerator(provider, undefined, now);

    expect(await Promise.all([generate(first), generate(first)])).toEqual([
      revised,
      revised,
    ]);
    expect(await generate(first)).toEqual(revised);
    expect(provider).toHaveBeenCalledTimes(1);
    await generate(second!);
    await generate(third!);
    expect(await generate(fourth!)).toEqual(fourth);
    expect(provider).toHaveBeenCalledTimes(3);
    now.mockReturnValue(60_101);
    await generate(fourth!);
    expect(provider).toHaveBeenCalledTimes(4);
  });

  it('keeps curated inspiration if a provider fails and cools down the failed pairing', async () => {
    const provider = vi.fn().mockRejectedValue(new Error('Outage'));
    const generate = createGenerator(provider);
    expect(await generate(first)).toEqual(first);
    expect(await generate(first)).toEqual(first);
    expect(provider).toHaveBeenCalledTimes(1);
  });

  it('validates the licensed Wikimedia reference before pairing and retains local fallback', async () => {
    const fetcher = vi.fn().mockImplementation(() =>
      Promise.resolve(
        Response.json({
          query: {
            pages: [
              {
                imageinfo: [
                  {
                    mime: 'image/jpeg',
                    extmetadata: {
                      LicenseShortName: { value: 'CC BY-SA 4.0' },
                    },
                    thumburl:
                      'https://upload.wikimedia.org/wikipedia/commons/thumb/example.jpg',
                    thumbwidth: 800,
                    thumbheight: 533,
                  },
                ],
              },
            ],
          },
        }),
      ),
    );
    vi.stubGlobal('fetch', fetcher);
    const lookup = wikimediaReference('Test');
    expect(await lookup(first)).toEqual(first.referenceImage);
    expect(await lookup(oryx)).toMatchObject({
      width: 800,
      credit: oryx.referenceImage.credit,
    });
    fetcher.mockImplementation(() =>
      Promise.resolve(new Response(null, { status: 503 })),
    );
    expect(await lookup(oryx)).toEqual(oryx.referenceImage);
  });

  it('passes the reference image to the model and validates structured output', async () => {
    const fetcher = vi.fn().mockImplementation(() =>
      Promise.resolve(
        Response.json({
          status: 'completed',
          output: [
            {
              type: 'message',
              content: [{ type: 'output_text', text: JSON.stringify(first) }],
            },
          ],
        }),
      ),
    );
    vi.stubGlobal('fetch', fetcher);
    const describe = openAiBrief('test-key', 'test-model');
    expect(await describe(first, first.referenceImage)).toEqual(first);
    const request = fetcher.mock.calls[0]?.[1] as RequestInit;
    expect(request.body).toContain('data:image/webp;base64,');
    fetcher.mockImplementation(() =>
      Promise.resolve(Response.json({ status: 'incomplete' })),
    );
    expect(await describe(first, first.referenceImage)).toBeUndefined();
    fetcher.mockImplementation(() =>
      Promise.resolve(new Response(null, { status: 429 })),
    );
    expect(await describe(first, first.referenceImage)).toBeUndefined();
  });
});
