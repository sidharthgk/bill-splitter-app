import { Linking } from 'react-native';

export interface PaymentLink {
  upiLink: string;
  shareableText: string;
  qrCodeData: string;
}

export interface PaymentRequest {
  payeeVPA: string;
  amount: number;
  description: string;
  payeeName?: string;
  merchantCode?: string;
  transactionRef?: string;
}

/**
 * Enhanced payment service with UPI deep links and fallback options
 */
export class PaymentService {
  private static instance: PaymentService;
  
  static getInstance(): PaymentService {
    if (!PaymentService.instance) {
      PaymentService.instance = new PaymentService();
    }
    return PaymentService.instance;
  }

  /**
   * Generate UPI payment link with all parameters
   */
  generateUPILink(request: PaymentRequest): PaymentLink {
    const params = new URLSearchParams({
      pa: request.payeeVPA,
      am: request.amount.toFixed(2),
      tn: request.description,
      ...(request.payeeName && { pn: request.payeeName }),
      ...(request.merchantCode && { mc: request.merchantCode }),
      ...(request.transactionRef && { tr: request.transactionRef }),
      cu: 'INR',
    });

    const upiLink = `upi://pay?${params.toString()}`;
    
    const shareableText = `Pay ₹${request.amount.toFixed(2)} to ${request.payeeName || request.payeeVPA}\n\nUPI Link: ${upiLink}`;
    
    return {
      upiLink,
      shareableText,
      qrCodeData: upiLink,
    };
  }

  /**
   * Open UPI payment app with fallback to app store
   */
  async openPaymentApp(paymentLink: PaymentLink): Promise<boolean> {
    try {
      const canOpen = await Linking.canOpenURL(paymentLink.upiLink);
      
      if (canOpen) {
        await Linking.openURL(paymentLink.upiLink);
        return true;
      } else {
        // Fallback: try popular UPI apps
        const upiApps = [
          'paytmmp://pay',
          'phonepe://pay',
          'gpay://pay',
        ];

        for (const appUrl of upiApps) {
          const canOpenApp = await Linking.canOpenURL(appUrl);
          if (canOpenApp) {
            await Linking.openURL(paymentLink.upiLink);
            return true;
          }
        }

        // Final fallback: open app store
        await this.openUPIAppStore();
        return false;
      }
    } catch (error) {
      console.error('Failed to open payment app:', error);
      return false;
    }
  }

  /**
   * Share payment link via system share
   */
  async sharePaymentLink(paymentLink: PaymentLink): Promise<void> {
    try {
      // In a real app, use React Native's Share API
      console.log('Sharing payment link:', paymentLink.shareableText);
    } catch (error) {
      console.error('Failed to share payment link:', error);
    }
  }

  /**
   * Validate UPI VPA format
   */
  validateUPIVPA(vpa: string): boolean {
    const upiRegex = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+$/;
    return upiRegex.test(vpa);
  }

  /**
   * Get popular UPI apps for user selection
   */
  getUPIApps(): Array<{ name: string; scheme: string; packageName: string }> {
    return [
      { name: 'Google Pay', scheme: 'gpay://', packageName: 'com.google.android.apps.nbu.paisa.user' },
      { name: 'PhonePe', scheme: 'phonepe://', packageName: 'com.phonepe.app' },
      { name: 'Paytm', scheme: 'paytmmp://', packageName: 'net.one97.paytm' },
      { name: 'Amazon Pay', scheme: 'amazonpay://', packageName: 'in.amazon.mShop.android.shopping' },
      { name: 'BHIM', scheme: 'bhim://', packageName: 'in.org.npci.upiapp' },
    ];
  }

  private async openUPIAppStore(): Promise<void> {
    const playStoreUrl = 'https://play.google.com/store/search?q=upi%20payment&c=apps';
    const appStoreUrl = 'https://apps.apple.com/search?term=upi%20payment';
    
    try {
      // Detect platform and open appropriate store
      await Linking.openURL(playStoreUrl); // Default to Play Store
    } catch (error) {
      console.error('Failed to open app store:', error);
    }
  }
}

export const paymentService = PaymentService.getInstance();