// Auto-generated design tokens — re-generated on every Figma export.
// Edit the Figma file, not this file.

export const tokens = {
  colors: {
    background: '#000000',
    surface: '#1c1442',
    overlay: '#292d32',
    primary: '#53545c',
    secondary: '#a0a3bd',
    tertiary: '#52545c',
    accent: '#0dad81',
    highlight: '#58a4ff',
    text: {
      primary: '#ffffff',
      secondary: '#f9f9f9',
      muted: '#e8e9ff',
    },
  },
  spacing: {
    xs: 5,
    sm: 6,
    md: 10,
    lg: 15,
    xl: 16,
    sz2xl: 20,
    sz3xl: 30,
  },
  typography: {
    display: { size: 30, weight: 600, lineHeight: 36 },
    h1: { size: 24, weight: 600, lineHeight: 29 },
    h2: { size: 20, weight: 600, lineHeight: 24 },
    h3: { size: 18, weight: 600, lineHeight: 23 },
    h4: { size: 17, weight: 600, lineHeight: 22 },
    body: { size: 16, weight: 600, lineHeight: 20 },
    sm: { size: 15, weight: 600, lineHeight: 19 },
    xs: { size: 14, weight: 600, lineHeight: 19 },
    caption: { size: 12, weight: 600, lineHeight: 17 },
  },
  radii: {
    sm: 5,
    md: 8,
    lg: 10,
    xl: 12,
    sz2xl: 20,
    full: 9999,
  },
  shadows: {
    sm: '0px 0px 5px rgba(0,0,0,0.25)',
    md: '0px 4px 10px rgba(181,181,181,0.1)',
  },
} as const

export type Tokens = typeof tokens
