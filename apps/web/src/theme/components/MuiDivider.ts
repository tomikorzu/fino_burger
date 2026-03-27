import type { Components, Theme } from '@mui/material/styles';
import { tokens } from '../tokens';

export const MuiDivider: Components<Theme>['MuiDivider'] = {
  styleOverrides: {
    root: {
      borderColor: tokens.border.divider,
    },
  },
};
