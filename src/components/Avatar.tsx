import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';
import { useTheme } from '../context/ThemeContext';

interface AvatarProps {
  name: string;
  imageUri?: string;
  size?: 'small' | 'medium' | 'large';
  testID?: string;
}

export function Avatar({ name, imageUri, size = 'medium', testID }: AvatarProps) {
  const { theme } = useTheme();

  const sizeMap = {
    small: 32,
    medium: 48,
    large: 64,
  };

  const avatarSize = sizeMap[size];
  const fontSize = size === 'small' ? 14 : size === 'large' ? 24 : 18;

  const styles = StyleSheet.create({
    avatar: {
      width: avatarSize,
      height: avatarSize,
      borderRadius: avatarSize / 2,
      backgroundColor: theme.colors.primary,
      alignItems: 'center',
      justifyContent: 'center',
    },
    image: {
      width: avatarSize,
      height: avatarSize,
      borderRadius: avatarSize / 2,
    },
    text: {
      color: theme.colors.textInverse,
      fontSize,
      fontWeight: '600',
    },
  });

  const initials = name
    .split(' ')
    .map(word => word.charAt(0))
    .join('')
    .toUpperCase()
    .slice(0, 2);

  return (
    <View style={styles.avatar} testID={testID}>
      {imageUri ? (
        <Image source={{ uri: imageUri }} style={styles.image} />
      ) : (
        <Text style={styles.text}>{initials}</Text>
      )}
    </View>
  );
}