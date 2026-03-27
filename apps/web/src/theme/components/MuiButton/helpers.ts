import { primitives } from '../../primitives';
import { tokens } from '../../tokens';

/* ── Shared base ─────────────────────────────────────────── */
const base = {
  borderRadius: tokens.radius.button,
  fontWeight: primitives.fontWeight.semibold,
  letterSpacing: '0.02em',
  transition: tokens.transition.base,
  textTransform: 'none' as const,
};

/* ── Size presets ────────────────────────────────────────── */
export const sizeStyles = {
  small: {
    padding: `${primitives.spacing[1]}px ${primitives.spacing[3]}px`,
    fontSize: primitives.fontSize.sm,
  },
  medium: {
    padding: `${primitives.spacing[2]}px ${primitives.spacing[4]}px`,
    fontSize: primitives.fontSize.base,
  },
  large: {
    padding: `${primitives.spacing[3]}px ${primitives.spacing[6]}px`,
    fontSize: primitives.fontSize.lg,
  },
};

/* ── Variant × Color helpers ─────────────────────────────── */
type ButtonColorKey = 'primary' | 'secondary' | 'success' | 'error';

function containedStyle(color: ButtonColorKey) {
  const t = tokens.buttons.contained[color];
  return {
    ...base,
    backgroundColor: t.surface.enabled,
    color: t.text.enabled,
    border: `${primitives.borderWidth[1]}px solid ${t.border.enabled}`,
    '&:hover': {
      backgroundColor: t.surface.hovered,
      color: t.text.hovered,
      borderColor: t.border.hovered,
      transform: 'translateY(-1px)',
      boxShadow: tokens.shadow.button,
    },
    '&:active': {
      transform: 'translateY(0)',
    },
    '&.Mui-disabled': {
      backgroundColor: t.surface.disabled,
      color: t.text.disabled,
      borderColor: t.border.disabled,
    },
  };
}

function outlinedStyle(color: ButtonColorKey) {
  const t = tokens.buttons.outlined[color];
  return {
    ...base,
    backgroundColor: t.surface.enabled,
    color: t.text.enabled,
    border: `${primitives.borderWidth[1]}px solid ${t.border.enabled}`,
    '&:hover': {
      backgroundColor: t.surface.hovered,
      color: t.text.hovered,
      borderColor: t.border.hovered,
    },
    '&.Mui-disabled': {
      backgroundColor: t.surface.disabled,
      color: t.text.disabled,
      borderColor: t.border.disabled,
    },
  };
}

function textStyle(color: ButtonColorKey) {
  const t = tokens.buttons.text[color];
  return {
    ...base,
    backgroundColor: t.surface.enabled,
    color: t.text.enabled,
    border: 'none',
    '&:hover': {
      backgroundColor: t.surface.hovered,
      color: t.text.hovered,
    },
    '&.Mui-disabled': {
      backgroundColor: t.surface.disabled,
      color: t.text.disabled,
    },
  };
}

/* ── Nav variant ─────────────────────────────────────────── */
export const navStyle = {
  ...base,
  backgroundColor: 'transparent',
  color: tokens.navigation.text.default,
  padding: `${primitives.spacing[1]}px ${primitives.spacing[3]}px`,
  fontSize: primitives.fontSize.sm,
  fontWeight: primitives.fontWeight.medium,
  borderRadius: tokens.radius.chip,
  '&:hover': {
    backgroundColor: tokens.navigation.surface.hovered,
    color: tokens.navigation.text.current,
  },
  '&.active, &[aria-current="page"]': {
    backgroundColor: tokens.navigation.surface.current,
    color: tokens.navigation.text.current,
    fontWeight: primitives.fontWeight.semibold,
  },
};

/* ── Aggregate ───────────────────────────────────────────── */
export function createAllButtonStyles() {
  return {
    contained: {
      primary: containedStyle('primary'),
      secondary: containedStyle('secondary'),
      success: containedStyle('success'),
      error: containedStyle('error'),
    },
    outlined: {
      primary: outlinedStyle('primary'),
      secondary: outlinedStyle('secondary'),
      success: outlinedStyle('success'),
      error: outlinedStyle('error'),
    },
    text: {
      primary: textStyle('primary'),
      secondary: textStyle('secondary'),
      success: textStyle('success'),
      error: textStyle('error'),
    },
  };
}
