/**
 * CRITERO DESIGN SYSTEM v1.1
 * theme.ts — TypeScript token constants + types
 *
 * Usage:
 *   import { colors, spacing, radii } from 'critero-design-system/theme';
 */

/* ── Colors ─────────────────────────────────────────────────── */
export const colors = {
  /* Backgrounds — Dark */
  dark: {
    bg:              '#0a0a09',
    bgSubtle:        '#101010',
    surface:         '#161614',
    surfaceRaised:   '#1d1d1a',
    surfaceOverlay:  '#252520',
  },
  /* Backgrounds — Light (Sand) */
  light: {
    bg:              '#f0ead8',
    bgSubtle:        '#e8dfc8',
    surface:         '#faf6ed',
    surfaceRaised:   '#f2ebe0',
    surfaceOverlay:  '#faf6ed',
  },
  /* Primary — Forest green */
  primary: {
    dark:   '#4a8a62',
    light:  '#3d6e50',
    hover:  { dark: '#5fa878', light: '#2e5540' },
  },
  /* Text */
  text: {
    dark:   '#e4dfc8',
    light:  '#1a1a12',
    muted:  { dark: '#7a7860', light: '#5a5848' },
    subtle: { dark: '#3d3d28', light: '#9a9278' },
  },
  /* Semantic */
  success: { dark: '#6aaa50', light: '#4a7a35' },
  warning: { dark: '#d4a030', light: '#a07828' },
  danger:  { dark: '#c05848', light: '#8a3828' },
  info:    { dark: '#5a9aaa', light: '#3a6878' },
} as const;

/* ── Spacing (4 px base) ─────────────────────────────────────── */
export const spacing = {
  1:  '4px',
  2:  '8px',
  3:  '12px',
  4:  '16px',
  5:  '20px',
  6:  '24px',
  8:  '32px',
  10: '40px',
  12: '48px',
  16: '64px',
  20: '80px',
  24: '96px',
} as const;

/* ── Border radius ───────────────────────────────────────────── */
export const radii = {
  sm:   '4px',
  md:   '6px',
  lg:   '8px',
  xl:   '12px',
  '2xl': '16px',
  '3xl': '24px',
  full: '9999px',
} as const;

/* ── Typography ─────────────────────────────────────────────── */
export const typography = {
  fonts: {
    sans: "'Space Grotesk', 'Segoe UI', system-ui, sans-serif",
    mono: "'JetBrains Mono', 'Fira Code', 'Cascadia Code', monospace",
  },
  sizes: {
    xs:   '11px',
    sm:   '13px',
    base: '14px',
    md:   '16px',
    lg:   '18px',
    xl:   '20px',
    '2xl': '24px',
    '3xl': '30px',
    '4xl': '36px',
    '5xl': '48px',
  },
  weights: {
    regular:  400,
    medium:   500,
    semibold: 600,
    bold:     700,
  },
  leading: {
    none:    1,
    tight:   1.2,
    snug:    1.375,
    normal:  1.5,
    relaxed: 1.65,
  },
} as const;

/* ── Transitions ─────────────────────────────────────────────── */
export const transitions = {
  fast:   '100ms ease',
  normal: '150ms ease',
  slow:   '250ms ease',
  bounce: '300ms cubic-bezier(0.34, 1.56, 0.64, 1)',
} as const;

/* ── Z-index ─────────────────────────────────────────────────── */
export const zIndex = {
  dropdown: 100,
  sticky:   200,
  overlay:  300,
  modal:    400,
  toast:    500,
} as const;

/* ── CSS variable helpers ────────────────────────────────────── */
export const token = {
  bg:             'var(--cr-bg)',
  bgSubtle:       'var(--cr-bg-subtle)',
  surface:        'var(--cr-surface)',
  surfaceRaised:  'var(--cr-surface-raised)',
  surfaceOverlay: 'var(--cr-surface-overlay)',
  border:         'var(--cr-border)',
  borderSubtle:   'var(--cr-border-subtle)',
  borderStrong:   'var(--cr-border-strong)',
  text:           'var(--cr-text)',
  textMuted:      'var(--cr-text-muted)',
  textSubtle:     'var(--cr-text-subtle)',
  primary:        'var(--cr-primary)',
  primaryHover:   'var(--cr-primary-hover)',
  primaryMuted:   'var(--cr-primary-muted)',
  primaryRing:    'var(--cr-primary-ring)',
  success:        'var(--cr-success)',
  successMuted:   'var(--cr-success-muted)',
  warning:        'var(--cr-warning)',
  warningMuted:   'var(--cr-warning-muted)',
  danger:         'var(--cr-danger)',
  dangerMuted:    'var(--cr-danger-muted)',
  info:           'var(--cr-info)',
  infoMuted:      'var(--cr-info-muted)',
  shadowSm:       'var(--cr-shadow-sm)',
  shadowMd:       'var(--cr-shadow-md)',
  shadowLg:       'var(--cr-shadow-lg)',
  shadowPrimary:  'var(--cr-shadow-primary)',
} as const;

/* ── Types ───────────────────────────────────────────────────── */
export type CrToken       = keyof typeof token;
export type CrSpacing     = keyof typeof spacing;
export type CrRadius      = keyof typeof radii;
export type CrFontSize    = keyof typeof typography.sizes;
export type CrFontWeight  = keyof typeof typography.weights;
export type CrTransition  = keyof typeof transitions;
export type CrZIndex      = keyof typeof zIndex;

export type CrTheme = 'dark' | 'light';

/** Set the active theme on <html> */
export const setTheme = (theme: CrTheme): void => {
  document.documentElement.setAttribute('data-theme', theme);
};

/** Get the active theme */
export const getTheme = (): CrTheme => {
  return (document.documentElement.getAttribute('data-theme') as CrTheme) ?? 'dark';
};

/** Toggle between dark and light */
export const toggleTheme = (): CrTheme => {
  const next = getTheme() === 'dark' ? 'light' : 'dark';
  setTheme(next);
  return next;
};
