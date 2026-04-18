export const duration = {
  instant: '100ms',
  fast: '180ms',
  base: '240ms',
  slow: '360ms',
} as const;

export const easing = {
  out: 'cubic-bezier(0.16, 1, 0.3, 1)',
  in: 'cubic-bezier(0.7, 0, 0.84, 0)',
  inOut: 'cubic-bezier(0.65, 0, 0.35, 1)',
} as const;

export const spring = {
  soft: { type: 'spring', stiffness: 260, damping: 28 },
  tight: { type: 'spring', stiffness: 400, damping: 32 },
} as const;

export type Duration = typeof duration;
export type DurationKey = keyof Duration;
export type Easing = typeof easing;
export type EasingKey = keyof Easing;
export type Spring = typeof spring;
export type SpringKey = keyof Spring;
