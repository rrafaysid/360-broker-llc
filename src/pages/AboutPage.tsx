import { CheckCircle2 } from 'lucide-react';
import { CTABand } from '@/components/ui/CTABand';
import { PageHero } from '@/components/ui/PageHero';
import { ProcessSteps } from '@/components/ui/ProcessSteps';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { SEO } from '@/components/ui/SEO';
import { SiteImage } from '@/components/ui/SiteImage';
import { buildBreadcrumbJsonLd, buildOrganizationJsonLd } from '@/lib/seo';

const PILLARS_SUMMARY = [
  {
    title: 'Financing Solutions',
    description:
      'Connecting individuals and enterprises with banking and lending partners for auto, personal, and commercial financing.',
  },
  {
    title: 'Payment Services',
    description:
      'An encrypted, installable online Payment Center for loan installments, vehicle purchases, auto rentals, deposits, and invoices.',
  },
  {
    title: 'Auto Sales & Rentals',
    description:
      'Vehicle acquisition and rental solutions supported by coordinated financing and convenient portal payments.',
  },
  {
    title: 'Corporate Deal Brokering',
    description:
      'Structuring and closing government contracts, real estate transactions, business acquisitions, and commercial merchandise deals.',
  },
];

const OUR_APPROACH = [
  {
    title: 'Listen',
    description:
      'Every engagement begins with a confidential conversation to understand your capital, vehicle, or transaction objectives.',
  },
  {
    title: 'Structure',
    description:
      'We organize documentation, align qualified counterparties or lending partners, and clarify terms before commitment.',
  },
  {
    title: 'Execute',
    description:
      'From funding and closing to ongoing portal payments, we stay focused on delivering reliable, measurable outcomes.',
  },
];

export function AboutPage() {
  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
  ];

  return (
    <>
      <SEO
        title="About 360 Brokers LLC | Corporate Finance & Holding Company"
        description="Learn about 360 Brokers LLC: a diversified holding company providing corporate finance, deal brokering, lending connections, and payment services."
        path="/about"
        jsonLd={[buildOrganizationJsonLd(), buildBreadcrumbJsonLd(breadcrumbs)]}
      />

      <PageHero
        breadcrumbs={breadcrumbs}
        eyebrow="About the Holding Company"
        title="Corporate Finance."
        italicAccent="Structured to Close."
        description="360 Brokers LLC is a diversified holding company providing corporate finance, deal brokering, lending connections, and payment services across the U.S. and internationally."
        backgroundImage="/images/business-acquisitions.jpg"
      />

      <section className="section-pad bg-white">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="space-y-4 lg:col-span-7">
            <SectionHeader eyebrow="Who We Are" heading="A Diversified Financial Holding Firm" />
            <p className="text-base leading-relaxed text-charcoal sm:text-lg">
              360 Brokers LLC brings together four complementary financial pillars under one
              institution: structured financing connections, an online payment center, auto sales
              and rentals, and corporate deal brokering.
            </p>
            <p className="text-base leading-relaxed text-charcoal">
              Operating both nationwide across the United States and internationally, we work with
              banks, lending partners, and commercial principals to move qualified transactions
              from initial consultation to closing with composure and discretion.
            </p>
          </div>
          <div className="lg:col-span-5">
            <SiteImage
              slot="about-firm"
              src="/images/business-acquisitions.jpg"
              alt="Corporate boardroom meeting table and glass architecture"
              category="facility"
              aspectClass="aspect-[4/3]"
            />
          </div>
        </div>
      </section>

      <section className="section-pad border-y border-charcoal/10 bg-paper">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader eyebrow="What We Do" heading="Four Integrated Pillars" />

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {PILLARS_SUMMARY.map((item) => (
              <div
                key={item.title}
                className="flex items-start gap-4 rounded-2xl border border-charcoal/15 bg-white p-6 shadow-[var(--shadow-card)] transition hover:-translate-y-1 hover:shadow-[var(--shadow-card-hover)]"
              >
                <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-teal-50 text-teal-deep">
                  <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-serif text-lg font-bold text-ink">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-charcoal">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader eyebrow="Our Approach" heading="Listen · Structure · Execute" />
          <div className="mt-10">
            <ProcessSteps steps={OUR_APPROACH} columns={3} />
          </div>
        </div>
      </section>

      <CTABand
        heading="Speak With 360 Brokers LLC"
        description="Request a confidential consultation for financing or deal brokering, or visit our Payment Center."
        tone="dark"
      />
    </>
  );
}
