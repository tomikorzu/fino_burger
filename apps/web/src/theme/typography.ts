import type { ThemeOptions } from '@mui/material/styles';

export const typography: ThemeOptions['typography'] = {
  fontFamily: 'var(--font-body), "Inter", "Helvetica", "Arial", sans-serif',
  h1: {
    fontFamily: 'var(--font-display), "Bebas Neue", sans-serif',
    fontWeight: 400,
    fontSize: '4rem',
    lineHeight: 1.1,
    letterSpacing: '0.02em',
    textTransform: 'uppercase',
  },
  h2: {
    fontFamily: 'var(--font-display), "Bebas Neue", sans-serif',
    fontWeight: 400,
    fontSize: '3rem',
    lineHeight: 1.15,
    letterSpacing: '0.02em',
    textTransform: 'uppercase',
  },
  h3: {
    fontFamily: 'var(--font-display), "Bebas Neue", sans-serif',
    fontWeight: 400,
    fontSize: '2.25rem',
    lineHeight: 1.2,
    letterSpacing: '0.01em',
    textTransform: 'uppercase',
  },
  h4: {
    fontWeight: 700,
    fontSize: '1.5rem',
    lineHeight: 1.3,
  },
  h5: {
    fontWeight: 600,
    fontSize: '1.25rem',
    lineHeight: 1.4,
  },
  h6: {
    fontWeight: 600,
    fontSize: '1.125rem',
    lineHeight: 1.4,
  },
  subtitle1: {
    fontSize: '1.125rem',
    fontWeight: 500,
    lineHeight: 1.5,
  },
  subtitle2: {
    fontSize: '0.875rem',
    fontWeight: 600,
    lineHeight: 1.5,
    textTransform: 'uppercase',
    letterSpacing: '0.08em',
  },
  body1: {
    fontSize: '1rem',
    lineHeight: 1.6,
  },
  body2: {
    fontSize: '0.875rem',
    lineHeight: 1.6,
  },
  caption: {
    fontSize: '0.75rem',
    lineHeight: 1.5,
  },
  overline: {
    fontSize: '0.75rem',
    fontWeight: 700,
    letterSpacing: '0.1em',
    textTransform: 'uppercase',
    lineHeight: 1.5,
  },
  button: {
    fontWeight: 600,
    letterSpacing: '0.02em',
    textTransform: 'none',
  },
};
