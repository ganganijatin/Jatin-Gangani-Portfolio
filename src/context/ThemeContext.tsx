import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { DEFAULT_THEME_ID, getThemePreset, THEME_PRESETS } from '../data/themes';
import type { ThemeId, ThemePreset } from '../types/portfolio';

interface ThemeContextValue {
  themeId: ThemeId;
  theme: ThemePreset;
  themes: ThemePreset[];
  setThemeId: (id: ThemeId) => void;
  cycleTheme: () => void;
}

const STORAGE_KEY = 'jg-portfolio-theme';

const ThemeContext = createContext<ThemeContextValue | null>(null);

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [themeId, setThemeIdState] = useState<ThemeId>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY) as ThemeId | null;
      if (saved && THEME_PRESETS.some((t) => t.id === saved)) {
        return saved;
      }
    } catch {
      // Ignore storage access errors in restricted modes.
    }
    return DEFAULT_THEME_ID;
  });

  const theme = useMemo(() => getThemePreset(themeId), [themeId]);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', themeId);
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', theme.swatchBg);
    }
    try {
      localStorage.setItem(STORAGE_KEY, themeId);
    } catch {
      // Ignore storage errors.
    }
  }, [themeId, theme.swatchBg]);

  const setThemeId = (id: ThemeId) => setThemeIdState(id);

  const cycleTheme = () => {
    const idx = THEME_PRESETS.findIndex((t) => t.id === themeId);
    const next = THEME_PRESETS[(idx + 1) % THEME_PRESETS.length];
    setThemeIdState(next.id);
  };

  return (
    <ThemeContext.Provider
      value={{ themeId, theme, themes: THEME_PRESETS, setThemeId, cycleTheme }}
    >
      {children}
    </ThemeContext.Provider>
  );
};

export function useTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error('useTheme must be used inside ThemeProvider');
  }
  return ctx;
}
