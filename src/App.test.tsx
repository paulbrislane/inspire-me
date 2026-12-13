import { act, fireEvent, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { App } from './App';
import { inspirations } from './data/inspirations';

const initial = inspirations[0];
const next = inspirations[1]!;
const inspire = () => screen.getByRole('button', { name: 'Inspire me' });

beforeEach(() => {
  vi.spyOn(Math, 'random').mockReturnValue(0);
});
afterEach(() => {
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

describe('artist’s prompt book', () => {
  it('opens with a complete brief, source credit and five copyable colours', () => {
    render(<App useApi={false} />);
    expect(
      screen.getByRole('heading', { name: 'A fresh way to see.' }),
    ).toBeVisible();
    expect(screen.getByRole('heading', { name: initial.title })).toBeVisible();
    expect(
      screen.getByRole('img', { name: initial.referenceImage.alt }),
    ).toHaveAttribute('srcset');
    expect(screen.getByRole('link', { name: 'Katie Moum' })).toBeVisible();
    const swatches = within(screen.getByRole('list')).getAllByRole('button');
    expect(swatches).toHaveLength(5);
    initial.palette.forEach(({ name, hex }, i) => {
      expect(swatches[i]).toHaveAccessibleName(`Copy ${name}, ${hex}`);
    });
  });

  it('draws a fresh local brief with Enter and retains focus', async () => {
    const user = userEvent.setup();
    render(<App useApi={false} />);
    await user.tab();
    expect(inspire()).toHaveFocus();
    await user.keyboard('{Enter}');
    expect(
      await screen.findByRole('heading', { name: next.title }),
    ).toBeVisible();
    expect(screen.getAllByRole('status')[0]).toHaveTextContent(
      `New creative brief. ${next.title}`,
    );
    expect(inspire()).toHaveFocus();
  });

  it('copies every HEX value by keyboard or pointer and announces it', async () => {
    const user = userEvent.setup();
    const writeText = vi.spyOn(navigator.clipboard, 'writeText');
    render(<App useApi={false} />);
    const swatches = within(screen.getByRole('list')).getAllByRole('button');
    await user.tab();
    await user.tab();
    await user.tab();
    await user.tab();
    expect(swatches[0]).toHaveFocus();
    await user.keyboard(' ');
    for (const button of swatches.slice(1)) await user.click(button);
    expect(writeText.mock.calls).toEqual(
      initial.palette.map(({ hex }) => [hex]),
    );
    expect(screen.getAllByRole('status')[1]).toHaveTextContent(
      'Copied #293B41 to clipboard.',
    );
  });

  it('offers manual copying if clipboard permission is denied', async () => {
    const user = userEvent.setup();
    vi.spyOn(navigator.clipboard, 'writeText').mockRejectedValue(
      new DOMException('Denied'),
    );
    render(<App useApi={false} />);
    await user.click(
      screen.getByRole('button', { name: 'Copy Pale linen, #E9E1D6' }),
    );
    expect(
      screen.getByText(
        'Couldn’t copy #E9E1D6. You can select the HEX value above.',
      ),
    ).toBeVisible();
  });

  it('shows a descriptive reference fallback and can still draw again', async () => {
    const user = userEvent.setup();
    render(<App useApi={false} />);
    fireEvent.error(screen.getByRole('img'));
    expect(screen.getByText('Reference image unavailable')).toBeVisible();
    expect(screen.getByText(initial.referenceImage.alt)).toBeVisible();
    expect(
      screen.getByRole('link', { name: 'Open the original image' }),
    ).toBeVisible();
    await user.click(inspire());
    expect(
      await screen.findByRole('img', { name: next.referenceImage.alt }),
    ).toBeVisible();
  });
});

describe('hosted inspiration', () => {
  it('keeps the old brief during loading, prevents duplicate draws and applies a valid response', async () => {
    let finish!: (response: Response) => void;
    const request = vi.fn(
      () =>
        new Promise<Response>((resolve) => {
          finish = resolve;
        }),
    );
    vi.stubGlobal('fetch', request);
    render(<App useApi />);
    fireEvent.click(inspire());
    fireEvent.click(inspire());
    expect(request).toHaveBeenCalledTimes(1);
    expect(inspire()).toHaveAttribute('aria-disabled', 'true');
    expect(screen.getByRole('heading', { name: initial.title })).toBeVisible();
    expect(screen.getAllByRole('status')[0]).toHaveTextContent(
      'Finding your next brief',
    );
    await act(() =>
      finish(Response.json({ ...next, title: 'An interval in concrete' })),
    );
    expect(
      screen.getByRole('heading', { name: 'An interval in concrete' }),
    ).toBeVisible();
    expect(inspire()).toHaveAttribute('aria-disabled', 'false');
  });

  it.each([
    ['unavailable', () => Promise.resolve(new Response(null, { status: 503 }))],
    [
      'rate limited',
      () => Promise.resolve(new Response(null, { status: 429 })),
    ],
    ['offline', () => Promise.reject(new TypeError('Offline'))],
    [
      'timed out',
      () => Promise.reject(new DOMException('Timed out', 'TimeoutError')),
    ],
    [
      'invalid data',
      () => Promise.resolve(Response.json({ ...next, palette: [] })),
    ],
  ])(
    'draws from the collection when the API is %s',
    async (_label, request) => {
      vi.stubGlobal('fetch', request);
      render(<App useApi />);
      fireEvent.click(inspire());
      expect(
        await screen.findByRole('heading', { name: next.title }),
      ).toBeVisible();
    },
  );

  it('uses the complete local pairing when an external reference fails to load', async () => {
    const referenceImage = {
      ...initial.referenceImage,
      src: 'https://upload.wikimedia.org/wikipedia/commons/example.jpg',
      sourceUrl: 'https://commons.wikimedia.org/wiki/File:Example.jpg',
      licence: 'CC BY-SA 4.0',
      licenceUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
    };
    vi.stubGlobal('fetch', () =>
      Promise.resolve(
        Response.json({
          ...next,
          title: 'External briefing',
          referenceImage,
        }),
      ),
    );
    vi.stubGlobal(
      'Image',
      class {
        src = '';
        decode() {
          return this.src.startsWith('https:')
            ? Promise.reject(new Error())
            : Promise.resolve();
        }
      },
    );
    render(<App useApi />);
    fireEvent.click(inspire());
    expect(
      await screen.findByRole('heading', { name: next.title }),
    ).toBeVisible();
    expect(screen.getByRole('img')).toHaveAttribute(
      'src',
      next.referenceImage.src,
    );
  });
});
