export const calculateGrowth = (
  current: number,
  previous: number
) => {
  if (!previous) return 0;

  return Math.round(
    ((current - previous) / previous) *
      100
  );
};