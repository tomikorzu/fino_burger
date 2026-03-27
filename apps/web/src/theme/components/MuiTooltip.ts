import type { Components, Theme } from '@mui/material/styles';
import { tokens } from '../tokens';
import { primitives } from '../primitives';

export const MuiTooltip: Components<Theme>['MuiTooltip'] = {
  styleOverrides: {
    tooltip: {
      backgroundColor: tokens.surface.container.highest,
      color: tokens.text.primaryNegative,
      fontSize: primitives.fontSize.xs,
      fontWeight: primitives.fontWeight.medium,
      borderRadius: tokens.radius.chip,
      boxShadow: tokens.shadow.dropdown,
    },
    arrow: {
      color: tokens.surface.container.highest,
    },
  },
};
