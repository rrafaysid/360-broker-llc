import emailjs from '@emailjs/browser';
import { site } from '@/config/site';

const EMAILJS_SERVICE_ID =
  (import.meta.env.VITE_EMAILJS_SERVICE_ID as string | undefined) || 'service_llmpyoa';
const EMAILJS_TEMPLATE_ID =
  (import.meta.env.VITE_EMAILJS_TEMPLATE_ID as string | undefined) || 'template_ek3i9x4';
const EMAILJS_PUBLIC_KEY =
  (import.meta.env.VITE_EMAILJS_PUBLIC_KEY as string | undefined) || 'bxvMrV-G0MQx21sCc';

export interface EmailTemplatePayload {
  from_name: string;
  from_email: string;
  phone?: string;
  subject: string;
  message: string;
}

export async function sendFormEmail(payload: EmailTemplatePayload): Promise<void> {
  const sentAt = new Date().toLocaleString('en-US', {
    dateStyle: 'medium',
    timeStyle: 'short',
  });

  await emailjs.send(
    EMAILJS_SERVICE_ID,
    EMAILJS_TEMPLATE_ID,
    {
      site_name: site.name,
      from_name: payload.from_name,
      from_email: payload.from_email,
      phone: payload.phone && payload.phone.trim().length > 0 ? payload.phone.trim() : 'Not provided',
      subject: payload.subject,
      message: payload.message,
      sent_at: sentAt,
    },
    { publicKey: EMAILJS_PUBLIC_KEY }
  );
}
