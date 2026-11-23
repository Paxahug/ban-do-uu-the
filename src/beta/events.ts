export const eventNames = [
  'landing_view', 'quiz_start', 'quiz_complete', 'result_view',
  'card_download', 'share_intent', 'offer_view', 'offer_interest',
] as const;
export type EventName = typeof eventNames[number];
export const OFFER_VERSION = 'beta-report-19000-v1';
export const attributionKeys = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content'] as const;
export type Attribution = Partial<Record<typeof attributionKeys[number], string>>;

const tagPattern = /^[a-z\d][a-z\d_.-]{0,63}$/i;

export function attributionFrom(params: URLSearchParams): Attribution {
  const tags: Attribution = {};
  for (const key of attributionKeys) {
    const value = params.get(key);
    if (value && tagPattern.test(value)) tags[key] = value;
  }
  return tags;
}

export interface BetaEvent {
  event: EventName;
  sessionId: string;
  attemptId: string | null;
  quizId: string;
  quizVersion: string;
  offerVersion: string;
  attribution: Attribution;
  qa: boolean;
}

export async function sendBetaEvent(event: BetaEvent): Promise<void> {
  const response = await fetch('/api/events', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(event),
    keepalive: true,
  });
  if (!response.ok) throw new Error('Unable to record event');
}
