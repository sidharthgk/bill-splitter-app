import { Bill, User } from '../../types';

export interface ExpenseAnalytics {
  totalSpent: number;
  totalOwed: number;
  totalLent: number;
  monthlyTrend: Array<{ month: string; amount: number }>;
  categoryBreakdown: Array<{ category: string; amount: number; percentage: number }>;
  topSpenders: Array<{ user: User; amount: number }>;
  frequentGroups: Array<{ groupId: string; groupName: string; billCount: number }>;
}

export interface SpendingInsight {
  type: 'warning' | 'info' | 'success';
  title: string;
  description: string;
  actionable: boolean;
}

/**
 * Analytics service for expense insights and trends
 */
export class AnalyticsService {
  private static instance: AnalyticsService;
  
  static getInstance(): AnalyticsService {
    if (!AnalyticsService.instance) {
      AnalyticsService.instance = new AnalyticsService();
    }
    return AnalyticsService.instance;
  }

  /**
   * Generate comprehensive expense analytics
   */
  generateAnalytics(bills: Bill[], currentUserId: string): ExpenseAnalytics {
    const userBills = bills.filter(bill => 
      bill.items.some(item => item.assignedTo.includes(currentUserId))
    );

    const totalSpent = this.calculateTotalSpent(userBills, currentUserId);
    const totalOwed = this.calculateTotalOwed(userBills, currentUserId);
    const totalLent = this.calculateTotalLent(bills, currentUserId);
    
    return {
      totalSpent,
      totalOwed,
      totalLent,
      monthlyTrend: this.generateMonthlyTrend(userBills, currentUserId),
      categoryBreakdown: this.generateCategoryBreakdown(userBills),
      topSpenders: this.getTopSpenders(bills),
      frequentGroups: this.getFrequentGroups(userBills),
    };
  }

  /**
   * Generate spending insights and recommendations
   */
  generateInsights(analytics: ExpenseAnalytics): SpendingInsight[] {
    const insights: SpendingInsight[] = [];

    // High spending warning
    if (analytics.totalSpent > 10000) {
      insights.push({
        type: 'warning',
        title: 'High Monthly Spending',
        description: `You've spent ₹${analytics.totalSpent.toFixed(2)} this month. Consider reviewing your expenses.`,
        actionable: true,
      });
    }

    // Outstanding debt reminder
    if (analytics.totalOwed > 0) {
      insights.push({
        type: 'info',
        title: 'Outstanding Payments',
        description: `You owe ₹${analytics.totalOwed.toFixed(2)} to friends. Settle up to keep relationships healthy.`,
        actionable: true,
      });
    }

    // Positive lending balance
    if (analytics.totalLent > analytics.totalOwed) {
      insights.push({
        type: 'success',
        title: 'Great Financial Health',
        description: `You're lending more than you owe. You're helping friends and managing expenses well.`,
        actionable: false,
      });
    }

    return insights;
  }

  /**
   * Get spending trends for charts
   */
  getSpendingTrends(bills: Bill[], userId: string, period: 'week' | 'month' | 'year' = 'month') {
    const now = new Date();
    const trends = [];

    for (let i = 6; i >= 0; i--) {
      const date = new Date(now);
      
      if (period === 'week') {
        date.setDate(date.getDate() - (i * 7));
      } else if (period === 'month') {
        date.setMonth(date.getMonth() - i);
      } else {
        date.setFullYear(date.getFullYear() - i);
      }

      const periodBills = bills.filter(bill => {
        const billDate = new Date(bill.date);
        if (period === 'week') {
          const weekStart = new Date(date);
          const weekEnd = new Date(date);
          weekEnd.setDate(weekEnd.getDate() + 7);
          return billDate >= weekStart && billDate < weekEnd;
        } else if (period === 'month') {
          return billDate.getMonth() === date.getMonth() && 
                 billDate.getFullYear() === date.getFullYear();
        } else {
          return billDate.getFullYear() === date.getFullYear();
        }
      });

      const amount = this.calculateTotalSpent(periodBills, userId);
      
      trends.push({
        period: this.formatPeriodLabel(date, period),
        amount,
      });
    }

    return trends;
  }

