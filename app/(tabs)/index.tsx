import React from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity } from 'react-native';
import { Plus, Camera, TrendingUp, Users as UsersIcon } from 'lucide-react-native';
import { router } from 'expo-router';
import { useTheme } from '../../src/context/ThemeContext';
import { useAuthStore } from '../../src/stores/authStore';
import { useBillStore } from '../../src/stores/billStore';
import { Card } from '../../src/components/Card';
import { GradientCard } from '../../src/components/GradientCard';
import { FloatingActionButton } from '../../src/components/FloatingActionButton';
import { Button } from '../../src/components/Button';
import { ListItem } from '../../src/components/ListItem';
import { Avatar } from '../../src/components/Avatar';
import { Grid } from '../../src/components/Layout/Grid';
import { Stack } from '../../src/components/Layout/Stack';
import { SwipeableBillItem } from '../../src/components/SwipeableListItem';
import { useToast } from '../../src/hooks/useToast';
import { Toast } from '../../src/components/Toast';
import { formatCurrency } from '../../src/utils/currency';

export default function HomeScreen() {
  const { theme } = useTheme();
  const { user } = useAuthStore();
  const { groups, bills, updateBill } = useBillStore();
  const { toast, showSuccess, hideToast } = useToast();

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.colors.surface,
    },
    header: {
      backgroundColor: theme.colors.background,
      paddingTop: 60,
      paddingHorizontal: theme.spacing.md,
      paddingBottom: theme.spacing.xl,
    },
    greeting: {
      fontSize: 24,
      fontWeight: '600',
      color: theme.colors.text,
      marginBottom: theme.spacing.xs,
    },
    subtitle: {
      fontSize: 16,
      color: theme.colors.textSecondary,
    },
    content: {
      flex: 1,
      paddingHorizontal: theme.spacing.md,
      paddingBottom: 100, // Space for FAB
    },
    statCard: {
      alignItems: 'center',
      paddingVertical: theme.spacing.lg,
    },
    statAmount: {
      fontSize: 20,
      fontWeight: '700',
      color: theme.colors.textInverse,
      marginTop: theme.spacing.sm,
    },
    statLabel: {
      fontSize: 12,
      color: theme.colors.textInverse,
      opacity: 0.8,
      marginTop: theme.spacing.xs,
    },
    section: {
      marginBottom: theme.spacing.lg,
    },
    sectionHeader: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: theme.spacing.md,
    },
    sectionTitle: {
      fontSize: 18,
      fontWeight: '600',
      color: theme.colors.text,
    },
    seeAllButton: {
      paddingVertical: theme.spacing.xs,
      paddingHorizontal: theme.spacing.sm,
    },
    seeAllText: {
      fontSize: 14,
      color: theme.colors.primary,
      fontWeight: '500',
    },
    emptyState: {
      padding: theme.spacing.xl,
      alignItems: 'center',
    },
    emptyText: {
      fontSize: 16,
      color: theme.colors.textSecondary,
      textAlign: 'center',
    },
  });

  const recentBills = bills.slice(0, 3);
  const recentGroups = groups.slice(0, 3);
  
  // Calculate quick stats
  const totalSpent = bills.reduce((sum, bill) => sum + bill.total, 0);
  const activeGroups = groups.length;

  const handleMarkPaid = async (billId: string) => {
    try {
      await updateBill(billId, { status: 'settled' });
      showSuccess('Bill marked as paid!');
    } catch (error) {
      console.error('Failed to mark bill as paid:', error);
    }
  };

  return (
    <View style={styles.container}>
      <Toast {...toast} onHide={hideToast} />
      
      <View style={styles.header}>
        <Text style={styles.greeting}>
          Hello, {user?.name?.split(' ')[0] || 'there'}! 👋
        </Text>
        <Text style={styles.subtitle}>
          Ready to split some bills?
        </Text>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Quick Stats */}
        <Stack spacing="lg">
          <Grid columns={2} spacing="md">
            <GradientCard style={styles.statCard}>
              <TrendingUp size={24} color={theme.colors.textInverse} />
              <Text style={styles.statAmount}>
                {formatCurrency(totalSpent)}
              </Text>
              <Text style={styles.statLabel}>Total Spent</Text>
            </GradientCard>
            
            <GradientCard style={styles.statCard}>
              <UsersIcon size={24} color={theme.colors.textInverse} />
              <Text style={styles.statAmount}>{activeGroups}</Text>
              <Text style={styles.statLabel}>Active Groups</Text>
            </GradientCard>
          </Grid>

        {/* Recent Bills */}
        <View>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Recent Bills</Text>
            <TouchableOpacity 
              style={styles.seeAllButton}
              onPress={() => router.push('/bills')}
            >
              <Text style={styles.seeAllText}>See All</Text>
            </TouchableOpacity>
          </View>
          
          <Card>
            {recentBills.length > 0 ? (
              recentBills.map((bill, index) => (
                <SwipeableBillItem
                  key={bill.id}
                  onMarkPaid={bill.status !== 'settled' ? () => handleMarkPaid(bill.id) : undefined}
                  testID={`bill-item-${bill.id}`}
                >
                  <ListItem
                    title={bill.name}
                    subtitle={`${formatCurrency(bill.total)} • ${bill.date.toLocaleDateString()}`}
                    rightElement={
                      <View style={{ alignItems: 'flex-end' }}>
                        <Text style={{ 
                          fontSize: 14, 
                          fontWeight: '500',
                          color: bill.status === 'settled' ? theme.colors.success : 
                                 bill.status === 'partially_settled' ? theme.colors.warning : 
                                 theme.colors.textSecondary
                        }}>
                          {bill.status === 'settled' ? 'Settled' :
                           bill.status === 'partially_settled' ? 'Partial' :
                           'Pending'}
                        </Text>
                      </View>
                    }
                    onPress={() => router.push(`/bills/${bill.id}`)}
                  />
                </SwipeableBillItem>
              ))
            ) : (
              <View style={styles.emptyState}>
                <Text style={styles.emptyText}>
                  No bills yet. Start by splitting your first bill!
                </Text>
              </View>
            )}
          </Card>
        </View>

        {/* Active Groups */}
        <View>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Your Groups</Text>
            <TouchableOpacity 
              style={styles.seeAllButton}
              onPress={() => router.push('/groups')}
            >
              <Text style={styles.seeAllText}>See All</Text>
            </TouchableOpacity>
          </View>
          
          <Card>
            {recentGroups.length > 0 ? (
              recentGroups.map((group) => (
                <ListItem
                  key={group.id}
                  title={group.name}
                  subtitle={`${group.members.length} members`}
                  leftElement={
                    <Avatar 
                      name={group.name} 
                      size="medium"
                    />
                  }
                  onPress={() => router.push(`/groups/${group.id}`)}
                  testID={`group-item-${group.id}`}
                />
              ))
            ) : (
              <View style={styles.emptyState}>
                <Text style={styles.emptyText}>
                  Create your first group to start splitting bills with friends!
                </Text>
              </View>
            )}
          </Card>
        </View>
        </Stack>
      </ScrollView>
      
      <FloatingActionButton
        onPress={() => router.push('/upload')}
        testID="fab-upload-bill"
      />
    </View>
  );
}