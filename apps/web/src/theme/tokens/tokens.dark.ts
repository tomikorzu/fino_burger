import { primitives } from '../primitives';

const { neutral, red, yellow, green, blue } = primitives.colors;

// ─── States ─────────────────────────────────────────────
const states = {
  positive: { primary: green[400], secondary: green[900], tertiary: green[1000] },
  negative: { primary: red[400], secondary: red[900], tertiary: red[1000] },
  info: { primary: blue[400], secondary: blue[900], tertiary: blue[1000] },
  caution: { primary: yellow[400], secondary: yellow[900], tertiary: yellow[1000] },
  neutral: { primary: neutral[400], secondary: neutral[700], tertiary: neutral[800] },
} as const;

// ─── Brand ──────────────────────────────────────────────
const brand = {
  primary: { enabled: red[400], hovered: red[300] },
  accent: { enabled: yellow[400], hovered: yellow[300] },
} as const;

// ─── Tokens ─────────────────────────────────────────────
export const tokens = {
  states,
  brand,

  surface: {
    container: {
      enabled: neutral[900],
      light: neutral[800],
      low: neutral[800],
      lowest: neutral[900],
      lowestNegative: neutral[50],
      high: neutral[700],
      highest: neutral[600],
      highestNegative: neutral[50],
      dim: 'rgba(0, 0, 0, 0.7)',
    },
    info: { primary: blue[1000], secondary: blue[900], tertiary: blue[800] },
    positive: { primary: green[1000], secondary: green[900], tertiary: green[800] },
    negative: { primary: red[1000], secondary: red[900], tertiary: red[800] },
    active: red[900],
    caution: { primary: yellow[1000], secondary: yellow[900], tertiary: yellow[800] },
    neutral: { primary: neutral[800], secondary: neutral[700], tertiary: neutral[600] },
    disabled: neutral[800],
  },

  text: {
    primary: neutral[50],
    primaryNegative: neutral[900],
    secondary: neutral[400],
    tertiary: neutral[500],
    disabled: neutral[600],
    positive: { primary: green[400], secondary: green[300] },
    negative: { primary: red[400], secondary: red[300] },
    info: { primary: blue[400], secondary: blue[300] },
    caution: { primary: yellow[400], secondary: yellow[300] },
    brand: { primary: red[400], secondary: red[300] },
    neutral: { primary: neutral[300], secondary: neutral[400] },
    staticWhite: '#FFFFFF',
  },

  icons: {
    primary: neutral[300],
    secondary: neutral[500],
    disabled: neutral[600],
    inverse: neutral[900],
    brand: red[400],
    success: green[400],
    error: red[400],
    warning: yellow[400],
    info: blue[400],
  },

  buttons: {
    contained: {
      primary: {
        surface: { enabled: neutral[100], hovered: neutral[200], disabled: neutral[700] },
        text: { enabled: neutral[900], hovered: neutral[900], disabled: neutral[500] },
        border: { enabled: neutral[100], hovered: neutral[200], disabled: neutral[700] },
      },
      secondary: {
        surface: { enabled: red[500], hovered: red[400], disabled: neutral[700] },
        text: { enabled: neutral[50], hovered: neutral[50], disabled: neutral[500] },
        border: { enabled: red[500], hovered: red[400], disabled: neutral[700] },
      },
      success: {
        surface: { enabled: green[500], hovered: green[400], disabled: neutral[700] },
        text: { enabled: '#FFFFFF', hovered: '#FFFFFF', disabled: neutral[500] },
        border: { enabled: green[500], hovered: green[400], disabled: neutral[700] },
      },
      error: {
        surface: { enabled: red[500], hovered: red[400], disabled: neutral[700] },
        text: { enabled: '#FFFFFF', hovered: '#FFFFFF', disabled: neutral[500] },
        border: { enabled: red[500], hovered: red[400], disabled: neutral[700] },
      },
    },
    outlined: {
      primary: {
        surface: { enabled: 'transparent', hovered: neutral[800], disabled: 'transparent' },
        text: { enabled: neutral[100], hovered: neutral[50], disabled: neutral[600] },
        border: { enabled: neutral[600], hovered: neutral[500], disabled: neutral[700] },
      },
      secondary: {
        surface: { enabled: 'transparent', hovered: red[900], disabled: 'transparent' },
        text: { enabled: red[400], hovered: red[300], disabled: neutral[600] },
        border: { enabled: red[400], hovered: red[300], disabled: neutral[700] },
      },
      success: {
        surface: { enabled: 'transparent', hovered: green[900], disabled: 'transparent' },
        text: { enabled: green[400], hovered: green[300], disabled: neutral[600] },
        border: { enabled: green[400], hovered: green[300], disabled: neutral[700] },
      },
      error: {
        surface: { enabled: 'transparent', hovered: red[900], disabled: 'transparent' },
        text: { enabled: red[400], hovered: red[300], disabled: neutral[600] },
        border: { enabled: red[400], hovered: red[300], disabled: neutral[700] },
      },
    },
    text: {
      primary: {
        surface: { enabled: 'transparent', hovered: neutral[800], disabled: 'transparent' },
        text: { enabled: neutral[100], hovered: neutral[50], disabled: neutral[600] },
        border: { enabled: 'transparent', hovered: 'transparent', disabled: 'transparent' },
      },
      secondary: {
        surface: { enabled: 'transparent', hovered: red[900], disabled: 'transparent' },
        text: { enabled: red[400], hovered: red[300], disabled: neutral[600] },
        border: { enabled: 'transparent', hovered: 'transparent', disabled: 'transparent' },
      },
      success: {
        surface: { enabled: 'transparent', hovered: green[900], disabled: 'transparent' },
        text: { enabled: green[400], hovered: green[300], disabled: neutral[600] },
        border: { enabled: 'transparent', hovered: 'transparent', disabled: 'transparent' },
      },
      error: {
        surface: { enabled: 'transparent', hovered: red[900], disabled: 'transparent' },
        text: { enabled: red[400], hovered: red[300], disabled: neutral[600] },
        border: { enabled: 'transparent', hovered: 'transparent', disabled: 'transparent' },
      },
    },
  },

  navigation: {
    surface: { current: red[900], hovered: neutral[800] },
    text: { current: red[400], default: neutral[300] },
    icon: { current: red[400], default: neutral[400] },
  },

  textFields: {
    bg: neutral[800],
    border: neutral[600],
    borderHover: neutral[500],
    borderFocus: red[400],
    borderError: red[400],
    placeholder: neutral[500],
  },

  border: {
    default: neutral[700],
    light: neutral[800],
    strong: neutral[500],
    focus: red[400],
    error: red[400],
    divider: neutral[700],
    inverse: neutral[200],
  },

  chips: {
    defaultBg: neutral[800],
    defaultText: neutral[300],
    defaultBorder: neutral[600],
    activeBg: red[900],
    activeText: red[400],
    activeBorder: red[400],
    successBg: green[900],
    successText: green[400],
    successBorder: green[400],
    errorBg: red[900],
    errorText: red[400],
    errorBorder: red[400],
    warningBg: yellow[900],
    warningText: yellow[400],
    warningBorder: yellow[400],
    infoBg: blue[900],
    infoText: blue[400],
    infoBorder: blue[400],
  },

  toasts: {
    successBg: green[1000],
    successBorder: green[400],
    successText: green[400],
    errorBg: red[1000],
    errorBorder: red[400],
    errorText: red[400],
    warningBg: yellow[1000],
    warningBorder: yellow[400],
    warningText: yellow[400],
    infoBg: blue[1000],
    infoBorder: blue[400],
    infoText: blue[400],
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
    card: '0 1px 3px rgba(0, 0, 0, 0.3), 0 1px 2px rgba(0, 0, 0, 0.2)',
    cardHover: '0 10px 15px -3px rgba(0, 0, 0, 0.3), 0 4px 6px -4px rgba(0, 0, 0, 0.2)',
    dialog: '0 20px 25px -5px rgba(0, 0, 0, 0.4), 0 8px 10px -6px rgba(0, 0, 0, 0.3)',
    dropdown: '0 4px 6px -1px rgba(0, 0, 0, 0.3), 0 2px 4px -2px rgba(0, 0, 0, 0.2)',
    button: '0 1px 2px rgba(0, 0, 0, 0.2)',
  },

  transition: {
    fast: primitives.transition.duration.fast,
    base: primitives.transition.duration.base,
    slow: primitives.transition.duration.slow,
  },
} as const;

export type { Tokens } from './tokens.light';
