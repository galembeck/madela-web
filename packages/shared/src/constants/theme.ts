export const THEMES = ["light", "dark"] as const;

export type Theme = (typeof THEMES)[number];

export const THEME_STORAGE_KEY = "madela-theme";

export const DARK_THEME_CLASS = "dark";
