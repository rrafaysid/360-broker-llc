import { PAYMENT_TYPE_OPTIONS, paymentNoticeSchema } from '../shared/schemas';
import {
  applyCors,
  buildNotificationHtml,
  checkRateLimit,
  parseJsonBody,
  sendJson,
  sendNotificationEmail,
  type VercelRequest,
  type VercelResponse,
} from './_utils';

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (applyCors(req, res)) return;
  if (req.method !== 'POST') {
    return sendJson(res, 405, { ok: false, error: 'Method not allowed' });
  }
  if (!checkRateLimit(req, res)) return;

  try {
    const body = await parseJsonBody(req);
    const parsed = paymentNoticeSchema.safeParse(body);
    if (!parsed.success) {
      return sendJson(res, 400, {
        ok: false,
        error: 'Please check the highlighted fields and try again.',
        fieldErrors: parsed.error.flatten().fieldErrors,
      });
    }

    const data = parsed.data;
    if (data.website && data.website.length > 0) {
      return sendJson(res, 200, { ok: true, message: 'Payment notice received.' });
    }

    const paymentTypeLabel =
      PAYMENT_TYPE_OPTIONS.find((o) => o.value === data.paymentType)?.label || data.paymentType;

    // Never include bank routing or account numbers in notification emails
    const html = buildNotificationHtml('ACH Bank Transfer Notice', [
      ['Payer Name', data.name],
      ['Payer Email', data.email],
      ['Payment Type', paymentTypeLabel],
      ['Reference / Agreement / Invoice', data.reference],
      ['Amount Sent (USD)', `$${data.amountUsd.toFixed(2)}`],
      ['Date Sent', data.dateSent],
      ['Note', data.note || 'None'],
    ]);

    await sendNotificationEmail({
      subject: `[ACH Payment Notice] ${paymentTypeLabel} $${data.amountUsd.toFixed(2)} — Ref: ${data.reference}`,
      html,
      replyTo: data.email,
    });

    return sendJson(res, 200, {
      ok: true,
      message: 'Thank you. We have logged your ACH transfer notice and will match it upon receipt.',
    });
  } catch (err) {
    console.error('Payment notice API error:', err);
    return sendJson(res, 500, {
      ok: false,
      error: 'Unable to send notice right now. Please call us directly.',
    });
  }
}
