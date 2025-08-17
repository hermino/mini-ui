// Design Tokens para mini-ui
// Baseado no padrão do mini-buttons, mas expandido

export const tokens = {
  // Colors (OKLCH - mais consistente)
  colors: {
    primary: {
      50: 'oklch(96% 0.05 250)',
      100: 'oklch(92% 0.08 250)',
      200: 'oklch(86% 0.12 250)',
      300: 'oklch(78% 0.15 250)',
      400: 'oklch(68% 0.17 250)',
      500: 'oklch(50% 0.18 250)', // base
      600: 'oklch(45% 0.19 250)',
      700: 'oklch(38% 0.17 250)',
      800: 'oklch(32% 0.14 250)',
      900: 'oklch(28% 0.12 250)',
    },
    secondary: {
      50: 'oklch(98% 0.01 250)',
      100: 'oklch(94% 0.02 250)',
      200: 'oklch(89% 0.03 250)',
      300: 'oklch(83% 0.04 250)',
      400: 'oklch(74% 0.05 250)',
      500: 'oklch(64% 0.05 250)', // base
      600: 'oklch(52% 0.05 250)',
      700: 'oklch(42% 0.05 250)',
      800: 'oklch(34% 0.04 250)',
      900: 'oklch(28% 0.03 250)',
    },
    danger: {
      50: 'oklch(96% 0.08 25)',
      100: 'oklch(93% 0.12 25)',
      200: 'oklch(87% 0.16 25)',
      300: 'oklch(79% 0.19 25)',
      400: 'oklch(69% 0.21 25)',
      500: 'oklch(55% 0.23 25)', // base
      600: 'oklch(50% 0.24 25)',
      700: 'oklch(43% 0.22 25)',
      800: 'oklch(37% 0.19 25)',
      900: 'oklch(32% 0.16 25)',
    },
    success: {
      50: 'oklch(96% 0.06 142)',
      100: 'oklch(92% 0.09 142)',
      200: 'oklch(85% 0.13 142)',
      300: 'oklch(76% 0.16 142)',
      400: 'oklch(65% 0.18 142)',
      500: 'oklch(53% 0.19 142)', // base
      600: 'oklch(47% 0.19 142)',
      700: 'oklch(40% 0.17 142)',
      800: 'oklch(34% 0.14 142)',
      900: 'oklch(29% 0.12 142)',
    },
    gray: {
      50: 'oklch(98% 0.003 250)',
      100: 'oklch(95% 0.006 250)',
      200: 'oklch(90% 0.01 250)',
      300: 'oklch(83% 0.014 250)',
      400: 'oklch(71% 0.015 250)',
      500: 'oklch(58% 0.015 250)', // base
      600: 'oklch(48% 0.014 250)',
      700: 'oklch(40% 0.012 250)',
      800: 'oklch(32% 0.01 250)',
      900: 'oklch(25% 0.008 250)',
    }
  },

  // Spacing (baseado em 4px)
  spacing: {
    0: '0',
    1: '0.25rem',    // 4px
    2: '0.5rem',     // 8px
    3: '0.75rem',    // 12px
    4: '1rem',       // 16px
    5: '1.25rem',    // 20px
    6: '1.5rem',     // 24px
    8: '2rem',       // 32px
    10: '2.5rem',    // 40px
    12: '3rem',      // 48px
    16: '4rem',      // 64px
    20: '5rem',      // 80px
    24: '6rem',      // 96px
    32: '8rem',      // 128px
  },

  // Typography
  fontSize: {
    xs: ['0.75rem', { lineHeight: '1rem' }],
    sm: ['0.875rem', { lineHeight: '1.25rem' }],
    base: ['1rem', { lineHeight: '1.5rem' }],
    lg: ['1.125rem', { lineHeight: '1.75rem' }],
    xl: ['1.25rem', { lineHeight: '1.75rem' }],
    '2xl': ['1.5rem', { lineHeight: '2rem' }],
    '3xl': ['1.875rem', { lineHeight: '2.25rem' }],
    '4xl': ['2.25rem', { lineHeight: '2.5rem' }],
    '5xl': ['3rem', { lineHeight: '1' }],
    '6xl': ['3.75rem', { lineHeight: '1' }],
  },

  fontWeight: {
    thin: '100',
    extralight: '200',
    light: '300',
    normal: '400',
    medium: '500',
    semibold: '600',
    bold: '700',
    extrabold: '800',
    black: '900',
  },

  // Border radius
  borderRadius: {
    none: '0',
    sm: '0.125rem',
    DEFAULT: '0.25rem',
    md: '0.375rem',
    lg: '0.5rem',
    xl: '0.75rem',
    '2xl': '1rem',
    '3xl': '1.5rem',
    full: '9999px',
  },

  // Shadows
  boxShadow: {
    sm: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
    DEFAULT: '0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)',
    md: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
    lg: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
    xl: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
    '2xl': '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
    inner: 'inset 0 2px 4px 0 rgba(0, 0, 0, 0.06)',
    none: 'none',
  },

  // Transitions
  transitionDuration: {
    75: '75ms',
    100: '100ms',
    150: '150ms',
    200: '200ms',
    300: '300ms',
    500: '500ms',
    700: '700ms',
    1000: '1000ms',
  },

  // Z-index
  zIndex: {
    0: '0',
    10: '10',
    20: '20',
    30: '30',
    40: '40',
    50: '50',
    auto: 'auto',
  }
} as const;

export type Tokens = typeof tokens;
