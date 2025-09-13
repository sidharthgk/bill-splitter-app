import React, { createContext, useContext, useState, ReactNode } from 'react';
import { Bill, Group, Settlement } from '../types';
import { mockGroups, mockBills, mockSettlements } from '../mocks/data';

interface BillContextType {
  groups: Group[];
  bills: Bill[];
  settlements: Settlement[];
  createGroup: (name: string, memberEmails: string[]) => Promise<Group>;
  createBill: (bill: Omit<Bill, 'id' | 'status'>) => Promise<Bill>;
  updateBill: (billId: string, updates: Partial<Bill>) => Promise<void>;
  settlePayment: (settlementId: string) => Promise<void>;
  isLoading: boolean;
}

const BillContext = createContext<BillContextType | undefined>(undefined);

interface BillProviderProps {
  children: ReactNode;
}

export function BillProvider({ children }: BillProviderProps) {
  const [groups, setGroups] = useState<Group[]>(mockGroups);
  const [bills, setBills] = useState<Bill[]>(mockBills);
  const [settlements, setSettlements] = useState<Settlement[]>(mockSettlements);
  const [isLoading, setIsLoading] = useState(false);

  const createGroup = async (name: string, memberEmails: string[]): Promise<Group> => {
    setIsLoading(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500));
      
      const newGroup: Group = {
        id: Date.now().toString(),
        name,
        members: memberEmails.map((email, index) => ({
          id: `user-${Date.now()}-${index}`,
          name: email.split('@')[0],
          email,
        })),
        createdBy: '1',
        createdAt: new Date(),
        bills: [],
      };
      
      setGroups(prev => [...prev, newGroup]);
      return newGroup;
    } finally {
      setIsLoading(false);
    }
  };

  const createBill = async (billData: Omit<Bill, 'id' | 'status'>): Promise<Bill> => {
    setIsLoading(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 500));
      
      const newBill: Bill = {
        ...billData,
        id: Date.now().toString(),
        status: 'pending',
      };
      
      setBills(prev => [...prev, newBill]);
      return newBill;
    } finally {
      setIsLoading(false);
    }
  };

  const updateBill = async (billId: string, updates: Partial<Bill>) => {
    setIsLoading(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 300));
      
      setBills(prev => 
        prev.map(bill => 
          bill.id === billId ? { ...bill, ...updates } : bill
        )
      );
    } finally {
      setIsLoading(false);
    }
  };

  const settlePayment = async (settlementId: string) => {
    setIsLoading(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 500));
      
      setSettlements(prev =>
        prev.map(settlement =>
          settlement.id === settlementId
            ? { ...settlement, status: 'paid' as const, paidAt: new Date() }
            : settlement
        )
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <BillContext.Provider value={{
      groups,
      bills,
      settlements,
      createGroup,
      createBill,
      updateBill,
      settlePayment,
      isLoading,
    }}>
      {children}
    </BillContext.Provider>
  );
}

export function useBills() {
  const context = useContext(BillContext);
  if (context === undefined) {
    throw new Error('useBills must be used within a BillProvider');
  }
  return context;
}