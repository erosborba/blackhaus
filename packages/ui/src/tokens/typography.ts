export const fontFamily = {
  sans: 'var(--font-sans)',
  display: 'var(--font-display)',
  mono: 'var(--font-mono)',
} as const;

export const fontScale = {
  'display-2xl': {
    size: '3rem',
    lineHeight: '1.1',
    letterSpacing: '-0.04em',
    weight: '600',
  },
  'display-xl': {
    size: '2.25rem',
    lineHeight: '1.15',
    letterSpacing: '-0.03em',
    weight: '600',
  },
  'display-lg': {
    size: '1.75rem',
    lineHeight: '1.2',
    letterSpacing: '-0.025em',
    weight: '600',
  },
  heading: {
    size: '1.25rem',
    lineHeight: '1.3',
    letterSpacing: '-0.02em',
    weight: '600',
  },
  title: {
    size: '1rem',
    lineHeight: '1.4',
    letterSpacing: '-0.01em',
    weight: '600',
  },
  body: {
    size: '0.875rem',
    lineHeight: '1.5',
    letterSpacing: '0',
    weight: '400',
  },
  'body-strong': {
    size: '0.875rem',
    lineHeight: '1.5',
    letterSpacing: '0',
    weight: '500',
  },
  caption: {
    size: '0.8125rem',
    lineHeight: '1.4',
    letterSpacing: '0.005em',
    weight: '400',
  },
  micro: {
    size: '0.75rem',
    lineHeight: '1.3',
    letterSpacing: '0.01em',
    weight: '500',
  },
} as const;

export type FontScale = typeof fontScale;
export type FontScaleKey = keyof FontScale;
