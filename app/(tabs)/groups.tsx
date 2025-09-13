import React from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity } from 'react-native';
import { Plus } from 'lucide-react-native';
import { router } from 'expo-router';
import { useTheme } from '../../src/context/ThemeContext';
import { useBills } from '../../src/context/BillContext';
import { Card } from '../../src/components/Card';
import { ListItem } from '../../src/components/ListItem';
import { Avatar } from '../../src/components/Avatar';

export default function GroupsScreen() {
  const { theme } = useTheme();
  const { groups } = useBills();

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
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
    },
    title: {
      fontSize: 28,
      fontWeight: '700',
      color: theme.colors.text,
    },
    addButton: {
      backgroundColor: theme.colors.primary,
      width: 40,
      height: 40,
      borderRadius: 20,
      alignItems: 'center',
      justifyContent: 'center',
    },
    content: {
      flex: 1,
      padding: theme.spacing.md,
    },
    emptyState: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      paddingHorizontal: theme.spacing.xl,
    },
    emptyText: {
      fontSize: 18,
      color: theme.colors.textSecondary,
      textAlign: 'center',
      marginBottom: theme.spacing.lg,
    },
    emptySubtext: {
      fontSize: 14,
      color: theme.colors.textTertiary,
      textAlign: 'center',
      lineHeight: 20,
    },
  });

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Groups</Text>
        <TouchableOpacity 
          style={styles.addButton}
          onPress={() => router.push('/groups/create')}
          testID="create-group-button"
        >
          <Plus size={24} color={theme.colors.textInverse} />
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {groups.length > 0 ? (
          <Card>
            {groups.map((group, index) => (
              <ListItem
                key={group.id}
                title={group.name}
                subtitle={`${group.members.length} members • Created ${group.createdAt.toLocaleDateString()}`}
                leftElement={
                  <Avatar 
                    name={group.name} 
                    size="medium"
                  />
                }
                onPress={() => router.push(`/groups/${group.id}`)}
                testID={`group-item-${group.id}`}
              />
            ))}
          </Card>
        ) : (
          <View style={styles.emptyState}>
            <Text style={styles.emptyText}>No groups yet</Text>
            <Text style={styles.emptySubtext}>
              Create a group to start splitting bills with your friends, family, or roommates.
            </Text>
          </View>
        )}
      </ScrollView>
    </View>
  );
}