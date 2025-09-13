import React, { useState } from 'react';
import { View, TextInput, Text, StyleSheet, TextInputProps, TouchableOpacity } from 'react-native';
import { X } from 'lucide-react-native';
import Animated, { useSharedValue, useAnimatedStyle, withTiming } from 'react-native-reanimated';
import { useTheme } from '../context/ThemeContext';

const AnimatedView = Animated.createAnimatedComponent(View);

interface InputProps extends Omit<TextInputProps, 'style'> {
  label?: string;
  error?: string;
  clearable?: boolean;
  floatingLabel?: boolean;
  testID?: string;
}

export function Input({ 
  label, 
  error, 
  clearable = false,
  floatingLabel = false,
  testID, 
  ...props 
}: InputProps) {
  const { theme } = useTheme();
  const [isFocused, setIsFocused] = useState(false);
  const [value, setValue] = useState(props.value || '');
  
  const labelPosition = useSharedValue(floatingLabel && !value && !isFocused ? 0 : 1);
  const borderColor = useSharedValue(0);

  const animatedLabelStyle = useAnimatedStyle(() => ({
    transform: [
      { translateY: withTiming(labelPosition.value === 0 ? 0 : -10) },
      { scale: withTiming(labelPosition.value === 0 ? 1 : 0.85) },
    ],
  }));

  const animatedBorderStyle = useAnimatedStyle(() => ({
    borderColor: withTiming(
      error ? theme.colors.error :
      borderColor.value === 1 ? theme.colors.primary :
      theme.colors.border
    ),
  }));

  const styles = StyleSheet.create({
    container: {
      marginBottom: theme.spacing.md,
    },
    inputContainer: {
      position: 'relative',
    },
    label: {
      fontSize: 14,
      fontWeight: '500',
      color: theme.colors.text,
      marginBottom: theme.spacing.xs,
      position: floatingLabel ? 'absolute' : 'relative',
      top: floatingLabel ? theme.spacing.sm + 2 : 0,
      left: floatingLabel ? theme.spacing.md : 0,
      zIndex: 1,
      backgroundColor: floatingLabel ? theme.colors.background : 'transparent',
      paddingHorizontal: floatingLabel ? theme.spacing.xs : 0,
    },
    input: {
      borderWidth: 1,
      borderRadius: theme.borderRadius.sm,
      paddingHorizontal: theme.spacing.md,
      paddingVertical: floatingLabel ? theme.spacing.lg : theme.spacing.sm + 2,
      fontSize: 16,
      color: theme.colors.text,
      backgroundColor: theme.colors.background,
      minHeight: 44,
      paddingRight: clearable && value ? 44 : theme.spacing.md,
    },
    error: {
      fontSize: 12,
      color: theme.colors.error,
      marginTop: theme.spacing.xs,
    },
    clearButton: {
      position: 'absolute',
      right: theme.spacing.sm,
      top: '50%',
      transform: [{ translateY: -12 }],
      padding: theme.spacing.xs,
    },
  });

  const handleFocus = () => {
    setIsFocused(true);
    borderColor.value = 1;
    if (floatingLabel) {
      labelPosition.value = 1;
    }
  };

  const handleBlur = () => {
    setIsFocused(false);
    borderColor.value = 0;
    if (floatingLabel && !value) {
      labelPosition.value = 0;
    }
  };

  const handleChangeText = (text: string) => {
    setValue(text);
    props.onChangeText?.(text);
    
    if (floatingLabel) {
      labelPosition.value = text.length > 0 ? 1 : (isFocused ? 1 : 0);
    }
  };

  const handleClear = () => {
    setValue('');
    props.onChangeText?.('');
    if (floatingLabel && !isFocused) {
      labelPosition.value = 0;
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.inputContainer}>
        {label && (
          <AnimatedView style={[styles.label, floatingLabel && animatedLabelStyle]}>
            <Text style={{ color: isFocused ? theme.colors.primary : theme.colors.textSecondary }}>
              {label}
            </Text>
          </AnimatedView>
        )}
        <AnimatedView style={[styles.input, animatedBorderStyle]}>
          <TextInput
            style={{ flex: 1, fontSize: 16, color: theme.colors.text }}
            onFocus={handleFocus}
            onBlur={handleBlur}
            onChangeText={handleChangeText}
            value={value}
            placeholderTextColor={theme.colors.textTertiary}
            testID={testID}
            accessibilityLabel={label}
            {...props}
          />
        </AnimatedView>
        {clearable && value.length > 0 && (
          <TouchableOpacity style={styles.clearButton} onPress={handleClear}>
            <X size={16} color={theme.colors.textSecondary} />
          </TouchableOpacity>
        )}
      </View>
      {error && <Text style={styles.error}>{error}</Text>}
    </View>
  );
}