import { ArrowRight, CheckCircle2, CreditCard, Lock, Smartphone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { BankTransferDetails } from '@/components/ui/BankTransferDetails';
import { CTABand } from '@/components/ui/CTABand';
import { PageHero } from '@/components/ui/PageHero';
import { ProcessSteps } from '@/components/ui/ProcessSteps';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { SEO } from '@/components/ui/SEO';
import { ServiceCard } from '@/components/ui/ServiceCard';
import { SiteImage } from '@/components/ui/SiteImage';
import { site } from '@/config/site';
import { getServiceBySlug } from '@/content/services';
import { buildBreadcrumbJsonLd } from '@/lib/seo';

const PAYMENT_CATEGORIES = [
  'Scheduled Loan Payments (Auto, Personal & Commercial)',
  'Vehicle Purchase Down Payments & Balances',
  'Vehicle Rental Payments & Security Deposits',
  'Corporate Brokerage Retainers, Deposits & Invoices',
];

const PAYMENT_STEPS = [
  {
    title: 'Select Payment Type',
    description:
      'Choose Loan Payment, Vehicle Purchase, Vehicle Rental, Deposit, Invoice, or Other.',
  },
  {
    title: 'Enter Reference & Amount',
    description:
      'Input your agreement or invoice reference number and the dollar amount from your statement.',
  },
  {
    title: 'Pay Securely via Stripe',
    description:
      'Complete encrypted checkout from desktop or mobile and receive instant confirmation.',
  },
];

export function PaymentsInfoPage() {
  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: 'Payments', path: '/payments' },
  ];

  const relatedSlugs = ['auto-sales-rentals', 'auto-financing', 'personal-loans'];
  const related = relatedSlugs
    .map((s) => getServiceBySlug(s))
    .filter((s): s is NonNullable<typeof s> => Boolean(s));

  return (
    <>
      <SEO
        title="Payment Services & Online Portal | 360 Brokers LLC"
        description="Learn how to submit loan payments, vehicle purchase balances, auto rental payments, deposits, and invoices through the 360 Brokers LLC Payment Center."
        path="/payments"
        jsonLd={buildBreadcrumbJsonLd(breadcrumbs)}
      />

      <PageHero
        breadcrumbs={breadcrumbs}
        eyebrow="Payment Services"
        title="Simple, Secure"
        italicAccent="Online Payments"
        description="Pay loan installments, vehicle purchase balances, auto rental payments, deposits, and corporate invoices through our mobile-ready Payment Center."
        primaryCtaLabel="Make a Payment"
        primaryCtaTo="/pay"
        backgroundImage="/images/payment-services.jpg"
      />

      <section className="section-pad bg-white">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="space-y-5 lg:col-span-7">
            <SectionHeader
              eyebrow="Web Payment Portal"
              heading="Built for Loans, Auto Purchases & Rentals"
            />
            <p className="text-base leading-relaxed text-charcoal sm:text-lg">
              Whether you are repaying a loan arranged with 360 Brokers LLC, settling a vehicle
              purchase or rental balance, or paying a brokerage invoice, our Payment Center gives
              you a single, secure destination anytime.
            </p>
            <ul className="space-y-3">
              {PAYMENT_CATEGORIES.map((cat) => (
                <li key={cat} className="flex items-start gap-2.5 text-sm font-medium text-ink">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-teal-deep" aria-hidden="true" />
                  <span>{cat}</span>
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                to="/pay"
                className="group inline-flex min-h-[48px] items-center gap-2 rounded-full bg-teal-deep px-7 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-ink-navy"
              >
                <CreditCard className="h-4 w-4" aria-hidden="true" />
                <span>Open Payment Center</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
              <div className="inline-flex items-center gap-2 text-xs font-medium text-charcoal">
                <Lock className="h-4 w-4 text-teal-deep" aria-hidden="true" />
                <span>Encrypted by Stripe</span>
              </div>
            </div>

            {(site.appLinks.ios || site.appLinks.android) && (
              <div className="flex flex-wrap gap-3 pt-2">
                {site.appLinks.ios && (
                  <a
                    href={site.appLinks.ios}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-lg border border-charcoal/20 px-4 py-2 text-xs font-semibold text-ink hover:border-teal-deep"
                  >
                    Download on App Store
                  </a>
                )}
                {site.appLinks.android && (
                  <a
                    href={site.appLinks.android}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-lg border border-charcoal/20 px-4 py-2 text-xs font-semibold text-ink hover:border-teal-deep"
                  >
                    Get it on Google Play
                  </a>
                )}
              </div>
            )}
          </div>

          <div className="lg:col-span-5">
            <SiteImage
              slot="payments-info-visual"
              src="/images/payment-services.jpg"
              alt="Secure smartphone and card payment processing"
              aspectClass="aspect-[4/3]"
            />
            <div className="mt-4 flex items-start gap-3 rounded-xl border border-teal/25 bg-teal-50/70 p-4 text-xs leading-relaxed text-ink">
              <Smartphone className="mt-0.5 h-4 w-4 shrink-0 text-teal-deep" aria-hidden="true" />
              <span>
                <strong>Installable Web App:</strong> Open the Payment Center on your phone and tap{' '}
                <em>Add to Home Screen</em> in your browser menu for one-tap access.
              </span>
            </div>
          </div>
        </div>
      </section>

      <section className="section-pad border-y border-charcoal/10 bg-paper">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader eyebrow="3 Simple Steps" heading="How Payments Work" />
          <div className="mt-10">
            <ProcessSteps steps={PAYMENT_STEPS} columns={3} />
          </div>
        </div>
      </section>

      <section className="section-pad bg-white">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="How to Pay"
            heading="Pay Online or by Bank Transfer (ACH)"
            lead="In addition to online checkout on our Payment Center, clients can send ACH bank transfers directly using the instructions below."
          />
          <div className="mt-8">
            <BankTransferDetails id="bank-transfer" />
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="section-pad bg-white">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionHeader eyebrow="Connected Services" heading="Related Financing & Auto Services" />
            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
              {related.map((svc, idx) => (
                <ServiceCard key={svc.slug} service={svc} index={idx} />
              ))}
            </div>
          </div>
        </section>
      )}

      <CTABand
        heading="Ready to Submit a Payment?"
        description="Have your agreement, loan, or invoice reference number ready and proceed to our secure Payment Center."
        primaryCtaLabel="Make a Payment"
        primaryCtaTo="/pay"
        secondaryCtaLabel="Request a Consultation"
        secondaryCtaTo="/request-quote"
        tone="dark"
      />
    </>
  );
}
