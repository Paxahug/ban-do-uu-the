import type { BetaEvent, EventName } from '../src/beta/events.ts';
import { attributionFrom, eventNames, OFFER_VERSION } from '../src/beta/events.ts';

export interface Env {
  EVENTS: D1Database;
  EVENT_MODE?: 'qa' | 'production';
  PAYOS_CLIENT_ID?: string;
  PAYOS_API_KEY?: string;
  PAYOS_CHECKSUM_KEY?: string;
}

interface D1PreparedStatement {
  bind(...values: (string | number | null)[]): {
    run(): Promise<unknown>;
    first?<T = Record<string, unknown>>(): Promise<T | null>;
  };
}

interface D1Database {
  prepare(query: string): D1PreparedStatement;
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

// ── Webhook HMAC helper ───────────────────────────────────────────────────────
async function hmacSha256(keyStr: string, message: string): Promise<string> {
  const enc = new TextEncoder();
  const key = await crypto.subtle.importKey(
    'raw',
    enc.encode(keyStr),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign']
  );
  const signature = await crypto.subtle.sign('HMAC', key, enc.encode(message));
  return Array.from(new Uint8Array(signature))
    .map(b => b.toString(16).padStart(2, '0'))
    .join('');
}

function getSignatureDataString(data: Record<string, unknown>): string {
  const sortedKeys = Object.keys(data).sort();
  return sortedKeys
    .filter(k => data[k] !== undefined && data[k] !== null)
    .map(k => `${k}=${typeof data[k] === 'object' ? JSON.stringify(data[k]) : String(data[k])}`)
    .join('&');
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);

    // ── 1. Analytics Events Endpoint ─────────────────────────────────────────
    if (url.pathname === '/api/events') {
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
    }

    // ── 2. Order Creation Endpoint ───────────────────────────────────────────
    if (url.pathname === '/api/orders' && request.method === 'POST') {
      try {
        const body = await request.json() as { orderCode?: string; amount?: number; description?: string };
        const orderCode = body.orderCode || `BDUT${Math.floor(1000 + Math.random() * 9000)}`;
        const amount = body.amount || 19000;
        const description = body.description || `Thanh toan don hang ${orderCode}`;

        await env.EVENTS.prepare(
          `INSERT INTO orders (order_code, amount, description, status) VALUES (?, ?, ?, 'PENDING')
           ON CONFLICT(order_code) DO NOTHING`
        ).bind(orderCode, amount, description).run();

        // If payOS credentials exist, we can register payment request with payOS
        let checkoutUrl: string | null = null;
        let qrCode: string | null = null;

        if (env.PAYOS_CLIENT_ID && env.PAYOS_API_KEY && env.PAYOS_CHECKSUM_KEY) {
          try {
            const numericCode = parseInt(orderCode.replace(/\D/g, ''), 10) || Date.now() % 1000000;
            const signatureStr = `amount=${amount}&cancelUrl=${encodeURIComponent(url.origin)}&description=${description}&orderCode=${numericCode}&returnUrl=${encodeURIComponent(url.origin)}`;
            const signature = await hmacSha256(env.PAYOS_CHECKSUM_KEY, signatureStr);

            const payosRes = await fetch('https://api-merchant.payos.vn/v2/payment-requests', {
              method: 'POST',
              headers: {
                'x-client-id': env.PAYOS_CLIENT_ID,
                'x-api-key': env.PAYOS_API_KEY,
                'Content-Type': 'application/json',
              },
              body: JSON.stringify({
                orderCode: numericCode,
                amount,
                description,
                cancelUrl: url.origin,
                returnUrl: url.origin,
                signature,
              }),
            });
            if (payosRes.ok) {
              const resData = await payosRes.json() as { data?: { checkoutUrl?: string; qrCode?: string } };
              checkoutUrl = resData.data?.checkoutUrl ?? null;
              qrCode = resData.data?.qrCode ?? null;
            }
          } catch {
            // Fall back to offline / demo mode
          }
        }

        return new Response(JSON.stringify({
          success: true,
          orderCode,
          amount,
          status: 'PENDING',
          checkoutUrl,
          qrCode,
        }), {
          headers: { 'Content-Type': 'application/json' },
        });
      } catch {
        return new Response(JSON.stringify({ error: 'Cannot create order' }), { status: 400 });
      }
    }

