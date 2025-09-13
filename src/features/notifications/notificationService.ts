import * as Notifications from 'expo-notifications';
import { Platform } from 'react-native';

export interface NotificationData {
  billId?: string;
  groupId?: string;
  settlementId?: string;
  type: 'bill_created' | 'payment_reminder' | 'payment_received' | 'group_invite';
}

/**
 * Notification service for push notifications and reminders
 */
export class NotificationService {
  private static instance: NotificationService;
  
  static getInstance(): NotificationService {
    if (!NotificationService.instance) {
      NotificationService.instance = new NotificationService();
    }
    return NotificationService.instance;
  }

  /**
   * Initialize notification service
   */
  async initialize(): Promise<void> {
    // Configure notification behavior
    Notifications.setNotificationHandler({
      handleNotification: async () => ({
        shouldShowAlert: true,
        shouldPlaySound: true,
        shouldSetBadge: true,
      }),
    });

    // Request permissions
    await this.requestPermissions();
  }

  /**
   * Request notification permissions
   */
  async requestPermissions(): Promise<boolean> {
    try {
      const { status: existingStatus } = await Notifications.getPermissionsAsync();
      let finalStatus = existingStatus;

      if (existingStatus !== 'granted') {
        const { status } = await Notifications.requestPermissionsAsync();
        finalStatus = status;
      }

      if (finalStatus !== 'granted') {
        console.warn('Notification permissions not granted');
        return false;
      }

      // Get push token for remote notifications
      if (Platform.OS !== 'web') {
        const token = await Notifications.getExpoPushTokenAsync();
        console.log('Push token:', token.data);
      }

      return true;
    } catch (error) {
      console.error('Failed to get notification permissions:', error);
      return false;
    }
  }

  /**
   * Schedule local notification
   */
  async scheduleNotification(
    title: string,
    body: string,
    data: NotificationData,
    trigger?: Notifications.NotificationTriggerInput
  ): Promise<string> {
    try {
      const identifier = await Notifications.scheduleNotificationAsync({
        content: {
          title,
          body,
          data,
          sound: true,
        },
        trigger: trigger || null, // null means immediate
      });

      return identifier;
    } catch (error) {
      console.error('Failed to schedule notification:', error);
      throw error;
    }
  }

  /**
   * Schedule payment reminder
   */
  async schedulePaymentReminder(
    billName: string,
    amount: number,
    payeeName: string,
    billId: string,
    delayHours: number = 24
  ): Promise<string> {
    const trigger: Notifications.TimeIntervalTriggerInput = {
      seconds: delayHours * 60 * 60,
    };

    return this.scheduleNotification(
      'Payment Reminder',
      `Don't forget to pay ₹${amount.toFixed(2)} to ${payeeName} for ${billName}`,
      { billId, type: 'payment_reminder' },
      trigger
    );
  }

  /**
   * Schedule bill creation notification
   */
  async notifyBillCreated(
    billName: string,
    amount: number,
    creatorName: string,
    billId: string
  ): Promise<string> {
    return this.scheduleNotification(
      'New Bill Created',
      `${creatorName} created a bill "${billName}" for ₹${amount.toFixed(2)}`,
      { billId, type: 'bill_created' }
    );
  }

  /**
   * Schedule payment received notification
   */
  async notifyPaymentReceived(
    amount: number,
    payerName: string,
    billName: string,
    billId: string
  ): Promise<string> {
    return this.scheduleNotification(
      'Payment Received',
      `${payerName} paid ₹${amount.toFixed(2)} for ${billName}`,
      { billId, type: 'payment_received' }
    );
  }

  /**
   * Cancel scheduled notification
   */
  async cancelNotification(identifier: string): Promise<void> {
    try {
      await Notifications.cancelScheduledNotificationAsync(identifier);
    } catch (error) {
      console.error('Failed to cancel notification:', error);
    }
  }

  /**
   * Cancel all notifications for a bill
   */
  async cancelBillNotifications(billId: string): Promise<void> {
    try {
      const scheduledNotifications = await Notifications.getAllScheduledNotificationsAsync();
      
      const billNotifications = scheduledNotifications.filter(
        notification => notification.content.data?.billId === billId
      );

      for (const notification of billNotifications) {
        await Notifications.cancelScheduledNotificationAsync(notification.identifier);
      }
    } catch (error) {
      console.error('Failed to cancel bill notifications:', error);
    }
  }

  /**
   * Handle notification response
   */
  handleNotificationResponse(response: Notifications.NotificationResponse): void {
    const data = response.notification.request.content.data as NotificationData;
    
    switch (data.type) {
      case 'bill_created':
      case 'payment_reminder':
        // Navigate to bill details
        console.log('Navigate to bill:', data.billId);
        break;
      case 'group_invite':
        // Navigate to group
        console.log('Navigate to group:', data.groupId);
        break;
      case 'payment_received':
        // Show success message or navigate to settlements
        console.log('Payment received for bill:', data.billId);
        break;
    }
  }
}

export const notificationService = NotificationService.getInstance();