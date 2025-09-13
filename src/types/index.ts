export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  paymentHandle?: string;
}

export interface BillItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
  assignedTo: string[];
}

export interface Bill {
  id: string;
  name: string;
  total: number;
  date: Date;
  imageUri?: string;
  items: BillItem[];
  groupId: string;
  createdBy: string;
  status: 'pending' | 'partially_settled' | 'settled';
}

export interface Group {
  id: string;
  name: string;
  members: User[];
  createdBy: string;
  createdAt: Date;
  bills: Bill[];
}

export interface Settlement {
  id: string;
  billId: string;
  from: string;
  to: string;
  amount: number;
  status: 'pending' | 'paid';
  paymentMethod?: 'upi' | 'cash' | 'other';
  paidAt?: Date;
}

export interface SplitCalculation {
  userId: string;
  amount: number;
  items: BillItem[];
}

export type SplitMethod = 'equal' | 'exact' | 'percentage';