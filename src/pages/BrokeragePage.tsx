import { ArrowRight, CheckCircle2, Globe } from 'lucide-react';
import { Link } from 'react-router-dom';
import { CTABand } from '@/components/ui/CTABand';
import { FAQAccordion } from '@/components/ui/FAQAccordion';
import { PageHero } from '@/components/ui/PageHero';
import { ProcessSteps } from '@/components/ui/ProcessSteps';
import { RingMotif } from '@/components/ui/RingMotif';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { SEO } from '@/components/ui/SEO';
import { ServiceIcon } from '@/components/ui/ServiceIcon';
import { buildBreadcrumbJsonLd, buildFaqJsonLd } from '@/lib/seo';

const DEAL_TYPES = [
  {
    slug: 'government-contracts',
    title: 'Government Contracts',
    description:
      'Sourcing, coordination, and brokering support for public-sector and institutional procurement opportunities.',
  },
  {
    slug: 'real-estate',
    title: 'Real Estate & Property',
    description:
      'Residential, multi-family, commercial, and land transactions structured for smooth execution.',
  },
  {
    slug: 'business-acquisitions',
    title: 'Business Acquisitions',
    description:
      'Confidential introductions and deal coordination for business buyers, sellers, and strategic partners.',
  },
  {
    slug: 'merchandise',
    title: 'Merchandise Brokering',
    description:
      'Commercial inventory, bulk goods, and wholesale supply transactions across domestic and international channels.',
  },
  {
    slug: 'business-acquisitions',
    title: 'Other Commercial & Specialized Deals',
    description:
      'Our mandate is intentionally broad—if you have a serious transaction outside these categories, bring it to the table.',
  },
];

const FINANCING_SOLUTIONS = [
  {
    slug: 'auto-financing',
    title: 'Auto Financing',
    description: 'Connecting individuals and commercial buyers with auto lending partners.',
  },
  {
    slug: 'home-financing',
    title: 'Home Financing',
    description: 'Introductions to residential mortgage and home loan lending institutions.',
  },
  {
    slug: 'personal-loans',
    title: 'Personal Loans',
    description: 'Connecting qualified borrowers with banks and lenders offering personal credit solutions.',
  },
  {
    slug: 'business-financing',
    title: 'Business & Commercial Financing',
    description: 'Working capital, equipment, acquisition, and commercial real estate lender connections.',
  },
];

const PROCESS_STEPS = [
  {
    title: 'Consult',
    description:
      'Share your transaction goals or financing needs in a confidential consultation. We evaluate the full picture.',
  },
  {
    title: 'Match',
    description:
      'We align your opportunity with vetted deal counterparts, banks, or lending partners across our domestic and international network.',
  },
  {
    title: 'Close',
    description:
      'We stay engaged from introduction through execution—focused on moving qualified deals to closing.',
  },
];

const BROKERAGE_FAQS = [
  {
    question: 'Is 360 Brokers LLC a direct lender?',
    answer:
      'No. 360 Brokers LLC is a brokerage that connects clients with third-party banks and lending partners. All financing is subject to lender approval, underwriting, terms, and eligibility.',
  },
  {
    question: 'Do you handle deals outside the United States?',
    answer:
      'Yes. A defining strength of 360 Brokers LLC is our ability to broker transactions both nationwide across the U.S. and internationally overseas.',
  },
  {
    question: 'Why don’t you publish loan rates or brokerage fee tables online?',
    answer:
      'Every transaction and financing profile is unique. Rates, terms, and structures depend on the lender, asset class, and deal specifics. Request a consultation to discuss your exact situation.',
  },
  {
    question: 'What if my deal doesn’t fit neatly into one category?',
    answer:
      'Reach out anyway. We keep our brokerage offering broad so promising opportunities are evaluated on merit rather than turned away.',
  },
];

