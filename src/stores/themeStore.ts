import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useColorScheme } from 'react-native';

interface ThemeState {
  isDark: boolean;
  isSystemTheme: boolean;
  
  // Actions
  toggleTheme: () => void;
  setSystemTheme: (useSystem: boolean) => void;
  setDarkMode: (isDark: boolean) => void;
}

export const useThemeStore = create<ThemeState>()(
  persist(
    (set, get) => ({
      isDark: false,
      isSystemTheme: true,

      toggleTheme: () => {
        const { isSystemTheme } = get();
        if (isSystemTheme) {
          set({ isSystemTheme: false });
        }
        set(state => ({ isDark: !state.isDark }));
      },

      setSystemTheme: (useSystem: boolean) => {
        set({ isSystemTheme: useSystem });
        if (useSystem) {
          const systemColorScheme = useColorScheme();
          set({ isDark: systemColorScheme === 'dark' });
        }
      },

      setDarkMode: (isDark: boolean) => {
        set({ isDark, isSystemTheme: false });
      },
    }),
    {
      name: 'theme-storage',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);