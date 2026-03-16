import type { AddFavouriteAction, AppState, RemoveFavouriteAction, SetBreedsAction } from '../models/app-state.models';

export const setBreedsHandler = (state: AppState, action: SetBreedsAction): AppState => {
  return { ...state, breeds: action.payload };
};

export const addFavouriteHandler = (state: AppState, action: AddFavouriteAction): AppState => {
  if (state.favourites.includes(action.payload)) return state;
  return { ...state, favourites: [...state.favourites, action.payload] };
};

export const removeFavouriteHandler = (state: AppState, action: RemoveFavouriteAction): AppState => {
  return { ...state, favourites: state.favourites.filter((url) => url !== action.payload) };
};
