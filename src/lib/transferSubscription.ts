import { API_ENDPOINTS } from '../utils/api';

export interface TransferSubscriptionRegistration {
  name: string;
  contact: string;
  emailid: string;
  country: string;
  message: string;
  learned_from: string[];
}

export async function submitTransferSubscription(payload: TransferSubscriptionRegistration): Promise<void> {
  const response = await fetch(API_ENDPOINTS.STORE_TRANSFERSUBSCRIPTION_REGISTRATION, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
    signal: AbortSignal.timeout(30000),
  });
  if (!response.ok) throw new Error('Subscription transfer submission failed');
  const text = await response.text();
  if (!text) return;
  let result: unknown;
  try { result = JSON.parse(text); } catch { return; }
  if (result && typeof result === 'object') {
    const data = result as Record<string, unknown>;
    if (data.success === false || data.status === false || data.status === 'error') {
      throw new Error('Subscription transfer was not accepted');
    }
  }
}