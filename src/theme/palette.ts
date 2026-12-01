export const colors = {
  paper: '#F6F4EE', paperLight: '#FFFFFF', paperDark: '#E8EDE3', ink: '#2F2924',
  inkSoft: '#5E5A52', moss: '#435333', mossDark: '#3E4D31', sage: '#A8B59A',
  terracotta: '#C05E48', wine: '#783F4A', mustard: '#D09A3A', antiqueGold: '#9B7029',
  petrol: '#2F6466', danger: '#A4433E', success: '#477052', line: '#9B896D',
  white: '#FFFFFF', overlay: 'rgba(35, 43, 34, 0.42)',
} as const;

export const spacing = { xs: 4, sm: 8, md: 12, lg: 18, xl: 24, xxl: 32 } as const;
export const typography = { body: 'sans-serif', editorial: 'serif', handwritten: 'cursive' } as const;
export const shadows = {
  paper: {
    shadowColor: colors.ink,
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.14,
    shadowRadius: 6,
    elevation: 3,
  },
} as const;
