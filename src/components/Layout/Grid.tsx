import React, { ReactNode } from 'react';
import { View, StyleSheet } from 'react-native';
import { useTheme } from '../../context/ThemeContext';

interface GridProps {
  children: ReactNode;
  columns?: 1 | 2 | 3 | 4;
  spacing?: 'xs' | 'sm' | 'md' | 'lg';
  style?: any;
  testID?: string;
}

/**
 * Responsive grid layout component for consistent spacing
 */
export function Grid({ 
  children, 
  columns = 2, 
  spacing = 'md', 
  style, 
  testID 
}: GridProps) {
  const { theme } = useTheme();

  const spacingValue = {
    xs: theme.spacing.xs,
    sm: theme.spacing.sm,
    md: theme.spacing.md,
    lg: theme.spacing.lg,
  }[spacing];

  const styles = StyleSheet.create({
    grid: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      marginHorizontal: -spacingValue / 2,
    },
    item: {
      width: `${100 / columns}%`,
      paddingHorizontal: spacingValue / 2,
      marginBottom: spacingValue,
    },
  });

  const childrenArray = React.Children.toArray(children);

  return (
    <View style={[styles.grid, style]} testID={testID}>
      {childrenArray.map((child, index) => (
        <View key={index} style={styles.item}>
          {child}
        </View>
      ))}
    </View>
  );
}