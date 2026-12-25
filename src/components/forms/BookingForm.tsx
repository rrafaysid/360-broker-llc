import { zodResolver } from '@hookform/resolvers/zod';
import { CheckCircle2, Loader2 } from 'lucide-react';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { bookingSchema } from '@shared/schemas';
import type { BookingInput } from '@shared/types';
import { trackFormSubmit } from '@/lib/analytics';
import { sendFormEmail } from '@/lib/email';

export function BookingForm() {
  const [submitState, setSubmitState] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [serverMessage, setServerMessage] = useState('');

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<BookingInput>({
    resolver: zodResolver(bookingSchema),
    defaultValues: {
      name: '',
      phone: '',
      email: '',
      division: 'financing',
      preferredDate: '',
      timeWindow: 'morning',
      timeZone: 'Eastern Time (ET)',
      meetingType: 'phone',
      notes: '',
      consent: false,
      website: '',
    },
  });

  async function onSubmit(values: BookingInput) {
    setSubmitState('submitting');
    setServerMessage('');
    try {
      if (values.website && values.website.length > 0) {
        setSubmitState('success');
        setServerMessage(
          'Thank you. Your consultation request has been received and our team will contact you to confirm the final time.'
        );
        reset();
        return;
      }

      const divisionMap: Record<BookingInput['division'], string> = {
        financing: 'Financing',
        'payments-auto': 'Payments & Auto',
        'deal-brokering': 'Deal Brokering',
      };

      const message = [
        `Request Type: Consultation Booking`,
        `Division: ${divisionMap[values.division]}`,
        `Preferred Date: ${values.preferredDate}`,
        `Time Window: ${values.timeWindow}`,
        `Time Zone: ${values.timeZone}`,
        `Meeting Type: ${values.meetingType}`,
        '',
        'Notes:',
        values.notes && values.notes.trim().length > 0 ? values.notes.trim() : 'None',
      ].join('\n');

      await sendFormEmail({
        from_name: values.name,
        from_email: values.email,
        phone: values.phone,
        subject: `Consultation Booking: ${divisionMap[values.division]}`,
        message,
      });

      trackFormSubmit('booking');
      setSubmitState('success');
      setServerMessage(
        'Thank you. Your consultation request has been received and our team will contact you to confirm the final time.'
      );
      reset();
    } catch (err) {
      setSubmitState('error');
      setServerMessage(
        err instanceof Error ? err.message : 'Something went wrong. Please call us directly.'
      );
    }
  }

  if (submitState === 'success') {
    return (
      <div role="status" className="rounded-2xl border border-teal-deep/30 bg-teal-50/60 p-6">
        <div className="flex items-start gap-3">
          <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-teal-deep" aria-hidden="true" />
          <div>
            <h3 className="font-serif text-xl font-bold text-ink">Consultation Request Sent</h3>
            <p className="mt-2 text-base text-charcoal">{serverMessage}</p>
            <button
              type="button"
              onClick={() => setSubmitState('idle')}
              className="mt-4 min-h-[44px] rounded-full border border-charcoal/25 bg-white px-5 py-2 text-sm font-semibold text-ink hover:bg-paper"
            >
              Request Another Time
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
      <div className="hidden" aria-hidden="true">
        <label htmlFor="booking-website">Website</label>
        <input id="booking-website" type="text" tabIndex={-1} autoComplete="off" {...register('website')} />
      </div>

      <div className="rounded-xl border border-blue-subtle/20 bg-blue-mist px-4 py-3 text-sm text-ink">
        <strong>Please note:</strong> Submitting this form sends a{' '}
        <strong>consultation request</strong>. Our team will contact you to confirm your final
        appointment time.
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="booking-name" className="block text-sm font-semibold text-ink">
            Full Name <span className="text-red-soft">*</span>
          </label>
          <input
            id="booking-name"
            type="text"
            autoComplete="name"
            {...register('name')}
            className="mt-1.5 min-h-[50px] w-full rounded-xl border border-charcoal/25 bg-white px-4 py-2.5 text-base text-ink focus:border-teal-deep focus:outline-none"
          />
          {errors.name && <p className="mt-1 text-xs text-red-soft">{errors.name.message}</p>}
        </div>

        <div>
          <label htmlFor="booking-phone" className="block text-sm font-semibold text-ink">
            Phone Number <span className="text-red-soft">*</span>
          </label>
          <input
            id="booking-phone"
            type="tel"
            autoComplete="tel"
            {...register('phone')}
            className="mt-1.5 min-h-[50px] w-full rounded-xl border border-charcoal/25 bg-white px-4 py-2.5 text-base text-ink focus:border-teal-deep focus:outline-none"
          />
          {errors.phone && <p className="mt-1 text-xs text-red-soft">{errors.phone.message}</p>}
        </div>

        <div>
          <label htmlFor="booking-email" className="block text-sm font-semibold text-ink">
            Email Address <span className="text-red-soft">*</span>
          </label>
          <input
            id="booking-email"
            type="email"
            autoComplete="email"
            {...register('email')}
            className="mt-1.5 min-h-[50px] w-full rounded-xl border border-charcoal/25 bg-white px-4 py-2.5 text-base text-ink focus:border-teal-deep focus:outline-none"
          />
          {errors.email && <p className="mt-1 text-xs text-red-soft">{errors.email.message}</p>}
        </div>

        <div>
          <label htmlFor="booking-division" className="block text-sm font-semibold text-ink">
            Division <span className="text-red-soft">*</span>
          </label>
          <select
            id="booking-division"
            {...register('division')}
            className="mt-1.5 min-h-[50px] w-full rounded-xl border border-charcoal/25 bg-white px-4 py-2.5 text-base text-ink focus:border-teal-deep focus:outline-none"
          >
            <option value="financing">Financing</option>
            <option value="payments-auto">Payments &amp; Auto</option>
            <option value="deal-brokering">Deal Brokering</option>
          </select>
        </div>

        <div>
          <label htmlFor="booking-date" className="block text-sm font-semibold text-ink">
            Preferred Date <span className="text-red-soft">*</span>
          </label>
          <input
            id="booking-date"
            type="date"
            {...register('preferredDate')}
            className="mt-1.5 min-h-[50px] w-full rounded-xl border border-charcoal/25 bg-white px-4 py-2.5 text-base text-ink focus:border-teal-deep focus:outline-none"
          />
          {errors.preferredDate && (
            <p className="mt-1 text-xs text-red-soft">{errors.preferredDate.message}</p>
          )}
        </div>

        <div>
          <label htmlFor="booking-window" className="block text-sm font-semibold text-ink">
            Preferred Time Window
          </label>
          <select
            id="booking-window"
            {...register('timeWindow')}
            className="mt-1.5 min-h-[50px] w-full rounded-xl border border-charcoal/25 bg-white px-4 py-2.5 text-base text-ink focus:border-teal-deep focus:outline-none"
          >
            <option value="morning">Morning (8:00 AM – 12:00 PM)</option>
            <option value="afternoon">Afternoon (12:00 PM – 5:00 PM)</option>
            <option value="evening">Evening (5:00 PM – 8:00 PM)</option>
            <option value="flexible">Flexible</option>
          </select>
        </div>

        <div>
          <label htmlFor="booking-timezone" className="block text-sm font-semibold text-ink">
            Time Zone <span className="text-red-soft">*</span>
          </label>
          <input
            id="booking-timezone"
            type="text"
            placeholder="e.g., Eastern Time (ET), GMT, etc."
            {...register('timeZone')}
            className="mt-1.5 min-h-[50px] w-full rounded-xl border border-charcoal/25 bg-white px-4 py-2.5 text-base text-ink focus:border-teal-deep focus:outline-none"
          />
          {errors.timeZone && (
            <p className="mt-1 text-xs text-red-soft">{errors.timeZone.message}</p>
          )}
        </div>

        <div>
          <label htmlFor="booking-meeting-type" className="block text-sm font-semibold text-ink">
            Meeting Type
          </label>
          <select
            id="booking-meeting-type"
            {...register('meetingType')}
            className="mt-1.5 min-h-[50px] w-full rounded-xl border border-charcoal/25 bg-white px-4 py-2.5 text-base text-ink focus:border-teal-deep focus:outline-none"
          >
            <option value="phone">Phone Consultation</option>
            <option value="video">Video Call</option>
            <option value="in-person">In-Person Meeting</option>
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="booking-notes" className="block text-sm font-semibold text-ink">
          Topics or Goals to Discuss
        </label>
        <textarea
          id="booking-notes"
          rows={3}
          placeholder="Briefly share your financing, payment, auto, or deal brokering goals."
          {...register('notes')}
          className="mt-1.5 w-full rounded-xl border border-charcoal/25 bg-white px-4 py-3 text-base text-ink focus:border-teal-deep focus:outline-none"
        />
      </div>

      <p className="text-xs text-charcoal">
        Do not include payment card numbers, Social Security numbers, or bank account numbers.
      </p>

      <div>
        <label className="flex items-start gap-2.5 text-sm text-charcoal">
          <input
            type="checkbox"
            {...register('consent')}
            className="mt-1 h-4 w-4 rounded border-charcoal/40 text-teal-deep focus:ring-teal-deep"
          />
          <span>I agree to be contacted to confirm my consultation request.</span>
        </label>
        {errors.consent && <p className="mt-1 text-xs text-red-soft">{errors.consent.message}</p>}
      </div>

      {submitState === 'error' && (
        <p role="alert" className="rounded-xl bg-red-soft/10 px-4 py-3 text-sm font-medium text-red-soft">
          {serverMessage}
        </p>
      )}

      <button
        type="submit"
        disabled={submitState === 'submitting'}
        className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-full bg-blue-subtle px-7 py-3 text-base font-semibold text-white shadow-sm transition hover:bg-blue-subtle-hover disabled:opacity-60"
      >
        {submitState === 'submitting' && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
        <span>{submitState === 'submitting' ? 'Submitting Request...' : 'Request Consultation'}</span>
      </button>
    </form>
  );
}
