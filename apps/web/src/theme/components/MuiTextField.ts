import type { Components, Theme } from '@mui/material/styles';
import { tokens } from '../tokens';

export const MuiTextField: Components<Theme>['MuiTextField'] = {
  defaultProps: { variant: 'outlined', fullWidth: true },
};

export const MuiOutlinedInput: Components<Theme>['MuiOutlinedInput'] = {
  styleOverrides: {
    root: {
      borderRadius: tokens.radius.input,
      backgroundColor: tokens.textFields.bg,
      transition: tokens.transition.base,
      '& .MuiOutlinedInput-notchedOutline': {
        borderColor: tokens.textFields.border,
        transition: tokens.transition.base,
      },
      '&:hover .MuiOutlinedInput-notchedOutline': {
        borderColor: tokens.textFields.borderHover,
      },
      '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
        borderColor: tokens.textFields.borderFocus,
        borderWidth: 2,
      },
      '&.Mui-error .MuiOutlinedInput-notchedOutline': {
        borderColor: tokens.textFields.borderError,
      },
    },
    input: {
      '&::placeholder': {
        color: tokens.textFields.placeholder,
        opacity: 1,
      },
    },
  },
};

export const MuiInputLabel: Components<Theme>['MuiInputLabel'] = {
  styleOverrides: {
    root: {
      color: tokens.text.secondary,
      '&.Mui-focused': {
        color: tokens.brand.primary.enabled,
      },
      '&.Mui-error': {
        color: tokens.states.negative.primary,
      },
    },
  },
};
