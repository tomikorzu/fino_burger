import type { Components, Theme } from '@mui/material/styles';
import { tokens } from '../tokens';

export const MuiIconButton: Components<Theme>['MuiIconButton'] = {
  styleOverrides: {
    root: {
      color: tokens.icons.secondary,
      transition: tokens.transition.fast,
      '&:hover': {
        backgroundColor: tokens.surface.container.light,
        color: tokens.icons.primary,
      },
      '&.Mui-disabled': {
        color: tokens.icons.disabled,
      },
    },
  },
};
