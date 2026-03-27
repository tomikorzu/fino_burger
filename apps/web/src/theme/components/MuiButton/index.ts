import type { Components, Theme } from '@mui/material/styles';
import { createAllButtonStyles, sizeStyles, navStyle } from './helpers';

declare module '@mui/material/Button' {
  interface ButtonPropsVariantOverrides {
    nav: true;
  }
}

const styles = createAllButtonStyles();

export const MuiButtonOverrides: Components<Theme>['MuiButton'] = {
  defaultProps: {
    disableElevation: true,
  },
  styleOverrides: {
    root: {
      textTransform: 'none',
    },
    sizeSmall: sizeStyles.small,
    sizeMedium: sizeStyles.medium,
    sizeLarge: sizeStyles.large,
    contained: styles.contained.primary,
    outlined: styles.outlined.primary,
    text: styles.text.primary,
  },
  variants: [
    // ── Contained color variants ───────────────────────────
    { props: { variant: 'contained', color: 'secondary' }, style: styles.contained.secondary },
    { props: { variant: 'contained', color: 'success' }, style: styles.contained.success },
    { props: { variant: 'contained', color: 'error' }, style: styles.contained.error },
    // ── Outlined color variants ────────────────────────────
    { props: { variant: 'outlined', color: 'secondary' }, style: styles.outlined.secondary },
    { props: { variant: 'outlined', color: 'success' }, style: styles.outlined.success },
    { props: { variant: 'outlined', color: 'error' }, style: styles.outlined.error },
    // ── Text color variants ────────────────────────────────
    { props: { variant: 'text', color: 'secondary' }, style: styles.text.secondary },
    { props: { variant: 'text', color: 'success' }, style: styles.text.success },
    { props: { variant: 'text', color: 'error' }, style: styles.text.error },
    // ── Nav variant ────────────────────────────────────────
    { props: { variant: 'nav' }, style: navStyle },
  ],
};
