import { zodResolver } from '@hookform/resolvers/zod';
import { Loader2, Lock, ShieldCheck } from 'lucide-react';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { paymentSchema } from '@shared/schemas';
import type { PaymentInput } from '@shared/types';
import { PageHero } from '@/components/ui/PageHero';
import { PhoneLink } from '@/components/ui/PhoneLink';
import { SEO } from '@/components/ui/SEO';
import { createCheckoutSession, isPaymentsConfigured } from '@/lib/payments';
import { buildBreadcrumbJsonLd } from '@/lib/seo';

export function PayPage() {
  const configured = isPaymentsConfigured();
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: 'Pay Online', path: '/pay' },
  ];

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<PaymentInput>({
    resolver: zodResolver(paymentSchema),
    defaultValues: {
      payerName: '',
      email: '',
      phone: '',
      invoiceReference: '',
      amountUsd: undefined,
      note: '',
      website: '',
    },
  });

  async function onSubmit(values: PaymentInput) {
    setSubmitting(true);
    setErrorMsg('');
    try {
      const session = await createCheckoutSession(values);
      window.location.assign(session.url);
    } catch (err) {
      setSubmitting(false);
      setErrorMsg(
        err instanceof Error
          ? err.message
          : 'Unable to start secure checkout. Please call us to arrange payment.'
      );
    }
  }

  return (
    <>
      <SEO
        title="Pay Invoice or Deposit Online | 360 Brokers LLC"
        description="Securely pay an approved invoice or deposit for 360 Brokers LLC via Stripe Checkout."
        path="/pay"
        jsonLd={buildBreadcrumbJsonLd(breadcrumbs)}
      />

      <PageHero
        breadcrumbs={breadcrumbs}
        eyebrow="Client Billing Portal"
        title="Pay an Invoice or"
        italicAccent="Deposit Online"
        description="Enter your invoice or reference number and the approved USD amount provided by our team. You will be redirected to Stripe’s encrypted checkout."
      />

      <section className="section-pad bg-paper">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          {!configured ? (
            <div className="rounded-2xl border border-charcoal/15 bg-white p-8 text-center shadow-[var(--shadow-glass)] sm:p-12">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-teal-50 text-teal-deep">
                <ShieldCheck className="h-7 w-7" aria-hidden="true" />
              </div>
              <h2 className="mt-4 font-serif text-2xl font-bold text-ink">
                Online Payments Are Being Activated
              </h2>
              <p className="mt-3 text-base text-charcoal">
                Online payments are being activated. Please call us to arrange payment with your
                invoice reference number.
              </p>
              <div className="mt-6 flex justify-center">
                <PhoneLink className="min-h-[48px] rounded-full bg-red-soft px-6 py-3 text-base font-semibold text-white hover:bg-red-soft-hover">
                  Call to Arrange Payment
                </PhoneLink>
              </div>
            </div>
          ) : (
            <div className="rounded-2xl border border-charcoal/15 bg-white p-6 shadow-[var(--shadow-glass)] sm:p-10">
              <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
                <div className="hidden" aria-hidden="true">
                  <label htmlFor="pay-website">Website</label>
                  <input
                    id="pay-website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    {...register('website')}
                  />
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="pay-name" className="block text-sm font-semibold text-ink">
                      Payer Full Name <span className="text-red-soft">*</span>
                    </label>
                    <input
                      id="pay-name"
                      type="text"
                      autoComplete="name"
                      {...register('payerName')}
                      className="mt-1.5 min-h-[50px] w-full rounded-xl border border-charcoal/25 bg-white px-4 py-2.5 text-base text-ink focus:border-teal-deep focus:outline-none"
                    />
                    {errors.payerName && (
                      <p className="mt-1 text-xs text-red-soft">{errors.payerName.message}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="pay-email" className="block text-sm font-semibold text-ink">
                      Receipt Email Address <span className="text-red-soft">*</span>
                    </label>
                    <input
                      id="pay-email"
                      type="email"
                      autoComplete="email"
                      {...register('email')}
                      className="mt-1.5 min-h-[50px] w-full rounded-xl border border-charcoal/25 bg-white px-4 py-2.5 text-base text-ink focus:border-teal-deep focus:outline-none"
                    />
                    {errors.email && (
                      <p className="mt-1 text-xs text-red-soft">{errors.email.message}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="pay-phone" className="block text-sm font-semibold text-ink">
                      Phone Number (Optional)
                    </label>
                    <input
                      id="pay-phone"
                      type="tel"
                      autoComplete="tel"
                      {...register('phone')}
                      className="mt-1.5 min-h-[50px] w-full rounded-xl border border-charcoal/25 bg-white px-4 py-2.5 text-base text-ink focus:border-teal-deep focus:outline-none"
                    />
                    {errors.phone && (
                      <p className="mt-1 text-xs text-red-soft">{errors.phone.message}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="pay-reference" className="block text-sm font-semibold text-ink">
                      Invoice / Reference Number <span className="text-red-soft">*</span>
                    </label>
                    <input
                      id="pay-reference"
                      type="text"
                      placeholder="e.g., INV-1042"
                      {...register('invoiceReference')}
                      className="mt-1.5 min-h-[50px] w-full rounded-xl border border-charcoal/25 bg-white px-4 py-2.5 text-base text-ink focus:border-teal-deep focus:outline-none"
                    />
                    {errors.invoiceReference && (
                      <p className="mt-1 text-xs text-red-soft">
                        {errors.invoiceReference.message}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label htmlFor="pay-amount" className="block text-sm font-semibold text-ink">
                    Payment Amount (USD) <span className="text-red-soft">*</span>
                  </label>
                  <div className="relative mt-1.5">
                    <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 font-semibold text-charcoal">
                      $
                    </span>
                    <input
                      id="pay-amount"
                      type="number"
                      step="0.01"
                      min="1"
                      placeholder="0.00"
                      {...register('amountUsd', { valueAsNumber: true })}
                      className="min-h-[50px] w-full rounded-xl border border-charcoal/25 bg-white py-2.5 pr-4 pl-8 text-base text-ink focus:border-teal-deep focus:outline-none"
                    />
                  </div>
                  {errors.amountUsd && (
                    <p className="mt-1 text-xs text-red-soft">{errors.amountUsd.message}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="pay-note" className="block text-sm font-semibold text-ink">
                    Payment Note (Optional)
                  </label>
                  <textarea
                    id="pay-note"
                    rows={2}
                    placeholder="Optional property address or memo"
                    {...register('note')}
                    className="mt-1.5 w-full rounded-xl border border-charcoal/25 bg-white px-4 py-2.5 text-base text-ink focus:border-teal-deep focus:outline-none"
                  />
                  {errors.note && (
                    <p className="mt-1 text-xs text-red-soft">{errors.note.message}</p>
                  )}
                </div>

                {errorMsg && (
                  <p
                    role="alert"
                    className="rounded-xl bg-red-soft/10 px-4 py-3 text-sm font-medium text-red-soft"
                  >
                    {errorMsg}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex min-h-[50px] w-full items-center justify-center gap-2 rounded-full bg-blue-subtle px-6 py-3 text-base font-semibold text-white shadow-sm transition hover:bg-blue-subtle-hover disabled:opacity-60"
                >
                  {submitting && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
                  <span>
                    {submitting ? 'Redirecting to Secure Checkout...' : 'Continue to Secure Checkout'}
                  </span>
                </button>

                <div className="flex items-start gap-2.5 rounded-xl border border-charcoal/10 bg-paper p-4 text-xs leading-relaxed text-charcoal">
                  <Lock className="mt-0.5 h-4 w-4 shrink-0 text-teal-deep" aria-hidden="true" />
                  <p>
                    <strong>Payments are processed securely by Stripe.</strong> We never store your
                    card details. Need help with an invoice? Call us at{' '}
                    <PhoneLink showIcon={false} className="font-semibold text-teal-deep underline" />.
                  </p>
                </div>
              </form>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
