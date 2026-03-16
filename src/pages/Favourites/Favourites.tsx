import { Link } from 'react-router-dom';
import { useAppState } from '../../context/AppStateProvider';
import BreedImage from '../../components/BreedImage/BreedImage';
import { getBreedFromUrl } from '../../utils/breed';
import styles from './Favourites.module.css';

export default function Favourites() {
  const { state } = useAppState();

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>My Favourites</h1>
      {state.favourites.length > 0 ? (
        <div className={styles.imageGrid}>
          {state.favourites.map((url) => (
            <div key={url} className={styles.imageItem}>
              <BreedImage imageUrl={url} />
              <p className={styles.breedName}>{getBreedFromUrl(url)}</p>
            </div>
          ))}
        </div>
      ) : (
        <div className={styles.emptyState}>
          <p>You haven&apos;t favourited any images yet.</p>
          <Link to="/" className={styles.browseLink}>
            Browse breeds to find your favourites
          </Link>
        </div>
      )}
    </div>
  );
}
