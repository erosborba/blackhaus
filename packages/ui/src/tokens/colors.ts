export const colors = {
  bg: {
    base: '#0A0A0B',
    subtle: '#111113',
    elevated: '#18181B',
    overlay: '#1F1F23',
    hover: '#232328',
    active: '#2A2A30',
  },
  border: {
    subtle: '#1F1F23',
    default: '#2A2A30',
    strong: '#3A3A42',
  },
  text: {
    primary: '#F4F4F5',
    secondary: '#A1A1AA',
    tertiary: '#71717A',
    disabled: '#52525B',
  },
  brand: {
    400: '#818CF8',
    500: '#6366F1',
    600: '#4F46E5',
  },
  signal: {
    success: '#22C55E',
    warning: '#F59E0B',
    danger: '#EF4444',
    info: '#3B82F6',
  },
  lead: {
    cold: '#71717A',
    warm: '#F59E0B',
    hot: '#EF4444',
    customer: '#22C55E',
  },
  agent: {
    ai: '#8B5CF6',
    human: '#06B6D4',
  },
} as const;

export type Colors = typeof colors;
