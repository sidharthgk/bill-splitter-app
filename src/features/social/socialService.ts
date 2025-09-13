import { User, Group } from '../../types';

export interface FriendRequest {
  id: string;
  from: User;
  to: User;
  status: 'pending' | 'accepted' | 'declined';
  createdAt: Date;
}

export interface ActivityFeed {
  id: string;
  type: 'bill_created' | 'payment_made' | 'group_joined' | 'friend_added';
  user: User;
  description: string;
  timestamp: Date;
  metadata?: any;
}

/**
 * Social features service for friend management and activity feeds
 */
export class SocialService {
  private static instance: SocialService;
  
  static getInstance(): SocialService {
    if (!SocialService.instance) {
      SocialService.instance = new SocialService();
    }
    return SocialService.instance;
  }

  /**
   * Send friend request
   */
  async sendFriendRequest(fromUserId: string, toEmail: string): Promise<FriendRequest> {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 500));
    
    const mockRequest: FriendRequest = {
      id: Date.now().toString(),
      from: { id: fromUserId, name: 'Current User', email: 'current@example.com' },
      to: { id: 'target-user', name: 'Target User', email: toEmail },
      status: 'pending',
      createdAt: new Date(),
    };
    
    return mockRequest;
  }

  /**
   * Accept friend request
   */
  async acceptFriendRequest(requestId: string): Promise<void> {
    await new Promise(resolve => setTimeout(resolve, 300));
    // Update request status to accepted
  }

  /**
   * Get user's friends
   */
  async getFriends(userId: string): Promise<User[]> {
    await new Promise(resolve => setTimeout(resolve, 500));
    
    // Mock friends data
    return [
      { id: '2', name: 'Jane Smith', email: 'jane@example.com', avatar: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=2' },
      { id: '3', name: 'Mike Johnson', email: 'mike@example.com', avatar: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=2' },
    ];
  }

  /**
   * Get activity feed
   */
  async getActivityFeed(userId: string, limit: number = 20): Promise<ActivityFeed[]> {
    await new Promise(resolve => setTimeout(resolve, 500));
    
    // Mock activity feed
    return [
      {
        id: '1',
        type: 'bill_created',
        user: { id: '2', name: 'Jane Smith', email: 'jane@example.com' },
        description: 'created a new bill "Dinner at Italian Restaurant"',
        timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 hours ago
      },
      {
        id: '2',
        type: 'payment_made',
        user: { id: '3', name: 'Mike Johnson', email: 'mike@example.com' },
        description: 'paid ₹450.00 for "Grocery Shopping"',
        timestamp: new Date(Date.now() - 5 * 60 * 60 * 1000), // 5 hours ago
      },
      {
        id: '3',
        type: 'group_joined',
        user: { id: '4', name: 'Sarah Wilson', email: 'sarah@example.com' },
        description: 'joined the group "Weekend Trip"',
        timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000), // 1 day ago
      },
    ];
  }

  /**
   * Invite friends to group
   */
  async inviteToGroup(groupId: string, emails: string[]): Promise<void> {
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Send invitations via email/push notifications
    emails.forEach(email => {
      console.log(`Sending group invitation to ${email} for group ${groupId}`);
    });
  }

  /**
   * Search users by email or name
   */
  async searchUsers(query: string): Promise<User[]> {
    await new Promise(resolve => setTimeout(resolve, 300));
    
    // Mock search results
    const mockUsers: User[] = [
      { id: '5', name: 'Alex Chen', email: 'alex@example.com' },
      { id: '6', name: 'Emma Davis', email: 'emma@example.com' },
      { id: '7', name: 'David Wilson', email: 'david@example.com' },
    ];
    
    return mockUsers.filter(user => 
      user.name.toLowerCase().includes(query.toLowerCase()) ||
      user.email.toLowerCase().includes(query.toLowerCase())
    );
  }

  /**
   * Get mutual friends
   */
  async getMutualFriends(userId: string, targetUserId: string): Promise<User[]> {
    await new Promise(resolve => setTimeout(resolve, 300));
    
    // Mock mutual friends
    return [
      { id: '8', name: 'Common Friend', email: 'common@example.com' },
    ];
  }

  /**
   * Block/unblock user
   */
  async toggleBlockUser(userId: string, targetUserId: string, block: boolean): Promise<void> {
    await new Promise(resolve => setTimeout(resolve, 300));
    console.log(`${block ? 'Blocked' : 'Unblocked'} user ${targetUserId}`);
  }

  /**
   * Report user
   */
  async reportUser(userId: string, targetUserId: string, reason: string): Promise<void> {
    await new Promise(resolve => setTimeout(resolve, 500));
    console.log(`Reported user ${targetUserId} for: ${reason}`);
  }

  /**
   * Get friend suggestions based on mutual connections
   */
  async getFriendSuggestions(userId: string): Promise<User[]> {
    await new Promise(resolve => setTimeout(resolve, 500));
    
    return [
      { id: '9', name: 'Suggested Friend 1', email: 'suggested1@example.com' },
      { id: '10', name: 'Suggested Friend 2', email: 'suggested2@example.com' },
    ];
  }
}

export const socialService = SocialService.getInstance();