  private calculateTotalSpent(bills: Bill[], userId: string): number {
    return bills.reduce((total, bill) => {
      const userItems = bill.items.filter(item => item.assignedTo.includes(userId));
      const userAmount = userItems.reduce((sum, item) => {
        const splitAmount = (item.price * item.quantity) / item.assignedTo.length;
        return sum + splitAmount;
      }, 0);
      return total + userAmount;
    }, 0);
  }

  private calculateTotalOwed(bills: Bill[], userId: string): number {
    return bills.reduce((total, bill) => {
      if (bill.createdBy === userId) return total;
      
      const userItems = bill.items.filter(item => item.assignedTo.includes(userId));
      const userAmount = userItems.reduce((sum, item) => {
        const splitAmount = (item.price * item.quantity) / item.assignedTo.length;
        return sum + splitAmount;
      }, 0);
      
      return bill.status === 'pending' ? total + userAmount : total;
    }, 0);
  }

  private calculateTotalLent(bills: Bill[], userId: string): number {
    return bills.reduce((total, bill) => {
      if (bill.createdBy !== userId) return total;
      
      const othersAmount = bill.items.reduce((sum, item) => {
        const othersAssigned = item.assignedTo.filter(id => id !== userId);
        const splitAmount = (item.price * item.quantity) / item.assignedTo.length;
        return sum + (splitAmount * othersAssigned.length);
      }, 0);
      
      return bill.status === 'pending' ? total + othersAmount : total;
    }, 0);
  }

  private generateMonthlyTrend(bills: Bill[], userId: string) {
    const months = [];
    const now = new Date();
    
    for (let i = 5; i >= 0; i--) {
      const date = new Date(now.getFullYear(), now.getMonth() - i, 1);
      const monthBills = bills.filter(bill => {
        const billDate = new Date(bill.date);
        return billDate.getMonth() === date.getMonth() && 
               billDate.getFullYear() === date.getFullYear();
      });
      
      months.push({
        month: date.toLocaleDateString('en-US', { month: 'short' }),
        amount: this.calculateTotalSpent(monthBills, userId),
      });
    }
    
    return months;
  }

  private generateCategoryBreakdown(bills: Bill[]) {
    const categories = new Map<string, number>();
    
    bills.forEach(bill => {
      const category = this.categorizeExpense(bill.name);
      const current = categories.get(category) || 0;
      categories.set(category, current + bill.total);
    });

    const total = Array.from(categories.values()).reduce((sum, amount) => sum + amount, 0);
    
    return Array.from(categories.entries()).map(([category, amount]) => ({
      category,
      amount,
      percentage: (amount / total) * 100,
    }));
  }

  private categorizeExpense(billName: string): string {
    const name = billName.toLowerCase();
    
    if (name.includes('restaurant') || name.includes('food') || name.includes('dinner') || name.includes('lunch')) {
      return 'Food & Dining';
    } else if (name.includes('grocery') || name.includes('market')) {
      return 'Groceries';
    } else if (name.includes('transport') || name.includes('uber') || name.includes('taxi')) {
      return 'Transportation';
    } else if (name.includes('movie') || name.includes('entertainment')) {
      return 'Entertainment';
    } else if (name.includes('shopping') || name.includes('clothes')) {
      return 'Shopping';
    } else {
      return 'Other';
    }
  }

  private getTopSpenders(bills: Bill[]): Array<{ user: User; amount: number }> {
    // Mock implementation - in real app would aggregate by user
    return [];
  }

  private getFrequentGroups(bills: Bill[]) {
    const groups = new Map<string, { name: string; count: number }>();
    
    bills.forEach(bill => {
      const current = groups.get(bill.groupId) || { name: `Group ${bill.groupId}`, count: 0 };
      groups.set(bill.groupId, { ...current, count: current.count + 1 });
    });

    return Array.from(groups.entries()).map(([groupId, data]) => ({
      groupId,
      groupName: data.name,
      billCount: data.count,
    }));
  }

  private formatPeriodLabel(date: Date, period: 'week' | 'month' | 'year'): string {
    if (period === 'week') {
      return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    } else if (period === 'month') {
      return date.toLocaleDateString('en-US', { month: 'short' });
    } else {
      return date.getFullYear().toString();
    }
  }
}

export const analyticsService = AnalyticsService.getInstance();