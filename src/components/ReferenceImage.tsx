import { useState } from 'react';
import { imageSizes } from '../services/client';
import type { ReferenceImage as Reference } from '../services/inspiration';
import styles from './CreativeBrief.module.css';

export function ReferenceImage({
  reference,
  leading,
}: {
  reference: Reference;
  leading: boolean;
}) {
  const [failed, setFailed] = useState(false);

  return (
    <figure className={styles.reference}>
      <div className={styles.frame}>
        {failed ? (
          <div className={styles.imageFallback} role="status">
            <p>
              <strong>Reference image unavailable</strong>
            </p>
            <p>{reference.alt}</p>
            {reference.sourceUrl && (
              <a href={reference.sourceUrl}>Open the original image</a>
            )}
          </div>
        ) : (
          <img
            className={styles.image}
            src={reference.src}
            srcSet={reference.srcSet}
            sizes={reference.srcSet ? imageSizes(reference) : undefined}
            width={reference.width}
            height={reference.height}
            alt={reference.alt}
            fetchPriority={leading ? 'high' : 'auto'}
            onError={() => setFailed(true)}
          />
        )}
      </div>
      <figcaption className={styles.caption}>
        <span className="eyebrow">Visual reference</span>
        <span>
          {reference.sourceUrl ? (
            <a href={reference.sourceUrl}>{reference.credit}</a>
          ) : (
            reference.credit
          )}
          {reference.licenceUrl && reference.licence && (
            <>
              {' '}
              / <a href={reference.licenceUrl}>{reference.licence}</a>
            </>
          )}
        </span>
      </figcaption>
    </figure>
  );
}
