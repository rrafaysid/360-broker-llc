import { zodResolver } from '@hookform/resolvers/zod';
import { CheckCircle2, Loader2 } from 'lucide-react';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { inquirySchema } from '@shared/schemas';
import type { ApiErrorResponse, ApiSuccessResponse, InquiryInput } from '@shared/types';
import { trackFormSubmit } from '@/lib/analytics';

export function InquiryForm() {
  const [submitState, setSubmitState] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [serverMessage, setServerMessage] = useState('');

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<InquiryInput>({
    resolver: zodResolver(inquirySchema),
    defaultValues: {
      name: '',
      email: '',
      phone: '',
      subject: '',
      message: '',
      consent: false,
      website: '',
    },
  });

  async function onSubmit(values: InquiryInput) {
    setSubmitState('submitting');
    setServerMessage('');
    try {
      const res = await fetch('/api/inquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values),
      });
      const data = (await res.json()) as ApiSuccessResponse | ApiErrorResponse;
      if (!res.ok || !data.ok) {
        throw new Error(!data.ok ? data.error : 'Unable to send message.');
      }
      trackFormSubmit('inquiry');
      setSubmitState('success');
      setServerMessage(data.message);
      reset();
    } catch (err) {
      setSubmitState('error');
      setServerMessage(
        err instanceof Error ? err.message : 'Unable to send inquiry. Please call us directly.'
      );
    }
  }

  if (submitState === 'success') {
    return (
      <div role="status" className="rounded-lg border border-teal-deep/30 bg-blue-mist/50 p-6">
        <div className="flex items-start gap-3">
          <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-teal-deep" aria-hidden="true" />
          <div>
            <h3 className="font-serif text-xl font-bold text-ink">Message Sent</h3>
            <p className="mt-2 text-base text-charcoal">{serverMessage}</p>
            <button
              type="button"
              onClick={() => setSubmitState('idle')}
              className="mt-4 min-h-[44px] rounded-md border border-charcoal/25 bg-white px-4 py-2 text-sm font-semibold text-ink hover:bg-paper"
            >
              Send Another Message
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
      <div className="hidden" aria-hidden="true">
        <label htmlFor="inquiry-website">Website</label>
        <input id="inquiry-website" type="text" tabIndex={-1} autoComplete="off" {...register('website')} />
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="inquiry-name" className="block text-sm font-semibold text-ink">
            Full Name <span className="text-red-soft">*</span>
          </label>
          <input
            id="inquiry-name"
            type="text"
            autoComplete="name"
            {...register('name')}
            className="mt-1.5 min-h-[44px] w-full rounded-md border border-charcoal/25 bg-white px-3.5 py-2 text-base text-ink focus:border-teal-deep focus:outline-none"
          />
          {errors.name && <p className="mt-1 text-xs text-red-soft">{errors.name.message}</p>}
        </div>

        <div>
          <label htmlFor="inquiry-email" className="block text-sm font-semibold text-ink">
            Email Address <span className="text-red-soft">*</span>
          </label>
          <input
            id="inquiry-email"
            type="email"
            autoComplete="email"
            {...register('email')}
            className="mt-1.5 min-h-[44px] w-full rounded-md border border-charcoal/25 bg-white px-3.5 py-2 text-base text-ink focus:border-teal-deep focus:outline-none"
          />
          {errors.email && <p className="mt-1 text-xs text-red-soft">{errors.email.message}</p>}
        </div>

        <div>
          <label htmlFor="inquiry-phone" className="block text-sm font-semibold text-ink">
            Phone Number (Optional)
          </label>
          <input
            id="inquiry-phone"
            type="tel"
            autoComplete="tel"
            {...register('phone')}
            className="mt-1.5 min-h-[44px] w-full rounded-md border border-charcoal/25 bg-white px-3.5 py-2 text-base text-ink focus:border-teal-deep focus:outline-none"
          />
          {errors.phone && <p className="mt-1 text-xs text-red-soft">{errors.phone.message}</p>}
        </div>

        <div>
          <label htmlFor="inquiry-subject" className="block text-sm font-semibold text-ink">
            Subject <span className="text-red-soft">*</span>
          </label>
          <input
            id="inquiry-subject"
            type="text"
            {...register('subject')}
            className="mt-1.5 min-h-[44px] w-full rounded-md border border-charcoal/25 bg-white px-3.5 py-2 text-base text-ink focus:border-teal-deep focus:outline-none"
          />
          {errors.subject && <p className="mt-1 text-xs text-red-soft">{errors.subject.message}</p>}
        </div>
      </div>

      <div>
        <label htmlFor="inquiry-message" className="block text-sm font-semibold text-ink">
          Message <span className="text-red-soft">*</span>
        </label>
        <textarea
          id="inquiry-message"
          rows={4}
          {...register('message')}
          className="mt-1.5 w-full rounded-md border border-charcoal/25 bg-white px-3.5 py-2.5 text-base text-ink focus:border-teal-deep focus:outline-none"
        />
        {errors.message && <p className="mt-1 text-xs text-red-soft">{errors.message.message}</p>}
      </div>

      <p className="text-xs text-charcoal">
        Do not include card numbers or sensitive medical details.
      </p>

      <div>
        <label className="flex items-start gap-2.5 text-sm text-charcoal">
          <input
            type="checkbox"
            {...register('consent')}
            className="mt-1 h-4 w-4 rounded border-charcoal/40 text-teal-deep focus:ring-teal-deep"
          />
          <span>I agree to be contacted about my inquiry.</span>
        </label>
        {errors.consent && <p className="mt-1 text-xs text-red-soft">{errors.consent.message}</p>}
      </div>

      {submitState === 'error' && (
        <p role="alert" className="rounded-md bg-red-soft/10 px-4 py-3 text-sm font-medium text-red-soft">
          {serverMessage}
        </p>
      )}

      <button
        type="submit"
        disabled={submitState === 'submitting'}
        className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-md bg-blue-subtle px-6 py-3 text-base font-semibold text-white transition hover:bg-blue-subtle-hover disabled:opacity-60"
      >
        {submitState === 'submitting' && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
        <span>{submitState === 'submitting' ? 'Sending...' : 'Send Message'}</span>
      </button>
    </form>
  );
}
