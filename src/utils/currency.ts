export function formatCurrency(amount: number, currency: string = '₹'): string {
  return `${currency}${amount.toFixed(2)}`;
}

export function parseCurrency(text: string): number {
  const cleaned = text.replace(/[^\d.-]/g, '');
  return parseFloat(cleaned) || 0;
}