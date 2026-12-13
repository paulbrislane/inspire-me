import { inspirations } from '../src/data/inspirations.js';
import { createGenerator } from '../server/generate.js';
import { openAiBrief, wikimediaReference } from '../server/providers.js';

const key = process.env.OPENAI_API_KEY;
const agent = process.env.WIKIMEDIA_USER_AGENT;
const enabled = process.env.ENABLE_AI_BRIEFS === '1' && key;
const generate = createGenerator(
  enabled
    ? openAiBrief(key, process.env.OPENAI_MODEL || 'gpt-5.4-mini')
    : undefined,
  agent ? wikimediaReference(agent) : undefined,
);

export default {
  async fetch(request: Request) {
    if (request.method !== 'GET') {
      return Response.json(
        { error: 'Use GET to request an inspiration.' },
        { status: 405, headers: { Allow: 'GET' } },
      );
    }
    const ids = new URL(request.url).searchParams.getAll('id');
    const seed =
      ids.length === 1 && inspirations.find(({ id }) => id === ids[0]);
    if (!seed) {
      return Response.json(
        { error: 'Choose a valid inspiration ID.' },
        { status: 400 },
      );
    }
    return Response.json(await generate(seed), {
      headers: {
        'Cache-Control':
          'public, max-age=60, s-maxage=300, stale-while-revalidate=60',
        'X-Content-Type-Options': 'nosniff',
      },
    });
  },
};
