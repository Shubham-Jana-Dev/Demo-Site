export const THEMES = [
  {
    id: "batman",
    label: "Batman",
    subtitle: "Gotham Dark & Signal Gold"
  },
  {
    id: "harry-potter",
    label: "Harry Potter",
    subtitle: "Hogwarts Crimson & Enchanted Gold"
  },
  {
    id: "spider-man",
    label: "Spider-Man",
    subtitle: "Spider-Verse Crimson & Electric Blue"
  }
];

export const DEFAULT_THEME_ID = "batman";

export function isValidTheme(themeId) {
  return THEMES.some((t) => t.id === themeId);
}

export function getNextThemeId(currentId) {
  const idx = THEMES.findIndex((t) => t.id === currentId);
  const nextIdx = idx === -1 ? 0 : (idx + 1) % THEMES.length;
  return THEMES[nextIdx].id;
}
