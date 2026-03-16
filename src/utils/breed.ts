export const getBreedFromUrl = (url: string): string => {
  const segment = url.split('/breeds/')[1]?.split('/')[0] ?? '';
  return segment.replace('-', ' / ');
};
