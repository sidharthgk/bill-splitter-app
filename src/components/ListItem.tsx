import React, { ReactNode } from 'react';
import { TouchableOpacity, View, Text, StyleSheet } from 'react-native';
import { ChevronRight } from 'lucide-react-native';
import { useTheme } from '../context/ThemeContext';

interface ListItemProps {
  title: string;
  subtitle?: string;
  leftElement?: ReactNode;
  rightElement?: ReactNode;
  onPress?: () => void;
  showChevron?: boolean;
  testID?: string;
}

export function ListItem({
  title,
  subtitle,
  leftElement,
  rightElement,
  onPress,
  showChevron = true,
  testID,
}: ListItemProps) {
  const { theme } = useTheme();

  const styles = StyleSheet.create({
    container: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingVertical: theme.spacing.md,
      paddingHorizontal: theme.spacing.md,
      backgroundColor: theme.colors.background,
      minHeight: 56,
    },
    content: {
      flex: 1,
      marginLeft: leftElement ? theme.spacing.md : 0,
      marginRight: theme.spacing.sm,
    },
    title: {
      fontSize: 16,
      fontWeight: '500',
      color: theme.colors.text,
      lineHeight: 20,
    },
    subtitle: {
      fontSize: 14,
      color: theme.colors.textSecondary,
      marginTop: 2,
      lineHeight: 18,
    },
    rightContainer: {
      flexDirection: 'row',
      alignItems: 'center',
    },
  });

  const Component = onPress ? TouchableOpacity : View;

  return (
    <Component
      style={styles.container}
      onPress={onPress}
      testID={testID}
      accessibilityRole={onPress ? 'button' : undefined}
      accessibilityLabel={title}
    >
      {leftElement}
      <View style={styles.content}>
        <Text style={styles.title}>{title}</Text>
        {subtitle && <Text style={styles.subtitle}>{subtitle}</Text>}
      </View>
      <View style={styles.rightContainer}>
        {rightElement}
        {onPress && showChevron && (
          <ChevronRight size={20} color={theme.colors.textTertiary} />
        )}
      </View>
    </Component>
  );
}