import { describe, it, expect } from 'vitest';
import { getBreedFromUrl } from '../breed';

describe('getBreedFromUrl', () => {
  it('extracts a single breed name', () => {
    expect(getBreedFromUrl('https://images.dog.ceo/breeds/akita/00274.jpg')).toBe('akita');
  });

  it('extracts a sub-breed with separator', () => {
    expect(getBreedFromUrl('https://images.dog.ceo/breeds/hound-afghan/n02088094_1003.jpg')).toBe('hound / afghan');
  });

  it('returns empty string for a URL without /breeds/', () => {
    expect(getBreedFromUrl('https://example.com/some/other/path.jpg')).toBe('');
  });

  it('handles a URL with nested path after breed', () => {
    expect(getBreedFromUrl('https://images.dog.ceo/breeds/bulldog-boston/n02096585_1000.jpg')).toBe('bulldog / boston');
  });
});
