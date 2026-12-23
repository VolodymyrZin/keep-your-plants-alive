export const formatDate = (string: string) => {
  const date = new Date(string);
  const formatter = new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
  });
  const formatted = formatter.format(date);

  return formatted;
};
