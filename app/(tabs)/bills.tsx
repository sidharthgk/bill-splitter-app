import React from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { useTheme } from '../../src/context/ThemeContext';
import { useBills } from '../../src/context/BillContext';
import { Card } from '../../src/components/Card';
import { ListItem } from '../../src/components/ListItem';
import { formatCurrency } from '../../src/utils/currency';
import { router } from 'expo-router';

export default function BillsScreen() {
  const { theme } = useTheme();
  const { bills } = useBills();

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
    sectionTitle: {
      fontSize: 18,
      fontWeight: '600',
      color: theme.colors.text,
      marginBottom: theme.spacing.md,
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
  });

  const pendingBills = bills.filter(bill => bill.status === 'pending');
  const settledBills = bills.filter(bill => bill.status !== 'pending');

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Bills</Text>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {bills.length === 0 ? (
          <View style={styles.emptyState}>
            <Text style={styles.emptyText}>No bills yet</Text>
          </View>
        ) : (
          <>
            {pendingBills.length > 0 && (
              <View style={styles.section}>
                <Text style={styles.sectionTitle}>Pending</Text>
                <Card>
                  {pendingBills.map((bill) => (
                    <ListItem
                      key={bill.id}
                      title={bill.name}
                      subtitle={`${formatCurrency(bill.total)} • ${bill.date.toLocaleDateString()}`}
                      rightElement={
                        <View style={{ alignItems: 'flex-end' }}>
                          <Text style={{ 
                            fontSize: 14, 
                            fontWeight: '500',
                            color: theme.colors.warning
                          }}>
                            {bill.status === 'partially_settled' ? 'Partial' : 'Pending'}
                          </Text>
                        </View>
                      }
                      onPress={() => router.push(`/bills/${bill.id}`)}
                      testID={`bill-item-${bill.id}`}
                    />
                  ))}
                </Card>
              </View>
            )}

            {settledBills.length > 0 && (
              <View style={styles.section}>
                <Text style={styles.sectionTitle}>Settled</Text>
                <Card>
                  {settledBills.map((bill) => (
                    <ListItem
                      key={bill.id}
                      title={bill.name}
                      subtitle={`${formatCurrency(bill.total)} • ${bill.date.toLocaleDateString()}`}
                      rightElement={
                        <View style={{ alignItems: 'flex-end' }}>
                          <Text style={{ 
                            fontSize: 14, 
                            fontWeight: '500',
                            color: theme.colors.success
                          }}>
                            Settled
                          </Text>
                        </View>
                      }
                      onPress={() => router.push(`/bills/${bill.id}`)}
                      testID={`bill-item-${bill.id}`}
                    />
                  ))}
                </Card>
              </View>
            )}
          </>
        )}
      </ScrollView>
    </View>
  );
}