import { Group, Bill, Settlement, User } from '../types';

export const mockUsers: User[] = [
  {
    id: '1',
    name: 'John Doe',
    email: 'john@example.com',
    avatar: 'https://images.pexels.com/photos/771742/pexels-photo-771742.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=2',
    paymentHandle: 'john@upi',
  },
  {
    id: '2',
    name: 'Jane Smith',
    email: 'jane@example.com',
    avatar: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=2',
    paymentHandle: 'jane@upi',
  },
  {
    id: '3',
    name: 'Mike Johnson',
    email: 'mike@example.com',
    avatar: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=2',
    paymentHandle: 'mike@upi',
  },
];

export const mockGroups: Group[] = [
  {
    id: '1',
    name: 'Roommates',
    members: [mockUsers[0], mockUsers[1], mockUsers[2]],
    createdBy: '1',
    createdAt: new Date('2024-01-15'),
    bills: [],
  },
  {
    id: '2',
    name: 'Trip to Goa',
    members: [mockUsers[0], mockUsers[1]],
    createdBy: '1',
    createdAt: new Date('2024-02-01'),
    bills: [],
  },
];

export const mockBills: Bill[] = [
  {
    id: '1',
    name: 'Grocery Store',
    total: 1250.50,
    date: new Date('2024-02-15'),
    imageUri: 'https://images.pexels.com/photos/1005638/pexels-photo-1005638.jpeg?auto=compress&cs=tinysrgb&w=400&h=600&dpr=2',
    items: [
      {
        id: '1',
        name: 'Milk',
        price: 45.00,
        quantity: 2,
        assignedTo: ['1', '2'],
      },
      {
        id: '2',
        name: 'Bread',
        price: 25.00,
        quantity: 1,
        assignedTo: ['1'],
      },
      {
        id: '3',
        name: 'Vegetables',
        price: 180.50,
        quantity: 1,
        assignedTo: ['1', '2', '3'],
      },
    ],
    groupId: '1',
    createdBy: '1',
    status: 'pending',
  },
  {
    id: '2',
    name: 'Restaurant Dinner',
    total: 2400.00,
    date: new Date('2024-02-10'),
    items: [
      {
        id: '4',
        name: 'Pizza Margherita',
        price: 450.00,
        quantity: 2,
        assignedTo: ['1', '2'],
      },
      {
        id: '5',
        name: 'Pasta Carbonara',
        price: 350.00,
        quantity: 1,
        assignedTo: ['3'],
      },
      {
        id: '6',
        name: 'Beverages',
        price: 150.00,
        quantity: 3,
        assignedTo: ['1', '2', '3'],
      },
    ],
    groupId: '2',
    createdBy: '2',
    status: 'partially_settled',
  },
];

export const mockSettlements: Settlement[] = [
  {
    id: '1',
    billId: '1',
    from: '2',
    to: '1',
    amount: 125.17,
    status: 'pending',
    paymentMethod: 'upi',
  },
  {
    id: '2',
    billId: '1',
    from: '3',
    to: '1',
    amount: 60.17,
    status: 'paid',
    paymentMethod: 'upi',
    paidAt: new Date('2024-02-16'),
  },
];