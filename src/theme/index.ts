// Lumina Obsidian Design System — matching Stitch design exactly
export const Colors = {
  // Backgrounds (layered surfaces)
  bg: '#131313',
  surface: '#131313',
  surfaceLow: '#1C1B1B',
  surfaceContainer: '#201F1F',
  surfaceHigh: '#2A2A2A',
  surfaceHighest: '#353534',
  surfaceLowest: '#0E0E0E',
  surfaceDim: '#131313',
  surfaceBright: '#3A3939',

  // Primary violet palette
  primary: '#DCB8FF',
  primaryContainer: '#8A2BE2',
  primaryFixed: '#EFDBFF',
  primaryFixedDim: '#DCB8FF',

  // Secondary (same as primary in Lumina Obsidian)
  secondary: '#DCB8FF',
  secondaryContainer: '#5D3587',
  secondaryFixed: '#EFDBFF',

  // On-colors
  onSurface: '#E5E2E1',
  onSurfaceVariant: '#CFC2D7',
  onPrimary: '#480081',
  onPrimaryContainer: '#EED9FF',
  onBackground: '#E5E2E1',

  // Outline
  outline: '#988CA0',
  outlineVariant: '#4C4354',

  // Tertiary (cool white/grey)
  tertiary: '#C5C7C8',
  tertiaryContainer: '#626465',
  onTertiaryContainer: '#E0E1E2',

  // Semantic
  error: '#FFB4AB',
  errorContainer: '#93000A',
  success: '#4CAF50',
  warning: '#FF9800',

  // Keyboard specific
  keyBg: '#2A2A2A',
  keyText: '#E5E2E1',
  spaceBarBg: '#1C1B1B',
  keyboardBase: '#131313',
  globeKey: '#8A2BE2',
};

export const Gradients = {
  primary: ['#DCB8FF', '#8A2BE2'] as [string, string],
  primaryReverse: ['#8A2BE2', '#DCB8FF'] as [string, string],
  secondary: ['#8A2BE2', '#5D3587'] as [string, string],
  cosmic: ['#0E0E0E', '#1a0a2e', '#131313'] as [string, string, string],
};

export const Typography = {
  // Space Grotesk (headlines)
  displayLg: { fontSize: 32, fontWeight: '700' as const, letterSpacing: -0.5, fontFamily: 'SpaceGrotesk-Bold' },
  displayMd: { fontSize: 26, fontWeight: '700' as const, letterSpacing: -0.3, fontFamily: 'SpaceGrotesk-Bold' },
  displaySm: { fontSize: 22, fontWeight: '700' as const, letterSpacing: -0.2, fontFamily: 'SpaceGrotesk-Bold' },
  headlineLg: { fontSize: 20, fontWeight: '600' as const, fontFamily: 'SpaceGrotesk-SemiBold' },
  headlineMd: { fontSize: 18, fontWeight: '600' as const, fontFamily: 'SpaceGrotesk-SemiBold' },
  headlineSm: { fontSize: 15, fontWeight: '600' as const, fontFamily: 'SpaceGrotesk-SemiBold' },
  titleLg: { fontSize: 16, fontWeight: '600' as const },
  titleMd: { fontSize: 14, fontWeight: '600' as const },

  // Inter (body/labels)
  bodyLg: { fontSize: 16, fontWeight: '400' as const },
  bodyMd: { fontSize: 14, fontWeight: '400' as const },
  bodySm: { fontSize: 12, fontWeight: '400' as const },
  labelLg: { fontSize: 13, fontWeight: '500' as const },
  labelMd: { fontSize: 11, fontWeight: '500' as const, letterSpacing: 0.8, textTransform: 'uppercase' as const },
  labelSm: { fontSize: 11, fontWeight: '400' as const },
  keyLg: { fontSize: 17, fontWeight: '600' as const },
  keySm: { fontSize: 13, fontWeight: '500' as const },
};

export const Spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
  xxxl: 32,
  section: 40,
};

export const Radius = {
  sm: 6,
  md: 8,
  lg: 12,
  xl: 16,
  xxl: 20,
  pill: 100,
  key: 8,
};

export const Shadows = {
  // Purple ambient glow — signature Lumina shadow
  purpleGlow: {
    shadowColor: '#8A2BE2',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.35,
    shadowRadius: 20,
    elevation: 8,
  },
  softGlow: {
    shadowColor: '#DCB8FF',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 4,
  },
  float: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 16,
    elevation: 10,
  },
};
