import { primitives } from '../primitives';

const { neutral, red, yellow, green, blue } = primitives.colors;

// ─── States ─────────────────────────────────────────────
const states = {
  positive: { primary: green[500], secondary: green[100], tertiary: green[50] },
  negative: { primary: red[500], secondary: red[100], tertiary: red[50] },
  info: { primary: blue[500], secondary: blue[100], tertiary: blue[50] },
  caution: { primary: yellow[500], secondary: yellow[100], tertiary: yellow[50] },
  neutral: { primary: neutral[500], secondary: neutral[200], tertiary: neutral[100] },
} as const;

// ─── Brand ──────────────────────────────────────────────
const brand = {
  primary: { enabled: red[500], hovered: red[600] },
  accent: { enabled: yellow[500], hovered: yellow[600] },
} as const;

// ─── Tokens ─────────────────────────────────────────────
export const tokens = {
  states,
  brand,

  surface: {
    container: {
      enabled: '#FFFFFF',
      light: neutral[50],
      low: neutral[100],
      lowest: neutral[200],
      lowestNegative: neutral[900],
      high: neutral[50],
      highest: '#FFFFFF',
      highestNegative: neutral[1000],
      dim: 'rgba(0, 0, 0, 0.5)',
    },
    info: { primary: blue[50], secondary: blue[100], tertiary: blue[200] },
    positive: { primary: green[50], secondary: green[100], tertiary: green[200] },
    negative: { primary: red[50], secondary: red[100], tertiary: red[200] },
    active: red[50],
    caution: { primary: yellow[50], secondary: yellow[100], tertiary: yellow[200] },
    neutral: { primary: neutral[100], secondary: neutral[200], tertiary: neutral[300] },
    disabled: neutral[100],
  },

  text: {
    primary: neutral[900],
    primaryNegative: neutral[50],
    secondary: neutral[600],
    tertiary: neutral[500],
    disabled: neutral[400],
    positive: { primary: green[700], secondary: green[600] },
    negative: { primary: red[700], secondary: red[600] },
    info: { primary: blue[700], secondary: blue[600] },
    caution: { primary: yellow[800], secondary: yellow[700] },
    brand: { primary: red[500], secondary: red[600] },
    neutral: { primary: neutral[700], secondary: neutral[600] },
    staticWhite: '#FFFFFF',
  },

  icons: {
    primary: neutral[700],
    secondary: neutral[500],
    disabled: neutral[400],
    inverse: '#FFFFFF',
    brand: red[500],
    success: green[500],
    error: red[500],
    warning: yellow[500],
    info: blue[500],
  },

  buttons: {
    contained: {
      primary: {
        surface: { enabled: neutral[900], hovered: neutral[800], disabled: neutral[200] },
        text: { enabled: neutral[50], hovered: neutral[50], disabled: neutral[400] },
        border: { enabled: neutral[900], hovered: neutral[800], disabled: neutral[200] },
      },
      secondary: {
        surface: { enabled: red[500], hovered: red[600], disabled: neutral[200] },
        text: { enabled: neutral[50], hovered: neutral[50], disabled: neutral[400] },
        border: { enabled: red[500], hovered: red[600], disabled: neutral[200] },
      },
      success: {
        surface: { enabled: green[500], hovered: green[600], disabled: neutral[200] },
        text: { enabled: '#FFFFFF', hovered: '#FFFFFF', disabled: neutral[400] },
        border: { enabled: green[500], hovered: green[600], disabled: neutral[200] },
      },
      error: {
        surface: { enabled: red[500], hovered: red[600], disabled: neutral[200] },
        text: { enabled: '#FFFFFF', hovered: '#FFFFFF', disabled: neutral[400] },
        border: { enabled: red[500], hovered: red[600], disabled: neutral[200] },
      },
    },
    outlined: {
      primary: {
        surface: { enabled: 'transparent', hovered: neutral[50], disabled: 'transparent' },
        text: { enabled: neutral[900], hovered: neutral[900], disabled: neutral[400] },
        border: { enabled: neutral[300], hovered: neutral[400], disabled: neutral[200] },
      },
      secondary: {
        surface: { enabled: 'transparent', hovered: red[50], disabled: 'transparent' },
        text: { enabled: red[500], hovered: red[600], disabled: neutral[400] },
        border: { enabled: red[500], hovered: red[600], disabled: neutral[200] },
      },
      success: {
        surface: { enabled: 'transparent', hovered: green[50], disabled: 'transparent' },
        text: { enabled: green[600], hovered: green[700], disabled: neutral[400] },
        border: { enabled: green[500], hovered: green[600], disabled: neutral[200] },
      },
      error: {
        surface: { enabled: 'transparent', hovered: red[50], disabled: 'transparent' },
        text: { enabled: red[500], hovered: red[600], disabled: neutral[400] },
        border: { enabled: red[500], hovered: red[600], disabled: neutral[200] },
      },
    },
    text: {
      primary: {
        surface: { enabled: 'transparent', hovered: neutral[100], disabled: 'transparent' },
        text: { enabled: neutral[900], hovered: neutral[900], disabled: neutral[400] },
        border: { enabled: 'transparent', hovered: 'transparent', disabled: 'transparent' },
      },
      secondary: {
        surface: { enabled: 'transparent', hovered: red[50], disabled: 'transparent' },
        text: { enabled: red[500], hovered: red[600], disabled: neutral[400] },
        border: { enabled: 'transparent', hovered: 'transparent', disabled: 'transparent' },
      },
      success: {
        surface: { enabled: 'transparent', hovered: green[50], disabled: 'transparent' },
        text: { enabled: green[600], hovered: green[700], disabled: neutral[400] },
        border: { enabled: 'transparent', hovered: 'transparent', disabled: 'transparent' },
      },
      error: {
        surface: { enabled: 'transparent', hovered: red[50], disabled: 'transparent' },
        text: { enabled: red[500], hovered: red[600], disabled: neutral[400] },
        border: { enabled: 'transparent', hovered: 'transparent', disabled: 'transparent' },
      },
    },
  },

  navigation: {
    surface: { current: red[50], hovered: neutral[100] },
    text: { current: red[500], default: neutral[700] },
    icon: { current: red[500], default: neutral[600] },
  },

  textFields: {
    bg: '#FFFFFF',
    border: neutral[300],
    borderHover: neutral[400],
    borderFocus: red[500],
    borderError: red[500],
    placeholder: neutral[400],
  },

  border: {
    default: neutral[200],
    light: neutral[100],
    strong: neutral[400],
    focus: red[500],
    error: red[500],
    divider: neutral[200],
    inverse: neutral[800],
  },

  chips: {
    defaultBg: neutral[100],
    defaultText: neutral[700],
    defaultBorder: neutral[300],
    activeBg: red[50],
    activeText: red[600],
    activeBorder: red[500],
    successBg: green[50],
    successText: green[700],
    successBorder: green[500],
    errorBg: red[50],
    errorText: red[700],
    errorBorder: red[500],
    warningBg: yellow[50],
    warningText: yellow[800],
    warningBorder: yellow[500],
    infoBg: blue[50],
    infoText: blue[700],
    infoBorder: blue[500],
  },

  toasts: {
    successBg: green[50],
    successBorder: green[500],
    successText: green[700],
    errorBg: red[50],
    errorBorder: red[500],
    errorText: red[700],
    warningBg: yellow[50],
    warningBorder: yellow[500],
    warningText: yellow[800],
    infoBg: blue[50],
    infoBorder: blue[500],
    infoText: blue[700],
  },

  spacing: {
    xs: primitives.spacing[1],
    sm: primitives.spacing[2],
    md: primitives.spacing[3],
    lg: primitives.spacing[4],
    xl: primitives.spacing[5],
    '2xl': primitives.spacing[6],
    '3xl': primitives.spacing[8],
    '4xl': primitives.spacing[10],
    '5xl': primitives.spacing[12],
    '6xl': primitives.spacing[16],
  },

  radius: {
    button: primitives.borderRadius.md,
    card: primitives.borderRadius.lg,
    input: primitives.borderRadius.md,
    dialog: primitives.borderRadius.xl,
    chip: primitives.borderRadius.full,
  },

  shadow: {
    card: primitives.boxShadow.sm,
    cardHover: primitives.boxShadow.md,
    dialog: primitives.boxShadow.lg,
    dropdown: primitives.boxShadow.base,
    button: primitives.boxShadow.xs,
  },

  transition: {
    fast: primitives.transition.duration.fast,
    base: primitives.transition.duration.base,
    slow: primitives.transition.duration.slow,
  },
} as const;

/**
 * DeepString recursively converts all leaf literal types to `string`.
 * This allows both light and dark tokens to satisfy the same type
 * even though their literal color values differ.
 */
type DeepString<T> = T extends string
  ? string
  : T extends number
    ? number
    : { [K in keyof T]: DeepString<T[K]> };

export type Tokens = DeepString<typeof tokens>;
