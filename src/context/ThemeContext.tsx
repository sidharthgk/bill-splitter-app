import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { useColorScheme } from 'react-native';
import { useThemeStore } from '../stores/themeStore';
import { lightTheme, darkTheme, Theme } from '../theme';

interface ThemeContextType {
  theme: Theme;
  isDark: boolean;
  toggleTheme: () => void;
  isSystemTheme: boolean;
  setSystemTheme: (useSystem: boolean) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

interface ThemeProviderProps {
  children: ReactNode;
}

/**
 * Enhanced theme provider with Zustand integration and system theme support
 */
export function ThemeProvider({ children }: ThemeProviderProps) {
  const systemColorScheme = useColorScheme();
  const { isDark, isSystemTheme, toggleTheme, setSystemTheme, setDarkMode } = useThemeStore();

  // Update theme based on system preference when system theme is enabled
  useEffect(() => {
    if (isSystemTheme && systemColorScheme) {
      setDarkMode(systemColorScheme === 'dark');
    }
  }, [systemColorScheme, isSystemTheme, setDarkMode]);

  const effectiveIsDark = isSystemTheme 
    ? systemColorScheme === 'dark' 
    : isDark;

  const theme = effectiveIsDark ? darkTheme : lightTheme;

  return (
    <ThemeContext.Provider value={{ 
      theme, 
      isDark: effectiveIsDark, 
      toggleTheme, 
      isSystemTheme, 
      setSystemTheme 
    }}>
      {children}
    </ThemeContext.Provider>
  );
}

/**
 * Hook to access theme context
 */
export function useTheme() {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}