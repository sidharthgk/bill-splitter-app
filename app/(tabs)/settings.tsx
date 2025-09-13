import React from 'react';
import { View, Text, ScrollView, StyleSheet, Switch } from 'react-native';
import { Moon, Sun, User, Bell, LogOut, Users, ChartBar as BarChart3, Shield, CircleHelp as HelpCircle } from 'lucide-react-native';
import { router } from 'expo-router';
import { useTheme } from '../../src/context/ThemeContext';
import { useAuth } from '../../src/context/AuthContext';
import { Card } from '../../src/components/Card';
import { ListItem } from '../../src/components/ListItem';
import { Avatar } from '../../src/components/Avatar';
import { Button } from '../../src/components/Button';

export default function SettingsScreen() {
  const { theme, isDark, toggleTheme, isSystemTheme, setSystemTheme } = useTheme();
  const { user, signOut } = useAuth();

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.colors.surface,
    },
    header: {
      backgroundColor: theme.colors.background,
      paddingTop: 60,
      paddingHorizontal: theme.spacing.md,
      paddingBottom: theme.spacing.md,
    },
    title: {
      fontSize: 28,
      fontWeight: '700',
      color: theme.colors.text,
    },
    content: {
      flex: 1,
      padding: theme.spacing.md,
    },
    section: {
      marginBottom: theme.spacing.lg,
    },
    profileCard: {
      alignItems: 'center',
      paddingVertical: theme.spacing.lg,
    },
    profileName: {
      fontSize: 20,
      fontWeight: '600',
      color: theme.colors.text,
      marginTop: theme.spacing.md,
    },
    profileEmail: {
      fontSize: 14,
      color: theme.colors.textSecondary,
      marginTop: theme.spacing.xs,
    },
    signOutContainer: {
      marginTop: theme.spacing.xl,
    },
  });

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Settings</Text>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Profile Section */}
        <View style={styles.section}>
          <Card style={styles.profileCard}>
            <Avatar 
              name={user?.name || 'User'} 
              imageUri={user?.avatar}
              size="large" 
            />
            <Text style={styles.profileName}>{user?.name}</Text>
            <Text style={styles.profileEmail}>{user?.email}</Text>
          </Card>
        </View>

        {/* Account Settings */}
        <View style={styles.section}>
          <Card>
            <ListItem
              title="Profile"
              subtitle="Update your personal information"
              leftElement={<User size={24} color={theme.colors.textSecondary} />}
              onPress={() => {/* Navigate to profile */}}
              testID="profile-settings"
            />
            <ListItem
              title="Friends"
              subtitle="Manage your friends and connections"
              leftElement={<Users size={24} color={theme.colors.textSecondary} />}
              onPress={() => router.push('/social/friends')}
              testID="friends-settings"
            />
            <ListItem
              title="Notifications"
              subtitle="Manage your notification preferences"
              leftElement={<Bell size={24} color={theme.colors.textSecondary} />}
              onPress={() => {/* Navigate to notifications */}}
              testID="notification-settings"
            />
          </Card>
        </View>

        {/* Data & Analytics */}
        <View style={styles.section}>
          <Card>
            <ListItem
              title="Analytics"
              subtitle="View your spending insights and trends"
              leftElement={<BarChart3 size={24} color={theme.colors.textSecondary} />}
              onPress={() => router.push('/(tabs)/analytics')}
              testID="analytics-settings"
            />
            <ListItem
              title="Privacy & Security"
              subtitle="Manage your privacy and security settings"
              leftElement={<Shield size={24} color={theme.colors.textSecondary} />}
              onPress={() => {/* Navigate to privacy */}}
              testID="privacy-settings"
            />
          </Card>
        </View>

        {/* Appearance */}
        <View style={styles.section}>
          <Card>
            <ListItem
              title="Dark Mode"
              subtitle={isSystemTheme ? "Follows system setting" : (isDark ? "Enabled" : "Disabled")}
              leftElement={
                isDark ? 
                <Moon size={24} color={theme.colors.textSecondary} /> :
                <Sun size={24} color={theme.colors.textSecondary} />
              }
              rightElement={
                <Switch
                  value={isDark}
                  onValueChange={toggleTheme}
                  trackColor={{ 
                    false: theme.colors.border, 
                    true: theme.colors.primary 
                  }}
                  thumbColor={theme.colors.background}
                />
              }
              showChevron={false}
              testID="dark-mode-toggle"
            />
            <ListItem
              title="Use System Theme"
              subtitle="Automatically switch based on system preference"
              rightElement={
                <Switch
                  value={isSystemTheme}
                  onValueChange={setSystemTheme}
                  trackColor={{ 
                    false: theme.colors.border, 
                    true: theme.colors.primary 
                  }}
                  thumbColor={theme.colors.background}
                />
              }
              showChevron={false}
              testID="system-theme-toggle"
            />
          </Card>
        </View>

        {/* Support */}
        <View style={styles.section}>
          <Card>
            <ListItem
              title="Help & Support"
              subtitle="Get help and contact support"
              leftElement={<HelpCircle size={24} color={theme.colors.textSecondary} />}
              onPress={() => {/* Navigate to help */}}
              testID="help-settings"
            />
          </Card>
        </View>

        {/* Sign Out */}
        <View style={styles.signOutContainer}>
          <Button
            label="Sign Out"
            onPress={signOut}
            variant="ghost"
            testID="sign-out-button"
          />
        </View>
      </ScrollView>
    </View>
  );
}