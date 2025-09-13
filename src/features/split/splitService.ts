import { BillItem, SplitCalculation, SplitMethod, User } from '../../types';

export interface SplitOptions {
  method: SplitMethod;
  customAmounts?: Record<string, number>;
  percentages?: Record<string, number>;
  excludeMembers?: string[];
}

export interface SplitResult {
  calculations: SplitCalculation[];
  settlements: Array<{
    from: string;
    to: string;
    amount: number;
  }>;
  summary: {
    totalAmount: number;
    splitEvenly: boolean;
    paidBy: string;
  };
}

/**
 * Enhanced split calculation service with multiple split methods
 */
export class SplitService {
  private static instance: SplitService;
  
  static getInstance(): SplitService {
    if (!SplitService.instance) {
      SplitService.instance = new SplitService();
    }
    return SplitService.instance;
  }

  /**
   * Calculate splits based on method and options
   */
  calculateSplit(
    items: BillItem[],
    members: User[],
    paidBy: string,
    options: SplitOptions
  ): SplitResult {
    const calculations = this.calculateMemberSplits(items, members, options);
    const settlements = this.calculateSettlements(calculations, paidBy);
    
    const totalAmount = items.reduce(
      (sum, item) => sum + (item.price * item.quantity), 
      0
    );

    return {
      calculations,
      settlements,
      summary: {
        totalAmount,
        splitEvenly: options.method === 'equal',
        paidBy,
      },
    };
  }

  /**
   * Auto-suggest item assignments based on price patterns
   */
  autoAssignItems(items: BillItem[], members: User[]): BillItem[] {
    return items.map(item => {
      // Simple heuristic: assign expensive items to fewer people
      const assignmentCount = item.price > 200 
        ? Math.min(2, members.length)
        : Math.min(Math.ceil(members.length / 2), members.length);
      
      const assignedMembers = members
        .sort(() => Math.random() - 0.5)
        .slice(0, assignmentCount)
        .map(member => member.id);

      return {
        ...item,
        assignedTo: assignedMembers,
      };
    });
  }

  /**
   * Validate split configuration
   */
  validateSplit(
    items: BillItem[],
    members: User[],
    options: SplitOptions
  ): { isValid: boolean; errors: string[] } {
    const errors: string[] = [];

    // Check if all items are assigned
    const unassignedItems = items.filter(item => item.assignedTo.length === 0);
    if (unassignedItems.length > 0) {
      errors.push(`${unassignedItems.length} items are not assigned to anyone`);
    }

    // Validate custom amounts
    if (options.method === 'exact' && options.customAmounts) {
      const totalCustom = Object.values(options.customAmounts).reduce((a, b) => a + b, 0);
      const totalBill = items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
      
      if (Math.abs(totalCustom - totalBill) > 0.01) {
        errors.push('Custom amounts do not match bill total');
      }
    }

    // Validate percentages
    if (options.method === 'percentage' && options.percentages) {
      const totalPercentage = Object.values(options.percentages).reduce((a, b) => a + b, 0);
      
      if (Math.abs(totalPercentage - 100) > 0.01) {
        errors.push('Percentages do not add up to 100%');
      }
    }

    return {
      isValid: errors.length === 0,
      errors,
    };
  }

  private calculateMemberSplits(
    items: BillItem[],
    members: User[],
    options: SplitOptions
  ): SplitCalculation[] {
    const calculations: SplitCalculation[] = members
      .filter(member => !options.excludeMembers?.includes(member.id))
      .map(member => ({
        userId: member.id,
        amount: 0,
        items: [],
      }));

    items.forEach(item => {
      const assignedMembers = item.assignedTo.filter(
        id => !options.excludeMembers?.includes(id)
      );
      
      if (assignedMembers.length === 0) return;

      switch (options.method) {
        case 'equal':
          this.splitEqually(item, assignedMembers, calculations);
          break;
        case 'exact':
          this.splitByCustomAmounts(item, assignedMembers, calculations, options.customAmounts);
          break;
        case 'percentage':
          this.splitByPercentage(item, assignedMembers, calculations, options.percentages);
          break;
      }
    });

    return calculations;
  }

  private splitEqually(
    item: BillItem,
    assignedMembers: string[],
    calculations: SplitCalculation[]
  ): void {
    const perPersonAmount = (item.price * item.quantity) / assignedMembers.length;
    
    assignedMembers.forEach(memberId => {
      const calc = calculations.find(c => c.userId === memberId);
      if (calc) {
        calc.amount += perPersonAmount;
        calc.items.push({
          ...item,
          price: perPersonAmount,
          quantity: 1,
        });
      }
    });
  }

  private splitByCustomAmounts(
    item: BillItem,
    assignedMembers: string[],
    calculations: SplitCalculation[],
    customAmounts?: Record<string, number>
  ): void {
    if (!customAmounts) return;

    assignedMembers.forEach(memberId => {
      const amount = customAmounts[memberId] || 0;
      const calc = calculations.find(c => c.userId === memberId);
      if (calc) {
        calc.amount += amount;
        calc.items.push({
          ...item,
          price: amount,
          quantity: 1,
        });
      }
    });
  }

  private splitByPercentage(
    item: BillItem,
    assignedMembers: string[],
    calculations: SplitCalculation[],
    percentages?: Record<string, number>
  ): void {
    if (!percentages) return;

    const totalAmount = item.price * item.quantity;

    assignedMembers.forEach(memberId => {
      const percentage = percentages[memberId] || 0;
      const amount = (totalAmount * percentage) / 100;
      const calc = calculations.find(c => c.userId === memberId);
      if (calc) {
        calc.amount += amount;
        calc.items.push({
          ...item,
          price: amount,
          quantity: 1,
        });
      }
    });
  }

  private calculateSettlements(
    calculations: SplitCalculation[],
    paidBy: string
  ): Array<{ from: string; to: string; amount: number }> {
    return calculations
      .filter(calc => calc.userId !== paidBy && calc.amount > 0)
      .map(calc => ({
        from: calc.userId,
        to: paidBy,
        amount: calc.amount,
      }));
  }
}

export const splitService = SplitService.getInstance();