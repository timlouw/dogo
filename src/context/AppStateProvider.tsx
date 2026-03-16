import { createContext, useReducer, useContext, useEffect } from 'react';
import type { ReactNode, Dispatch } from 'react';
import type { Action, AppState } from '../models/app-state.models';
import { setBreedsHandler, addFavouriteHandler, removeFavouriteHandler } from './ReducerHandlers';

const initialState: AppState = {
  breeds: [],
  favourites: [],
};

const AppStateContext = createContext<{
  state: AppState;
  dispatch: Dispatch<Action>;
}>({
  state: initialState,
  dispatch: () => null,
});

const reducer = (state: AppState, action: Action): AppState => {
  switch (action.type) {
    case 'SET_BREEDS':
      return setBreedsHandler(state, action);
    case 'ADD_FAVOURITE':
      return addFavouriteHandler(state, action);
    case 'REMOVE_FAVOURITE':
      return removeFavouriteHandler(state, action);
    default:
      return state;
  }
};

const STORAGE_KEY = 'dogBreedViewerState';

const loadLocalState = (): AppState => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) return initialState;
    const parsed = JSON.parse(saved) as { favourites?: string[] };
    return {
      breeds: [],
      favourites: Array.isArray(parsed.favourites) ? parsed.favourites : [],
    };
  } catch {
    return initialState;
  }
};

export const AppStateProvider = ({ children }: { children: ReactNode }) => {
  const [state, dispatch] = useReducer(reducer, null, loadLocalState);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ favourites: state.favourites }));
    } catch (err) {
      console.error('Failed to save state to local storage:', err);
    }
  }, [state.favourites]);

  return <AppStateContext.Provider value={{ state, dispatch }}>{children}</AppStateContext.Provider>;
};

export const useAppState = () => useContext(AppStateContext);
