export type ThemeName = "dark" | "light";

export const DEFAULT_THEME: ThemeName = "dark";
export const THEME_STORAGE_KEY = "portfolio-theme";

export function isThemeName(value: string | null): value is ThemeName {
  return value === "dark" || value === "light";
}
