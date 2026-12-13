import type { Inspiration } from '../services/inspiration';
import { ColourPalette } from './ColourPalette';
import { ReferenceImage } from './ReferenceImage';
import styles from './CreativeBrief.module.css';

export function CreativeBrief({
  brief,
  leading,
}: {
  brief: Inspiration;
  leading: boolean;
}) {
  return (
    <div className={styles.spread} data-leading={leading}>
      <header className={styles.subject}>
        <p className="eyebrow">Creative brief</p>
        <h2 id="brief-title">{brief.title}</h2>
        <p className={styles.description}>{brief.subject}</p>
      </header>
      <ReferenceImage reference={brief.referenceImage} leading={leading} />
      <div className={styles.notes}>
        <ColourPalette palette={brief.palette} />
        <div className={styles.mood}>
          <h3 className="eyebrow">Mood</h3>
          <p>{brief.mood}</p>
        </div>
        {brief.challenge && (
          <div className={styles.challenge}>
            <h3 className="eyebrow">Creative challenge</h3>
            <p>{brief.challenge}</p>
          </div>
        )}
      </div>
    </div>
  );
}
