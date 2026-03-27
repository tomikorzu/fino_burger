import type { Components, Theme } from '@mui/material/styles';
import { tokens } from '../tokens';
import { primitives } from '../primitives';

export const MuiAlert: Components<Theme>['MuiAlert'] = {
  styleOverrides: {
    root: {
      borderRadius: tokens.radius.card,
      fontWeight: primitives.fontWeight.medium,
    },
    standardSuccess: {
      backgroundColor: tokens.toasts.successBg,
      border: `1px solid ${tokens.toasts.successBorder}`,
      color: tokens.toasts.successText,
    },
    standardError: {
      backgroundColor: tokens.toasts.errorBg,
      border: `1px solid ${tokens.toasts.errorBorder}`,
      color: tokens.toasts.errorText,
    },
    standardWarning: {
      backgroundColor: tokens.toasts.warningBg,
      border: `1px solid ${tokens.toasts.warningBorder}`,
      color: tokens.toasts.warningText,
    },
    standardInfo: {
      backgroundColor: tokens.toasts.infoBg,
      border: `1px solid ${tokens.toasts.infoBorder}`,
      color: tokens.toasts.infoText,
    },
  },
};
