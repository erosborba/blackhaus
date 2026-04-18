export const shadows = {
  'elev-1': '0 1px 2px rgba(0, 0, 0, 0.4)',
  'elev-2': '0 4px 12px rgba(0, 0, 0, 0.3)',
  'elev-3': '0 12px 32px rgba(0, 0, 0, 0.4)',
  'elev-4': '0 24px 64px rgba(0, 0, 0, 0.5)',
} as const;

export type Shadows = typeof shadows;
export type ShadowsKey = keyof Shadows;
