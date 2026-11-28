export const isValidScore = (value: string): boolean => {
  if (value === "") return false;
  if (!/^\d+$/.test(value)) return false;
  return Number(value) >= 0;
};
