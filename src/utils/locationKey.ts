// utils/locationKey.ts
export const normalizeCityKey = (name: string) =>
  name.trim().replace(/\s+/g, "_").toUpperCase();