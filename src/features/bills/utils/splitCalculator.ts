import { BillItem, SplitCalculation, SplitMethod } from '../../../types';

export function calculateSplit(
  items: BillItem[],
  memberIds: string[],
  method: SplitMethod = 'equal'
): SplitCalculation[] {
  const calculations: SplitCalculation[] = memberIds.map(userId => ({
    userId,
    amount: 0,
    items: [],
  }));

  items.forEach(item => {
    const assignedMembers = item.assignedTo;
    if (assignedMembers.length === 0) return;

    switch (method) {
      case 'equal':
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
        break;

      case 'exact':
        // For exact splits, items should already have the exact amounts assigned
        assignedMembers.forEach(memberId => {
          const calc = calculations.find(c => c.userId === memberId);
          if (calc) {
            calc.amount += item.price;
            calc.items.push(item);
          }
        });
        break;

      case 'percentage':
        // For percentage-based splits, this would need additional data
        // For now, fall back to equal split
        const perPersonPercentage = (item.price * item.quantity) / assignedMembers.length;
        assignedMembers.forEach(memberId => {
          const calc = calculations.find(c => c.userId === memberId);
          if (calc) {
            calc.amount += perPersonPercentage;
            calc.items.push({
              ...item,
              price: perPersonPercentage,
              quantity: 1,
            });
          }
        });
        break;
    }
  });

  return calculations;
}

export function calculateSettlements(
  splits: SplitCalculation[],
  paidBy: string
): Array<{ from: string; to: string; amount: number }> {
  const settlements: Array<{ from: string; to: string; amount: number }> = [];
  
  splits.forEach(split => {
    if (split.userId !== paidBy && split.amount > 0) {
      settlements.push({
        from: split.userId,
        to: paidBy,
        amount: split.amount,
      });
    }
  });

  return settlements;
}