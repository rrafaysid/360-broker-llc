import { inquirySchema } from '../shared/schemas';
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
    const parsed = inquirySchema.safeParse(body);
    if (!parsed.success) {
      return sendJson(res, 400, {
        ok: false,
        error: 'Please check the form fields and try again.',
        fieldErrors: parsed.error.flatten().fieldErrors,
      });
    }

    const data = parsed.data;
    if (data.website && data.website.length > 0) {
      return sendJson(res, 200, { ok: true, message: 'Message sent.' });
    }

    const html = buildNotificationHtml('General Website Inquiry', [
      ['Name', data.name],
      ['Email', data.email],
      ['Phone', data.phone || 'Not provided'],
      ['Subject', data.subject],
      ['Message', data.message],
    ]);

    await sendNotificationEmail({
      subject: `[General Inquiry] ${data.subject} — ${data.name}`,
      html,
      replyTo: data.email,
    });

    return sendJson(res, 200, {
      ok: true,
      message: 'Thank you for reaching out. Our team will respond shortly.',
    });
  } catch (err) {
    console.error('Inquiry API error:', err);
    return sendJson(res, 500, {
      ok: false,
      error: 'Unable to send your message right now. Please call us directly.',
    });
  }
}
