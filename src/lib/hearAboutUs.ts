export const HEAR_ABOUT_US_OPTIONS = [
  'Google Search',
  'Gemini / ChatGPT / Claude',
  'LinkedIn',
  'Referral',
  'Youtube',
  'Webinar/ Event/ Conference',
  'Email',
  'Other',
] as const;

export function validateHearAboutUs(source: string): string {
  return HEAR_ABOUT_US_OPTIONS.some(option => option === source) ? '' : 'Please select an option.';
}

export function getLearnedFrom(source: string, otherSource: string): string[] {
  if (validateHearAboutUs(source)) return [];
  return [source === 'Other' && otherSource.trim() ? otherSource.trim() : source];
}

export function appendLearnedFrom(form: HTMLFormElement, learnedFrom: string[]) {
  const existing = form.querySelector<HTMLInputElement>('input[name="learned_from"]');
  const input = existing ?? document.createElement('input');
  input.type = 'hidden';
  input.name = 'learned_from';
  input.value = JSON.stringify(learnedFrom);
  if (!existing) form.appendChild(input);
}