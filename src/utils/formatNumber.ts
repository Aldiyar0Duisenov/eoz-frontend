export const formatNumber = (value: number | string): string => {
  return new Intl.NumberFormat("ru-RU").format(Number(value));
};
