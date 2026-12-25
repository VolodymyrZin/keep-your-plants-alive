export const formatEnumValue = (rowWords: string) => {
  return rowWords
    .split('_')
    .map(w => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase())
    .join(' ');
};
