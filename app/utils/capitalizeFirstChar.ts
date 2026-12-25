export const capitalizeFirstChar = (capitalizeItem: string) => {
  return (
    capitalizeItem.charAt(0).toUpperCase() +
    capitalizeItem.slice(1).toLowerCase()
  );
};
