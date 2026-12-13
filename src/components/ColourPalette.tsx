import { useEffect, useRef, useState } from 'react';
import type { Palette, Colour } from '../services/inspiration';
import styles from './ColourPalette.module.css';

type Feedback = { hex: Colour['hex']; copied: boolean };

export function ColourPalette({ palette }: { palette: Palette }) {
  const [feedback, setFeedback] = useState<Feedback | null>(null);
  const latestCopy = useRef(0);

  useEffect(() => {
    if (!feedback?.copied) return;
    const timeout = setTimeout(() => setFeedback(null), 2800);
    return () => clearTimeout(timeout);
  }, [feedback]);

  async function copy(hex: Colour['hex']) {
    const request = ++latestCopy.current;
    let copied = false;

    try {
      await navigator.clipboard.writeText(hex);
      copied = true;
    } catch {
      // The HEX remains visible and selectable if the clipboard is unavailable.
    }

    if (request === latestCopy.current) setFeedback({ hex, copied });
  }

  return (
    <div className={styles.palette}>
      <div className={styles.paletteHeader}>
        <h3 className="eyebrow">Colour palette</h3>
        <p className={styles.copyHint} aria-hidden="true">
          {feedback?.copied
            ? `Copied ${feedback.hex}`
            : 'Select a swatch to copy'}
        </p>
      </div>
      <ul className={styles.swatches}>
        {palette.map(({ name, hex }) => (
          <li key={hex}>
            <button
              type="button"
              className={styles.swatch}
              data-copied={feedback?.copied && feedback.hex === hex}
              aria-label={`Copy ${name}, ${hex}`}
              onClick={() => void copy(hex)}
            >
              <span
                className={styles.swatchColour}
                style={{ backgroundColor: hex }}
                aria-hidden="true"
              >
                <span className={styles.copyIcon} />
              </span>
              <span className={styles.swatchName}>{name}</span>
              <span className={styles.swatchHex}>{hex}</span>
            </button>
          </li>
        ))}
      </ul>
      <p
        role="status"
        className={
          feedback && !feedback.copied ? styles.copyError : 'visually-hidden'
        }
      >
        {feedback &&
          (feedback.copied
            ? `Copied ${feedback.hex} to clipboard.`
            : `Couldn’t copy ${feedback.hex}. You can select the HEX value above.`)}
      </p>
    </div>
  );
}
