import { z } from 'zod';

export const FINANCING_SERVICE_OPTIONS = [
  { value: 'auto-financing', label: 'Auto Financing' },
  { value: 'personal-loans', label: 'Personal Loan' },
  { value: 'business-commercial-financing', label: 'Business & Commercial Financing' },
] as const;

export const PAYMENTS_AUTO_SERVICE_OPTIONS = [
  { value: 'payment-services', label: 'Payment Question' },
  { value: 'auto-sales-rentals', label: 'Auto Sale' },
  { value: 'auto-rental', label: 'Auto Rental' },
] as const;

export const BROKERING_SERVICE_OPTIONS = [
  { value: 'government-contract-brokering', label: 'Government Contract Brokering' },
  { value: 'real-estate-property-deals', label: 'Real Estate & Property Deal' },
  { value: 'business-acquisitions', label: 'Business Acquisition' },
  { value: 'merchandise-brokering', label: 'Merchandise Brokering' },
  { value: 'other', label: 'Other Corporate / Financial Inquiry' },
] as const;

export const ALL_SERVICE_VALUES = [
  ...FINANCING_SERVICE_OPTIONS.map((o) => o.value),
  ...PAYMENTS_AUTO_SERVICE_OPTIONS.map((o) => o.value),
  ...BROKERING_SERVICE_OPTIONS.map((o) => o.value),
] as const;

export const PAYMENT_TYPE_OPTIONS = [
  { value: 'loan-payment', label: 'Loan Payment' },
  { value: 'vehicle-purchase', label: 'Vehicle Purchase' },
  { value: 'vehicle-rental', label: 'Vehicle Rental' },
  { value: 'deposit', label: 'Deposit' },
  { value: 'invoice', label: 'Invoice' },
  { value: 'other', label: 'Other' },
] as const;

export const PAYMENT_TYPE_VALUES = [
  'loan-payment',
  'vehicle-purchase',
  'vehicle-rental',
  'deposit',
  'invoice',
  'other',
] as const;

const phoneRegex = /^[+]?[\d\s().-]{7,24}$/;

const honeypotField = z.string().max(0, 'Invalid submission').optional();

const consentField = z.boolean().refine((val) => val === true, {
  message: 'Please confirm that you agree to be contacted about your request.',
});

export const quoteSchema = z.object({
  name: z.string().trim().min(2, 'Please enter your full name').max(120),
  phone: z
    .string()
    .trim()
    .regex(phoneRegex, 'Please enter a valid phone number'),
  email: z.string().trim().email('Please enter a valid email address').max(160),
  preferredContact: z.enum(['phone', 'email', 'either']),
  serviceType: z.enum(ALL_SERVICE_VALUES, {
    message: 'Please select a service or inquiry type',
  }),
  timeline: z.enum(['asap', 'two-weeks', 'this-month', 'exploring']),
  location: z
    .string()
    .trim()
    .min(2, 'Please enter city, state, or country')
    .max(160),
  details: z
    .string()
    .trim()
    .min(10, 'Please provide a brief summary of your request (at least 10 characters)')
    .max(3000),
  consent: consentField,
  website: honeypotField,
});

export const inquirySchema = z.object({
  name: z.string().trim().min(2, 'Please enter your name').max(120),
  email: z.string().trim().email('Please enter a valid email address').max(160),
  phone: z
    .string()
    .trim()
    .regex(phoneRegex, 'Please enter a valid phone number')
    .or(z.literal(''))
    .optional(),
  subject: z.string().trim().min(3, 'Please enter a subject').max(160),
  message: z
    .string()
    .trim()
    .min(10, 'Please enter your message (at least 10 characters)')
    .max(3000),
  consent: consentField,
  website: honeypotField,
});

export const bookingSchema = z.object({
  name: z.string().trim().min(2, 'Please enter your full name').max(120),
  phone: z
    .string()
    .trim()
    .regex(phoneRegex, 'Please enter a valid phone number'),
  email: z.string().trim().email('Please enter a valid email address').max(160),
  division: z.enum(['financing', 'payments-auto', 'deal-brokering']),
  preferredDate: z.string().trim().min(4, 'Please choose a preferred date').max(40),
  timeWindow: z.enum(['morning', 'afternoon', 'evening', 'flexible']),
  timeZone: z.string().trim().min(2, 'Please specify your time zone').max(60),
  meetingType: z.enum(['phone', 'video', 'in-person']),
  notes: z.string().trim().max(2000).optional(),
  consent: consentField,
  website: honeypotField,
});

export function createPaymentSchema(minUsd = 1, maxUsd = 100000) {
  return z.object({
    payerName: z.string().trim().min(2, 'Please enter the payer name').max(120),
    email: z.string().trim().email('Please enter a valid email for your receipt').max(160),
    phone: z
      .string()
      .trim()
      .regex(phoneRegex, 'Please enter a valid phone number')
      .or(z.literal(''))
      .optional(),
    paymentType: z.enum(PAYMENT_TYPE_VALUES, {
      message: 'Please select a payment type',
    }),
    invoiceReference: z
      .string()
      .trim()
      .min(2, 'Please enter your reference, agreement, or invoice number')
      .max(80),
    amountUsd: z
      .number({ message: 'Please enter a valid dollar amount' })
      .min(minUsd, `Minimum payment amount is $${minUsd}`)
      .max(maxUsd, `Maximum single online payment is $${maxUsd.toLocaleString()}`),
    note: z.string().trim().max(500).optional(),
    website: honeypotField,
  });
}

export const paymentSchema = createPaymentSchema(1, 100000);

export const paymentNoticeSchema = z.object({
  name: z.string().trim().min(2, 'Please enter your full name').max(120),
  email: z.string().trim().email('Please enter a valid email address').max(160),
  paymentType: z.enum(PAYMENT_TYPE_VALUES, {
    message: 'Please select a payment type',
  }),
  reference: z
    .string()
    .trim()
    .min(2, 'Please enter your reference, agreement, or invoice number')
    .max(80),
  amountUsd: z
    .number({ message: 'Please enter the dollar amount sent' })
    .min(1, 'Minimum amount is $1')
    .max(1000000, 'Please verify the amount entered'),
  dateSent: z.string().trim().min(4, 'Please enter the date sent').max(40),
  note: z.string().trim().max(500).optional(),
  consent: consentField,
  website: honeypotField,
});
