import styles from './BreedImage.module.css';
import { useAppState } from '../../context/AppStateProvider';
import HeartIcon from '../../assets/icons/HeartIcon';

interface BreedImageProps {
  imageUrl: string;
}

export default function BreedImage({ imageUrl }: BreedImageProps) {
  const { state, dispatch } = useAppState();
  const isFavourite = state.favourites.includes(imageUrl);

  const toggleFavourite = () => {
    if (isFavourite) {
      dispatch({ type: 'REMOVE_FAVOURITE', payload: imageUrl });
    } else {
      dispatch({ type: 'ADD_FAVOURITE', payload: imageUrl });
    }
  };

  return (
    <div className={styles.imageCard}>
      <img src={imageUrl} alt="Dog breed" className={styles.image} />
      <button
        className={`${styles.favouriteButton} ${isFavourite ? styles.active : ''}`}
        onClick={toggleFavourite}
        aria-label={isFavourite ? 'Remove from favourites' : 'Add to favourites'}
      >
        <HeartIcon filled={isFavourite} />
      </button>
    </div>
  );
}
