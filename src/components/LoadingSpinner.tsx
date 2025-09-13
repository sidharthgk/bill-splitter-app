import React from 'react';
import { View, StyleSheet } from 'react-native';
import { ActivityIndicator } from 'react-native-paper';
import { useTheme } from '../context/ThemeContext';

interface LoadingSpinnerProps {
  size?: 'small' | 'large';
  color?: string;
  style?: any;
  testID?: string;
}

/**
 * Reusable loading spinner component with theme support
 */
export function LoadingSpinner({ 
  size = 'large', 
  color, 
  style, 
  testID 
}: LoadingSpinnerProps) {
  const { theme } = useTheme();

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      padding: theme.spacing.lg,
    },
  });

  return (
    <View style={[styles.container, style]} testID={testID}>
      <ActivityIndicator 
        size={size} 
        color={color || theme.colors.primary}
        animating={true}
      />
    </View>
  );
}