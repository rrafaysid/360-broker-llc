import { describe, expect, it } from 'vitest';
import {
  bookingSchema,
  createPaymentSchema,
  inquirySchema,
  quoteSchema,
} from '../shared/schemas';

describe('Zod Form Schemas', () => {
  it('validates a complete financing/consultation request', () => {
    const res = quoteSchema.safeParse({
      name: 'Jordan Taylor',
      phone: '(888) 304-8808',
      email: 'jordan@example.com',
      preferredContact: 'phone',
      serviceType: 'business-commercial-financing',
      timeline: 'asap',
      location: 'Miami, FL',
      details: 'Looking to structure commercial expansion financing.',
      consent: true,
      website: '',
    });
    expect(res.success).toBe(true);
  });

  it('rejects quote request when consent is false or honeypot is filled', () => {
    const noConsent = quoteSchema.safeParse({
      name: 'Jordan Taylor',
      phone: '(888) 304-8808',
      email: 'jordan@example.com',
      preferredContact: 'phone',
      serviceType: 'auto-financing',
      timeline: 'two-weeks',
      location: 'Miami, FL',
      details: 'Looking to finance an executive vehicle.',
      consent: false,
    });
    expect(noConsent.success).toBe(false);

    const bot = quoteSchema.safeParse({
      name: 'Bot',
      phone: '(888) 304-8808',
      email: 'bot@example.com',
      preferredContact: 'email',
      serviceType: 'personal-loans',
      timeline: 'exploring',
      location: 'Miami, FL',
      details: 'Spam message longer than ten characters.',
      consent: true,
      website: 'https://spam.example',
    });
    expect(bot.success).toBe(false);
  });

  it('validates general inquiry and booking schemas', () => {
    expect(
      inquirySchema.safeParse({
        name: 'Alex Morgan',
        email: 'alex@example.com',
        phone: '',
        subject: 'Corporate deal inquiry',
        message: 'Looking to discuss commercial acquisition brokering.',
        consent: true,
      }).success
    ).toBe(true);

    expect(
      bookingSchema.safeParse({
        name: 'Sam Lee',
        phone: '+1 754 224 0742',
        email: 'sam@example.com',
        division: 'financing',
        preferredDate: '2026-12-10',
        timeWindow: 'morning',
        timeZone: 'EST',
        meetingType: 'phone',
        notes: 'Commercial financing discussion',
        consent: true,
      }).success
    ).toBe(true);
  });

  it('enforces payment type and min/max bounds', () => {
    const schema = createPaymentSchema(5, 5000);
    expect(
      schema.safeParse({
        payerName: 'Client Name',
        email: 'client@example.com',
        paymentType: 'vehicle-purchase',
        invoiceReference: 'AGR-1001',
        amountUsd: 250.5,
      }).success
    ).toBe(true);

    expect(
      schema.safeParse({
        payerName: 'Client Name',
        email: 'client@example.com',
        paymentType: 'loan-payment',
        invoiceReference: 'INV-1001',
        amountUsd: 2,
      }).success
    ).toBe(false);

    expect(
      schema.safeParse({
        payerName: 'Client Name',
        email: 'client@example.com',
        paymentType: 'invoice',
        invoiceReference: 'INV-1001',
        amountUsd: 10000,
      }).success
    ).toBe(false);
  });
});
