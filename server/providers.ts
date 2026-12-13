import { readFile } from 'node:fs/promises';
import {
  isBriefText,
  isRecord,
  readInspiration,
  type Inspiration,
} from '../src/services/inspiration.js';

export type ReferenceProvider = (
  seed: Inspiration,
) => Promise<Inspiration['referenceImage']>;
export type BriefProvider = (
  seed: Inspiration,
  reference: Inspiration['referenceImage'],
) => Promise<Inspiration | undefined>;

const commons = 'https://commons.wikimedia.org/w/api.php';

export function wikimediaReference(userAgent: string): ReferenceProvider {
  return async (seed) => {
    const local = seed.referenceImage;
    if (
      !local.sourceUrl?.startsWith('https://commons.wikimedia.org/wiki/File:')
    )
      return local;

    const title = decodeURIComponent(
      new URL(local.sourceUrl).pathname.slice('/wiki/'.length),
    );
    const query = new URLSearchParams({
      action: 'query',
      format: 'json',
      formatversion: '2',
      prop: 'imageinfo',
      iiprop: 'url|size|mime|extmetadata',
      iiurlwidth: '800',
      titles: title,
    });
    try {
      const response = await fetch(`${commons}?${query}`, {
        signal: AbortSignal.timeout(1200),
        headers: { 'User-Agent': userAgent },
      });
      if (!response.ok) return local;
      const data: unknown = await response.json();
      if (
        !isRecord(data) ||
        !isRecord(data.query) ||
        !Array.isArray(data.query.pages)
      )
        return local;
      const page: unknown = data.query.pages[0];
      if (!isRecord(page) || !Array.isArray(page.imageinfo)) return local;
      const info: unknown = page.imageinfo[0];
      if (
        !isRecord(info) ||
        info.mime !== 'image/jpeg' ||
        !isRecord(info.extmetadata)
      )
        return local;
      const licence = info.extmetadata.LicenseShortName;
      if (!isRecord(licence) || licence.value !== local.licence) return local;
      const candidate = readInspiration(
        {
          ...seed,
          referenceImage: {
            ...local,
            src: info.thumburl,
            width: info.thumbwidth,
            height: info.thumbheight,
          },
        },
        seed,
      );
      return candidate?.referenceImage ?? local;
    } catch {
      return local;
    }
  };
}

const text = { type: 'string' };
const properties = {
  title: text,
  subject: text,
  mood: text,
  challenge: text,
  palette: {
    type: 'array',
    minItems: 5,
    maxItems: 5,
    items: {
      type: 'object',
      properties: { name: text, hex: text },
      required: ['name', 'hex'],
      additionalProperties: false,
    },
  },
};

export function openAiBrief(key: string, model: string): BriefProvider {
  return async (seed, reference) => {
    const imageUrl = reference.src.startsWith('/')
      ? `data:image/webp;base64,${await readFile(`public/images/${seed.id}-480.webp`, 'base64')}`
      : reference.src;
    const response = await fetch('https://api.openai.com/v1/responses', {
      method: 'POST',
      signal: AbortSignal.timeout(3300),
      headers: {
        Authorization: `Bearer ${key}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model,
        store: false,
        max_output_tokens: 550,
        instructions:
          'Write a short, specific British English visual art assignment for the supplied image. Supply a title (up to 55 characters), a subject (up to 250), a mood (up to 70), and one optional technique as a creative challenge (up to 160). Write from the image, drawing five distinct named HEX colours from visible dominant, supporting, neutral and accent colours. Use names shorter than 23 characters. Leave room for interpretation across painting, photography and illustration.',
        input: [
          {
            role: 'user',
            content: [
              { type: 'input_text', text: `Visual context: ${reference.alt}` },
              { type: 'input_image', image_url: imageUrl, detail: 'low' },
            ],
          },
        ],
        text: {
          format: {
            type: 'json_schema',
            name: 'creative_brief',
            strict: true,
            schema: {
              type: 'object',
              properties,
              required: Object.keys(properties),
              additionalProperties: false,
            },
          },
        },
      }),
    });
    if (!response.ok) return;
    const data: unknown = await response.json();
    if (
      !isRecord(data) ||
      data.status !== 'completed' ||
      !Array.isArray(data.output)
    )
      return;
    for (const item of data.output as unknown[]) {
      if (
        !isRecord(item) ||
        item.type !== 'message' ||
        !Array.isArray(item.content)
      )
        continue;
      for (const part of item.content as unknown[]) {
        if (
          !isRecord(part) ||
          part.type !== 'output_text' ||
          typeof part.text !== 'string'
        )
          continue;
        const parsed: unknown = JSON.parse(part.text);
        if (isBriefText(parsed))
          return { ...parsed, id: seed.id, referenceImage: reference };
      }
    }
  };
}
