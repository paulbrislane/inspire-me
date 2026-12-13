import { useRef, useState } from 'react';
import { CreativeBrief } from './components/CreativeBrief';
import { inspirations } from './data/inspirations';
import {
  apiEnabled,
  prepareReference,
  requestInspiration,
} from './services/client';
import { drawBrief } from './services/deck';
import styles from './App.module.css';

const catalogue = inspirations.map(({ id }) => id);

export function App({ useApi = apiEnabled() }: { useApi?: boolean }) {
  const [brief, setBrief] = useState(inspirations[0]);
  const remaining = useRef<readonly string[]>(catalogue.slice(1));
  const busy = useRef(false);
  const [drawCount, setDrawCount] = useState(0);
  const [pending, setPending] = useState(false);
  const [announcement, setAnnouncement] = useState('');

  async function inspire() {
    if (busy.current) return;
    const draw = drawBrief(catalogue, remaining.current, brief.id);
    const local = draw && inspirations.find(({ id }) => id === draw.id);
    if (!draw || !local) return;

    busy.current = true;
    setPending(true);
    setAnnouncement('Finding your next brief.');
    try {
      const result = await requestInspiration(local, useApi);
      const ready = await prepareReference(result.referenceImage);
      const next =
        ready || result.referenceImage.src === local.referenceImage.src
          ? result
          : local;
      if (next !== result) await prepareReference(next.referenceImage);

      remaining.current = draw.remaining;
      setBrief(next);
      setDrawCount((count) => count + 1);
      setAnnouncement(`New creative brief. ${next.title}.`);
    } catch {
      setAnnouncement(
        'Something interrupted this draw. Select Inspire me to try again.',
      );
    } finally {
      busy.current = false;
      setPending(false);
    }
  }

  return (
    <div className={styles.page}>
      <header className={styles.masthead}>
        <div className={styles.headerInner}>
          <div className={styles.wordmark}>
            inspire<span>'</span>me
          </div>
          <button
            type="button"
            className={styles.primary}
            onClick={() => void inspire()}
            aria-disabled={pending}
            aria-controls="current-brief"
          >
            Inspire me <span className={styles.spark} aria-hidden="true" />
          </button>
        </div>
      </header>

      <main className={styles.content}>
        <div className={styles.intro}>
          <h1>
            A fresh way <em>to see.</em>
          </h1>
          <p>
            A subject, five colours and a visual reference for your next piece.
          </p>
        </div>
        <p
          className={
            announcement.startsWith('Something')
              ? styles.drawError
              : 'visually-hidden'
          }
          role="status"
          aria-atomic="true"
        >
          {announcement}
        </p>
        <section
          id="current-brief"
          aria-labelledby="brief-title"
          aria-busy={pending}
          className={styles.brief}
        >
          <CreativeBrief
            key={drawCount}
            brief={brief}
            leading={drawCount === 0}
          />
        </section>
      </main>
    </div>
  );
}
