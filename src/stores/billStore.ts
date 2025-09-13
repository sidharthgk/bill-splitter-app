import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Bill, Group, Settlement } from '../types';
import { mockGroups, mockBills, mockSettlements } from '../mocks/data';

interface BillState {
  groups: Group[];
  bills: Bill[];
  settlements: Settlement[];
  isLoading: boolean;
  
  // Actions
  createGroup: (name: string, memberEmails: string[]) => Promise<Group>;
  updateGroup: (groupId: string, updates: Partial<Group>) => void;
  deleteGroup: (groupId: string) => void;
  
  createBill: (bill: Omit<Bill, 'id' | 'status'>) => Promise<Bill>;
  updateBill: (billId: string, updates: Partial<Bill>) => Promise<void>;
  deleteBill: (billId: string) => void;
  
  createSettlement: (settlement: Omit<Settlement, 'id'>) => Promise<Settlement>;
  settlePayment: (settlementId: string) => Promise<void>;
  
  setLoading: (loading: boolean) => void;
}

export const useBillStore = create<BillState>()(
  persist(
    (set, get) => ({
      groups: mockGroups,
      bills: mockBills,
      settlements: mockSettlements,
      isLoading: false,

      createGroup: async (name: string, memberEmails: string[]): Promise<Group> => {
        set({ isLoading: true });
        try {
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
          
          set(state => ({ 
            groups: [...state.groups, newGroup],
            isLoading: false 
          }));
          
          return newGroup;
        } catch (error) {
          set({ isLoading: false });
          throw error;
        }
      },

      updateGroup: (groupId: string, updates: Partial<Group>) => {
        set(state => ({
          groups: state.groups.map(group =>
            group.id === groupId ? { ...group, ...updates } : group
          )
        }));
      },

      deleteGroup: (groupId: string) => {
        set(state => ({
          groups: state.groups.filter(group => group.id !== groupId)
        }));
      },

      createBill: async (billData: Omit<Bill, 'id' | 'status'>): Promise<Bill> => {
        set({ isLoading: true });
        try {
          await new Promise(resolve => setTimeout(resolve, 500));
          
          const newBill: Bill = {
            ...billData,
            id: Date.now().toString(),
            status: 'pending',
          };
          
          set(state => ({ 
            bills: [...state.bills, newBill],
            isLoading: false 
          }));
          
          return newBill;
        } catch (error) {
          set({ isLoading: false });
          throw error;
        }
      },

      updateBill: async (billId: string, updates: Partial<Bill>) => {
        set({ isLoading: true });
        try {
          await new Promise(resolve => setTimeout(resolve, 300));
          
          set(state => ({
            bills: state.bills.map(bill =>
              bill.id === billId ? { ...bill, ...updates } : bill
            ),
            isLoading: false
          }));
        } catch (error) {
          set({ isLoading: false });
          throw error;
        }
      },

      deleteBill: (billId: string) => {
        set(state => ({
          bills: state.bills.filter(bill => bill.id !== billId)
        }));
      },

      createSettlement: async (settlementData: Omit<Settlement, 'id'>): Promise<Settlement> => {
        set({ isLoading: true });
        try {
          await new Promise(resolve => setTimeout(resolve, 300));
          
          const newSettlement: Settlement = {
            ...settlementData,
            id: Date.now().toString(),
          };
          
          set(state => ({ 
            settlements: [...state.settlements, newSettlement],
            isLoading: false 
          }));
          
          return newSettlement;
        } catch (error) {
          set({ isLoading: false });
          throw error;
        }
      },

      settlePayment: async (settlementId: string) => {
        set({ isLoading: true });
        try {
          await new Promise(resolve => setTimeout(resolve, 500));
          
          set(state => ({
            settlements: state.settlements.map(settlement =>
              settlement.id === settlementId
                ? { ...settlement, status: 'paid' as const, paidAt: new Date() }
                : settlement
            ),
            isLoading: false
          }));
        } catch (error) {
          set({ isLoading: false });
          throw error;
        }
      },

      setLoading: (loading: boolean) => {
        set({ isLoading: loading });
      },
    }),
    {
      name: 'bill-storage',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (state) => ({ 
        groups: state.groups, 
        bills: state.bills, 
        settlements: state.settlements 
      }),
    }
  )
);