import * as ImageManipulator from 'expo-image-manipulator';
import { OCRResult } from '../ocr/ocrService';

export interface ReceiptScanResult extends OCRResult {
  receiptType: 'restaurant' | 'grocery' | 'retail' | 'gas' | 'other';
  merchant: {
    name?: string;
    address?: string;
    phone?: string;
  };
  tax?: number;
  tip?: number;
  paymentMethod?: string;
  receiptNumber?: string;
  date?: Date;
}

export interface ScanOptions {
  autoRotate?: boolean;
  enhanceContrast?: boolean;
  cropReceipt?: boolean;
  language?: 'en' | 'hi' | 'auto';
}

/**
 * Advanced receipt scanning service with intelligent parsing
 */
export class ReceiptScanner {
  private static instance: ReceiptScanner;
  
  static getInstance(): ReceiptScanner {
    if (!ReceiptScanner.instance) {
      ReceiptScanner.instance = new ReceiptScanner();
    }
    return ReceiptScanner.instance;
  }

  /**
   * Scan and parse receipt with advanced recognition
   */
  async scanReceipt(imageUri: string, options: ScanOptions = {}): Promise<ReceiptScanResult> {
    const startTime = Date.now();
    
    try {
      // Pre-process image for better OCR
      const processedUri = await this.preprocessReceiptImage(imageUri, options);
      
      // Simulate advanced OCR processing
      await new Promise(resolve => setTimeout(resolve, 3000));
      
      // Generate mock receipt data
      const mockResult = this.generateMockReceiptResult();
      
      return {
        ...mockResult,
        processingTime: Date.now() - startTime,
      };
    } catch (error) {
      throw new Error(`Receipt scanning failed: ${error.message}`);
    }
  }

  /**
   * Auto-detect receipt boundaries and crop
   */
  async cropReceiptBounds(imageUri: string): Promise<string> {
    try {
      // Simulate receipt boundary detection
      const result = await ImageManipulator.manipulateAsync(
        imageUri,
        [
          { crop: { originX: 50, originY: 100, width: 300, height: 600 } },
        ],
        {
          compress: 0.9,
          format: ImageManipulator.SaveFormat.JPEG,
        }
      );
      
      return result.uri;
    } catch (error) {
      console.warn('Receipt cropping failed:', error);
      return imageUri;
    }
  }

  /**
   * Enhance image quality for better OCR
   */
  async enhanceReceiptImage(imageUri: string): Promise<string> {
    try {
      const result = await ImageManipulator.manipulateAsync(
        imageUri,
        [
          { resize: { width: 800 } },
        ],
        {
          compress: 0.8,
          format: ImageManipulator.SaveFormat.JPEG,
        }
      );
      
      return result.uri;
    } catch (error) {
      console.warn('Image enhancement failed:', error);
      return imageUri;
    }
  }

  /**
   * Validate receipt scan quality
   */
  validateScanQuality(result: ReceiptScanResult): {
    isValid: boolean;
    issues: string[];
    suggestions: string[];
  } {
    const issues: string[] = [];
    const suggestions: string[] = [];

    if (result.confidence < 0.7) {
      issues.push('Low confidence in text recognition');
      suggestions.push('Try taking a clearer photo with better lighting');
    }

    if (result.items.length === 0) {
      issues.push('No items detected');
      suggestions.push('Ensure the receipt is fully visible and not blurry');
    }

    if (!result.total || result.total === 0) {
      issues.push('Total amount not detected');
      suggestions.push('Make sure the total amount is clearly visible');
    }

    return {
      isValid: issues.length === 0,
      issues,
      suggestions,
    };
  }

  /**
   * Extract structured data from receipt text
   */
  private parseReceiptStructure(rawText: string): Partial<ReceiptScanResult> {
    // Mock parsing logic - in real app would use regex patterns and ML
    return {
      receiptType: 'restaurant',
      merchant: {
        name: 'Sample Restaurant',
        address: '123 Main St, City',
        phone: '+1-555-0123',
      },
      tax: 45.50,
      tip: 60.00,
      receiptNumber: 'RCP-12345',
      date: new Date(),
    };
  }

  private async preprocessReceiptImage(imageUri: string, options: ScanOptions): Promise<string> {
    let processedUri = imageUri;

    if (options.cropReceipt) {
      processedUri = await this.cropReceiptBounds(processedUri);
    }

    if (options.enhanceContrast) {
      processedUri = await this.enhanceReceiptImage(processedUri);
    }

    if (options.autoRotate) {
      // Auto-rotation logic would go here
      processedUri = await this.autoRotateReceipt(processedUri);
    }

    return processedUri;
  }

  private async autoRotateReceipt(imageUri: string): Promise<string> {
    // Mock auto-rotation - in real app would detect text orientation
    try {
      const result = await ImageManipulator.manipulateAsync(
        imageUri,
        [{ rotate: 0 }], // Would calculate optimal rotation
        {
          compress: 0.9,
          format: ImageManipulator.SaveFormat.JPEG,
        }
      );
      
      return result.uri;
    } catch (error) {
      return imageUri;
    }
  }

  private generateMockReceiptResult(): Omit<ReceiptScanResult, 'processingTime'> {
    return {
      items: [
        { name: 'Chicken Tikka Masala', price: 320, quantity: 1, confidence: 0.95 },
        { name: 'Garlic Naan', price: 45, quantity: 2, confidence: 0.92 },
        { name: 'Basmati Rice', price: 80, quantity: 1, confidence: 0.88 },
        { name: 'Mango Lassi', price: 60, quantity: 2, confidence: 0.85 },
      ],
      total: 650,
      confidence: 0.91,
      receiptType: 'restaurant',
      merchant: {
        name: 'Spice Garden Restaurant',
        address: '456 Food Street, Mumbai',
        phone: '+91-98765-43210',
      },
      tax: 65.00,
      tip: 0,
      paymentMethod: 'Card',
      receiptNumber: 'RCP-789456',
      date: new Date(),
    };
  }
}

export const receiptScanner = ReceiptScanner.getInstance();