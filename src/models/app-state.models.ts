import type { ImageUrl } from './breed.models';

const ACTIONS = ['SET_BREEDS', 'ADD_FAVOURITE', 'REMOVE_FAVOURITE'] as const;

interface BaseAction {
  type: (typeof ACTIONS)[number];
  payload: unknown;
}

export interface SetBreedsAction extends BaseAction {
  type: 'SET_BREEDS';
  payload: string[];
}

export interface AddFavouriteAction extends BaseAction {
  type: 'ADD_FAVOURITE';
  payload: ImageUrl;
}

export interface RemoveFavouriteAction extends BaseAction {
  type: 'REMOVE_FAVOURITE';
  payload: ImageUrl;
}

export type Action = SetBreedsAction | AddFavouriteAction | RemoveFavouriteAction;

export interface AppState {
  breeds: string[];
  favourites: ImageUrl[];
}
