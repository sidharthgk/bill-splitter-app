import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Animated, { useSharedValue, useAnimatedStyle, withTiming, useEffect } from 'react-native-reanimated';
import { useTheme } from '../context/ThemeContext';

interface ProgressIndicatorProps {
  steps: string[];
  currentStep: number;
  testID?: string;
}

/**
 * Multi-step progress indicator with animations
 */
export function ProgressIndicator({ steps, currentStep, testID }: ProgressIndicatorProps) {
  const { theme } = useTheme();
  const progress = useSharedValue(0);

  useEffect(() => {
    progress.value = withTiming(currentStep / (steps.length - 1), { duration: 300 });
  }, [currentStep, steps.length]);

  const animatedProgressStyle = useAnimatedStyle(() => ({
    width: `${progress.value * 100}%`,
  }));

  const styles = StyleSheet.create({
    container: {
      paddingVertical: theme.spacing.lg,
    },
    progressBar: {
      height: 4,
      backgroundColor: theme.colors.border,
      borderRadius: 2,
      marginBottom: theme.spacing.md,
    },
    progressFill: {
      height: '100%',
      backgroundColor: theme.colors.primary,
      borderRadius: 2,
    },
    steps: {
      flexDirection: 'row',
      justifyContent: 'space-between',
    },
    step: {
      alignItems: 'center',
      flex: 1,
    },
    stepNumber: {
      width: 24,
      height: 24,
      borderRadius: 12,
      alignItems: 'center',
      justifyContent: 'center',
      marginBottom: theme.spacing.xs,
    },
    stepNumberActive: {
      backgroundColor: theme.colors.primary,
    },
    stepNumberInactive: {
      backgroundColor: theme.colors.border,
    },
    stepNumberCompleted: {
      backgroundColor: theme.colors.success,
    },
    stepNumberText: {
      fontSize: 12,
      fontWeight: '600',
    },
    stepNumberTextActive: {
      color: theme.colors.textInverse,
    },
    stepNumberTextInactive: {
      color: theme.colors.textSecondary,
    },
    stepLabel: {
      fontSize: 12,
      textAlign: 'center',
      maxWidth: 80,
    },
    stepLabelActive: {
      color: theme.colors.primary,
      fontWeight: '600',
    },
    stepLabelInactive: {
      color: theme.colors.textSecondary,
    },
  });

  return (
    <View style={styles.container} testID={testID}>
      <View style={styles.progressBar}>
        <Animated.View style={[styles.progressFill, animatedProgressStyle]} />
      </View>
      
      <View style={styles.steps}>
        {steps.map((step, index) => {
          const isActive = index === currentStep;
          const isCompleted = index < currentStep;
          
          return (
            <View key={index} style={styles.step}>
              <View
                style={[
                  styles.stepNumber,
                  isCompleted ? styles.stepNumberCompleted :
                  isActive ? styles.stepNumberActive :
                  styles.stepNumberInactive,
                ]}
              >
                <Text
                  style={[
                    styles.stepNumberText,
                    (isActive || isCompleted) ? styles.stepNumberTextActive : styles.stepNumberTextInactive,
                  ]}
                >
                  {index + 1}
                </Text>
              </View>
              <Text
                style={[
                  styles.stepLabel,
                  isActive ? styles.stepLabelActive : styles.stepLabelInactive,
                ]}
              >
                {step}
              </Text>
            </View>
          );
        })}
      </View>
    </View>
  );
}