import type { IncomingMessage, ServerResponse } from 'node:http';
import { Resend } from 'resend';

export interface VercelRequest extends IncomingMessage {
  body?: unknown;
  query?: Record<string, string | string[]>;
}

export interface VercelResponse extends ServerResponse {
  status: (code: number) => VercelResponse;
  json: (data: unknown) => void;
}

const rateLimitStore = new Map<string, { count: number; resetAt: number }>();
const RATE_LIMIT_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX = 12;

export function applyCors(req: VercelRequest, res: VercelResponse): boolean {
  const allowedOrigin = process.env.SITE_URL || 'http://localhost:5173';
  const origin = req.headers.origin;

  if (!origin || origin === allowedOrigin || origin.startsWith('http://localhost:')) {
    res.setHeader('Access-Control-Allow-Origin', origin || allowedOrigin);
  }
  res.setHeader('Vary', 'Origin');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Stripe-Signature');

  if (req.method === 'OPTIONS') {
    res.statusCode = 204;
    res.end();
    return true;
  }
  return false;
}

export function getClientIp(req: VercelRequest): string {
  const forwarded = req.headers['x-forwarded-for'];
  if (typeof forwarded === 'string' && forwarded.length > 0) {
    return forwarded.split(',')[0].trim();
  }
  return req.socket?.remoteAddress || 'unknown';
}

export function checkRateLimit(req: VercelRequest, res: VercelResponse): boolean {
  const ip = getClientIp(req);
  const now = Date.now();
  const entry = rateLimitStore.get(ip);

  if (!entry || now > entry.resetAt) {
    rateLimitStore.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return true;
  }

  if (entry.count >= RATE_LIMIT_MAX) {
    sendJson(res, 429, {
      ok: false,
      error: 'Too many requests. Please wait a moment or call us directly.',
    });
    return false;
  }

  entry.count += 1;
  return true;
}

export function sendJson(res: VercelResponse, statusCode: number, payload: unknown): void {
  res.statusCode = statusCode;
  res.setHeader('Content-Type', 'application/json');
  res.end(JSON.stringify(payload));
}

export async function readRawBody(req: IncomingMessage): Promise<Buffer> {
  const chunks: Buffer[] = [];
  for await (const chunk of req) {
    chunks.push(typeof chunk === 'string' ? Buffer.from(chunk) : chunk);
  }
  return Buffer.concat(chunks);
}

export async function parseJsonBody(req: VercelRequest): Promise<unknown> {
  if (req.body && typeof req.body === 'object') {
    return req.body;
  }
  const raw = await readRawBody(req);
  if (!raw.length) return {};
  return JSON.parse(raw.toString('utf8'));
}

export function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function buildNotificationHtml(
  heading: string,
  rows: Array<[string, string | undefined]>
): string {
  const rowsHtml = rows
    .filter(([, val]) => val !== undefined && val !== '')
    .map(
      ([label, val]) => `
      <tr>
        <td style="padding:8px 12px;border-bottom:1px solid #e5e7eb;font-weight:600;color:#111111;width:180px;vertical-align:top;">${escapeHtml(label)}</td>
        <td style="padding:8px 12px;border-bottom:1px solid #e5e7eb;color:#374151;white-space:pre-wrap;">${escapeHtml(String(val))}</td>
      </tr>`
    )
    .join('');

  return `
  <div style="font-family:system-ui,-apple-system,sans-serif;max-width:640px;margin:0 auto;border:1px solid #e5e7eb;border-radius:8px;overflow:hidden;">
    <div style="background:#007C87;color:#ffffff;padding:16px 20px;">
      <h1 style="margin:0;font-size:18px;">360 Brokers LLC — ${escapeHtml(heading)}</h1>
    </div>
    <table style="width:100%;border-collapse:collapse;background:#ffffff;font-size:14px;">
      ${rowsHtml}
    </table>
  </div>`;
}

export async function sendNotificationEmail(opts: {
  subject: string;
  html: string;
  replyTo?: string;
  to?: string;
}): Promise<void> {
  const notifyEmail = opts.to || process.env.NOTIFY_EMAIL || '360brokerllc@gmail.com';
  const apiKey = process.env.RESEND_API_KEY;
  const fromEmail =
    process.env.RESEND_FROM_EMAIL || '360 Brokers LLC <onboarding@resend.dev>';

  if (!apiKey || apiKey.includes('your_resend_api_key')) {
    console.info('[DEV EMAIL LOG]', {
      to: notifyEmail,
      subject: opts.subject,
      replyTo: opts.replyTo,
    });
    return;
  }

  const resend = new Resend(apiKey);
  await resend.emails.send({
    from: fromEmail,
    to: notifyEmail,
    subject: opts.subject,
    html: opts.html,
    replyTo: opts.replyTo,
  });
}
