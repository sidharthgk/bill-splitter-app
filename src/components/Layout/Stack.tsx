import React, { ReactNode } from 'react';
import { View, StyleSheet } from 'react-native';
import { useTheme } from '../../context/ThemeContext';

interface StackProps {
  children: ReactNode;
  spacing?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  direction?: 'vertical' | 'horizontal';
  align?: 'start' | 'center' | 'end' | 'stretch';
  justify?: 'start' | 'center' | 'end' | 'between' | 'around' | 'evenly';
  style?: any;
  testID?: string;
}

/**
 * Stack layout component for consistent spacing between elements
 */
export function Stack({ 
  children, 
  spacing = 'md', 
  direction = 'vertical',
  align = 'stretch',
  justify = 'start',
  style, 
  testID 
}: StackProps) {
  const { theme } = useTheme();

  const spacingValue = {
    xs: theme.spacing.xs,
    sm: theme.spacing.sm,
    md: theme.spacing.md,
    lg: theme.spacing.lg,
    xl: theme.spacing.xl,
  }[spacing];

  const alignItems = {
    start: 'flex-start',
    center: 'center',
    end: 'flex-end',
    stretch: 'stretch',
  }[align];

  const justifyContent = {
    start: 'flex-start',
    center: 'center',
    end: 'flex-end',
    between: 'space-between',
    around: 'space-around',
    evenly: 'space-evenly',
  }[justify];

  const styles = StyleSheet.create({
    stack: {
      flexDirection: direction === 'horizontal' ? 'row' : 'column',
      alignItems,
      justifyContent,
      gap: spacingValue,
    },
  });

  return (
    <View style={[styles.stack, style]} testID={testID}>
      {children}
    </View>
  );
}