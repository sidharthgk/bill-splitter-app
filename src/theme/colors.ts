export const lightColors = {
  primary: '#6B5BFF', // Purple-blue accent
  primaryLight: '#8B7FFF', // Hover state
  primaryDark: '#5A4BFF', // Pressed state
  primaryDisabled: '#B8B5FF', // Disabled state
  secondary: '#F5F6FA', // Soft gray background
  secondaryLight: '#FFFFFF',
  secondaryHover: '#EBEDF2',
  secondaryPressed: '#E1E4EA',
  accent: '#6B5BFF',
  accentLight: '#8B7FFF',
  
  // Status colors
  success: '#10B981',
  successLight: '#34D399',
  successDark: '#059669',
  warning: '#F59E0B',
  warningLight: '#FBBF24',
  warningDark: '#D97706',
  error: '#EF4444',
  errorLight: '#F87171',
  errorDark: '#DC2626',
  info: '#3B82F6',
  infoLight: '#60A5FA',
  infoDark: '#2563EB',
  
  // Backgrounds
  background: '#FFFFFF',
  surface: '#F5F6FA',
  surfaceSecondary: '#FFFFFF',
  surfaceTertiary: '#F9FAFB',
  surfaceElevated: '#FFFFFF',
  surfaceOverlay: 'rgba(255, 255, 255, 0.95)',
  
  // Gradients
  gradientStart: '#6B5BFF',
  gradientEnd: '#8B7FFF',
  gradientSubtle: 'rgba(107, 91, 255, 0.05)',
  
  // Chart colors
  chart: {
    primary: '#6B5BFF',
    secondary: '#10B981',
    tertiary: '#F59E0B',
    quaternary: '#EF4444',
    background: '#FFFFFF',
    grid: '#E5E7EB',
  },
  
  // Text
  text: '#1F1F1F',
  textSecondary: '#6B7280',
  textTertiary: '#9CA3AF',
  textInverse: '#FAFAFA',
  
  // Borders
  border: '#E5E7EB',
  borderSecondary: '#D1D5DB',
  
  // Overlays
  overlay: 'rgba(0, 0, 0, 0.5)',
  backdropLight: 'rgba(0, 0, 0, 0.1)',
  backdropMedium: 'rgba(0, 0, 0, 0.3)',
  
  // Elevation
  elevation: {
    level0: 'transparent',
    level1: '#FFFFFF',
    level2: '#F9FAFB',
    level3: '#F3F4F6',
    level4: '#E5E7EB',
    level5: '#D1D5DB',
  },
};

export const darkColors = {
  primary: '#8B7FFF',
  primaryLight: '#A599FF', // Hover state
  primaryDark: '#6B5BFF', // Pressed state
  primaryDisabled: '#4B4B6B',
  secondary: '#1F2937',
  secondaryLight: '#374151',
  secondaryHover: '#4B5563',
  secondaryPressed: '#374151',
  accent: '#8B7FFF',
  accentLight: '#A599FF',
  
  // Status colors
  success: '#34D399',
  successLight: '#6EE7B7',
  successDark: '#10B981',
  warning: '#FBBF24',
  warningLight: '#FCD34D',
  warningDark: '#F59E0B',
  error: '#F87171',
  errorLight: '#FCA5A5',
  errorDark: '#EF4444',
  info: '#60A5FA',
  infoLight: '#93C5FD',
  infoDark: '#3B82F6',
  
  // Backgrounds
  background: '#111827',
  surface: '#1F2937',
  surfaceSecondary: '#374151',
  surfaceTertiary: '#4B5563',
  surfaceElevated: '#374151',
  surfaceOverlay: 'rgba(31, 41, 55, 0.95)',
  
  // Gradients
  gradientStart: '#8B7FFF',
  gradientEnd: '#A599FF',
  gradientSubtle: 'rgba(139, 127, 255, 0.1)',
  
  // Chart colors
  chart: {
    primary: '#8B7FFF',
    secondary: '#34D399',
    tertiary: '#FBBF24',
    quaternary: '#F87171',
    background: '#1F2937',
    grid: '#374151',
  },
  
  // Text
  text: '#FAFAFA',
  textSecondary: '#D1D5DB',
  textTertiary: '#9CA3AF',
  textInverse: '#1F1F1F',
  
  // Borders
  border: '#374151',
  borderSecondary: '#4B5563',
  
  // Overlays
  overlay: 'rgba(0, 0, 0, 0.7)',
  backdropLight: 'rgba(255, 255, 255, 0.1)',
  backdropMedium: 'rgba(0, 0, 0, 0.5)',
  
  // Elevation
  elevation: {
    level0: 'transparent',
    level1: '#1F2937',
    level2: '#374151',
    level3: '#4B5563',
    level4: '#6B7280',
    level5: '#9CA3AF',
  },
};

export type Colors = typeof lightColors;