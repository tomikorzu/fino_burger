import '@mui/material/styles';

interface ButtonStateColors {
  enabled: string;
  hovered: string;
  disabled: string;
}

interface ButtonVariantColors {
  surface: ButtonStateColors;
  text: ButtonStateColors;
  border: ButtonStateColors;
}

interface ButtonVariantGroup {
  primary: ButtonVariantColors;
  secondary: ButtonVariantColors;
  success: ButtonVariantColors;
  error: ButtonVariantColors;
}

interface StatusPair {
  primary: string;
  secondary: string;
}

interface StatusTriple {
  primary: string;
  secondary: string;
  tertiary: string;
}

interface SurfaceStatusGroup {
  primary: string;
  secondary: string;
  tertiary: string;
}

interface BrandColorPair {
  enabled: string;
  hovered: string;
}

declare module '@mui/material/styles' {
  interface Palette {
    brand: {
      primary: BrandColorPair;
      accent: BrandColorPair;
    };
    surface: {
      container: {
        enabled: string;
        light: string;
        low: string;
        lowest: string;
        lowestNegative: string;
        high: string;
        highest: string;
        highestNegative: string;
        dim: string;
      };
      info: SurfaceStatusGroup;
      positive: SurfaceStatusGroup;
      negative: SurfaceStatusGroup;
      active: string;
      caution: SurfaceStatusGroup;
      neutral: SurfaceStatusGroup;
      disabled: string;
    };
    text: {
      primary: string;
      primaryNegative: string;
      secondary: string;
      tertiary: string;
      disabled: string;
      positive: StatusPair;
      negative: StatusPair;
      info: StatusPair;
      caution: StatusPair;
      brand: StatusPair;
      neutral: StatusPair;
      staticWhite: string;
    };
    icons: {
      primary: string;
      secondary: string;
      disabled: string;
      inverse: string;
      brand: string;
      success: string;
      error: string;
      warning: string;
      info: string;
    };
    states: {
      positive: StatusTriple;
      negative: StatusTriple;
      info: StatusTriple;
      caution: StatusTriple;
      neutral: StatusTriple;
    };
    buttons: {
      contained: ButtonVariantGroup;
      outlined: ButtonVariantGroup;
      text: ButtonVariantGroup;
    };
    navigation: {
      surface: { current: string; hovered: string };
      text: { current: string; default: string };
      icon: { current: string; default: string };
    };
    textFields: {
      bg: string;
      border: string;
      borderHover: string;
      borderFocus: string;
      borderError: string;
      placeholder: string;
    };
    border: {
      default: string;
      light: string;
      strong: string;
      focus: string;
      error: string;
      divider: string;
      inverse: string;
    };
    chips: {
      defaultBg: string;
      defaultText: string;
      defaultBorder: string;
      activeBg: string;
      activeText: string;
      activeBorder: string;
      successBg: string;
      successText: string;
      successBorder: string;
      errorBg: string;
      errorText: string;
      errorBorder: string;
      warningBg: string;
      warningText: string;
      warningBorder: string;
      infoBg: string;
      infoText: string;
      infoBorder: string;
    };
    toasts: {
      successBg: string;
      successBorder: string;
      successText: string;
      errorBg: string;
      errorBorder: string;
      errorText: string;
      warningBg: string;
      warningBorder: string;
      warningText: string;
      infoBg: string;
      infoBorder: string;
      infoText: string;
    };
  }

  interface PaletteOptions {
    brand?: {
      primary?: Partial<BrandColorPair>;
      accent?: Partial<BrandColorPair>;
    };
    surface?: {
      container?: Partial<{
        enabled: string;
        light: string;
        low: string;
        lowest: string;
        lowestNegative: string;
        high: string;
        highest: string;
        highestNegative: string;
        dim: string;
      }>;
      info?: Partial<SurfaceStatusGroup>;
      positive?: Partial<SurfaceStatusGroup>;
      negative?: Partial<SurfaceStatusGroup>;
      active?: string;
      caution?: Partial<SurfaceStatusGroup>;
      neutral?: Partial<SurfaceStatusGroup>;
      disabled?: string;
    };
    text?: {
      primary?: string;
      primaryNegative?: string;
      secondary?: string;
      tertiary?: string;
      disabled?: string;
      positive?: Partial<StatusPair>;
      negative?: Partial<StatusPair>;
      info?: Partial<StatusPair>;
      caution?: Partial<StatusPair>;
      brand?: Partial<StatusPair>;
      neutral?: Partial<StatusPair>;
      staticWhite?: string;
    };
    icons?: {
      primary?: string;
      secondary?: string;
      disabled?: string;
      inverse?: string;
      brand?: string;
      success?: string;
      error?: string;
      warning?: string;
      info?: string;
    };
    states?: {
      positive?: Partial<StatusTriple>;
      negative?: Partial<StatusTriple>;
      info?: Partial<StatusTriple>;
      caution?: Partial<StatusTriple>;
      neutral?: Partial<StatusTriple>;
    };
    buttons?: {
      contained?: Partial<{
        primary: Partial<ButtonVariantColors>;
        secondary: Partial<ButtonVariantColors>;
        success: Partial<ButtonVariantColors>;
        error: Partial<ButtonVariantColors>;
      }>;
      outlined?: Partial<{
        primary: Partial<ButtonVariantColors>;
        secondary: Partial<ButtonVariantColors>;
        success: Partial<ButtonVariantColors>;
        error: Partial<ButtonVariantColors>;
      }>;
      text?: Partial<{
        primary: Partial<ButtonVariantColors>;
        secondary: Partial<ButtonVariantColors>;
        success: Partial<ButtonVariantColors>;
        error: Partial<ButtonVariantColors>;
      }>;
    };
    navigation?: {
      surface?: Partial<{ current: string; hovered: string }>;
      text?: Partial<{ current: string; default: string }>;
      icon?: Partial<{ current: string; default: string }>;
    };
    textFields?: {
      bg?: string;
      border?: string;
      borderHover?: string;
      borderFocus?: string;
      borderError?: string;
      placeholder?: string;
    };
    border?: {
      default?: string;
      light?: string;
      strong?: string;
      focus?: string;
      error?: string;
      divider?: string;
      inverse?: string;
    };
    chips?: {
      defaultBg?: string;
      defaultText?: string;
      defaultBorder?: string;
      activeBg?: string;
      activeText?: string;
      activeBorder?: string;
      successBg?: string;
      successText?: string;
      successBorder?: string;
      errorBg?: string;
      errorText?: string;
      errorBorder?: string;
      warningBg?: string;
      warningText?: string;
      warningBorder?: string;
      infoBg?: string;
      infoText?: string;
      infoBorder?: string;
    };
    toasts?: {
      successBg?: string;
      successBorder?: string;
      successText?: string;
      errorBg?: string;
      errorBorder?: string;
      errorText?: string;
      warningBg?: string;
      warningBorder?: string;
      warningText?: string;
      infoBg?: string;
      infoBorder?: string;
      infoText?: string;
    };
  }
}
