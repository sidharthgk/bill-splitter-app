import React, { ReactNode } from 'react';
import { View, StyleSheet, ViewStyle, TouchableOpacity, LayoutAnimation } from 'react-native';
import Animated, { useSharedValue, useAnimatedStyle, withSpring } from 'react-native-reanimated';
import * as Haptics from 'expo-haptics';
import { useTheme } from '../context/ThemeContext';

const AnimatedView = Animated.createAnimatedComponent(View);
const AnimatedTouchableOpacity = Animated.createAnimatedComponent(TouchableOpacity);

interface CardProps {
  children: ReactNode;
  style?: ViewStyle;
  onPress?: () => void;
  elevation?: 'none' | 'small' | 'medium' | 'large';
  expandable?: boolean;
  expanded?: boolean;
  testID?: string;
}

/**
 * Enhanced card component with elevation and press animations
 */
export function Card({ 
  children, 
  style, 
  onPress, 
  elevation = 'small',
  expandable = false,
  expanded = false,
  testID 
}: CardProps) {
  const { theme } = useTheme();
  const scale = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const handlePressIn = () => {
    if (onPress) {
      scale.value = withSpring(0.98);
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }
  };

  const handlePress = () => {
    if (expandable) {
      LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    }
    onPress?.();
  };

  const handlePressOut = () => {
    if (onPress) {
      scale.value = withSpring(1);
    }
  };

  const elevationValue = {
    none: 0,
    small: theme.elevation.small,
    medium: theme.elevation.medium,
    large: theme.elevation.large,
  }[elevation];

  const styles = StyleSheet.create({
    card: {
      backgroundColor: theme.colors.background,
      borderRadius: theme.borderRadius.md,
      padding: theme.spacing.md,
      shadowColor: theme.colors.text,
      shadowOffset: {
        width: 0,
        height: elevationValue * 1.5,
      },
      shadowOpacity: elevationValue > 0 ? 0.12 : 0,
      shadowRadius: elevationValue * 2.5,
      elevation: elevationValue,
      borderWidth: 1,
      borderColor: theme.colors.border,
      overflow: expanded ? 'visible' : 'hidden',
    },
  });

  const Component = onPress ? AnimatedTouchableOpacity : AnimatedView;

  return (
    <Component
      style={[styles.card, animatedStyle, style]}
      onPress={handlePress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      testID={testID}
      accessibilityRole={onPress ? 'button' : undefined}
    >
      {children}
    </Component>
  );
}