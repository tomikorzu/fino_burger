import type { Components, Theme } from '@mui/material/styles';
import { tokens } from '../tokens';

export const MuiDialog: Components<Theme>['MuiDialog'] = {
  styleOverrides: {
    paper: {
      borderRadius: tokens.radius.dialog,
      boxShadow: tokens.shadow.dialog,
    },
  },
};
