import { lightColors, darkColors, Colors } from './colors';
import { spacing, borderRadius, elevation, hitSlop, minTouchTarget } from './spacing';
import { typography } from './typography';

export interface Theme {
  colors: Colors;
  spacing: typeof spacing;
  borderRadius: typeof borderRadius;
  typography: typeof typography;
  elevation: typeof elevation;
  hitSlop: typeof hitSlop;
  minTouchTarget: typeof minTouchTarget;
  isDark: boolean;
}

export const lightTheme: Theme = {
  colors: lightColors,
  spacing,
  borderRadius,
  typography,
  elevation,
  hitSlop,
  minTouchTarget,
  isDark: false,
};

export const darkTheme: Theme = {
  colors: darkColors,
  spacing,
  borderRadius,
  typography,
  elevation,
  hitSlop,
  minTouchTarget,
  isDark: true,
};

export * from './colors';
export * from './spacing';
export * from './typography';