import Stripe from 'stripe';
import { createPaymentSchema } from '../shared/schemas';
import {
  applyCors,
  checkRateLimit,
  parseJsonBody,
  sendJson,
  type VercelRequest,
  type VercelResponse,
} from './_utils';

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (applyCors(req, res)) return;
  if (req.method !== 'POST') {
    return sendJson(res, 405, { ok: false, error: 'Method not allowed' });
  }
  if (!checkRateLimit(req, res)) return;

  const secretKey = process.env.STRIPE_SECRET_KEY;
  if (!secretKey || secretKey.includes('your_secret_key')) {
    return sendJson(res, 503, {
      ok: false,
      error: 'Online payments are being activated. Please call us to arrange payment.',
    });
  }

  const minUsd = Number(process.env.PAYMENT_MIN_USD || 1);
  const maxUsd = Number(process.env.PAYMENT_MAX_USD || 100000);
  const siteUrl = (process.env.SITE_URL || 'http://localhost:5173').replace(/\/$/, '');

  try {
    const body = await parseJsonBody(req);
    const schema = createPaymentSchema(minUsd, maxUsd);
    const parsed = schema.safeParse(body);

    if (!parsed.success) {
      return sendJson(res, 400, {
        ok: false,
        error: 'Please check your payment details and try again.',
        fieldErrors: parsed.error.flatten().fieldErrors,
      });
    }

    const data = parsed.data;
    if (data.website && data.website.length > 0) {
      return sendJson(res, 400, { ok: false, error: 'Invalid submission.' });
    }

    const stripe = new Stripe(secretKey);
    const unitAmountCents = Math.round(data.amountUsd * 100);

    const session = await stripe.checkout.sessions.create({
      mode: 'payment',
      customer_email: data.email,
      line_items: [
        {
          price_data: {
            currency: 'usd',
            product_data: {
              name: `Invoice/Deposit: ${data.invoiceReference}`,
              description: data.note ? data.note : undefined,
            },
            unit_amount: unitAmountCents,
          },
          quantity: 1,
        },
      ],
      metadata: {
        invoiceReference: data.invoiceReference,
        payerName: data.payerName,
        phone: data.phone || '',
        note: data.note || '',
      },
      success_url: `${siteUrl}/pay/success?reference=${encodeURIComponent(data.invoiceReference)}`,
      cancel_url: `${siteUrl}/pay/cancel`,
    });

    if (!session.url) {
      throw new Error('Stripe did not return a checkout URL.');
    }

    return sendJson(res, 200, {
      ok: true,
      url: session.url,
      sessionId: session.id,
    });
  } catch (err) {
    console.error('Create payment session error:', err);
    return sendJson(res, 500, {
      ok: false,
      error: 'Unable to start payment session. Please call us to arrange payment.',
    });
  }
}
