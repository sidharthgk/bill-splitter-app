import { useState } from 'react';
import { BillItem, SplitCalculation, SplitMethod } from '../types';
import { calculateSplit, calculateSettlements } from '../features/bills/utils/splitCalculator';

export function useBillSplit(items: BillItem[], memberIds: string[]) {
  const [splitMethod, setSplitMethod] = useState<SplitMethod>('equal');
  const [paidBy, setPaidBy] = useState<string>(memberIds[0] || '');

  const splits = calculateSplit(items, memberIds, splitMethod);
  const settlements = calculateSettlements(splits, paidBy);

  return {
    splits,
    settlements,
    splitMethod,
    setSplitMethod,
    paidBy,
    setPaidBy,
  };
}