import Stripe from 'stripe';
import {
  buildNotificationHtml,
  readRawBody,
  sendJson,
  sendNotificationEmail,
  type VercelRequest,
  type VercelResponse,
} from './_utils';

// Disable Vercel's automatic body parsing so we can verify the raw Stripe signature
export const config = {
  api: {
    bodyParser: false,
  },
};

// In-memory idempotency guard per serverless instance; replace with persistent store if scaled
const processedEvents = new Set<string>();

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') {
    return sendJson(res, 405, { ok: false, error: 'Method not allowed' });
  }

  const secretKey = process.env.STRIPE_SECRET_KEY;
  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;

  if (!secretKey || !webhookSecret) {
    return sendJson(res, 500, { ok: false, error: 'Stripe webhook is not configured.' });
  }

  const signature = req.headers['stripe-signature'];
  if (typeof signature !== 'string') {
    return sendJson(res, 400, { ok: false, error: 'Missing Stripe-Signature header.' });
  }

  let event: Stripe.Event;
  try {
    const rawBody = await readRawBody(req);
    const stripe = new Stripe(secretKey);
    event = stripe.webhooks.constructEvent(rawBody, signature, webhookSecret);
  } catch (err) {
    console.error('Stripe webhook signature verification failed:', err);
    return sendJson(res, 400, { ok: false, error: 'Invalid webhook signature.' });
  }

  if (processedEvents.has(event.id)) {
    return sendJson(res, 200, { received: true, duplicate: true });
  }
  processedEvents.add(event.id);

  try {
    if (event.type === 'checkout.session.completed') {
      const session = event.data.object as Stripe.Checkout.Session;
      const amountUsd =
        typeof session.amount_total === 'number'
          ? `$${(session.amount_total / 100).toFixed(2)} USD`
          : 'Unknown';
      const invoiceRef = session.metadata?.invoiceReference || 'N/A';
      const payerName = session.metadata?.payerName || 'N/A';
      const payerPhone = session.metadata?.phone || '';
      const note = session.metadata?.note || '';
      const paymentId =
        typeof session.payment_intent === 'string'
          ? session.payment_intent
          : session.id;

      const html = buildNotificationHtml('Online Payment Received', [
        ['Invoice / Reference', invoiceRef],
        ['Amount Paid', amountUsd],
        ['Payer Name', payerName],
        ['Payer Email', session.customer_email || 'Not provided'],
        ['Payer Phone', payerPhone],
        ['Note', note],
        ['Stripe Payment ID', paymentId],
      ]);

      await sendNotificationEmail({
        subject: `[Payment Received] ${amountUsd} — Ref: ${invoiceRef}`,
        html,
        replyTo: session.customer_email || undefined,
      });

      if (session.customer_email) {
        const receiptHtml = buildNotificationHtml('Payment Confirmation Receipt', [
          ['Status', 'Paid in Full'],
          ['Invoice / Reference', invoiceRef],
          ['Amount Paid', amountUsd],
          ['Stripe Reference', paymentId],
        ]);
        await sendNotificationEmail({
          to: session.customer_email,
          subject: `Payment Receipt — 360 Brokers LLC (Ref: ${invoiceRef})`,
          html: receiptHtml,
        });
      }
    } else if (event.type === 'payment_intent.payment_failed') {
      const intent = event.data.object as Stripe.PaymentIntent;
      console.warn('Stripe payment failed:', {
        id: intent.id,
        reason: intent.last_payment_error?.message,
      });
    }

    return sendJson(res, 200, { received: true });
  } catch (err) {
    console.error('Stripe webhook handler error:', err);
    return sendJson(res, 500, { ok: false, error: 'Webhook processing error.' });
  }
}
