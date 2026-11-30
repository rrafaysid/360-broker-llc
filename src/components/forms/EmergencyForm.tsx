import { zodResolver } from '@hookform/resolvers/zod';
import { CheckCircle2, Loader2 } from 'lucide-react';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { emergencySchema } from '@shared/schemas';
import type { ApiErrorResponse, ApiSuccessResponse, EmergencyInput } from '@shared/types';
import { trackFormSubmit } from '@/lib/analytics';

export function EmergencyForm() {
  const [submitState, setSubmitState] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [serverMessage, setServerMessage] = useState('');

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<EmergencyInput>({
    resolver: zodResolver(emergencySchema),
    defaultValues: {
      name: '',
      phone: '',
      location: '',
      description: '',
      consent: false,
      website: '',
    },
  });

  async function onSubmit(values: EmergencyInput) {
    setSubmitState('submitting');
    setServerMessage('');
    try {
      const res = await fetch('/api/emergency', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values),
      });
      const data = (await res.json()) as ApiSuccessResponse | ApiErrorResponse;
      if (!res.ok || !data.ok) {
        throw new Error(!data.ok ? data.error : 'Unable to submit urgent dispatch request.');
      }
      trackFormSubmit('emergency');
      setSubmitState('success');
      setServerMessage(data.message);
      reset();
    } catch (err) {
      setSubmitState('error');
      setServerMessage(
        err instanceof Error ? err.message : 'Unable to submit. Please call our 24/7 line immediately.'
      );
    }
  }

  if (submitState === 'success') {
    return (
      <div role="status" className="rounded-lg border border-red-soft/30 bg-white p-6">
        <div className="flex items-start gap-3">
          <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-red-soft" aria-hidden="true" />
          <div>
            <h3 className="font-serif text-xl font-bold text-ink">Urgent Dispatch Alert Sent</h3>
            <p className="mt-2 text-base text-charcoal">{serverMessage}</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
      <div className="hidden" aria-hidden="true">
        <label htmlFor="emergency-website">Website</label>
        <input id="emergency-website" type="text" tabIndex={-1} autoComplete="off" {...register('website')} />
      </div>

      <div>
        <label htmlFor="emergency-name" className="block text-sm font-semibold text-ink">
          Your Name <span className="text-red-soft">*</span>
        </label>
        <input
          id="emergency-name"
          type="text"
          autoComplete="name"
          {...register('name')}
          className="mt-1.5 min-h-[44px] w-full rounded-md border border-charcoal/25 bg-white px-3.5 py-2 text-base text-ink focus:border-red-soft focus:outline-none"
        />
        {errors.name && <p className="mt-1 text-xs text-red-soft">{errors.name.message}</p>}
      </div>

      <div>
        <label htmlFor="emergency-phone" className="block text-sm font-semibold text-ink">
          Callback Phone Number <span className="text-red-soft">*</span>
        </label>
        <input
          id="emergency-phone"
          type="tel"
          autoComplete="tel"
          {...register('phone')}
          className="mt-1.5 min-h-[44px] w-full rounded-md border border-charcoal/25 bg-white px-3.5 py-2 text-base text-ink focus:border-red-soft focus:outline-none"
        />
        {errors.phone && <p className="mt-1 text-xs text-red-soft">{errors.phone.message}</p>}
      </div>

      <div>
        <label htmlFor="emergency-location" className="block text-sm font-semibold text-ink">
          Property Location (Address or City/State) <span className="text-red-soft">*</span>
        </label>
        <input
          id="emergency-location"
          type="text"
          {...register('location')}
          className="mt-1.5 min-h-[44px] w-full rounded-md border border-charcoal/25 bg-white px-3.5 py-2 text-base text-ink focus:border-red-soft focus:outline-none"
        />
        {errors.location && <p className="mt-1 text-xs text-red-soft">{errors.location.message}</p>}
      </div>

      <div>
        <label htmlFor="emergency-description" className="block text-sm font-semibold text-ink">
          What Happened? <span className="text-red-soft">*</span>
        </label>
        <textarea
          id="emergency-description"
          rows={3}
          placeholder="Brief description so we can dispatch the right equipment."
          {...register('description')}
          className="mt-1.5 w-full rounded-md border border-charcoal/25 bg-white px-3.5 py-2 text-base text-ink focus:border-red-soft focus:outline-none"
        />
        {errors.description && (
          <p className="mt-1 text-xs text-red-soft">{errors.description.message}</p>
        )}
      </div>

      <p className="text-xs text-charcoal">
        Do not include card numbers or sensitive medical details.
      </p>

      <div>
        <label className="flex items-start gap-2.5 text-sm text-charcoal">
          <input
            type="checkbox"
            {...register('consent')}
            className="mt-1 h-4 w-4 rounded border-charcoal/40 text-red-soft focus:ring-red-soft"
          />
          <span>I agree to be contacted immediately regarding this emergency request.</span>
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
        className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-md bg-red-soft px-6 py-3 text-base font-semibold text-white transition hover:bg-red-soft-hover disabled:opacity-60"
      >
        {submitState === 'submitting' && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
        <span>{submitState === 'submitting' ? 'Dispatching Alert...' : 'Send Urgent Dispatch Request'}</span>
      </button>
    </form>
  );
}
