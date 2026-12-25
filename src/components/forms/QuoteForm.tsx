import { zodResolver } from '@hookform/resolvers/zod';
import { CheckCircle2, Loader2 } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { useSearchParams } from 'react-router-dom';
import {
  ALL_SERVICE_VALUES,
  BROKERING_SERVICE_OPTIONS,
  FINANCING_SERVICE_OPTIONS,
  PAYMENTS_AUTO_SERVICE_OPTIONS,
  quoteSchema,
} from '@shared/schemas';
import type { QuoteInput } from '@shared/types';
import { trackFormSubmit } from '@/lib/analytics';
import { sendFormEmail } from '@/lib/email';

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
      : 'business-commercial-financing';

  const [submitState, setSubmitState] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [serverMessage, setServerMessage] = useState('');

  const {
    register,
    handleSubmit,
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
      timeline: 'asap',
      location: '',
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

  async function onSubmit(values: QuoteInput) {
    setSubmitState('submitting');
    setServerMessage('');
    try {
      if (values.website && values.website.length > 0) {
        setSubmitState('success');
        setServerMessage('Thank you. Your financing or consultation request has been sent to our team.');
        reset();
        return;
      }

      const allServiceOptions = [
        ...FINANCING_SERVICE_OPTIONS,
        ...PAYMENTS_AUTO_SERVICE_OPTIONS,
        ...BROKERING_SERVICE_OPTIONS,
      ];
      const serviceLabel =
        allServiceOptions.find((o) => o.value === values.serviceType)?.label || values.serviceType;

      const timelineMap: Record<QuoteInput['timeline'], string> = {
        asap: 'ASAP',
        'two-weeks': 'Within 2 weeks',
        'this-month': 'This month',
        exploring: 'Exploring options',
      };

      const message = [
        `Request Type: Financing / Consultation`,
        `Service: ${serviceLabel}`,
        `Timeline: ${timelineMap[values.timeline]}`,
        `Preferred Contact: ${values.preferredContact}`,
        `Location: ${values.location}`,
        '',
        'Details:',
        values.details,
      ].join('\n');

      await sendFormEmail({
        from_name: values.name,
        from_email: values.email,
        phone: values.phone,
        subject: `Consultation Request: ${serviceLabel}`,
        message,
      });

      trackFormSubmit('quote');
      setSubmitState('success');
      setServerMessage('Thank you. Your financing or consultation request has been sent to our team.');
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
        className="rounded-2xl border border-teal-deep/30 bg-teal-50/60 p-6 sm:p-8"
      >
        <div className="flex items-start gap-3">
          <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-teal-deep" aria-hidden="true" />
          <div>
            <h3 className="font-serif text-xl font-bold text-ink">Request Received</h3>
            <p className="mt-2 text-base text-charcoal">
              {serverMessage ||
                'Thank you. Our team has received your inquiry and will follow up promptly.'}
            </p>
            <button
              type="button"
              onClick={() => setSubmitState('idle')}
              className="mt-4 min-h-[44px] rounded-full border border-charcoal/25 bg-white px-5 py-2 text-sm font-semibold text-ink hover:bg-paper"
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
            className="mt-1.5 min-h-[50px] w-full rounded-xl border border-charcoal/25 bg-white px-4 py-2.5 text-base text-ink focus:border-teal-deep focus:outline-none"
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
            className="mt-1.5 min-h-[50px] w-full rounded-xl border border-charcoal/25 bg-white px-4 py-2.5 text-base text-ink focus:border-teal-deep focus:outline-none"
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
            className="mt-1.5 min-h-[50px] w-full rounded-xl border border-charcoal/25 bg-white px-4 py-2.5 text-base text-ink focus:border-teal-deep focus:outline-none"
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
            className="mt-1.5 min-h-[50px] w-full rounded-xl border border-charcoal/25 bg-white px-4 py-2.5 text-base text-ink focus:border-teal-deep focus:outline-none"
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
            className="mt-1.5 min-h-[50px] w-full rounded-xl border border-charcoal/25 bg-white px-4 py-2.5 text-base text-ink focus:border-teal-deep focus:outline-none"
          >
            <optgroup label="Financing">
              {FINANCING_SERVICE_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </optgroup>
            <optgroup label="Payments & Auto">
              {PAYMENTS_AUTO_SERVICE_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </optgroup>
            <optgroup label="Brokering">
              {BROKERING_SERVICE_OPTIONS.map((opt) => (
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
          <label htmlFor="quote-timeline" className="block text-sm font-semibold text-ink">
            Timeline <span className="text-red-soft">*</span>
          </label>
          <select
            id="quote-timeline"
            {...register('timeline')}
            className="mt-1.5 min-h-[50px] w-full rounded-xl border border-charcoal/25 bg-white px-4 py-2.5 text-base text-ink focus:border-teal-deep focus:outline-none"
          >
            <option value="asap">ASAP</option>
            <option value="two-weeks">Within 2 weeks</option>
            <option value="this-month">This month</option>
            <option value="exploring">Exploring options</option>
          </select>
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="quote-location" className="block text-sm font-semibold text-ink">
            Location (City, State / Country) <span className="text-red-soft">*</span>
          </label>
          <input
            id="quote-location"
            type="text"
            placeholder="e.g., Miami, FL or International"
            {...register('location')}
            className="mt-1.5 min-h-[50px] w-full rounded-xl border border-charcoal/25 bg-white px-4 py-2.5 text-base text-ink focus:border-teal-deep focus:outline-none"
          />
          {errors.location && (
            <p className="mt-1 text-xs text-red-soft">{errors.location.message}</p>
          )}
        </div>
      </div>

      <div>
        <label htmlFor="quote-details" className="block text-sm font-semibold text-ink">
          Transaction or Financing Details <span className="text-red-soft">*</span>
        </label>
        <textarea
          id="quote-details"
          rows={compact ? 3 : 4}
          placeholder="Please share a brief summary of your financing, vehicle, payment, or deal objective."
          {...register('details')}
          className="mt-1.5 w-full rounded-xl border border-charcoal/25 bg-white px-4 py-3 text-base text-ink focus:border-teal-deep focus:outline-none"
        />
        {errors.details && <p className="mt-1 text-xs text-red-soft">{errors.details.message}</p>}
      </div>

      <p className="text-xs text-charcoal">
        Privacy note: Do not include payment card numbers, Social Security numbers, or bank account
        numbers. Every request is reviewed confidentially.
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
        <p role="alert" className="rounded-xl bg-red-soft/10 px-4 py-3 text-sm font-medium text-red-soft">
          {serverMessage}
        </p>
      )}

      <button
        type="submit"
        disabled={submitState === 'submitting'}
        className="inline-flex min-h-[50px] w-full items-center justify-center gap-2 rounded-full bg-teal-deep px-7 py-3 text-base font-semibold text-white shadow-sm transition hover:bg-ink-navy disabled:opacity-60 sm:w-auto"
      >
        {submitState === 'submitting' && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
        <span>
          {submitState === 'submitting' ? 'Sending Request...' : 'Request Financing / Consultation'}
        </span>
      </button>
    </form>
  );
}
