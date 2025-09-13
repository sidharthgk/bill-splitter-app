import React, { useState } from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import { Check, Copy, Share, ArrowLeft } from 'lucide-react-native';
import { router } from 'expo-router';
import { useTheme } from '../../src/context/ThemeContext';
import { useBillStore } from '../../src/stores/billStore';
import { Card } from '../../src/components/Card';
import { Button } from '../../src/components/Button';
import { Avatar } from '../../src/components/Avatar';
import { formatCurrency } from '../../src/utils/currency';
import { paymentService } from '../../src/features/payment/paymentService';
import { mockUsers } from '../../src/mocks/data';

export default function SplitResultScreen() {
  const { theme } = useTheme();
  const { bills, settlePayment } = useBillStore();
  const [settlingPayments, setSettlingPayments] = useState<Set<string>>(new Set());

  // Get the most recent bill for demo purposes
  const currentBill = bills[bills.length - 1];
  
  // Mock split calculations
  const splitResults = [
    { userId: '2', amount: 125.17, items: ['Paneer Butter Masala (shared)', 'Garlic Naan (1/2)'] },
    { userId: '3', amount: 180.33, items: ['Chicken Biryani', 'Cold Drinks (2/3)'] },
  ];

  const paidBy = mockUsers[0]; // John paid the bill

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
      alignItems: 'center',
      gap: theme.spacing.md,
    },
    backButton: {
      padding: theme.spacing.sm,
    },
    title: {
      fontSize: 24,
      fontWeight: '600',
      color: theme.colors.text,
    },
    content: {
      flex: 1,
      padding: theme.spacing.md,
    },
    summaryCard: {
      alignItems: 'center',
      paddingVertical: theme.spacing.lg,
      marginBottom: theme.spacing.lg,
    },
    totalAmount: {
      fontSize: 32,
      fontWeight: '700',
      color: theme.colors.primary,
      marginBottom: theme.spacing.sm,
    },
    billName: {
      fontSize: 18,
      fontWeight: '600',
      color: theme.colors.text,
      marginBottom: theme.spacing.xs,
    },
    paidByText: {
      fontSize: 14,
      color: theme.colors.textSecondary,
    },
    sectionTitle: {
      fontSize: 18,
      fontWeight: '600',
      color: theme.colors.text,
      marginBottom: theme.spacing.md,
    },
    settlementCard: {
      marginBottom: theme.spacing.md,
    },
    settlementHeader: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginBottom: theme.spacing.md,
    },
    settlementInfo: {
      flexDirection: 'row',
      alignItems: 'center',
      flex: 1,
      gap: theme.spacing.md,
    },
    settlementDetails: {
      flex: 1,
    },
    owesText: {
      fontSize: 16,
      fontWeight: '500',
      color: theme.colors.text,
    },
    amountText: {
      fontSize: 20,
      fontWeight: '700',
      color: theme.colors.primary,
    },
    itemsList: {
      marginTop: theme.spacing.sm,
    },
    itemText: {
      fontSize: 12,
      color: theme.colors.textSecondary,
      marginBottom: 2,
    },
    actionButtons: {
      flexDirection: 'row',
      gap: theme.spacing.sm,
      marginTop: theme.spacing.md,
    },
    actionButton: {
      flex: 1,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      paddingVertical: theme.spacing.sm,
      paddingHorizontal: theme.spacing.md,
      borderRadius: theme.borderRadius.sm,
      gap: theme.spacing.xs,
    },
    payButton: {
      backgroundColor: theme.colors.primary,
    },
    shareButton: {
      backgroundColor: theme.colors.surface,
      borderWidth: 1,
      borderColor: theme.colors.border,
    },
    actionButtonText: {
      fontSize: 14,
      fontWeight: '500',
    },
    payButtonText: {
      color: theme.colors.textInverse,
    },
    shareButtonText: {
      color: theme.colors.text,
    },
    settledBadge: {
      backgroundColor: theme.colors.success,
      paddingHorizontal: theme.spacing.sm,
      paddingVertical: theme.spacing.xs,
      borderRadius: theme.borderRadius.full,
    },
    settledText: {
      fontSize: 12,
      fontWeight: '500',
      color: theme.colors.textInverse,
    },
  });

  const handlePayment = async (userId: string, amount: number) => {
    const user = mockUsers.find(u => u.id === userId);
    if (!user?.paymentHandle) return;

    try {
      const paymentLink = paymentService.generateUPILink({
        payeeVPA: paidBy.paymentHandle!,
        amount,
        description: `Payment for ${currentBill?.name || 'bill'}`,
        payeeName: paidBy.name,
      });

      const success = await paymentService.openPaymentApp(paymentLink);
      
      if (success) {
        // Mark as settling
        setSettlingPayments(prev => new Set(prev).add(userId));
        
        // Simulate payment confirmation after 3 seconds
        setTimeout(() => {
          setSettlingPayments(prev => {
            const newSet = new Set(prev);
            newSet.delete(userId);
            return newSet;
          });
          
          Alert.alert(
            'Payment Sent',
            `Payment of ${formatCurrency(amount)} has been sent to ${paidBy.name}`,
            [{ text: 'OK' }]
          );
        }, 3000);
      }
    } catch (error) {
      Alert.alert('Error', 'Failed to open payment app');
    }
  };

  const handleShare = async (userId: string, amount: number) => {
    const user = mockUsers.find(u => u.id === userId);
    if (!user?.paymentHandle) return;

    const paymentLink = paymentService.generateUPILink({
      payeeVPA: paidBy.paymentHandle!,
      amount,
      description: `Payment for ${currentBill?.name || 'bill'}`,
      payeeName: paidBy.name,
    });

    await paymentService.sharePaymentLink(paymentLink);
  };

  const isSettling = (userId: string) => settlingPayments.has(userId);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity 
          style={styles.backButton}
          onPress={() => router.back()}
        >
          <ArrowLeft size={24} color={theme.colors.text} />
        </TouchableOpacity>
        <Text style={styles.title}>Split Results</Text>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Summary */}
        <Card style={styles.summaryCard}>
          <Text style={styles.totalAmount}>
            {formatCurrency(currentBill?.total || 705)}
          </Text>
          <Text style={styles.billName}>{currentBill?.name || 'Restaurant Bill'}</Text>
          <Text style={styles.paidByText}>Paid by {paidBy.name}</Text>
        </Card>

        {/* Settlements */}
        <Text style={styles.sectionTitle}>Who Owes What</Text>
        
        {splitResults.map((split) => {
          const user = mockUsers.find(u => u.id === split.userId);
          if (!user) return null;

          return (
            <Card key={split.userId} style={styles.settlementCard}>
              <View style={styles.settlementHeader}>
                <View style={styles.settlementInfo}>
                  <Avatar name={user.name} imageUri={user.avatar} size="medium" />
                  <View style={styles.settlementDetails}>
                    <Text style={styles.owesText}>
                      {user.name} owes {paidBy.name}
                    </Text>
                    <Text style={styles.amountText}>
                      {formatCurrency(split.amount)}
                    </Text>
                  </View>
                </View>
                
                {isSettling(split.userId) && (
                  <View style={styles.settledBadge}>
                    <Text style={styles.settledText}>Settling...</Text>
                  </View>
                )}
              </View>

              <View style={styles.itemsList}>
                {split.items.map((item, index) => (
                  <Text key={index} style={styles.itemText}>• {item}</Text>
                ))}
              </View>

              <View style={styles.actionButtons}>
                <TouchableOpacity
                  style={[styles.actionButton, styles.payButton]}
                  onPress={() => handlePayment(split.userId, split.amount)}
                  disabled={isSettling(split.userId)}
                >
                  <Check size={16} color={theme.colors.textInverse} />
                  <Text style={[styles.actionButtonText, styles.payButtonText]}>
                    {isSettling(split.userId) ? 'Settling...' : 'Pay Now'}
                  </Text>
                </TouchableOpacity>
                
                <TouchableOpacity
                  style={[styles.actionButton, styles.shareButton]}
                  onPress={() => handleShare(split.userId, split.amount)}
                >
                  <Share size={16} color={theme.colors.text} />
                  <Text style={[styles.actionButtonText, styles.shareButtonText]}>
                    Share
                  </Text>
                </TouchableOpacity>
              </View>
            </Card>
          );
        })}

        <Button
          label="Done"
          onPress={() => router.push('/(tabs)')}
          style={{ marginTop: theme.spacing.lg }}
          testID="done-button"
        />
      </ScrollView>
    </View>
  );
}