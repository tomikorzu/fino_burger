import type { Components, Theme } from '@mui/material/styles';
import { tokens } from '../tokens';
import { primitives } from '../primitives';

export const MuiChip: Components<Theme>['MuiChip'] = {
  styleOverrides: {
    root: {
      borderRadius: tokens.radius.chip,
      fontWeight: primitives.fontWeight.semibold,
      fontSize: primitives.fontSize.xs,
      letterSpacing: '0.03em',
      transition: tokens.transition.fast,
    },
    filled: {
      backgroundColor: tokens.chips.defaultBg,
      color: tokens.chips.defaultText,
    },
    outlined: {
      borderColor: tokens.border.default,
    },
  },
};
