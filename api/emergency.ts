import { emergencySchema } from '../shared/schemas';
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
    const parsed = emergencySchema.safeParse(body);
    if (!parsed.success) {
      return sendJson(res, 400, {
        ok: false,
        error: 'Please fill in all required fields.',
        fieldErrors: parsed.error.flatten().fieldErrors,
      });
    }

    const data = parsed.data;
    if (data.website && data.website.length > 0) {
      return sendJson(res, 200, { ok: true, message: 'Urgent request received.' });
    }

    const html = buildNotificationHtml('URGENT Emergency Dispatch Request', [
      ['Name', data.name],
      ['Callback Phone', data.phone],
      ['Location', data.location],
      ['Situation', data.description],
    ]);

    await sendNotificationEmail({
      subject: `URGENT: Emergency Dispatch Request — ${data.name} (${data.phone})`,
      html,
    });

    return sendJson(res, 200, {
      ok: true,
      message:
        'Urgent dispatch alert sent. If you are able to speak, you may also call our 24/7 line immediately.',
    });
  } catch (err) {
    console.error('Emergency API error:', err);
    return sendJson(res, 500, {
      ok: false,
      error: 'Unable to send alert. Please call our 24/7 emergency line immediately.',
    });
  }
}
