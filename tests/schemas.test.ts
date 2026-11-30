import { describe, expect, it } from 'vitest';
import {
  bookingSchema,
  createPaymentSchema,
  emergencySchema,
  inquirySchema,
  quoteSchema,
} from '../shared/schemas';

describe('Zod Form Schemas', () => {
  it('validates a complete quote request', () => {
    const res = quoteSchema.safeParse({
      name: 'Jordan Taylor',
      phone: '754-224-0742',
      email: 'jordan@example.com',
      preferredContact: 'phone',
      serviceType: 'crime-scene-cleanup',
      urgency: 'emergency',
      location: 'Miami, FL',
      propertyType: 'residential',
      details: 'Need discreet assessment for a residential property.',
      consent: true,
      website: '',
    });
    expect(res.success).toBe(true);
  });

  it('rejects quote request when consent is false or honeypot is filled', () => {
    const noConsent = quoteSchema.safeParse({
      name: 'Jordan Taylor',
      phone: '754-224-0742',
      email: 'jordan@example.com',
      preferredContact: 'phone',
      serviceType: 'crime-scene-cleanup',
      urgency: '24h',
      location: 'Miami, FL',
      details: 'Need discreet assessment for a residential property.',
      consent: false,
    });
    expect(noConsent.success).toBe(false);

    const bot = quoteSchema.safeParse({
      name: 'Bot',
      phone: '754-224-0742',
      email: 'bot@example.com',
      preferredContact: 'email',
      serviceType: 'hoarding-cleanup',
      urgency: 'planning',
      location: 'Miami, FL',
      details: 'Spam message longer than ten characters.',
      consent: true,
      website: 'https://spam.example',
    });
    expect(bot.success).toBe(false);
  });

  it('validates general inquiry, booking, and emergency schemas', () => {
    expect(
      inquirySchema.safeParse({
        name: 'Alex Morgan',
        email: 'alex@example.com',
        phone: '',
        subject: 'Commercial inquiry',
        message: 'Looking to discuss commercial biohazard readiness.',
        consent: true,
      }).success
    ).toBe(true);

    expect(
      bookingSchema.safeParse({
        name: 'Sam Lee',
        phone: '+1 754 224 0742',
        email: 'sam@example.com',
        division: 'brokerage-financing',
        preferredDate: '2026-12-10',
        timeWindow: 'morning',
        timeZone: 'EST',
        meetingType: 'phone',
        notes: 'Commercial financing discussion',
        consent: true,
      }).success
    ).toBe(true);

    expect(
      emergencySchema.safeParse({
        name: 'Casey',
        phone: '754-224-0742',
        location: 'Fort Lauderdale, FL',
        description: 'Sewage backup in basement.',
        consent: true,
      }).success
    ).toBe(true);
  });

  it('enforces payment min and max bounds', () => {
    const schema = createPaymentSchema(5, 5000);
    expect(
      schema.safeParse({
        payerName: 'Client Name',
        email: 'client@example.com',
        invoiceReference: 'INV-1001',
        amountUsd: 250.5,
      }).success
    ).toBe(true);

    expect(
      schema.safeParse({
        payerName: 'Client Name',
        email: 'client@example.com',
        invoiceReference: 'INV-1001',
        amountUsd: 2,
      }).success
    ).toBe(false);

    expect(
      schema.safeParse({
        payerName: 'Client Name',
        email: 'client@example.com',
        invoiceReference: 'INV-1001',
        amountUsd: 10000,
      }).success
    ).toBe(false);
  });
});
