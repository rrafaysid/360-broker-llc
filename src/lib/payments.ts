import type { ApiErrorResponse, PaymentInput, PaymentSessionResponse } from '@shared/types';

export function isPaymentsConfigured(): boolean {
  const key = import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY as string | undefined;
  return Boolean(key && key.trim().length > 0 && !key.includes('your_publishable_key'));
}

export async function createCheckoutSession(
  payload: PaymentInput
): Promise<PaymentSessionResponse> {
  const response = await fetch('/api/create-payment-session', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });

  const data = (await response.json()) as PaymentSessionResponse | ApiErrorResponse;
  if (!response.ok || !data.ok) {
    const errorMessage = !data.ok && 'error' in data ? data.error : 'Unable to start payment session.';
    throw new Error(errorMessage);
  }

  return data;
}
