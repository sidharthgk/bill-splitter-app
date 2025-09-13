import React, { useState } from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity } from 'react-native';
import { Check, Plus, Minus } from 'lucide-react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { useTheme } from '../src/context/ThemeContext';
import { useBillStore } from '../src/stores/billStore';
import { BillItem } from '../src/types';
import { Card } from '../src/components/Card';
import { Button } from '../src/components/Button';
import { Input } from '../src/components/Input';
import { Avatar } from '../src/components/Avatar';
import { ProgressIndicator } from '../src/components/ProgressIndicator';
import { Stack } from '../src/components/Layout/Stack';
import { Grid } from '../src/components/Layout/Grid';
import { useToast } from '../src/hooks/useToast';
import { Toast } from '../src/components/Toast';
import { formatCurrency } from '../src/utils/currency';
import { mockUsers } from '../src/mocks/data';

export default function AssignScreen() {
  const { theme } = useTheme();
  const { createBill } = useBillStore();
  const { toast, showSuccess, showError, hideToast } = useToast();
  const { imageUri } = useLocalSearchParams();

  // Mock extracted items from OCR
  const [items, setItems] = useState<BillItem[]>([
    {
      id: '1',
      name: 'Paneer Butter Masala',
      price: 280,
      quantity: 1,
      assignedTo: [],
    },
    {
      id: '2',
      name: 'Chicken Biryani',
      price: 320,
      quantity: 1,
      assignedTo: [],
    },
    {
      id: '3',
      name: 'Garlic Naan',
      price: 45,
      quantity: 2,
      assignedTo: [],
    },
    {
      id: '4',
      name: 'Cold Drinks',
      price: 60,
      quantity: 3,
      assignedTo: [],
    },
  ]);

  const [billName, setBillName] = useState('Restaurant Bill');
  const [selectedGroup] = useState(mockUsers); // In real app, user would select group
  const [isCreating, setIsCreating] = useState(false);

  const steps = ['Upload', 'Process', 'Assign', 'Split'];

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
      fontSize: 24,
      fontWeight: '600',
      color: theme.colors.text,
    },
    content: {
      flex: 1,
      padding: theme.spacing.md,
      paddingBottom: theme.spacing.xl,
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
    memberChip: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: theme.colors.surface,
      paddingHorizontal: theme.spacing.sm,
      paddingVertical: theme.spacing.xs,
      borderRadius: theme.borderRadius.full,
      gap: theme.spacing.xs,
    },
    memberName: {
      fontSize: 12,
      color: theme.colors.text,
    },
    membersList: {},
    itemCard: {
      marginBottom: theme.spacing.md,
    },
    itemHeader: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: theme.spacing.sm,
    },
    itemName: {
      fontSize: 16,
      fontWeight: '500',
      color: theme.colors.text,
    },
    itemPrice: {
      fontSize: 16,
      fontWeight: '600',
      color: theme.colors.primary,
    },
    memberButton: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingHorizontal: theme.spacing.sm,
      paddingVertical: theme.spacing.xs,
      borderRadius: theme.borderRadius.sm,
      borderWidth: 1,
      gap: theme.spacing.xs,
    },
    memberButtonSelected: {
      backgroundColor: theme.colors.primary,
      borderColor: theme.colors.primary,
    },
    memberButtonUnselected: {
      backgroundColor: 'transparent',
      borderColor: theme.colors.border,
    },
    memberButtonText: {
      fontSize: 12,
      fontWeight: '500',
    },
    memberButtonTextSelected: {
      color: theme.colors.textInverse,
    },
    memberButtonTextUnselected: {
      color: theme.colors.text,
    },
    totalSection: {
      backgroundColor: theme.colors.background,
      padding: theme.spacing.md,
      borderRadius: theme.borderRadius.md,
      marginBottom: theme.spacing.lg,
    },
    totalText: {
      fontSize: 20,
      fontWeight: '700',
      color: theme.colors.text,
      textAlign: 'center',
    },
  });

  const toggleMemberAssignment = (itemId: string, memberId: string) => {
    setItems(prev => prev.map(item => {
      if (item.id === itemId) {
        const isAssigned = item.assignedTo.includes(memberId);
        return {
          ...item,
          assignedTo: isAssigned
            ? item.assignedTo.filter(id => id !== memberId)
            : [...item.assignedTo, memberId]
        };
      }
      return item;
    }));
  };

  const calculateTotal = () => {
    return items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  };

  const handleCreateBill = async () => {
    setIsCreating(true);
    try {
      await createBill({
        name: billName,
        total: calculateTotal(),
        date: new Date(),
        imageUri: imageUri as string,
        items,
        groupId: '1', // In real app, this would be selected
        createdBy: '1',
      });
      
      router.push('/splits/result');
    } catch (error) {
      console.error('Error creating bill:', error);
      showError('Failed to create bill. Please try again.');
    } finally {
      setIsCreating(false);
    }
  };

  return (
    <View style={styles.container}>
      <Toast {...toast} onHide={hideToast} />
      
      <View style={styles.header}>
        <Text style={styles.title}>Assign Items</Text>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Progress Indicator */}
        <ProgressIndicator steps={steps} currentStep={2} />
        
        {/* Bill Name */}
        <Stack spacing="lg">
          <Input
            label="Bill Name"
            value={billName}
            onChangeText={setBillName}
            placeholder="Enter bill name"
            floatingLabel
            clearable
            testID="bill-name-input"
          />

        {/* Members */}
        <View>
          <Text style={styles.sectionTitle}>Group Members</Text>
          <Grid columns={3} spacing="sm" style={styles.membersList}>
            {selectedGroup.map(member => (
              <View key={member.id} style={styles.memberChip}>
                <Avatar name={member.name} size="small" />
                <Text style={styles.memberName}>{member.name.split(' ')[0]}</Text>
              </View>
            ))}
          </Grid>
        </View>

        {/* Items */}
        <View>
          <Text style={styles.sectionTitle}>Assign Items</Text>
          {items.map(item => (
            <Card key={item.id} style={styles.itemCard}>
              <View style={styles.itemHeader}>
                <Text style={styles.itemName}>
                  {item.name} {item.quantity > 1 && `(×${item.quantity})`}
                </Text>
                <Text style={styles.itemPrice}>
                  {formatCurrency(item.price * item.quantity)}
                </Text>
              </View>
              
              <Grid columns={2} spacing="sm">
                {selectedGroup.map(member => {
                  const isAssigned = item.assignedTo.includes(member.id);
                  return (
                    <TouchableOpacity
                      key={member.id}
                      style={[
                        styles.memberButton,
                        isAssigned ? styles.memberButtonSelected : styles.memberButtonUnselected
                      ]}
                      onPress={() => toggleMemberAssignment(item.id, member.id)}
                      testID={`assign-${item.id}-${member.id}`}
                    >
                      {isAssigned && (
                        <Check size={12} color={theme.colors.textInverse} />
                      )}
                      <Text
                        style={[
                          styles.memberButtonText,
                          isAssigned ? styles.memberButtonTextSelected : styles.memberButtonTextUnselected
                        ]}
                      >
                        {member.name.split(' ')[0]}
                      </Text>
                    </TouchableOpacity>
                  );
                })}
              </Grid>
            </Card>
          ))}
        </View>

        {/* Total */}
        <Card style={styles.totalSection}>
          <Text style={styles.totalText}>
            Total: {formatCurrency(calculateTotal())}
          </Text>
        </Card>

        {/* Create Bill Button */}
        <Button
          label="Create Bill"
          onPress={handleCreateBill}
          loading={isCreating}
          testID="create-bill-button"
        />
        </Stack>
      </ScrollView>
    </View>
  );
}