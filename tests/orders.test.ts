import { test } from 'node:test';
import assert from 'node:assert/strict';
import handler from '../worker/index.ts';
import type { Env } from '../worker/index.ts';

test('create order and mock confirm flow', async () => {
  const store: Record<string, { order_code: string; amount: number; status: string; paid_at: string | null }> = {};

  const mockDb = {
    prepare: (query: string) => ({
      bind: (...values: (string | number | null)[]) => ({
        run: async () => {
          if (query.includes('INSERT INTO orders')) {
            const code = String(values[0]);
            const amount = Number(values[1]);
            const status = query.includes("'PAID'") ? 'PAID' : 'PENDING';
            store[code] = { order_code: code, amount, status, paid_at: status === 'PAID' ? new Date().toISOString() : null };
          }
        },
        first: async <T>() => {
          if (query.includes('SELECT order_code')) {
            const code = String(values[0]);
            return (store[code] ?? null) as T;
          }
          return null as T;
        },
      }),
    }),
  };

  const env: Env = {
    EVENTS: mockDb as unknown as Env['EVENTS'],
    EVENT_MODE: 'qa',
  };

  // 1. Create order
  const createReq = new Request('https://preview.example/api/orders', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ orderCode: 'BDUT9999', amount: 19000 }),
  });
  const createRes = await handler.fetch(createReq, env);
  assert.equal(createRes.status, 200);
  const created = await createRes.json() as { success: boolean; orderCode: string; status: string };
  assert.equal(created.orderCode, 'BDUT9999');
  assert.equal(created.status, 'PENDING');

  // 2. Query order - should be PENDING
  const getReq = new Request('https://preview.example/api/orders/BDUT9999', { method: 'GET' });
  const getRes = await handler.fetch(getReq, env);
  assert.equal(getRes.status, 200);
  const statusBefore = await getRes.json() as { isPaid: boolean; status: string };
  assert.equal(statusBefore.isPaid, false);
  assert.equal(statusBefore.status, 'PENDING');

  // 3. Mock confirm
  const confirmReq = new Request('https://preview.example/api/orders/mock-confirm', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ orderCode: 'BDUT9999' }),
  });
  const confirmRes = await handler.fetch(confirmReq, env);
  assert.equal(confirmRes.status, 200);

  // 4. Query order - should be PAID
  const getReq2 = new Request('https://preview.example/api/orders/BDUT9999', { method: 'GET' });
  const getRes2 = await handler.fetch(getReq2, env);
  const statusAfter = await getRes2.json() as { isPaid: boolean; status: string };
  assert.equal(statusAfter.isPaid, true);
  assert.equal(statusAfter.status, 'PAID');
});
