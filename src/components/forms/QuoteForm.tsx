import { zodResolver } from '@hookform/resolvers/zod';
import { CheckCircle2, Loader2 } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { useSearchParams } from 'react-router-dom';
import {
  ALL_SERVICE_VALUES,
  BIOHAZARD_SERVICE_OPTIONS,
  BIOHAZARD_VALUE_SET,
  BROKERAGE_SERVICE_OPTIONS,
  quoteSchema,
} from '@shared/schemas';
import type { ApiErrorResponse, ApiSuccessResponse, QuoteInput } from '@shared/types';
import { trackFormSubmit } from '@/lib/analytics';

interface QuoteFormProps {
  defaultService?: string;
  compact?: boolean;
}

function isValidServiceValue(val: string | null | undefined): val is QuoteInput['serviceType'] {
  if (!val) return false;
  return (ALL_SERVICE_VALUES as readonly string[]).includes(val);
}

export function QuoteForm({ defaultService, compact = false }: QuoteFormProps) {
  const [searchParams] = useSearchParams();
  const urlService = searchParams.get('service');
  const initialService = isValidServiceValue(urlService)
    ? urlService
    : isValidServiceValue(defaultService)
      ? defaultService
      : 'crime-scene-cleanup';

  const [submitState, setSubmitState] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [serverMessage, setServerMessage] = useState('');

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    reset,
    formState: { errors },
  } = useForm<QuoteInput>({
    resolver: zodResolver(quoteSchema),
    defaultValues: {
      name: '',
      phone: '',
      email: '',
      preferredContact: 'phone',
      serviceType: initialService,
      urgency: '24h',
      location: '',
      propertyType: 'residential',
      details: '',
      consent: false,
      website: '',
    },
  });

  useEffect(() => {
    if (isValidServiceValue(urlService)) {
      setValue('serviceType', urlService);
    } else if (isValidServiceValue(defaultService)) {
      setValue('serviceType', defaultService);
    }
  }, [urlService, defaultService, setValue]);

  const selectedService = watch('serviceType');
  const isRestoration = BIOHAZARD_VALUE_SET.has(selectedService);

  async function onSubmit(values: QuoteInput) {
    setSubmitState('submitting');
    setServerMessage('');
    try {
      const payload: QuoteInput = {
        ...values,
        propertyType: isRestoration ? values.propertyType : undefined,
      };
      const res = await fetch('/api/quote', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = (await res.json()) as ApiSuccessResponse | ApiErrorResponse;
      if (!res.ok || !data.ok) {
        throw new Error(!data.ok ? data.error : 'Unable to submit quote request.');
      }
      trackFormSubmit('quote');
      setSubmitState('success');
      setServerMessage(data.message);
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
      <div
        role="status"
        className="rounded-lg border border-teal-deep/30 bg-blue-mist/50 p-6 sm:p-8"
      >
        <div className="flex items-start gap-3">
          <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-teal-deep" aria-hidden="true" />
          <div>
            <h3 className="font-serif text-xl font-bold text-ink">Quote Request Received</h3>
            <p className="mt-2 text-base text-charcoal">
              {serverMessage ||
                'Thank you. Our team has received your request and will follow up promptly.'}
            </p>
            <button
              type="button"
              onClick={() => setSubmitState('idle')}
              className="mt-4 min-h-[44px] rounded-md border border-charcoal/25 bg-white px-4 py-2 text-sm font-semibold text-ink hover:bg-paper"
            >
              Submit Another Request
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
      {/* Honeypot */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="quote-website">Website</label>
        <input id="quote-website" type="text" tabIndex={-1} autoComplete="off" {...register('website')} />
      </div>

      <div className={`grid grid-cols-1 gap-4 ${compact ? 'sm:grid-cols-2' : 'md:grid-cols-2'}`}>
        <div>
          <label htmlFor="quote-name" className="block text-sm font-semibold text-ink">
            Full Name <span className="text-red-soft">*</span>
          </label>
          <input
            id="quote-name"
            type="text"
            autoComplete="name"
            {...register('name')}
            className="mt-1.5 min-h-[44px] w-full rounded-md border border-charcoal/25 bg-white px-3.5 py-2 text-base text-ink focus:border-teal-deep focus:outline-none"
          />
          {errors.name && <p className="mt-1 text-xs text-red-soft">{errors.name.message}</p>}
        </div>

        <div>
          <label htmlFor="quote-phone" className="block text-sm font-semibold text-ink">
            Phone Number <span className="text-red-soft">*</span>
          </label>
          <input
            id="quote-phone"
            type="tel"
            autoComplete="tel"
            {...register('phone')}
            className="mt-1.5 min-h-[44px] w-full rounded-md border border-charcoal/25 bg-white px-3.5 py-2 text-base text-ink focus:border-teal-deep focus:outline-none"
          />
          {errors.phone && <p className="mt-1 text-xs text-red-soft">{errors.phone.message}</p>}
        </div>

        <div>
          <label htmlFor="quote-email" className="block text-sm font-semibold text-ink">
            Email Address <span className="text-red-soft">*</span>
          </label>
          <input
            id="quote-email"
            type="email"
            autoComplete="email"
            {...register('email')}
            className="mt-1.5 min-h-[44px] w-full rounded-md border border-charcoal/25 bg-white px-3.5 py-2 text-base text-ink focus:border-teal-deep focus:outline-none"
          />
          {errors.email && <p className="mt-1 text-xs text-red-soft">{errors.email.message}</p>}
        </div>

        <div>
          <label htmlFor="quote-preferred-contact" className="block text-sm font-semibold text-ink">
            Preferred Contact Method
          </label>
          <select
            id="quote-preferred-contact"
            {...register('preferredContact')}
            className="mt-1.5 min-h-[44px] w-full rounded-md border border-charcoal/25 bg-white px-3.5 py-2 text-base text-ink focus:border-teal-deep focus:outline-none"
          >
            <option value="phone">Phone Call</option>
            <option value="email">Email</option>
            <option value="either">Either Phone or Email</option>
          </select>
        </div>

        <div>
          <label htmlFor="quote-service" className="block text-sm font-semibold text-ink">
            Service or Inquiry Type <span className="text-red-soft">*</span>
          </label>
          <select
            id="quote-service"
            {...register('serviceType')}
            className="mt-1.5 min-h-[44px] w-full rounded-md border border-charcoal/25 bg-white px-3.5 py-2 text-base text-ink focus:border-teal-deep focus:outline-none"
          >
            <optgroup label="Biohazard & Property Restoration">
              {BIOHAZARD_SERVICE_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </optgroup>
            <optgroup label="Brokerage & Financing">
              {BROKERAGE_SERVICE_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </optgroup>
          </select>
          {errors.serviceType && (
            <p className="mt-1 text-xs text-red-soft">{errors.serviceType.message}</p>
          )}
        </div>

        <div>
          <label htmlFor="quote-urgency" className="block text-sm font-semibold text-ink">
            Urgency <span className="text-red-soft">*</span>
          </label>
          <select
            id="quote-urgency"
            {...register('urgency')}
            className="mt-1.5 min-h-[44px] w-full rounded-md border border-charcoal/25 bg-white px-3.5 py-2 text-base text-ink focus:border-teal-deep focus:outline-none"
          >
            <option value="emergency">Emergency (Immediate Dispatch)</option>
            <option value="24h">Within 24 Hours</option>
            <option value="this-week">This Week</option>
            <option value="planning">Planning Ahead</option>
          </select>
        </div>

        <div className={isRestoration ? '' : 'sm:col-span-2'}>
          <label htmlFor="quote-location" className="block text-sm font-semibold text-ink">
            Location (City, State / Country) <span className="text-red-soft">*</span>
          </label>
          <input
            id="quote-location"
            type="text"
            placeholder="e.g., Miami, FL or International"
            {...register('location')}
            className="mt-1.5 min-h-[44px] w-full rounded-md border border-charcoal/25 bg-white px-3.5 py-2 text-base text-ink focus:border-teal-deep focus:outline-none"
          />
          {errors.location && (
            <p className="mt-1 text-xs text-red-soft">{errors.location.message}</p>
          )}
        </div>

        {isRestoration && (
          <div>
            <label htmlFor="quote-property-type" className="block text-sm font-semibold text-ink">
              Property Type
            </label>
            <select
              id="quote-property-type"
              {...register('propertyType')}
              className="mt-1.5 min-h-[44px] w-full rounded-md border border-charcoal/25 bg-white px-3.5 py-2 text-base text-ink focus:border-teal-deep focus:outline-none"
            >
              <option value="residential">Residential</option>
              <option value="commercial">Commercial / Industrial</option>
              <option value="other">Vehicle / Other</option>
            </select>
          </div>
        )}
      </div>

      <div>
        <label htmlFor="quote-details" className="block text-sm font-semibold text-ink">
          Project or Situation Details <span className="text-red-soft">*</span>
        </label>
        <textarea
          id="quote-details"
          rows={compact ? 3 : 4}
          placeholder="Please share a brief summary so we can prepare an accurate assessment."
          {...register('details')}
          className="mt-1.5 w-full rounded-md border border-charcoal/25 bg-white px-3.5 py-2.5 text-base text-ink focus:border-teal-deep focus:outline-none"
        />
        {errors.details && <p className="mt-1 text-xs text-red-soft">{errors.details.message}</p>}
      </div>

      <p className="text-xs text-charcoal">
        Privacy note: Do not include payment card numbers or sensitive medical details. Every
        situation is different—call us or submit this form for a custom quote.
      </p>

      <div>
        <label className="flex items-start gap-2.5 text-sm text-charcoal">
          <input
            type="checkbox"
            {...register('consent')}
            className="mt-1 h-4 w-4 rounded border-charcoal/40 text-teal-deep focus:ring-teal-deep"
          />
          <span>I agree to be contacted by 360 Brokers LLC regarding my request.</span>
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
        className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-md bg-blue-subtle px-6 py-3 text-base font-semibold text-white transition hover:bg-blue-subtle-hover disabled:opacity-60 sm:w-auto"
      >
        {submitState === 'submitting' && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
        <span>{submitState === 'submitting' ? 'Sending Request...' : 'Request a Custom Quote'}</span>
      </button>
    </form>
  );
}
