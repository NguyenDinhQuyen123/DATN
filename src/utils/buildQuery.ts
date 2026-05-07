export type QueryPrimitive = string | number | boolean | null | undefined;

export const buildQuery = (params?: object): string => {
  if (!params) return "";

  const searchParams = new URLSearchParams();

  Object.entries(params).forEach(([key, value]) => {
    if (value === null || value === undefined || value === "") return;
    searchParams.append(key, String(value));
  });

  return searchParams.toString();
};