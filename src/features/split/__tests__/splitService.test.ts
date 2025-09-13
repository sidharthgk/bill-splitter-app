import { splitService } from '../splitService';
import { BillItem, User } from '../../../types';

describe('SplitService', () => {
  const mockUsers: User[] = [
    { id: '1', name: 'John', email: 'john@test.com' },
    { id: '2', name: 'Jane', email: 'jane@test.com' },
    { id: '3', name: 'Bob', email: 'bob@test.com' },
  ];

  const mockItems: BillItem[] = [
    {
      id: '1',
      name: 'Pizza',
      price: 300,
      quantity: 1,
      assignedTo: ['1', '2'],
    },
    {
      id: '2',
      name: 'Drinks',
      price: 100,
      quantity: 2,
      assignedTo: ['1', '2', '3'],
    },
  ];

  describe('calculateSplit', () => {
    it('calculates equal split correctly', () => {
      const result = splitService.calculateSplit(
        mockItems,
        mockUsers,
        '1',
        { method: 'equal' }
      );

      expect(result.calculations).toHaveLength(3);
      expect(result.summary.totalAmount).toBe(500);
      expect(result.summary.splitEvenly).toBe(true);
      expect(result.summary.paidBy).toBe('1');

      // John and Jane should each pay 150 for pizza (300/2)
      const johnSplit = result.calculations.find(c => c.userId === '1');
      const janeSplit = result.calculations.find(c => c.userId === '2');
      
      expect(johnSplit?.amount).toBeCloseTo(216.67, 2); // 150 + 66.67
      expect(janeSplit?.amount).toBeCloseTo(216.67, 2); // 150 + 66.67
    });

    it('generates settlements correctly', () => {
      const result = splitService.calculateSplit(
        mockItems,
        mockUsers,
        '1',
        { method: 'equal' }
      );

      expect(result.settlements).toHaveLength(2);
      expect(result.settlements[0].from).toBe('2');
      expect(result.settlements[0].to).toBe('1');
      expect(result.settlements[1].from).toBe('3');
      expect(result.settlements[1].to).toBe('1');
    });
  });

  describe('validateSplit', () => {
    it('validates split correctly', () => {
      const result = splitService.validateSplit(
        mockItems,
        mockUsers,
        { method: 'equal' }
      );

      expect(result.isValid).toBe(true);
      expect(result.errors).toHaveLength(0);
    });

    it('detects unassigned items', () => {
      const itemsWithUnassigned: BillItem[] = [
        ...mockItems,
        {
          id: '3',
          name: 'Dessert',
          price: 50,
          quantity: 1,
          assignedTo: [],
        },
      ];

      const result = splitService.validateSplit(
        itemsWithUnassigned,
        mockUsers,
        { method: 'equal' }
      );

      expect(result.isValid).toBe(false);
      expect(result.errors).toContain('1 items are not assigned to anyone');
    });
  });

  describe('autoAssignItems', () => {
    it('auto assigns items to members', () => {
      const result = splitService.autoAssignItems(mockItems, mockUsers);

      expect(result).toHaveLength(2);
      result.forEach(item => {
        expect(item.assignedTo.length).toBeGreaterThan(0);
        expect(item.assignedTo.length).toBeLessThanOrEqual(mockUsers.length);
      });
    });
  });
});