import type { PaletteOptions } from '@mui/material/styles';
import type { Tokens } from './tokens';

export function buildPalette(tokens: Tokens): PaletteOptions {
  return {
    primary: {
      main: tokens.brand.primary.enabled,
      dark: tokens.brand.primary.hovered,
      contrastText: tokens.buttons.contained.primary.text.enabled,
    },
    secondary: {
      main: tokens.brand.accent.enabled,
      dark: tokens.brand.accent.hovered,
    },
    error: { main: tokens.states.negative.primary },
    warning: { main: tokens.states.caution.primary },
    info: { main: tokens.states.info.primary },
    success: { main: tokens.states.positive.primary },
    text: {
      primary: tokens.text.primary,
      secondary: tokens.text.secondary,
      disabled: tokens.text.disabled,
    },
    divider: tokens.border.divider,
    background: {
      default: tokens.surface.container.enabled,
      paper: tokens.surface.container.light,
    },
    // All custom keys
    brand: tokens.brand,
    surface: tokens.surface,
    navigation: tokens.navigation,
    icons: tokens.icons,
    border: tokens.border,
    states: tokens.states,
    buttons: tokens.buttons,
    textFields: tokens.textFields,
    chips: tokens.chips,
    toasts: tokens.toasts,
  };
}
