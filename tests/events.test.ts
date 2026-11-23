import { test } from 'node:test';
import assert from 'node:assert/strict';
import handler, { parseEvent } from '../worker/index.ts';
import type { Env } from '../worker/index.ts';

const payload = {
  event: 'offer_interest',
  sessionId: '00000000-1234-4000-8000-000000000001',
  attemptId: '00000000-1234-4000-8000-000000000002',
  quizId: 'work-style', quizVersion: '1', offerVersion: 'beta-report-19000-v1',
  attribution: { utm_source: 'threads', utm_content: 'someone@example.com', name: 'Test' },
  qa: false,
};

test('accept only valid events and allow-listed attribution', () => {
  assert.deepEqual(parseEvent(payload)?.attribution, { utm_source: 'threads' });
  assert.equal(parseEvent({ ...payload, event: 'payment_succeeded' }), null);
  assert.equal(parseEvent({ ...payload, attemptId: null }), null);
  assert.equal(parseEvent({ ...payload, event: 'landing_view', attemptId: null })?.event, 'landing_view');
});

test('same attempt uses a stable key, and preview always writes QA rows', async () => {
  const rows: (string | number | null)[][] = [];
  const env: Env = {
    EVENTS: { prepare: () => ({ bind: (...values) => ({ run: async () => rows.push(values) }) }) },
  };
  const request = () => new Request('https://preview.example/api/events', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Origin: 'https://preview.example' },
    body: JSON.stringify(payload),
  });
  assert.equal((await handler.fetch(request(), env)).status, 204);
  assert.equal((await handler.fetch(request(), env)).status, 204);
  assert.equal((await handler.fetch(request(), { ...env, EVENT_MODE: 'production' })).status, 204);
  assert.equal(rows[0][0], rows[1][0]);
  assert.equal(rows[0].at(-1), 1);
  assert.equal(rows[2].at(-1), 0);
});