    // ── 3. Check Order Status Endpoint ───────────────────────────────────────
    if (url.pathname.startsWith('/api/orders/') && request.method === 'GET') {
      const orderCode = url.pathname.replace('/api/orders/', '').trim();
      if (!orderCode) return new Response(null, { status: 400 });

      try {
        const query = env.EVENTS.prepare('SELECT order_code, amount, status, paid_at FROM orders WHERE order_code = ?').bind(orderCode);
        const order = query.first ? await query.first<{ order_code: string; amount: number; status: string; paid_at: string | null }>() : null;

        if (!order) {
          return new Response(JSON.stringify({ orderCode, status: 'NOT_FOUND', isPaid: false }), {
            headers: { 'Content-Type': 'application/json' },
          });
        }

        return new Response(JSON.stringify({
          orderCode: order.order_code,
          amount: order.amount,
          status: order.status,
          isPaid: order.status === 'PAID',
          paidAt: order.paid_at,
        }), {
          headers: { 'Content-Type': 'application/json' },
        });
      } catch {
        return new Response(JSON.stringify({ orderCode, status: 'PENDING', isPaid: false }), {
          headers: { 'Content-Type': 'application/json' },
        });
      }
    }

    // ── 4. Mock Confirm (Preview & QA mode) ───────────────────────────────────
    if (url.pathname === '/api/orders/mock-confirm' && request.method === 'POST') {
      try {
        const body = await request.json() as { orderCode?: string };
        const orderCode = body.orderCode;
        if (!orderCode) return new Response(null, { status: 400 });

        await env.EVENTS.prepare(
          `INSERT INTO orders (order_code, amount, description, status, paid_at)
           VALUES (?, 19000, 'Mock paid in preview mode', 'PAID', CURRENT_TIMESTAMP)
           ON CONFLICT(order_code) DO UPDATE SET status = 'PAID', paid_at = CURRENT_TIMESTAMP`
        ).bind(orderCode).run();

        return new Response(JSON.stringify({ success: true, orderCode, status: 'PAID' }), {
          headers: { 'Content-Type': 'application/json' },
        });
      } catch {
        return new Response(JSON.stringify({ error: 'Cannot confirm order' }), { status: 400 });
      }
    }

    // ── 5. payOS Webhook Endpoint ────────────────────────────────────────────
    if (url.pathname === '/api/payment/webhook' && request.method === 'POST') {
      try {
        const body = await request.json() as {
          code?: string;
          desc?: string;
          data?: Record<string, unknown>;
          signature?: string;
        };

        if (!body.data || !body.signature) {
          return new Response(JSON.stringify({ error: 'Invalid webhook payload' }), { status: 400 });
        }

        // Verify signature if PAYOS_CHECKSUM_KEY is configured
        if (env.PAYOS_CHECKSUM_KEY) {
          const dataStr = getSignatureDataString(body.data);
          const expectedSig = await hmacSha256(env.PAYOS_CHECKSUM_KEY, dataStr);
          if (expectedSig !== body.signature) {
            return new Response(JSON.stringify({ error: 'Invalid signature' }), { status: 400 });
          }
        }

        const data = body.data;
        const orderCode = String(data.orderCode || '');
        const amount = Number(data.amount) || 19000;
        const reference = String(data.reference || '');

        if (orderCode) {
          // Look for BDUT prefix or exact match
          const possibleCode = orderCode.startsWith('BDUT') ? orderCode : `BDUT${orderCode}`;
          await env.EVENTS.prepare(
            `INSERT INTO orders (order_code, amount, description, status, transaction_ref, paid_at)
             VALUES (?, ?, 'payOS Webhook confirmation', 'PAID', ?, CURRENT_TIMESTAMP)
             ON CONFLICT(order_code) DO UPDATE SET status = 'PAID', transaction_ref = ?, paid_at = CURRENT_TIMESTAMP`
          ).bind(possibleCode, amount, reference, reference).run();
        }

        return new Response(JSON.stringify({ success: true }), {
          status: 200,
          headers: { 'Content-Type': 'application/json' },
        });
      } catch {
        return new Response(JSON.stringify({ error: 'Internal webhook error' }), { status: 500 });
      }
    }

    return new Response(null, { status: 404 });
  },
};
