# inspire'me

inspire'me is an artist’s prompt book for painters, illustrators, photographers and designers. **Inspire me** draws an image-led creative brief with a subject, five individually copyable colours, a mood and an optional challenge. The page opens with a complete brief so it is ready to use immediately.

## Get started

Use Node.js 24 LTS and npm. The included `.nvmrc` selects the same Node major as Vercel.

```sh
nvm use
npm ci
npm run dev
```

Open [localhost:5173](http://localhost:5173). Vite serves the complete bundled collection. For a production build, run `npm run build` and then `npm run preview`.

| Command                 | Purpose                                   |
| ----------------------- | ----------------------------------------- |
| `npm run dev`           | Run Vite with the local collection        |
| `npm run dev:vercel`    | Run Vite and the Vercel Function together |
| `npm run build`         | Check TypeScript and produce `dist/`      |
| `npm run preview`       | Serve the static production build         |
| `npm run lint`          | Run ESLint                                |
| `npm run format`        | Apply Prettier                            |
| `npm run format:check`  | Check formatting                          |
| `npm run typecheck`     | Check strict TypeScript                   |
| `npm run test`          | Run Vitest and React Testing Library      |
| `npm run test:coverage` | Run tests and report V8 coverage          |

## How a brief is made

The reference comes first. Writing from an existing image makes composition, lighting and colour relationships concrete. A brief-first search offers a wider range of subjects, but the available images may miss the detail or mood that makes the prompt worth drawing.

The 14 bundled entries cover architecture, landscape, portraiture, wildlife, city life, plant studies, still life, geometry, abandoned spaces and surreal scenes. Each palette has five distinct, named values composed around visible dominant, supporting, neutral and accent colours. Examples include analogue and tonal studies, complementary citrus and cobalt, muted earth colours, and a restrained warm accent in a cool image. The deck shows every entry once per cycle and avoids repeating the previous entry when it reshuffles. It keeps its position in memory for the current page.

React renders a single Vite page using CSS Modules and shared design tokens. The browser chooses the next deck entry and displays its bundled version immediately if a provider is unavailable. No database, account or routing package is required. Before replacing a brief, the app gives the next image a short window to decode, keeping the current brief available. Source photographs are credited on the page. The locally bundled Wikimedia image was resized and remains licensed under CC BY-SA 4.0. The eight illustrations inherited from the prototype are identified as AI-generated studies. Instrument Sans and Instrument Serif are bundled with their SIL Open Font Licences.

To add an entry, add three WebP widths under `public/images/`, record their actual width descriptors and original aspect ratio in `src/data/media.ts`, and add a unique entry in `src/data/inspirations.ts`. Include photo-specific alt text and source/licence information. Check that the small image still communicates what the brief asks the artist to notice.

## Vercel Function and environment

`GET /api/inspiration?id=lake` returns one full brief. The endpoint accepts a single ID from the catalogue. The browser validates the returned content and handles timeouts, HTTP errors, invalid data and missing images. Vercel builds enable the endpoint automatically via the Vercel system environment. To exercise it locally, link the project using `npx vercel link`, copy `.env.example` to `.env.local`, set `VITE_USE_INSPIRATION_API=1`, and run `npm run dev:vercel`. Use the URL printed by the CLI.

| Variable                   | Purpose                                                                                                                                               |
| -------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------- |
| `VITE_USE_INSPIRATION_API` | Optional public switch. `1` enables the function and `0` uses the collection directly.                                                                |
| `ENABLE_AI_BRIEFS`         | Optional server switch. Set `1` only after approving paid API use.                                                                                    |
| `OPENAI_API_KEY`           | Server-only credential for the optional OpenAI provider.                                                                                              |
| `OPENAI_MODEL`             | Optional vision model with Responses API and structured output support. Defaults to `gpt-5.4-mini`.                                                   |
| `WIKIMEDIA_USER_AGENT`     | Optional application name and contact for Wikimedia’s Imageinfo API. Enables Wikimedia lookup for a curated Commons source when the AI provider runs. |

The optional OpenAI provider sends a small image and its editorial context to the Responses API. The returned structured brief is validated before use. The Wikimedia provider resolves the curated Commons file and validates its image host, dimensions and licence. The provider contracts allow additional image sources or palette extractors without changing the UI. The default palette is curated, and the optional model estimates the palette from the image.

Curated generation makes no paid API requests. The default optional model costs USD $0.75 per million uncached input tokens and USD $4.50 per million output tokens at the documented rates. Image input also counts towards input usage. Review current pricing and configure a project-level budget or shared access limit before enabling the provider. Each warm function instance currently permits three uncached paid requests per minute, coalesces concurrent requests for the same entry, and caches successful results for 15 minutes. That instance limit resets on cold starts and scales with the function. [OpenAI model and pricing](https://developers.openai.com/api/docs/models/gpt-5.4-mini)

## Verification and deployment

Vitest covers deck order, runtime validation, the function, provider caching and rate limiting. React Testing Library covers first render, keyboard controls, every swatch, copy errors, loading, previous-result preservation, duplicate requests, image failures and client-side fallback. Run the test, lint, formatting, type and build commands before pushing.

Create a topic branch for changes, use Conventional Commits and open a pull request against `main`. Check the Vercel Preview deployment before merging. The Vercel project uses the Vite preset, Node 24, `npm ci`, `npm run build` and the `dist` output directory. Connect the GitHub repository at the root, use `main` as the production branch and enable preview deployments. Optional server secrets belong in the relevant Vercel environments. Verify the deployed page and `/api/inspiration?id=lake` after deploying.

## Limitations and future work

The bundled deck has 14 image pairings and repeats after a complete cycle. The live services require operator setup and the paid provider requires approval. Wikimedia lookup currently covers the Namibia photograph. Future iterations could add more commissioned or licensed photography, deterministic colour extraction and a shared quota if live generation sees sustained traffic. Clipboard writes require browser clipboard support and permission. The HEX value remains available for manual copying.
