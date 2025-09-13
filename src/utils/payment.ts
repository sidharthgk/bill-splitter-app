export function generateUPILink(
  payeeVPA: string,
  amount: number,
  description: string,
  payeeName?: string
): string {
  const params = new URLSearchParams({
    pa: payeeVPA,
    am: amount.toFixed(2),
    tn: description,
    ...(payeeName && { pn: payeeName }),
  });

  return `upi://pay?${params.toString()}`;
}

export function sharePaymentLink(upiLink: string): void {
  // In a real app, this would use React Native's Share API
  console.log('Sharing payment link:', upiLink);
}