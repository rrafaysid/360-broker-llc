import { CreditCard, ShieldCheck, Smartphone } from 'lucide-react';
import { BankTransferNoticeForm } from '@/components/forms/BankTransferNoticeForm';
import { BankTransferDetails } from '@/components/ui/BankTransferDetails';
import { PageHero } from '@/components/ui/PageHero';
import { PhoneLink } from '@/components/ui/PhoneLink';
import { ProcessSteps } from '@/components/ui/ProcessSteps';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { SEO } from '@/components/ui/SEO';
import { site } from '@/config/site';
import { buildBreadcrumbJsonLd } from '@/lib/seo';

const HOW_PAYMENTS_WORK = [
  {
    title: 'Choose Payment Method',
    description:
      'Send an ACH bank transfer using our PNC Bank details or contact us to arrange payment.',
  },
  {
    title: 'Include Reference & Amount',
    description:
      'Provide your agreement, loan, or invoice number and the exact USD amount from your statement.',
  },
  {
    title: 'Confirmation & Matching',
    description:
      'For ACH transfers, submit the notice form below or call us so we can match your payment.',
  },
];

export function PayPage() {
  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: 'Payment Center', path: '/pay' },
  ];

  return (
    <>
      <SEO
        title="Payment Center | Pay Online or by ACH Bank Transfer | 360 Brokers LLC"
        description="Submit loan payments, vehicle purchase balances, auto rental payments, deposits, and invoices by ACH bank transfer."
        path="/pay"
        jsonLd={buildBreadcrumbJsonLd(breadcrumbs)}
      />

      <PageHero
        breadcrumbs={breadcrumbs}
        eyebrow="Payment Center"
        title="Make a"
        italicAccent="Payment"
        description="Send an ACH bank transfer or contact our team to arrange payment. Enter your agreement or invoice reference number in your transfer memo."
        primaryCtaLabel="Payments Overview"
        primaryCtaTo="/payments"
        backgroundImage="/images/payment-services.jpg"
      />

      <section className="section-pad bg-paper">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Prompt-free web app home screen hint */}
          <div className="mb-8 flex items-start gap-3 rounded-2xl border border-teal/25 bg-teal-50/70 p-4 text-xs leading-relaxed text-ink">
            <Smartphone className="mt-0.5 h-4 w-4 shrink-0 text-teal-deep" aria-hidden="true" />
            <p>
              <strong>Quick Mobile Access:</strong> Add this page to your home screen from your
              browser menu to use the Payment Center like an app.
            </p>
          </div>

          {/* Two Payment Options Side by Side */}
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:items-start">
            <BankTransferDetails id="bank-transfer" />

            <div className="rounded-2xl border border-charcoal/15 bg-white p-6 shadow-[var(--shadow-glass)] sm:p-8">
              <div className="mb-6 flex items-start gap-3">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-mist text-blue-subtle">
                  <CreditCard className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-blue-subtle">
                    Card &amp; Digital Checkout
                  </p>
                  <h2 className="mt-0.5 font-serif text-xl font-bold text-ink sm:text-2xl">
                    Pay Online
                  </h2>
                </div>
              </div>

              <div className="rounded-xl border border-charcoal/10 bg-paper p-6 text-center">
                <ShieldCheck className="mx-auto h-9 w-9 text-teal-deep" aria-hidden="true" />
                <p className="mt-3 text-xs font-semibold uppercase tracking-wider text-teal-deep">
                  Coming Soon
                </p>
                <h3 className="mt-1 font-serif text-lg font-bold text-ink">
                  Online Card Checkout Is Being Activated
                </h3>
                <p className="mt-2 text-sm text-charcoal">
                  Online payments are being activated. Please use{' '}
                  <a href="#bank-transfer" className="font-semibold text-teal-deep underline">
                    Pay by Bank Transfer (ACH)
                  </a>{' '}
                  or call us to arrange payment.
                </p>
                <div className="mt-5 flex justify-center">
                  <PhoneLink className="min-h-[44px] rounded-full bg-teal-deep px-5 py-2.5 text-sm font-semibold text-white hover:bg-ink-navy">
                    Call to Arrange Payment
                  </PhoneLink>
                </div>
              </div>
            </div>
          </div>

          {/* Optional Notify Us of a Bank Transfer Mini-Form */}
          <div className="mt-10 rounded-2xl border border-charcoal/15 bg-white p-6 shadow-[var(--shadow-card)] sm:p-8">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-blue-subtle">
                Optional Confirmation
              </p>
              <h2 className="mt-1 font-serif text-xl font-bold text-ink sm:text-2xl">
                Notify Us of a Bank Transfer
              </h2>
              <p className="mt-1.5 text-sm text-charcoal">
                Already initiated an ACH transfer? Share your payment reference and date sent so our
                team can match it promptly.
              </p>
            </div>
            <div className="mt-6">
              <BankTransferNoticeForm />
            </div>
          </div>

          {(site.appLinks.ios || site.appLinks.android) && (
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              {site.appLinks.ios && (
                <a
                  href={site.appLinks.ios}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-lg border border-charcoal/20 bg-white px-4 py-2 text-xs font-semibold text-ink hover:border-teal-deep"
                >
                  Download on App Store
                </a>
              )}
              {site.appLinks.android && (
                <a
                  href={site.appLinks.android}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-lg border border-charcoal/20 bg-white px-4 py-2 text-xs font-semibold text-ink hover:border-teal-deep"
                >
                  Get it on Google Play
                </a>
              )}
            </div>
          )}
        </div>
      </section>

      <section className="section-pad border-t border-charcoal/10 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader eyebrow="3 Simple Steps" heading="How Payments Work" />
          <div className="mt-10">
            <ProcessSteps steps={HOW_PAYMENTS_WORK} columns={3} />
          </div>
        </div>
      </section>
    </>
  );
}
