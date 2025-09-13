import React, { useEffect } from 'react';
import { View, StyleSheet } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withTiming,
  interpolate,
} from 'react-native-reanimated';
import { useTheme } from '../context/ThemeContext';

interface SkeletonLoaderProps {
  width?: number | string;
  height?: number;
  borderRadius?: number;
  style?: any;
  testID?: string;
}

/**
 * Skeleton loader component with shimmer animation
 */
export function SkeletonLoader({
  width = '100%',
  height = 20,
  borderRadius,
  style,
  testID,
}: SkeletonLoaderProps) {
  const { theme } = useTheme();
  const shimmerValue = useSharedValue(0);

  useEffect(() => {
    shimmerValue.value = withRepeat(
      withTiming(1, { duration: 1500 }),
      -1,
      false
    );
  }, []);

  const animatedStyle = useAnimatedStyle(() => {
    const opacity = interpolate(shimmerValue.value, [0, 0.5, 1], [0.3, 0.7, 0.3]);
    return { opacity };
  });

  const styles = StyleSheet.create({
    skeleton: {
      width,
      height,
      backgroundColor: theme.colors.border,
      borderRadius: borderRadius || theme.borderRadius.sm,
    },
  });

  return (
    <Animated.View
      style={[styles.skeleton, animatedStyle, style]}
      testID={testID}
    />
  );
}

/**
 * Skeleton loader for list items
 */
export function SkeletonListItem({ testID }: { testID?: string }) {
  const { theme } = useTheme();

  const styles = StyleSheet.create({
    container: {
      flexDirection: 'row',
      alignItems: 'center',
      padding: theme.spacing.md,
      gap: theme.spacing.md,
    },
    avatar: {
      width: 48,
      height: 48,
      borderRadius: 24,
    },
    content: {
      flex: 1,
      gap: theme.spacing.sm,
    },
    title: {
      height: 16,
      width: '70%',
    },
    subtitle: {
      height: 12,
      width: '50%',
    },
  });

  return (
    <View style={styles.container} testID={testID}>
      <SkeletonLoader style={styles.avatar} />
      <View style={styles.content}>
        <SkeletonLoader style={styles.title} />
        <SkeletonLoader style={styles.subtitle} />
      </View>
    </View>
  );
}

/**
 * Skeleton loader for cards
 */
export function SkeletonCard({ testID }: { testID?: string }) {
  const { theme } = useTheme();

  const styles = StyleSheet.create({
    container: {
      backgroundColor: theme.colors.background,
      borderRadius: theme.borderRadius.md,
      padding: theme.spacing.md,
      gap: theme.spacing.md,
      marginBottom: theme.spacing.md,
    },
    header: {
      height: 20,
      width: '60%',
    },
    content: {
      gap: theme.spacing.sm,
    },
    line: {
      height: 14,
    },
    shortLine: {
      width: '40%',
    },
  });

  return (
    <View style={styles.container} testID={testID}>
      <SkeletonLoader style={styles.header} />
      <View style={styles.content}>
        <SkeletonLoader style={styles.line} />
        <SkeletonLoader style={styles.line} />
        <SkeletonLoader style={[styles.line, styles.shortLine]} />
      </View>
    </View>
  );
}