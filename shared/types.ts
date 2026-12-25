import type { z } from 'zod';
import type {
  quoteSchema,
  inquirySchema,
  bookingSchema,
  paymentSchema,
  paymentNoticeSchema,
} from './schemas';

export type QuoteInput = z.infer<typeof quoteSchema>;
export type InquiryInput = z.infer<typeof inquirySchema>;
export type BookingInput = z.infer<typeof bookingSchema>;
export type PaymentInput = z.infer<typeof paymentSchema>;
export type PaymentNoticeInput = z.infer<typeof paymentNoticeSchema>;

export interface ApiSuccessResponse {
  ok: true;
  message: string;
}

export interface ApiErrorResponse {
  ok: false;
  error: string;
  fieldErrors?: Record<string, string[]>;
}

export interface PaymentSessionResponse {
  ok: true;
  url: string;
  sessionId: string;
}
