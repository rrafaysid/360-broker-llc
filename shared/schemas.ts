import { z } from 'zod';

export const BIOHAZARD_SERVICE_OPTIONS = [
  { value: 'crime-scene-cleanup', label: 'Crime Scene Cleanup' },
  { value: 'blood-bodily-fluid-cleanup', label: 'Blood & Bodily Fluid Cleanup' },
  { value: 'unattended-death-cleanup', label: 'Unattended Death Cleanup' },
  { value: 'hoarding-cleanup', label: 'Hoarding Cleanup' },
  { value: 'sewage-contamination-cleanup', label: 'Sewage & Contamination Cleanup' },
  { value: 'infectious-disease-decontamination', label: 'Infectious Disease Decontamination' },
  { value: 'hazardous-waste-removal', label: 'Hazardous Waste Removal' },
  { value: 'commercial-biohazard-cleaning', label: 'Commercial Biohazard Cleaning' },
  { value: 'drywall-cleaning', label: 'Drywall Cleaning' },
  { value: 'water-damage-restoration', label: 'Water Damage Restoration' },
  { value: 'fire-smoke-damage-restoration', label: 'Fire & Smoke Damage Restoration' },
  { value: 'odor-control', label: 'Odor Control' },
  { value: 'structural-commercial-drying', label: 'Structural & Commercial Drying' },
  { value: 'carpet-cleaning', label: 'Carpet Cleaning' },
] as const;

export const BROKERAGE_SERVICE_OPTIONS = [
  { value: 'government-contract-brokering', label: 'Government Contract Brokering' },
  { value: 'real-estate-property', label: 'Real Estate & Property Brokering' },
  { value: 'business-acquisition', label: 'Business Acquisition Brokering' },
  { value: 'merchandise-brokering', label: 'Merchandise Brokering' },
  { value: 'auto-financing', label: 'Auto Financing' },
  { value: 'home-financing', label: 'Home Financing' },
  { value: 'personal-loan', label: 'Personal Loan' },
  { value: 'business-commercial-financing', label: 'Business & Commercial Financing' },
  { value: 'other-brokerage', label: 'Other Deal or Financing Inquiry' },
] as const;

export const ALL_SERVICE_VALUES = [
  ...BIOHAZARD_SERVICE_OPTIONS.map((o) => o.value),
  ...BROKERAGE_SERVICE_OPTIONS.map((o) => o.value),
] as const;

export const BIOHAZARD_VALUE_SET = new Set<string>(
  BIOHAZARD_SERVICE_OPTIONS.map((o) => o.value)
);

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
  urgency: z.enum(['emergency', '24h', 'this-week', 'planning']),
  location: z
    .string()
    .trim()
    .min(2, 'Please enter city, state, or country')
    .max(160),
  propertyType: z.enum(['residential', 'commercial', 'other']).optional(),
  details: z
    .string()
    .trim()
    .min(10, 'Please provide a brief description of your situation (at least 10 characters)')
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
  division: z.enum(['biohazard-restoration', 'brokerage-financing', 'both']),
  preferredDate: z.string().trim().min(4, 'Please choose a preferred date').max(40),
  timeWindow: z.enum(['morning', 'afternoon', 'evening', 'flexible']),
  timeZone: z.string().trim().min(2, 'Please specify your time zone').max(60),
  meetingType: z.enum(['phone', 'video', 'on-site']),
  notes: z.string().trim().max(2000).optional(),
  consent: consentField,
  website: honeypotField,
});

export const emergencySchema = z.object({
  name: z.string().trim().min(2, 'Please enter your name').max(120),
  phone: z
    .string()
    .trim()
    .regex(phoneRegex, 'Please enter a valid callback number'),
  location: z.string().trim().min(2, 'Please enter the site location').max(200),
  description: z
    .string()
    .trim()
    .min(5, 'Please briefly describe what happened')
    .max(2000),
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
    invoiceReference: z
      .string()
      .trim()
      .min(2, 'Please enter your invoice or reference number')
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
