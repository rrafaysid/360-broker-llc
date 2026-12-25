import { zodResolver } from '@hookform/resolvers/zod';
import { CheckCircle2, Loader2 } from 'lucide-react';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { PAYMENT_TYPE_OPTIONS, paymentNoticeSchema } from '@shared/schemas';
import type { PaymentNoticeInput } from '@shared/types';
import { trackFormSubmit } from '@/lib/analytics';
import { sendFormEmail } from '@/lib/email';

export function BankTransferNoticeForm() {
  const [submitState, setSubmitState] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [serverMessage, setServerMessage] = useState('');

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<PaymentNoticeInput>({
    resolver: zodResolver(paymentNoticeSchema),
    defaultValues: {
      name: '',
      email: '',
      paymentType: 'loan-payment',
      reference: '',
      amountUsd: undefined,
      dateSent: '',
      note: '',
      consent: false,
      website: '',
    },
  });

  async function onSubmit(values: PaymentNoticeInput) {
    setSubmitState('submitting');
    setServerMessage('');
    try {
      if (values.website && values.website.length > 0) {
        setSubmitState('success');
        setServerMessage(
          'Thank you. We have logged your ACH transfer notice and will match it upon receipt.'
        );
        reset();
        return;
      }

      const paymentTypeLabel =
        PAYMENT_TYPE_OPTIONS.find((o) => o.value === values.paymentType)?.label ||
        values.paymentType;

      // Never include bank routing or account numbers in notification emails
      const message = [
        `Request Type: ACH Bank Transfer Notice`,
        `Payment Type: ${paymentTypeLabel}`,
        `Reference / Agreement / Invoice #: ${values.reference}`,
        `Amount Sent (USD): $${values.amountUsd.toFixed(2)}`,
        `Date Sent: ${values.dateSent}`,
        '',
        'Note:',
        values.note && values.note.trim().length > 0 ? values.note.trim() : 'None',
      ].join('\n');

      await sendFormEmail({
        from_name: values.name,
        from_email: values.email,
        subject: `ACH Payment Notice: ${paymentTypeLabel} ($${values.amountUsd.toFixed(2)}) — Ref: ${values.reference}`,
        message,
      });

      trackFormSubmit('inquiry');
      setSubmitState('success');
      setServerMessage(
        'Thank you. We have logged your ACH transfer notice and will match it upon receipt.'
      );
      reset();
    } catch (err) {
      setSubmitState('error');
      setServerMessage(
        err instanceof Error ? err.message : 'Unable to send notice. Please call us directly.'
      );
    }
  }

  if (submitState === 'success') {
    return (
      <div role="status" className="rounded-2xl border border-teal-deep/30 bg-teal-50/60 p-6">
        <div className="flex items-start gap-3">
          <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-teal-deep" aria-hidden="true" />
          <div>
            <h3 className="font-serif text-lg font-bold text-ink">Transfer Notice Received</h3>
            <p className="mt-1.5 text-sm text-charcoal">{serverMessage}</p>
            <button
              type="button"
              onClick={() => setSubmitState('idle')}
              className="mt-4 min-h-[40px] rounded-full border border-charcoal/25 bg-white px-4 py-1.5 text-xs font-semibold text-ink hover:bg-paper"
            >
              Send Another Notice
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
      <div className="hidden" aria-hidden="true">
        <label htmlFor="notice-website">Website</label>
        <input id="notice-website" type="text" tabIndex={-1} autoComplete="off" {...register('website')} />
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="notice-name" className="block text-sm font-semibold text-ink">
            Full Name <span className="text-red-soft">*</span>
          </label>
          <input
            id="notice-name"
            type="text"
            autoComplete="name"
            {...register('name')}
            className="mt-1.5 min-h-[46px] w-full rounded-xl border border-charcoal/25 bg-white px-3.5 py-2 text-sm text-ink focus:border-teal-deep focus:outline-none"
          />
          {errors.name && <p className="mt-1 text-xs text-red-soft">{errors.name.message}</p>}
        </div>

        <div>
          <label htmlFor="notice-email" className="block text-sm font-semibold text-ink">
            Email Address <span className="text-red-soft">*</span>
          </label>
          <input
            id="notice-email"
            type="email"
            autoComplete="email"
            {...register('email')}
            className="mt-1.5 min-h-[46px] w-full rounded-xl border border-charcoal/25 bg-white px-3.5 py-2 text-sm text-ink focus:border-teal-deep focus:outline-none"
          />
          {errors.email && <p className="mt-1 text-xs text-red-soft">{errors.email.message}</p>}
        </div>

        <div>
          <label htmlFor="notice-type" className="block text-sm font-semibold text-ink">
            Payment Type <span className="text-red-soft">*</span>
          </label>
          <select
            id="notice-type"
            {...register('paymentType')}
            className="mt-1.5 min-h-[46px] w-full rounded-xl border border-charcoal/25 bg-white px-3.5 py-2 text-sm text-ink focus:border-teal-deep focus:outline-none"
          >
            {PAYMENT_TYPE_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="notice-ref" className="block text-sm font-semibold text-ink">
            Reference / Agreement / Invoice # <span className="text-red-soft">*</span>
          </label>
          <input
            id="notice-ref"
            type="text"
            placeholder="e.g., INV-1042"
            {...register('reference')}
            className="mt-1.5 min-h-[46px] w-full rounded-xl border border-charcoal/25 bg-white px-3.5 py-2 text-sm text-ink focus:border-teal-deep focus:outline-none"
          />
          {errors.reference && <p className="mt-1 text-xs text-red-soft">{errors.reference.message}</p>}
        </div>

        <div>
          <label htmlFor="notice-amount" className="block text-sm font-semibold text-ink">
            Amount Sent (USD) <span className="text-red-soft">*</span>
          </label>
          <div className="relative mt-1.5">
            <span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-sm font-semibold text-charcoal">
              $
            </span>
            <input
              id="notice-amount"
              type="number"
              step="0.01"
              min="1"
              placeholder="0.00"
              {...register('amountUsd', { valueAsNumber: true })}
              className="min-h-[46px] w-full rounded-xl border border-charcoal/25 bg-white py-2 pr-3.5 pl-7 text-sm text-ink focus:border-teal-deep focus:outline-none"
            />
          </div>
          {errors.amountUsd && <p className="mt-1 text-xs text-red-soft">{errors.amountUsd.message}</p>}
        </div>

        <div>
          <label htmlFor="notice-date" className="block text-sm font-semibold text-ink">
            Date Sent <span className="text-red-soft">*</span>
          </label>
          <input
            id="notice-date"
            type="date"
            {...register('dateSent')}
            className="mt-1.5 min-h-[46px] w-full rounded-xl border border-charcoal/25 bg-white px-3.5 py-2 text-sm text-ink focus:border-teal-deep focus:outline-none"
          />
          {errors.dateSent && <p className="mt-1 text-xs text-red-soft">{errors.dateSent.message}</p>}
        </div>
      </div>

      <div>
        <label htmlFor="notice-note" className="block text-sm font-semibold text-ink">
          Note (Optional)
        </label>
        <input
          id="notice-note"
          type="text"
          placeholder="Optional sender bank name or memo"
          {...register('note')}
          className="mt-1.5 min-h-[46px] w-full rounded-xl border border-charcoal/25 bg-white px-3.5 py-2 text-sm text-ink focus:border-teal-deep focus:outline-none"
        />
      </div>

      <div>
        <label className="flex items-start gap-2.5 text-xs text-charcoal">
          <input
            type="checkbox"
            {...register('consent')}
            className="mt-0.5 h-4 w-4 rounded border-charcoal/40 text-teal-deep focus:ring-teal-deep"
          />
          <span>I confirm this transfer was initiated and agree to be contacted if needed.</span>
        </label>
        {errors.consent && <p className="mt-1 text-xs text-red-soft">{errors.consent.message}</p>}
      </div>

      {submitState === 'error' && (
        <p role="alert" className="rounded-xl bg-red-soft/10 px-4 py-2.5 text-xs font-medium text-red-soft">
          {serverMessage}
        </p>
      )}

      <button
        type="submit"
        disabled={submitState === 'submitting'}
        className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full bg-blue-subtle px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-subtle-hover disabled:opacity-60"
      >
        {submitState === 'submitting' && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
        <span>{submitState === 'submitting' ? 'Sending Notice...' : 'Notify Us of Bank Transfer'}</span>
      </button>
    </form>
  );
}
