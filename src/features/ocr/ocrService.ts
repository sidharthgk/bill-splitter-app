import * as ImageManipulator from 'expo-image-manipulator';

export interface OCRResult {
  items: Array<{
    name: string;
    price: number;
    quantity: number;
    confidence: number;
  }>;
  total?: number;
  confidence: number;
  processingTime: number;
}

export interface OCROptions {
  enablePreprocessing?: boolean;
  language?: string;
  timeout?: number;
}

/**
 * Enhanced OCR service with image preprocessing and error handling
 */
export class OCRService {
  private static instance: OCRService;
  
  static getInstance(): OCRService {
    if (!OCRService.instance) {
      OCRService.instance = new OCRService();
    }
    return OCRService.instance;
  }

  /**
   * Preprocess image for better OCR results
   */
  async preprocessImage(imageUri: string): Promise<string> {
    try {
      const result = await ImageManipulator.manipulateAsync(
        imageUri,
        [
          { resize: { width: 1024 } }, // Resize for optimal OCR
          { rotate: 0 }, // Auto-rotation would go here
        ],
        {
          compress: 0.8,
          format: ImageManipulator.SaveFormat.JPEG,
        }
      );
      
      return result.uri;
    } catch (error) {
      console.warn('Image preprocessing failed:', error);
      return imageUri; // Return original if preprocessing fails
    }
  }

  /**
   * Extract text and items from bill image
   */
  async extractFromImage(
    imageUri: string, 
    options: OCROptions = {}
  ): Promise<OCRResult> {
    const startTime = Date.now();
    
    try {
      // Preprocess image if enabled
      const processedUri = options.enablePreprocessing 
        ? await this.preprocessImage(imageUri)
        : imageUri;

      // Simulate OCR processing with realistic delay
      await new Promise(resolve => 
        setTimeout(resolve, Math.random() * 2000 + 1500)
      );

      // Mock OCR results with varying confidence
      const mockResults = this.generateMockResults();
      
      return {
        ...mockResults,
        processingTime: Date.now() - startTime,
      };
    } catch (error) {
      throw new Error(`OCR processing failed: ${error.message}`);
    }
  }

  /**
   * Retry OCR with different parameters
   */
  async retryExtraction(
    imageUri: string, 
    previousAttempts: number = 0
  ): Promise<OCRResult> {
    if (previousAttempts >= 3) {
      throw new Error('Maximum retry attempts reached');
    }

    const options: OCROptions = {
      enablePreprocessing: true,
      timeout: 10000 + (previousAttempts * 5000),
    };

    try {
      return await this.extractFromImage(imageUri, options);
    } catch (error) {
      if (previousAttempts < 2) {
        return this.retryExtraction(imageUri, previousAttempts + 1);
      }
      throw error;
    }
  }

  /**
   * Generate mock OCR results for development
   */
  private generateMockResults(): Omit<OCRResult, 'processingTime'> {
    const mockItems = [
      { name: 'Paneer Butter Masala', price: 280, quantity: 1, confidence: 0.95 },
      { name: 'Chicken Biryani', price: 320, quantity: 1, confidence: 0.92 },
      { name: 'Garlic Naan', price: 45, quantity: 2, confidence: 0.88 },
      { name: 'Cold Drinks', price: 60, quantity: 3, confidence: 0.85 },
      { name: 'Raita', price: 80, quantity: 1, confidence: 0.78 },
    ];

    // Randomly select 3-5 items
    const selectedItems = mockItems
      .sort(() => Math.random() - 0.5)
      .slice(0, Math.floor(Math.random() * 3) + 3);

    const total = selectedItems.reduce(
      (sum, item) => sum + (item.price * item.quantity), 
      0
    );

    const avgConfidence = selectedItems.reduce(
      (sum, item) => sum + item.confidence, 
      0
    ) / selectedItems.length;

    return {
      items: selectedItems,
      total,
      confidence: avgConfidence,
    };
  }
}

export const ocrService = OCRService.getInstance();