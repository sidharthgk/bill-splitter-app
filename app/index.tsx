import { useEffect } from 'react';
import { router } from 'expo-router';
import { useAuthStore } from '../src/stores/authStore';
import { View, ActivityIndicator, StyleSheet } from 'react-native';
import { useTheme } from '../src/context/ThemeContext';

export default function IndexScreen() {
  const { isAuthenticated } = useAuthStore();
  const { theme } = useTheme();

  useEffect(() => {
    // Simple auth check - in a real app this would check stored tokens
    if (isAuthenticated) {
      router.replace('/(tabs)');
    } else {
      router.replace('/auth');
    }
  }, [isAuthenticated]);

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: theme.colors.background,
    },
  });

  return (
    <View style={styles.container}>
      <ActivityIndicator size="large" color={theme.colors.primary} />
    </View>
  );
}