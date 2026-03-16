import { useState, useRef, useEffect, useId } from 'react';
import SearchIcon from '../../assets/icons/SearchIcon';
import styles from './SearchableSelect.module.css';

interface SearchableSelectProps {
  options: string[];
  value: string | null;
  onChange: (value: string) => void;
  placeholder?: string;
}

export default function SearchableSelect({ options, value, onChange, placeholder = 'Search...' }: SearchableSelectProps) {
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const listboxId = useId();

  const filtered = options.filter((opt) =>
    opt.toLowerCase().includes(query.toLowerCase()),
  );

  const handleSelect = (option: string) => {
    onChange(option);
    setQuery('');
    setOpen(false);
  };

  const handleInputChange = (val: string) => {
    setQuery(val);
    setOpen(true);
  };

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className={styles.container} ref={containerRef}>
      <div className={styles.inputWrapper}>
        <SearchIcon className={styles.icon} aria-hidden="true" />
        <input
          type="text"
          role="combobox"
          className={styles.input}
          value={query}
          onChange={(e) => handleInputChange(e.target.value)}
          onFocus={() => setOpen(true)}
          placeholder={value ?? placeholder}
          aria-expanded={open}
          aria-controls={listboxId}
          aria-autocomplete="list"
          aria-label="Search and select a breed"
        />
      </div>
      {open && (
        <ul id={listboxId} role="listbox" className={styles.dropdown} aria-label="Breed options">
          {filtered.length > 0 ? (
            filtered.map((option) => (
              <li key={option} role="option" aria-selected={value === option}>
                <button
                  className={`${styles.option} ${value === option ? styles.selected : ''}`}
                  onClick={() => handleSelect(option)}
                  tabIndex={-1}
                >
                  {option}
                </button>
              </li>
            ))
          ) : (
            <li role="option" aria-selected={false} className={styles.noResults}>No results</li>
          )}
        </ul>
      )}
    </div>
  );
}
