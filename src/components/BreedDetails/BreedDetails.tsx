import { useEffect, useState, useCallback } from 'react';
import { getBreedImages } from '../../utils/endpoints';
import BreedImage from '../BreedImage/BreedImage';
import Loader from '../Loader/Loader';
import styles from './BreedDetails.module.css';

interface BreedDetailsProps {
  breedName: string | null;
}

export default function BreedDetails({ breedName }: BreedDetailsProps) {
  const [images, setImages] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchImages = useCallback(() => {
    if (!breedName) return;
    setLoading(true);
    setError(null);

    getBreedImages(breedName)
      .then((response) => {
        setImages(response.message);
        setLoading(false);
      })
      .catch((err: unknown) => {
        const message = err instanceof Error ? err.message : 'An unknown error occurred';
        setError(message);
        setLoading(false);
      });
  }, [breedName]);

  useEffect(() => {
    fetchImages();
  }, [fetchImages]);

  if (!breedName) {
    return (
      <div className={styles.placeholder}>
        <p>Select a breed from the list to view images.</p>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <h2 className={styles.breedTitle}>{breedName}</h2>
      {loading ? (
        <Loader text="Loading images..." />
      ) : error ? (
        <p className={styles.error} role="alert">{error}</p>
      ) : (
        <>
          <div className={styles.imageGrid}>
            {images.map((url) => (
              <BreedImage key={url} imageUrl={url} />
            ))}
          </div>
          <button className={styles.refreshButton} onClick={fetchImages} aria-label="Load new images">
            Load New Images
          </button>
        </>
      )}
    </div>
  );
}
