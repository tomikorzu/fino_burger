import type { Components, Theme } from '@mui/material/styles';
import { tokens } from '../tokens';
import { primitives } from '../primitives';

export const MuiCard: Components<Theme>['MuiCard'] = {
  defaultProps: { elevation: 0 },
  styleOverrides: {
    root: {
      borderRadius: tokens.radius.card,
      border: `${primitives.borderWidth[1]}px solid`,
      borderColor: tokens.border.light,
      boxShadow: tokens.shadow.card,
      transition: tokens.transition.base,
      '&:hover': {
        boxShadow: tokens.shadow.cardHover,
        borderColor: tokens.border.default,
        transform: 'translateY(-2px)',
      },
    },
  },
};
