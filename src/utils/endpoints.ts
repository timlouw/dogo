import type { BreedListApiResponse, BreedImagesApiResponse } from '../models/endpoint.models';
import { GET } from './http';

const apiBaseUrl = import.meta.env.VITE_API_BASE_URL;

export const getAllBreeds = () => {
  return GET<BreedListApiResponse>('/breeds/list/all', { baseUrl: apiBaseUrl, cache: true, retry: true });
};

export const getBreedImages = (breed: string, count: number = 3) => {
  return GET<BreedImagesApiResponse>(`/breed/${breed}/images/random/${count.toString()}`, { baseUrl: apiBaseUrl, retry: true });
};
