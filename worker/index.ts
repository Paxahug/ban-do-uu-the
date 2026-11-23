import type { BetaEvent, EventName } from '../src/beta/events.ts';
import { attributionFrom, eventNames, OFFER_VERSION } from '../src/beta/events.ts';

export interface Env {
  EVENTS: D1Database;
  EVENT_MODE?: 'qa' | 'production';
}

interface D1Database {
  prepare(query: string): {
    bind(...values: (string | number | null)[]): { run(): Promise<unknown> };
  };
}

const uuid = /^[\da-f]{8}-[\da-f]{4}-4[\da-f]{3}-[89ab][\da-f]{3}-[\da-f]{12}$/i;
const tag = /^[a-z\d][a-z\d_.-]{0,63}$/i;
const validId = (value: unknown, pattern: RegExp): value is string => typeof value === 'string' && pattern.test(value);

export function parseEvent(value: unknown): BetaEvent | null {
  if (!value || typeof value !== 'object') return null;
  const input = value as Partial<BetaEvent>;
  const event = input.event;
  if (!event || !eventNames.includes(event as EventName)
    || !validId(input.sessionId, uuid)
    || !(event === 'landing_view' ? input.attemptId === null : validId(input.attemptId, uuid))
    || !validId(input.quizId, tag) || !validId(input.quizVersion, tag)
    || input.offerVersion !== OFFER_VERSION
    || typeof input.qa !== 'boolean') return null;
  const params = new URLSearchParams();
  if (input.attribution && typeof input.attribution === 'object') {
    for (const [key, value] of Object.entries(input.attribution)) {
      if (typeof value === 'string') params.set(key, value);
    }
  }
  return {
    event, sessionId: input.sessionId.toLowerCase(), attemptId: input.attemptId?.toLowerCase() ?? null,
    quizId: input.quizId, quizVersion: input.quizVersion, offerVersion: OFFER_VERSION,
    attribution: attributionFrom(params), qa: input.qa,
  };
}

const insertEvent = `INSERT INTO beta_events (
  event_id, event_name, session_id, attempt_id, quiz_id, quiz_version, offer_version,
  utm_source, utm_medium, utm_campaign, utm_content, is_qa
) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
ON CONFLICT(event_id) DO NOTHING`;

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);
    if (url.pathname !== '/api/events') return new Response(null, { status: 404 });
    if (request.method !== 'POST') return new Response(null, { status: 405, headers: { Allow: 'POST' } });
    const origin = request.headers.get('Origin');
    if (origin && origin !== url.origin) return new Response(null, { status: 403 });
    if (!request.headers.get('Content-Type')?.includes('application/json')) return new Response(null, { status: 415 });
    if (Number(request.headers.get('Content-Length')) > 2048) return new Response(null, { status: 413 });

    let value: unknown;
    try {
      const body = await request.text();
      if (body.length > 2048) return new Response(null, { status: 413 });
      value = JSON.parse(body);
    } catch {
      return new Response(null, { status: 400 });
    }
    const event = parseEvent(value);
    if (!event) return new Response(null, { status: 400 });
    const { attribution } = event;
    const qa = env.EVENT_MODE !== 'production' || event.qa ? 1 : 0;
    const eventId = [qa, event.quizId, event.quizVersion, event.offerVersion, event.event, event.attemptId ?? event.sessionId].join(':');
    await env.EVENTS.prepare(insertEvent).bind(
      eventId, event.event, event.sessionId, event.attemptId, event.quizId, event.quizVersion,
      event.offerVersion, attribution.utm_source ?? null, attribution.utm_medium ?? null,
      attribution.utm_campaign ?? null, attribution.utm_content ?? null, qa,
    ).run();
    return new Response(null, { status: 204 });
  },
};
