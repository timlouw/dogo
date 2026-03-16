import { describe, it, expect } from 'vitest';
import { setBreedsHandler, addFavouriteHandler, removeFavouriteHandler } from '../ReducerHandlers';
import type { AppState } from '../../models/app-state.models';

const emptyState: AppState = { breeds: [], favourites: [] };

describe('setBreedsHandler', () => {
  it('sets the breeds list', () => {
    const result = setBreedsHandler(emptyState, { type: 'SET_BREEDS', payload: ['akita', 'beagle'] });
    expect(result.breeds).toEqual(['akita', 'beagle']);
  });

  it('does not mutate existing state', () => {
    const before = { ...emptyState };
    setBreedsHandler(before, { type: 'SET_BREEDS', payload: ['poodle'] });
    expect(before.breeds).toEqual([]);
  });

  it('preserves favourites', () => {
    const state: AppState = { breeds: [], favourites: ['img1.jpg'] };
    const result = setBreedsHandler(state, { type: 'SET_BREEDS', payload: ['akita'] });
    expect(result.favourites).toEqual(['img1.jpg']);
  });
});

describe('addFavouriteHandler', () => {
  it('adds a favourite', () => {
    const result = addFavouriteHandler(emptyState, { type: 'ADD_FAVOURITE', payload: 'img1.jpg' });
    expect(result.favourites).toEqual(['img1.jpg']);
  });

  it('appends to existing favourites', () => {
    const state: AppState = { breeds: [], favourites: ['img1.jpg'] };
    const result = addFavouriteHandler(state, { type: 'ADD_FAVOURITE', payload: 'img2.jpg' });
    expect(result.favourites).toEqual(['img1.jpg', 'img2.jpg']);
  });

  it('does not add duplicate favourites', () => {
    const state: AppState = { breeds: [], favourites: ['img1.jpg'] };
    const result = addFavouriteHandler(state, { type: 'ADD_FAVOURITE', payload: 'img1.jpg' });
    expect(result).toBe(state);
  });
});

describe('removeFavouriteHandler', () => {
  it('removes a favourite', () => {
    const state: AppState = { breeds: [], favourites: ['img1.jpg', 'img2.jpg'] };
    const result = removeFavouriteHandler(state, { type: 'REMOVE_FAVOURITE', payload: 'img1.jpg' });
    expect(result.favourites).toEqual(['img2.jpg']);
  });

  it('returns new state when item not found', () => {
    const state: AppState = { breeds: [], favourites: ['img1.jpg'] };
    const result = removeFavouriteHandler(state, { type: 'REMOVE_FAVOURITE', payload: 'nonexistent.jpg' });
    expect(result.favourites).toEqual(['img1.jpg']);
  });
});
