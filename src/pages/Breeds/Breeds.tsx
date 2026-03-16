import { useEffect, useState } from 'react';
import { useAppState } from '../../context/AppStateProvider';
import { getAllBreeds } from '../../utils/endpoints';
import BreedDetails from '../../components/BreedDetails/BreedDetails';
import SearchFilter from '../../components/SearchFilter/SearchFilter';
import SearchableSelect from '../../components/SearchableSelect/SearchableSelect';
import Loader from '../../components/Loader/Loader';
import styles from './Breeds.module.css';

export default function Breeds() {
  const { state, dispatch } = useAppState();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedBreed, setSelectedBreed] = useState<string | null>(null);

  useEffect(() => {
    if (state.breeds.length === 0) {
      getAllBreeds()
        .then((response) => {
          const breedNames = Object.keys(response.message);
          dispatch({ type: 'SET_BREEDS', payload: breedNames });
          setLoading(false);
        })
        .catch((err: unknown) => {
          const message = err instanceof Error ? err.message : 'An unknown error occurred';
          setError(message);
          setLoading(false);
        });
    } else {
      setLoading(false);
    }
  }, [state.breeds.length, dispatch]);

  const filteredBreeds = state.breeds.filter((breed) =>
    breed.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  if (loading) return <Loader text="Loading breeds..." />;
  if (error) return <p className={styles.error} role="alert">Failed to load breeds &mdash; {error}</p>;

  return (
    <div className={styles.layout}>
      <aside className={styles.sidebar} aria-label="Breed list">
        <SearchFilter value={searchQuery} onChange={setSearchQuery} placeholder="Search breeds..." />
        <ul className={styles.breedList} role="listbox" aria-label="Dog breeds">
          {filteredBreeds.length > 0 ? (
            filteredBreeds.map((breed) => (
              <li key={breed} role="option" aria-selected={selectedBreed === breed}>
                <button
                  className={`${styles.breedItem} ${selectedBreed === breed ? styles.active : ''}`}
                  onClick={() => setSelectedBreed(breed)}
                >
                  {breed}
                </button>
              </li>
            ))
          ) : (
            <li className={styles.noResults}>No breeds match &ldquo;{searchQuery}&rdquo;</li>
          )}
        </ul>
      </aside>
      <div className={styles.mobileSelector}>
        <SearchableSelect
          options={filteredBreeds}
          value={selectedBreed}
          onChange={setSelectedBreed}
          placeholder="Search breeds..."
        />
      </div>
      <main className={styles.detail}>
        <BreedDetails breedName={selectedBreed} />
      </main>
    </div>
  );
}
