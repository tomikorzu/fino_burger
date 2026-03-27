/**
 * Design Primitives — raw values without semantic meaning.
 * Colors, spacing, radius, shadows, transitions, typography scales.
 * These are consumed by semantic tokens, never used directly in components.
 */

// ─── Colors ───────────────────────────────────────────────

export const neutral = {
  50: '#FAFAFA',
  100: '#F5F5F5',
  200: '#E5E5E5',
  300: '#D4D4D4',
  400: '#A3A3A3',
  500: '#737373',
  600: '#525252',
  700: '#404040',
  800: '#262626',
  900: '#171717',
  1000: '#0A0A0A',
} as const;

export const red = {
  50: '#FFF5F5',
  100: '#FFE3E3',
  200: '#FFC9C9',
  300: '#FFA8A8',
  400: '#FF8787',
  500: '#E63946',
  600: '#CC2936',
  700: '#B31D28',
  800: '#8C1420',
  900: '#660E17',
  1000: '#3D0A10',
} as const;

export const yellow = {
  50: '#FFFBEB',
  100: '#FEF3C7',
  200: '#FDE68A',
  300: '#FCD34D',
  400: '#FBBF24',
  500: '#F4A261',
  600: '#D97706',
  700: '#B45309',
  800: '#92400E',
  900: '#78350F',
  1000: '#451A03',
} as const;

export const green = {
  50: '#F0FDF4',
  100: '#DCFCE7',
  200: '#BBF7D0',
  300: '#86EFAC',
  400: '#4ADE80',
  500: '#22C55E',
  600: '#16A34A',
  700: '#15803D',
  800: '#166534',
  900: '#14532D',
  1000: '#052E16',
} as const;

export const blue = {
  50: '#EFF6FF',
  100: '#DBEAFE',
  200: '#BFDBFE',
  300: '#93C5FD',
  400: '#60A5FA',
  500: '#3B82F6',
  600: '#2563EB',
  700: '#1D4ED8',
  800: '#1E40AF',
  900: '#1E3A8A',
  1000: '#172554',
} as const;

// ─── Spacing (4px base, keyed by multiplier) ─────────────

export const spacing = {
  0: 0,
  0.5: 2,
  1: 4,
  1.5: 6,
  2: 8,
  2.5: 10,
  3: 12,
  4: 16,
  5: 20,
  6: 24,
  8: 32,
  10: 40,
  12: 48,
  14: 56,
  16: 64,
  20: 80,
  24: 96,
} as const;

// ─── Border Radius ───────────────────────────────────────

export const borderRadius = {
  none: 0,
  xs: 2,
  sm: 4,
  base: 6,
  md: 8,
  lg: 12,
  xl: 16,
  '2xl': 24,
  full: 9999,
} as const;

// ─── Border Width ────────────────────────────────────────

export const borderWidth = {
  0: 0,
  1: 1,
  2: 1.5,
  3: 2,
  4: 3,
} as const;

// ─── Box Shadows ─────────────────────────────────────────

export const boxShadow = {
  none: 'none',
  xs: '0 1px 2px rgba(0, 0, 0, 0.05)',
  sm: '0 1px 3px rgba(0, 0, 0, 0.08), 0 1px 2px rgba(0, 0, 0, 0.06)',
  base: '0 4px 6px -1px rgba(0, 0, 0, 0.08), 0 2px 4px -2px rgba(0, 0, 0, 0.06)',
  md: '0 10px 15px -3px rgba(0, 0, 0, 0.08), 0 4px 6px -4px rgba(0, 0, 0, 0.06)',
  lg: '0 20px 25px -5px rgba(0, 0, 0, 0.08), 0 8px 10px -6px rgba(0, 0, 0, 0.06)',
  xl: '0 25px 50px -12px rgba(0, 0, 0, 0.15)',
} as const;

// ─── Transitions ─────────────────────────────────────────

export const transition = {
  duration: {
    fast: '150ms',
    base: '200ms',
    slow: '300ms',
    slower: '500ms',
  },
  timing: {
    easeIn: 'cubic-bezier(0.4, 0, 1, 1)',
    easeOut: 'cubic-bezier(0, 0, 0.2, 1)',
    easeInOut: 'cubic-bezier(0.4, 0, 0.2, 1)',
    spring: 'cubic-bezier(0.34, 1.56, 0.64, 1)',
  },
} as const;

// ─── Font Sizes ──────────────────────────────────────────

export const fontSize = {
  '2xs': '0.625rem',
  xs: '0.75rem',
  sm: '0.875rem',
  base: '1rem',
  md: '1.125rem',
  lg: '1.25rem',
  xl: '1.5rem',
  '2xl': '1.875rem',
  '3xl': '2.25rem',
  '4xl': '3rem',
  '5xl': '4rem',
  '6xl': '5rem',
} as const;

// ─── Font Weights ────────────────────────────────────────

export const fontWeight = {
  normal: 400,
  medium: 500,
  semibold: 600,
  bold: 700,
  extrabold: 800,
  black: 900,
} as const;

// ─── Line Heights ────────────────────────────────────────

export const lineHeight = {
  none: 1,
  tight: 1.1,
  snug: 1.25,
  normal: 1.5,
  relaxed: 1.625,
  loose: 2,
} as const;

// ─── Font Families ───────────────────────────────────────

export const fontFamily = {
  display: 'var(--font-display), "Bebas Neue", sans-serif',
  body: 'var(--font-body), "Inter", "Helvetica", "Arial", sans-serif',
} as const;

// ─── Unified Primitives Object ───────────────────────────

export const primitives = {
  colors: { neutral, red, yellow, green, blue },
  spacing,
  borderRadius,
  borderWidth,
  boxShadow,
  transition,
  fontSize,
  fontWeight,
  lineHeight,
  fontFamily,
} as const;

// ─── Types ───────────────────────────────────────────────

export type ColorScale = {
  50: string;
  100: string;
  200: string;
  300: string;
  400: string;
  500: string;
  600: string;
  700: string;
  800: string;
  900: string;
  1000: string;
};

export type Primitives = typeof primitives;
