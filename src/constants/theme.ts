import { Platform } from 'react-native';

export const COLORS = {
  primary: '#0C6E6E', primaryLight: '#1A8A8A', primaryDark: '#085050',
  primaryFaded: '#0C6E6E15', primaryBorder: '#0C6E6E30',
  accent: '#E07B39', accentFaded: '#E07B3915', accentBorder: '#E07B3930',
  background: '#F7F3EE', card: '#FFFFFF', backgroundSecondary: '#F0EBE3',
  textPrimary: '#1A1A1A', textSecondary: '#6B6560', textMuted: '#999490',
  success: '#2D7A3A', error: '#C8372D', warning: '#E87722', incognito: '#555555', gold: '#D4AF37',
} as const;

export const FONTS = {
  serif: Platform.select({ ios: 'Georgia', android: 'serif', default: 'serif' }),
  sans: Platform.select({ ios: 'System', android: 'Roboto', default: 'sans-serif' }),
  sizes: { xs: 10, sm: 12, md: 14, base: 16, lg: 18, xl: 20, xxl: 24, xxxl: 28 },
  weights: { regular: '400' as const, medium: '500' as const, semibold: '600' as const, bold: '700' as const },
} as const;

export const SPACING = { xs: 4, sm: 8, md: 12, base: 16, lg: 20, xl: 24, xxl: 32 } as const;
export const RADIUS = { sm: 6, md: 10, lg: 14, xl: 18, xxl: 24, round: 999 } as const;
export const SHADOWS = {
  sm: { shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.05, shadowRadius: 4, elevation: 2 },
  md: { shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.08, shadowRadius: 8, elevation: 4 },
} as const;
