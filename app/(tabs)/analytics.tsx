import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { TrendingUp, DollarSign, Users, CircleAlert as AlertCircle } from 'lucide-react-native';
import { useTheme } from '../../src/context/ThemeContext';
import { useBillStore } from '../../src/stores/billStore';
import { useAuthStore } from '../../src/stores/authStore';
import { Card } from '../../src/components/Card';
import { GradientCard } from '../../src/components/GradientCard';
import { ExpenseChart } from '../../src/components/ExpenseChart';
import { ListItem } from '../../src/components/ListItem';
import { formatCurrency } from '../../src/utils/currency';
import { analyticsService, ExpenseAnalytics, SpendingInsight } from '../../src/features/analytics/analyticsService';

export default function AnalyticsScreen() {
  const { theme } = useTheme();
  const { bills } = useBillStore();
  const { user } = useAuthStore();
  const [analytics, setAnalytics] = useState<ExpenseAnalytics | null>(null);
  const [insights, setInsights] = useState<SpendingInsight[]>([]);
  const [selectedPeriod, setSelectedPeriod] = useState<'week' | 'month' | 'year'>('month');

  useEffect(() => {
    if (user) {
      const analyticsData = analyticsService.generateAnalytics(bills, user.id);
      const insightsData = analyticsService.generateInsights(analyticsData);
      setAnalytics(analyticsData);
      setInsights(insightsData);
    }
  }, [bills, user]);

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
    summaryGrid: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      gap: theme.spacing.md,
      marginBottom: theme.spacing.lg,
    },
    summaryCard: {
      flex: 1,
      minWidth: '45%',
      alignItems: 'center',
      paddingVertical: theme.spacing.lg,
    },
    summaryAmount: {
      fontSize: 24,
      fontWeight: '700',
      color: theme.colors.textInverse,
      marginTop: theme.spacing.sm,
    },
    summaryLabel: {
      fontSize: 12,
      color: theme.colors.textInverse,
      opacity: 0.8,
      marginTop: theme.spacing.xs,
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
    insightCard: {
      marginBottom: theme.spacing.sm,
    },
    insightHeader: {
      flexDirection: 'row',
      alignItems: 'center',
      marginBottom: theme.spacing.sm,
    },
    insightIcon: {
      marginRight: theme.spacing.sm,
    },
    insightTitle: {
      fontSize: 16,
      fontWeight: '600',
      color: theme.colors.text,
      flex: 1,
    },
    insightDescription: {
      fontSize: 14,
      color: theme.colors.textSecondary,
      lineHeight: 20,
    },
    periodSelector: {
      flexDirection: 'row',
      backgroundColor: theme.colors.surface,
      borderRadius: theme.borderRadius.md,
      padding: theme.spacing.xs,
      marginBottom: theme.spacing.md,
    },
    periodButton: {
      flex: 1,
      paddingVertical: theme.spacing.sm,
      alignItems: 'center',
      borderRadius: theme.borderRadius.sm,
    },
    periodButtonActive: {
      backgroundColor: theme.colors.primary,
    },
    periodButtonText: {
      fontSize: 14,
      fontWeight: '500',
      color: theme.colors.textSecondary,
    },
    periodButtonTextActive: {
      color: theme.colors.textInverse,
    },
  });

  if (!analytics) {
    return (
      <View style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.title}>Analytics</Text>
        </View>
        <View style={[styles.content, { justifyContent: 'center', alignItems: 'center' }]}>
          <Text style={{ color: theme.colors.textSecondary }}>Loading analytics...</Text>
        </View>
      </View>
    );
  }

  const trendData = {
    labels: analytics.monthlyTrend.map(item => item.month),
    datasets: [{
      data: analytics.monthlyTrend.map(item => item.amount),
      color: (opacity = 1) => `rgba(107, 91, 255, ${opacity})`,
      strokeWidth: 3,
    }],
  };

  const categoryData = analytics.categoryBreakdown.map((category, index) => ({
    name: category.category,
    amount: category.amount,
    color: [
      theme.colors.chart.primary,
      theme.colors.chart.secondary,
      theme.colors.chart.tertiary,
      theme.colors.chart.quaternary,
    ][index % 4],
    legendFontColor: theme.colors.text,
    legendFontSize: 12,
  }));

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Analytics</Text>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Summary Cards */}
        <View style={styles.summaryGrid}>
          <GradientCard style={styles.summaryCard}>
            <DollarSign size={24} color={theme.colors.textInverse} />
            <Text style={styles.summaryAmount}>
              {formatCurrency(analytics.totalSpent)}
            </Text>
            <Text style={styles.summaryLabel}>Total Spent</Text>
          </GradientCard>

          <GradientCard style={styles.summaryCard}>
            <TrendingUp size={24} color={theme.colors.textInverse} />
            <Text style={styles.summaryAmount}>
              {formatCurrency(analytics.totalLent - analytics.totalOwed)}
            </Text>
            <Text style={styles.summaryLabel}>Net Balance</Text>
          </GradientCard>
        </View>

        {/* Insights */}
        {insights.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Insights</Text>
            {insights.map((insight, index) => (
              <Card key={index} style={styles.insightCard}>
                <View style={styles.insightHeader}>
                  <View style={styles.insightIcon}>
                    <AlertCircle 
                      size={20} 
                      color={
                        insight.type === 'warning' ? theme.colors.warning :
                        insight.type === 'success' ? theme.colors.success :
                        theme.colors.info
                      } 
                    />
                  </View>
                  <Text style={styles.insightTitle}>{insight.title}</Text>
                </View>
                <Text style={styles.insightDescription}>{insight.description}</Text>
              </Card>
            ))}
          </View>
        )}

        {/* Spending Trend */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Spending Trend</Text>
          <ExpenseChart
            type="line"
            data={trendData}
            title="Monthly Spending"
            testID="spending-trend-chart"
          />
        </View>

        {/* Category Breakdown */}
        {categoryData.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Category Breakdown</Text>
            <ExpenseChart
              type="pie"
              data={categoryData}
              title="Spending by Category"
              testID="category-breakdown-chart"
            />
          </View>
        )}

        {/* Frequent Groups */}
        {analytics.frequentGroups.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Most Active Groups</Text>
            <Card>
              {analytics.frequentGroups.map((group, index) => (
                <ListItem
                  key={group.groupId}
                  title={group.groupName}
                  subtitle={`${group.billCount} bills`}
                  leftElement={<Users size={24} color={theme.colors.primary} />}
                  testID={`frequent-group-${index}`}
                />
              ))}
            </Card>
          </View>
        )}
      </ScrollView>
    </View>
  );
}