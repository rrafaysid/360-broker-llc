import { zodResolver } from '@hookform/resolvers/zod';
import { CheckCircle2, Loader2 } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { useSearchParams } from 'react-router-dom';
import { inquirySchema } from '@shared/schemas';
import type { InquiryInput } from '@shared/types';
import { trackFormSubmit } from '@/lib/analytics';
import { sendFormEmail } from '@/lib/email';

export function InquiryForm() {
  const [searchParams] = useSearchParams();
  const urlSubject = searchParams.get('subject');
  const [submitState, setSubmitState] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [serverMessage, setServerMessage] = useState('');

  const {
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { errors },
  } = useForm<InquiryInput>({
    resolver: zodResolver(inquirySchema),
    defaultValues: {
      name: '',
      email: '',
      phone: '',
      subject: urlSubject === 'payment-sent' ? 'Payment Sent — ACH Bank Transfer' : '',
      message: '',
      consent: false,
      website: '',
    },
  });

  useEffect(() => {
    if (urlSubject === 'payment-sent') {
      setValue('subject', 'Payment Sent — ACH Bank Transfer');
    }
  }, [urlSubject, setValue]);

  async function onSubmit(values: InquiryInput) {
    setSubmitState('submitting');
    setServerMessage('');
    try {
      if (values.website && values.website.length > 0) {
        setSubmitState('success');
        setServerMessage('Thank you for reaching out. Our team will respond shortly.');
        reset();
        return;
      }

      await sendFormEmail({
        from_name: values.name,
        from_email: values.email,
        phone: values.phone,
        subject: values.subject,
        message: values.message,
      });

      trackFormSubmit('inquiry');
      setSubmitState('success');
      setServerMessage('Thank you for reaching out. Our team will respond shortly.');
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
      <div role="status" className="rounded-2xl border border-teal-deep/30 bg-teal-50/60 p-6">
        <div className="flex items-start gap-3">
          <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-teal-deep" aria-hidden="true" />
          <div>
            <h3 className="font-serif text-xl font-bold text-ink">Message Sent</h3>
            <p className="mt-2 text-base text-charcoal">{serverMessage}</p>
            <button
              type="button"
              onClick={() => setSubmitState('idle')}
              className="mt-4 min-h-[44px] rounded-full border border-charcoal/25 bg-white px-5 py-2 text-sm font-semibold text-ink hover:bg-paper"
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
            className="mt-1.5 min-h-[50px] w-full rounded-xl border border-charcoal/25 bg-white px-4 py-2.5 text-base text-ink focus:border-teal-deep focus:outline-none"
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
            className="mt-1.5 min-h-[50px] w-full rounded-xl border border-charcoal/25 bg-white px-4 py-2.5 text-base text-ink focus:border-teal-deep focus:outline-none"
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
            className="mt-1.5 min-h-[50px] w-full rounded-xl border border-charcoal/25 bg-white px-4 py-2.5 text-base text-ink focus:border-teal-deep focus:outline-none"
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
            className="mt-1.5 min-h-[50px] w-full rounded-xl border border-charcoal/25 bg-white px-4 py-2.5 text-base text-ink focus:border-teal-deep focus:outline-none"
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
          className="mt-1.5 w-full rounded-xl border border-charcoal/25 bg-white px-4 py-3 text-base text-ink focus:border-teal-deep focus:outline-none"
        />
        {errors.message && <p className="mt-1 text-xs text-red-soft">{errors.message.message}</p>}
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
          <span>I agree to be contacted about my inquiry.</span>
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
        <span>{submitState === 'submitting' ? 'Sending...' : 'Send Message'}</span>
      </button>
    </form>
  );
}