export function BrokeragePage() {
  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: 'Brokerage & Financing', path: '/brokerage-financing' },
  ];

  return (
    <>
      <SEO
        title="Brokerage & Financing | National & Overseas Deals | 360 Brokers LLC"
        description="Results-driven deal brokering (government contracts, real estate, acquisitions, merchandise) and lending partner connections for auto, home, personal, and business financing."
        path="/brokerage-financing"
        jsonLd={[buildBreadcrumbJsonLd(breadcrumbs), buildFaqJsonLd(BROKERAGE_FAQS)]}
      />

      <PageHero
        breadcrumbs={breadcrumbs}
        eyebrow="Brokerage & Financing Division"
        title="Results-Driven Deal Brokering &"
        italicAccent="Lending Connections"
        description="Built to close. We broker transactions nationwide in the U.S. and internationally, and connect individuals and businesses with banks and lending partners."
        secondaryCtaLabel="Request a Consultation"
        secondaryCtaTo="/book-consultation"
      />

      {/* Deal Brokering */}
      <section className="section-pad bg-paper">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Transaction Execution"
            heading="Deal Brokering"
            lead="We keep our brokerage scope broad so qualified clients and commercial opportunities always have a path forward."
          />

          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {DEAL_TYPES.map((deal) => (
              <div
                key={deal.title}
                className="group rounded-2xl border border-charcoal/15 bg-white p-6 shadow-[var(--shadow-card)] transition-all duration-300 hover:-translate-y-1 hover:border-teal hover:shadow-[var(--shadow-card-hover)]"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-teal-50 text-teal-deep transition-colors group-hover:bg-teal-deep group-hover:text-white">
                  <ServiceIcon slug={deal.slug} className="h-5 w-5" />
                </div>
                <h3 className="mt-4 font-serif text-lg font-bold text-ink">{deal.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-charcoal">{deal.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Financing Solutions */}
      <section className="section-pad border-y border-blue-subtle/15 bg-blue-mist">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5">
              <SectionHeader
                eyebrow="Lending Partner Network"
                heading="Financing Connections"
                lead="360 Brokers LLC works directly with banks and lending partners who help get clients financed."
              />
              <div className="mt-6 rounded-xl border border-blue-subtle/20 bg-white p-5 text-xs leading-relaxed text-ink shadow-xs">
                <strong>Important Disclosure:</strong> 360 Brokers LLC is a brokerage that connects
                clients with third-party lenders and deal partners and is not a direct lender unless
                stated. Financing is subject to lender approval, terms, and eligibility.
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
              {FINANCING_SOLUTIONS.map((sol) => (
                <div
                  key={sol.title}
                  className="group rounded-2xl border border-charcoal/10 bg-white p-6 shadow-[var(--shadow-card)] transition-all duration-300 hover:-translate-y-0.5 hover:border-teal"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-teal-50 text-teal-deep transition-colors group-hover:bg-teal-deep group-hover:text-white">
                    <ServiceIcon slug={sol.slug} className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 font-serif text-lg font-bold text-ink">{sol.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-charcoal">{sol.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="section-pad bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader eyebrow="Three-Step Framework" heading="How It Works" />
          <div className="mt-10">
            <ProcessSteps steps={PROCESS_STEPS} columns={3} />
          </div>
        </div>
      </section>

      {/* National & International Reach (Dark Band) */}
      <section className="section-pad relative overflow-hidden bg-ink-navy text-white">
        <div className="pointer-events-none absolute -right-20 top-1/2 -translate-y-1/2 opacity-25">
          <RingMotif variant="light" size={360} />
        </div>
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-teal">
                <Globe className="h-4 w-4" aria-hidden="true" />
                <span>National &amp; International Reach</span>
              </div>
              <h2 className="mt-3 font-serif text-3xl font-bold text-white sm:text-4xl">
                Closing Deals in the U.S. and Overseas
              </h2>
              <p className="mt-4 text-base leading-relaxed text-white/80">
                Many brokerages stop at state or national borders. 360 Brokers LLC actively
                structures and closes transactions both across the United States and
                internationally.
              </p>
              <ul className="mt-5 space-y-2.5 text-sm text-white/90">
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-teal" aria-hidden="true" />
                  <span>Domestic U.S. commercial, real estate, and contract brokering</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-teal" aria-hidden="true" />
                  <span>International &amp; cross-border transaction coordination</span>
                </li>
              </ul>
            </div>
            <Link
              to="/book-consultation"
              className="group inline-flex min-h-[50px] shrink-0 items-center gap-2 rounded-full bg-teal px-7 py-3 text-base font-semibold text-ink-navy transition hover:bg-white"
            >
              <span>Request a Consultation</span>
              <ArrowRight
                className="h-4 w-4 transition-transform group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section-pad bg-paper">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <SectionHeader eyebrow="Common Questions" heading="Brokerage & Financing FAQs" />
          <div className="mt-8">
            <FAQAccordion items={BROKERAGE_FAQS} />
          </div>
        </div>
      </section>

      <CTABand
        heading="Ready to Discuss Your Transaction or Financing Goal?"
        description="Schedule a confidential consultation or call our team directly."
        primaryCtaLabel="Book a Consultation"
        primaryCtaTo="/book-consultation"
        tone="dark"
      />
    </>
  );
}
