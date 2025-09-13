import React, { useEffect } from 'react';
import { View, Text, StyleSheet, Dimensions } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withDelay,
  runOnJS,
} from 'react-native-reanimated';
import { Check, CircleAlert as AlertCircle, Info, TriangleAlert as AlertTriangle } from 'lucide-react-native';
import { useTheme } from '../context/ThemeContext';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

interface ToastProps {
  message: string;
  type?: 'success' | 'error' | 'info' | 'warning';
  duration?: number;
  onHide?: () => void;
  visible: boolean;
  testID?: string;
}

/**
 * Animated toast notification component
 */
export function Toast({
  message,
  type = 'info',
  duration = 3000,
  onHide,
  visible,
  testID,
}: ToastProps) {
  const { theme } = useTheme();
  const translateY = useSharedValue(-100);
  const opacity = useSharedValue(0);

  useEffect(() => {
    if (visible) {
      translateY.value = withSpring(0);
      opacity.value = withSpring(1);

      if (duration > 0) {
        translateY.value = withDelay(
          duration,
          withSpring(-100, undefined, () => {
            opacity.value = withSpring(0);
            if (onHide) {
              runOnJS(onHide)();
            }
          })
        );
      }
    }
  }, [visible, duration, onHide]);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: translateY.value }],
    opacity: opacity.value,
  }));

  const getIcon = () => {
    switch (type) {
      case 'success':
        return <Check size={20} color={theme.colors.textInverse} />;
      case 'error':
        return <AlertCircle size={20} color={theme.colors.textInverse} />;
      case 'warning':
        return <AlertTriangle size={20} color={theme.colors.textInverse} />;
      default:
        return <Info size={20} color={theme.colors.textInverse} />;
    }
  };

  const getBackgroundColor = () => {
    switch (type) {
      case 'success':
        return theme.colors.success;
      case 'error':
        return theme.colors.error;
      case 'warning':
        return theme.colors.warning;
      default:
        return theme.colors.info;
    }
  };

  const styles = StyleSheet.create({
    container: {
      position: 'absolute',
      top: 60,
      left: theme.spacing.md,
      right: theme.spacing.md,
      zIndex: 1000,
    },
    toast: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: getBackgroundColor(),
      paddingHorizontal: theme.spacing.md,
      paddingVertical: theme.spacing.sm,
      borderRadius: theme.borderRadius.md,
      shadowColor: theme.colors.text,
      shadowOffset: {
        width: 0,
        height: 4,
      },
      shadowOpacity: 0.15,
      shadowRadius: 8,
      elevation: 8,
      gap: theme.spacing.sm,
    },
    message: {
      flex: 1,
      fontSize: 14,
      fontWeight: '500',
      color: theme.colors.textInverse,
    },
  });

  if (!visible) return null;

  return (
    <View style={styles.container} testID={testID}>
      <Animated.View style={[styles.toast, animatedStyle]}>
        {getIcon()}
        <Text style={styles.message}>{message}</Text>
      </Animated.View>
    </View>
  );
}