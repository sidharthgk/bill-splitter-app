import React from 'react';
import { TouchableOpacity, Text, StyleSheet, ViewStyle, TextStyle } from 'react-native';
import { ActivityIndicator } from 'react-native-paper';
import Animated, { useSharedValue, useAnimatedStyle, withSpring } from 'react-native-reanimated';
import * as Haptics from 'expo-haptics';
import { LinearGradient } from 'expo-linear-gradient';
import { useTheme } from '../context/ThemeContext';

const AnimatedTouchableOpacity = Animated.createAnimatedComponent(TouchableOpacity);
const AnimatedLinearGradient = Animated.createAnimatedComponent(LinearGradient);

interface ButtonProps {
  label: string;
  onPress: () => void;
  loading?: boolean;
  disabled?: boolean;
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'small' | 'medium' | 'large';
  testID?: string;
  style?: ViewStyle;
}

/**
 * Enhanced button component with animations and accessibility
 */
export function Button({
  label,
  onPress,
  loading = false,
  disabled = false,
  variant = 'primary',
  size = 'medium',
  testID,
  style,
}: ButtonProps) {
  const { theme } = useTheme();
  const scale = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const handlePressIn = () => {
    scale.value = withSpring(0.95);
    
    // Haptic feedback for better interaction
    if (variant === 'primary') {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    } else {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }
  };

  const handlePressOut = () => {
    scale.value = withSpring(1);
  };

  const styles = StyleSheet.create({
    button: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      borderRadius: theme.borderRadius.md,
      paddingHorizontal: size === 'small' ? theme.spacing.md : size === 'large' ? theme.spacing.xl : theme.spacing.lg,
      paddingVertical: size === 'small' ? theme.spacing.sm : size === 'large' ? theme.spacing.md : theme.spacing.sm + 2,
      minHeight: size === 'small' ? 36 : size === 'large' ? 56 : theme.minTouchTarget,
      backgroundColor: 
        variant === 'primary' ? 'transparent' :
        variant === 'secondary' ? theme.colors.surface :
        'transparent',
      borderWidth: variant === 'secondary' ? 1 : 0,
      borderColor: variant === 'secondary' ? theme.colors.border : 'transparent',
      opacity: disabled ? 0.6 : 1,
      elevation: variant === 'primary' ? theme.elevation.medium : variant === 'secondary' ? theme.elevation.small : 0,
      shadowColor: theme.colors.text,
      shadowOffset: {
        width: 0,
        height: variant === 'primary' ? 4 : variant === 'secondary' ? 2 : 0,
      },
      shadowOpacity: variant === 'primary' ? 0.15 : variant === 'secondary' ? 0.08 : 0,
      shadowRadius: variant === 'primary' ? 8 : variant === 'secondary' ? 4 : 0,
    },
    label: {
      fontSize: size === 'small' ? 14 : size === 'large' ? 18 : 16,
      fontFamily: theme.typography.label.fontFamily,
      fontWeight: theme.typography.label.fontWeight,
      color:
        variant === 'primary' ? theme.colors.textInverse :
        variant === 'secondary' ? theme.colors.text :
        theme.colors.primary,
    } as TextStyle,
  });

  const ButtonContent = ({ children }: { children: ReactNode }) => (
    variant === 'primary' ? (
      <AnimatedLinearGradient colors={[theme.colors.primary, theme.colors.primaryLight]} style={styles.button}>
        {children}
      </AnimatedLinearGradient>
    ) : (
      <View style={styles.button}>{children}</View>
    )
  );

  return (
    <AnimatedTouchableOpacity
      style={[animatedStyle, style]}
      onPress={onPress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      disabled={disabled || loading}
      hitSlop={theme.hitSlop.small}
      testID={testID}
      accessibilityLabel={label}
      accessibilityRole="button"
      accessibilityState={{ disabled: disabled || loading }}
      accessibilityHint={loading ? 'Loading' : undefined}
    >
      <ButtonContent>
        {loading ? (
          <ActivityIndicator 
            size="small" 
            color={variant === 'primary' ? theme.colors.textInverse : theme.colors.primary} 
            animating={true}
          />
        ) : (
          <Text style={styles.label}>{label}</Text>
        )}
      </ButtonContent>
    </AnimatedTouchableOpacity>
  );
}