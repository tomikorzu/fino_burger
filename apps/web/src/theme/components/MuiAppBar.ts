import type { Components, Theme } from '@mui/material/styles';
import { tokens } from '../tokens';

export const MuiAppBar: Components<Theme>['MuiAppBar'] = {
  defaultProps: { elevation: 0, color: 'transparent' },
  styleOverrides: {
    root: {
      backgroundColor: tokens.surface.container.enabled,
      borderBottom: `1px solid ${tokens.border.light}`,
      backdropFilter: 'blur(16px)',
    },
  },
};
