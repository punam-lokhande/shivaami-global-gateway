import { API_ENDPOINTS } from '../utils/api';

export interface WebinarRegistration {
  webinarname: string;
  webinardate: string;
  name: string;
  emailid: string;
  website: string;
  phonenumber: string;
  country?: string;
  learned_from: string[];
}

export async function submitWebinarRegistration(payload: WebinarRegistration): Promise<void> {
  const response = await fetch(API_ENDPOINTS.STORE_WEBINAR_REGISTRATION, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
    signal: AbortSignal.timeout(30000),
  });
  if (!response.ok) throw new Error('Webinar registration failed');
  // Some successful responses have no body. Never require JSON to grant access.
  const text = await response.text();
  if (text) {
    let result: unknown;
    try { result = JSON.parse(text); } catch { return; }
    if (result && typeof result === 'object') {
      const data = result as Record<string, unknown>;
      if (data.success === false || data.status === false || data.status === 'error') {
        throw new Error('Webinar registration was not accepted');
      }
    }
  }
}