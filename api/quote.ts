import { quoteSchema } from '../shared/schemas';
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
    const parsed = quoteSchema.safeParse(body);
    if (!parsed.success) {
      return sendJson(res, 400, {
        ok: false,
        error: 'Please check the highlighted fields and try again.',
        fieldErrors: parsed.error.flatten().fieldErrors,
      });
    }

    const data = parsed.data;
    if (data.website && data.website.length > 0) {
      return sendJson(res, 200, { ok: true, message: 'Quote request received.' });
    }

    const html = buildNotificationHtml('New Custom Quote Request', [
      ['Name', data.name],
      ['Phone', data.phone],
      ['Email', data.email],
      ['Preferred Contact', data.preferredContact],
      ['Service / Inquiry', data.serviceType],
      ['Urgency', data.urgency],
      ['Location', data.location],
      ['Property Type', data.propertyType],
      ['Details', data.details],
    ]);

    await sendNotificationEmail({
      subject: `[Quote Request] ${data.serviceType} — ${data.name}`,
      html,
      replyTo: data.email,
    });

    return sendJson(res, 200, {
      ok: true,
      message: 'Thank you. Your custom quote request has been sent to our team.',
    });
  } catch (err) {
    console.error('Quote API error:', err);
    return sendJson(res, 500, {
      ok: false,
      error: 'Unable to process your request right now. Please call us directly.',
    });
  }
}
