import React, { ReactNode } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Dimensions } from 'react-native';
import { PanGestureHandler, PanGestureHandlerGestureEvent } from 'react-native-gesture-handler';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  useAnimatedGestureHandler,
  withSpring,
  runOnJS,
} from 'react-native-reanimated';
import { Check, X, Trash2 } from 'lucide-react-native';
import * as Haptics from 'expo-haptics';
import { useTheme } from '../context/ThemeContext';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const SWIPE_THRESHOLD = SCREEN_WIDTH * 0.25;

interface SwipeAction {
  icon: ReactNode;
  color: string;
  onPress: () => void;
  label: string;
}

interface SwipeableListItemProps {
  children: ReactNode;
  leftActions?: SwipeAction[];
  rightActions?: SwipeAction[];
  testID?: string;
}

/**
 * Swipeable list item with customizable actions
 */
export function SwipeableListItem({
  children,
  leftActions = [],
  rightActions = [],
  testID,
}: SwipeableListItemProps) {
  const { theme } = useTheme();
  const translateX = useSharedValue(0);
  const opacity = useSharedValue(1);

  const gestureHandler = useAnimatedGestureHandler<PanGestureHandlerGestureEvent>({
    onStart: () => {
      runOnJS(Haptics.impactAsync)(Haptics.ImpactFeedbackStyle.Light);
    },
    onActive: (event) => {
      translateX.value = event.translationX;
    },
    onEnd: (event) => {
      const { translationX, velocityX } = event;
      
      if (Math.abs(translationX) > SWIPE_THRESHOLD || Math.abs(velocityX) > 500) {
        if (translationX > 0 && leftActions.length > 0) {
          // Swipe right - trigger left action
          runOnJS(leftActions[0].onPress)();
          runOnJS(Haptics.impactAsync)(Haptics.ImpactFeedbackStyle.Medium);
        } else if (translationX < 0 && rightActions.length > 0) {
          // Swipe left - trigger right action
          runOnJS(rightActions[0].onPress)();
          runOnJS(Haptics.impactAsync)(Haptics.ImpactFeedbackStyle.Medium);
        }
      }
      
      translateX.value = withSpring(0);
    },
  });

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: translateX.value }],
    opacity: opacity.value,
  }));

  const leftActionStyle = useAnimatedStyle(() => ({
    opacity: translateX.value > 0 ? 1 : 0,
    transform: [{ translateX: translateX.value - SCREEN_WIDTH }],
  }));

  const rightActionStyle = useAnimatedStyle(() => ({
    opacity: translateX.value < 0 ? 1 : 0,
    transform: [{ translateX: translateX.value + SCREEN_WIDTH }],
  }));

  const styles = StyleSheet.create({
    container: {
      position: 'relative',
      backgroundColor: theme.colors.background,
    },
    content: {
      backgroundColor: theme.colors.background,
      zIndex: 1,
    },
    actionsContainer: {
      position: 'absolute',
      top: 0,
      bottom: 0,
      justifyContent: 'center',
      alignItems: 'center',
      width: SCREEN_WIDTH,
      paddingHorizontal: theme.spacing.lg,
    },
    leftActions: {
      left: 0,
      backgroundColor: leftActions[0]?.color || theme.colors.success,
    },
    rightActions: {
      right: 0,
      backgroundColor: rightActions[0]?.color || theme.colors.error,
    },
    actionContent: {
      alignItems: 'center',
      gap: theme.spacing.xs,
    },
    actionLabel: {
      color: theme.colors.textInverse,
      fontSize: 12,
      fontWeight: '600',
    },
  });

  return (
    <View style={styles.container} testID={testID}>
      {/* Left Actions */}
      {leftActions.length > 0 && (
        <Animated.View style={[styles.actionsContainer, styles.leftActions, leftActionStyle]}>
          <View style={styles.actionContent}>
            {leftActions[0].icon}
            <Text style={styles.actionLabel}>{leftActions[0].label}</Text>
          </View>
        </Animated.View>
      )}

      {/* Right Actions */}
      {rightActions.length > 0 && (
        <Animated.View style={[styles.actionsContainer, styles.rightActions, rightActionStyle]}>
          <View style={styles.actionContent}>
            {rightActions[0].icon}
            <Text style={styles.actionLabel}>{rightActions[0].label}</Text>
          </View>
        </Animated.View>
      )}

      {/* Main Content */}
      <PanGestureHandler onGestureEvent={gestureHandler}>
        <Animated.View style={[styles.content, animatedStyle]}>
          {children}
        </Animated.View>
      </PanGestureHandler>
    </View>
  );
}

/**
 * Pre-configured swipeable list item for bills
 */
export function SwipeableBillItem({
  children,
  onMarkPaid,
  onDelete,
  testID,
}: {
  children: ReactNode;
  onMarkPaid?: () => void;
  onDelete?: () => void;
  testID?: string;
}) {
  const { theme } = useTheme();

  const leftActions = onMarkPaid ? [{
    icon: <Check size={24} color={theme.colors.textInverse} />,
    color: theme.colors.success,
    onPress: onMarkPaid,
    label: 'Mark Paid',
  }] : [];

  const rightActions = onDelete ? [{
    icon: <Trash2 size={24} color={theme.colors.textInverse} />,
    color: theme.colors.error,
    onPress: onDelete,
    label: 'Delete',
  }] : [];

  return (
    <SwipeableListItem
      leftActions={leftActions}
      rightActions={rightActions}
      testID={testID}
    >
      {children}
    </SwipeableListItem>
  );
}