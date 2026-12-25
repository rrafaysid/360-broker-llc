import { bookingSchema } from '../shared/schemas';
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
    const parsed = bookingSchema.safeParse(body);
    if (!parsed.success) {
      return sendJson(res, 400, {
        ok: false,
        error: 'Please check the highlighted fields and try again.',
        fieldErrors: parsed.error.flatten().fieldErrors,
      });
    }

    const data = parsed.data;
    if (data.website && data.website.length > 0) {
      return sendJson(res, 200, { ok: true, message: 'Consultation request received.' });
    }

    const html = buildNotificationHtml('Consultation Booking Request', [
      ['Name', data.name],
      ['Phone', data.phone],
      ['Email', data.email],
      ['Division', data.division],
      ['Preferred Date', data.preferredDate],
      ['Time Window', data.timeWindow],
      ['Time Zone', data.timeZone],
      ['Meeting Type', data.meetingType],
      ['Notes', data.notes || 'None'],
    ]);

    await sendNotificationEmail({
      subject: `[Consultation Booking] ${data.division} — ${data.name}`,
      html,
      replyTo: data.email,
    });

    return sendJson(res, 200, {
      ok: true,
      message:
        'Thank you. Your consultation request has been received and our team will contact you to confirm the final time.',
    });
  } catch (err) {
    console.error('Booking API error:', err);
    return sendJson(res, 500, {
      ok: false,
      error: 'Unable to submit consultation request right now. Please call us directly.',
    });
  }
}
