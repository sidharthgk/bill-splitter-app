// Mock OCR service - in a real app this would integrate with Google Vision API or similar
export interface OCRResult {
  items: Array<{
    name: string;
    price: number;
    quantity: number;
  }>;
  total?: number;
  confidence: number;
}

export async function extractTextFromImage(imageUri: string): Promise<OCRResult> {
  // Simulate API call delay
  await new Promise(resolve => setTimeout(resolve, 2000));

  // Mock OCR results - in production this would call actual OCR service
  return {
    items: [
      { name: 'Paneer Butter Masala', price: 280, quantity: 1 },
      { name: 'Chicken Biryani', price: 320, quantity: 1 },
      { name: 'Garlic Naan', price: 45, quantity: 2 },
      { name: 'Cold Drinks', price: 60, quantity: 3 },
    ],
    total: 705,
    confidence: 0.92,
  };
}