import type { ThemeId, ThemePreset } from '../types/portfolio';

export const THEME_PRESETS: ThemePreset[] = [
  {
    id: 'aeruk-noir',
    name: 'Cobalt Noir',
    tagline: 'Pure black + royal blue & cyan',
    swatchPrimary: '#0c477f',
    swatchSecondary: '#17c1fe',
    swatchBg: '#000000',
    threePrimary: '#0c477f',
    threeSecondary: '#17c1fe',
    threeParticles: '#a5e8ff',
  },
  {
    id: 'abyssal-violet',
    name: 'Abyssal Violet',
    tagline: 'Obsidian + deep indigo & violet',
    swatchPrimary: '#4c1d95',
    swatchSecondary: '#c084fc',
    swatchBg: '#030207',
    threePrimary: '#6d28d9',
    threeSecondary: '#e879f9',
    threeParticles: '#e9d5ff',
  },
  {
    id: 'emerald-noir',
    name: 'Emerald Noir',
    tagline: 'Pitch dark + jade & mint',
    swatchPrimary: '#065f46',
    swatchSecondary: '#34d399',
    swatchBg: '#010504',
    threePrimary: '#059669',
    threeSecondary: '#34d399',
    threeParticles: '#a7f3d0',
  },
  {
    id: 'amber-noir',
    name: 'Amber Noir',
    tagline: 'Carbon black + copper & gold',
    swatchPrimary: '#92400e',
    swatchSecondary: '#fbbf24',
    swatchBg: '#050302',
    threePrimary: '#d97706',
    threeSecondary: '#fbbf24',
    threeParticles: '#fde68a',
  },
  {
    id: 'gallery-light',
    name: 'Gallery Light',
    tagline: 'Alabaster + obsidian & cobalt',
    isLight: true,
    swatchPrimary: '#1d4ed8',
    swatchSecondary: '#0284c7',
    swatchBg: '#f5f5f2',
    threePrimary: '#1d4ed8',
    threeSecondary: '#0284c7',
    threeParticles: '#1e3a8a',
  },
];

export const DEFAULT_THEME_ID: ThemeId = 'aeruk-noir';

export function getThemePreset(id: ThemeId): ThemePreset {
  return THEME_PRESETS.find((t) => t.id === id) ?? THEME_PRESETS[0];
}
