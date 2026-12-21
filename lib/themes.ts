export const themes = ["trend", "azul", "terracota", "teal"] as const;
export type Theme = (typeof themes)[number];
