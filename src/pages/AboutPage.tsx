import { CheckCircle2 } from 'lucide-react';
import { CredentialsGrid } from '@/components/ui/CredentialsGrid';
import { CTABand } from '@/components/ui/CTABand';
import { PageHero } from '@/components/ui/PageHero';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { SEO } from '@/components/ui/SEO';
import { SiteImage } from '@/components/ui/SiteImage';
import { buildBreadcrumbJsonLd, buildOrganizationJsonLd } from '@/lib/seo';

const DIFFERENTIATORS = [
  {
    title: 'U.S. & Overseas Deal Execution',
    description:
      '360 Brokers LLC structures and closes transactions both nationwide across the United States and internationally.',
  },
  {
    title: 'One Trusted Partner for Property & Finance',
    description:
      'From certified biohazard remediation to commercial brokering and lending partner connections, clients rely on one accountable firm.',
  },
  {
    title: 'Certified Standards & Discretion',
    description:
      'Our restoration division maintains active IICRC certification in good standing across eight specialized disciplines.',
  },
  {
    title: 'Results-Driven & Built to Close',
    description:
      'We keep our brokerage mandate broad so serious opportunities are evaluated on merit—never turned away prematurely.',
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
        title="About 360 Brokers LLC | Certified Restoration & Brokerage"
        description="Learn about 360 Brokers LLC: an IICRC-certified biohazard restoration firm and national/international deal brokerage built to close."
        path="/about"
        jsonLd={[buildOrganizationJsonLd(), buildBreadcrumbJsonLd(breadcrumbs)]}
      />

      <PageHero
        breadcrumbs={breadcrumbs}
        eyebrow="About the Firm"
        title="Built to Restore Properties."
        italicAccent="Built to Close Deals."
        description="360 Brokers LLC unites two high-trust disciplines under one institutional standard: IICRC-certified biohazard remediation and domestic/international deal brokering."
        secondaryCtaLabel="Request a Quote"
        secondaryCtaTo="/request-quote"
      />

      <section className="section-pad bg-white">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="space-y-4 lg:col-span-7">
            <SectionHeader eyebrow="Our Mission" heading="Authoritative Care & Execution" />
            <p className="text-base leading-relaxed text-charcoal sm:text-lg">
              Whether a family needs compassionate, discreet trauma cleanup at 2:00 a.m. or a
              business seeks a results-driven partner to broker a commercial transaction or connect
              with lending institutions, 360 Brokers LLC delivers steady, authoritative execution.
            </p>
            <p className="text-base leading-relaxed text-charcoal">
              We operate with strict confidentiality, verified restoration credentials, and a broad
              brokerage mandate designed to move qualified opportunities forward both across the
              United States and overseas.
            </p>
          </div>
          <div className="lg:col-span-5">
            <SiteImage
              slot="about-firm"
              alt="360 Brokers LLC corporate and restoration operations"
              category="facility"
              aspectClass="aspect-[4/3]"
            />
          </div>
        </div>
      </section>

      <section className="section-pad border-y border-charcoal/10 bg-paper">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader eyebrow="Our Approach" heading="What Sets Us Apart" />

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {DIFFERENTIATORS.map((item) => (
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

      <section className="section-pad bg-ink-navy text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <CredentialsGrid dark />
        </div>
      </section>

      <CTABand
        heading="Speak With 360 Brokers LLC"
        description="Call our 24/7 line for immediate restoration dispatch or request a consultation for brokerage and financing."
        tone="mist"
      />
    </>
  );
}
