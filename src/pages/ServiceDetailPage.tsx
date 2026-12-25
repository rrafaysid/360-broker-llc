import { CheckCircle2, ShieldCheck } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { QuoteForm } from '@/components/forms/QuoteForm';
import { BankTransferDetails } from '@/components/ui/BankTransferDetails';
import { CTABand } from '@/components/ui/CTABand';
import { FAQAccordion } from '@/components/ui/FAQAccordion';
import { PageHero } from '@/components/ui/PageHero';
import { PartnerNote } from '@/components/ui/PartnerNote';
import { PhoneLink } from '@/components/ui/PhoneLink';
import { ProcessSteps } from '@/components/ui/ProcessSteps';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { SEO } from '@/components/ui/SEO';
import { ServiceCard } from '@/components/ui/ServiceCard';
import { SiteImage } from '@/components/ui/SiteImage';
import { getPrimaryPhone } from '@/config/site';
import { getServiceBySlug, SERVICES } from '@/content/services';
import { buildBreadcrumbJsonLd, buildFaqJsonLd, buildServiceJsonLd } from '@/lib/seo';
import { NotFoundPage } from './NotFoundPage';

export function ServiceDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const service = getServiceBySlug(slug);
  const primaryPhone = getPrimaryPhone();

  if (!service) {
    return <NotFoundPage />;
  }

  const related = service.relatedSlugs
    .map((s) => SERVICES.find((item) => item.slug === s))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: 'Services', path: '/services' },
    { name: service.title, path: `/services/${service.slug}` },
  ];

  return (
    <>
      <SEO
        title={`${service.title} | 360 Brokers LLC`}
        description={service.metaDescription}
        path={`/services/${service.slug}`}
        jsonLd={[
          buildServiceJsonLd({
            name: service.title,
            description: service.metaDescription,
            slug: service.slug,
          }),
          buildBreadcrumbJsonLd(breadcrumbs),
          buildFaqJsonLd(service.faqs),
        ]}
      />

      <PageHero
        breadcrumbs={breadcrumbs}
        eyebrow={service.pillar}
        title={service.title}
        description={service.heroPromise}
        primaryCtaLabel="Request a Consultation"
        primaryCtaTo="#service-quote-form"
        backgroundImage={service.imageSrc}
      />

      {/* Main Content + Sticky Desktop Consultation Card */}
      <section className="section-pad bg-paper">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          {/* Left Column */}
          <div className="space-y-8 lg:col-span-7">
            <SiteImage
              slot={service.imageSlot}
              src={service.imageSrc}
              alt={service.imageAlt}
              serviceSlug={service.slug}
              aspectClass="aspect-[16/9]"
              priority
            />

            <div className="space-y-4">
              <SectionHeader eyebrow="Overview" heading={`About ${service.title}`} />
              {service.overviewParagraphs.map((para, i) => (
                <p key={i} className="text-base leading-relaxed text-charcoal">
                  {para}
                </p>
              ))}
            </div>

            {/* What We Offer */}
            <div className="rounded-2xl border border-charcoal/15 bg-white p-6 shadow-[var(--shadow-card)] sm:p-8">
              <h2 className="font-serif text-2xl font-bold text-ink">What We Offer</h2>
              <ul className="mt-5 space-y-3">
                {service.offers.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm leading-relaxed text-ink">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-teal-deep" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-6 flex items-center gap-2 border-t border-charcoal/10 pt-4 text-xs font-semibold text-teal-deep">
                <ShieldCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Subject to applicable eligibility, review, and agreement terms</span>
              </div>
            </div>

            {/* Who It's For */}
            <div className="rounded-2xl border border-charcoal/15 bg-white p-6 shadow-[var(--shadow-card)] sm:p-8">
              <h2 className="font-serif text-2xl font-bold text-ink">Who It’s For</h2>
              <ul className="mt-4 space-y-2.5">
                {service.whoItsFor.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm leading-relaxed text-charcoal">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-teal-deep" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {service.slug === 'government-contract-brokering' && (
              <PartnerNote variant="inline" className="pt-1 text-xs sm:text-sm" />
            )}
          </div>

          {/* Right Column: Sticky Consultation Sidebar */}
          <aside id="service-quote-form" className="lg:col-span-5">
            <div className="rounded-2xl border border-charcoal/15 bg-white p-6 shadow-[var(--shadow-glass)] sm:p-8 lg:sticky lg:top-24">
              <div className="mb-5 rounded-xl bg-ink-navy p-4 text-white">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-teal">
                  Speak With a Specialist
                </p>
                <div className="mt-1">
                  <PhoneLink className="font-serif text-xl font-bold text-white hover:text-teal">
                    {primaryPhone.display}
                  </PhoneLink>
                </div>
              </div>

              <h2 className="font-serif text-xl font-bold text-ink">
                Request {service.shortTitle} Consultation
              </h2>
              <p className="mt-1.5 text-xs leading-relaxed text-charcoal">
                Confidential intake. Every transaction is structured individually.
              </p>

              <div className="mt-5">
                <QuoteForm defaultService={service.slug} compact />
              </div>
            </div>
          </aside>
        </div>
      </section>

      {/* How It Works */}
      <section className="section-pad bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader eyebrow="Step-by-Step" heading="How It Works" />
          <div className="mt-10">
            <ProcessSteps
              steps={service.process}
              columns={service.process.length === 4 ? 4 : service.process.length === 5 ? 5 : 3}
            />
          </div>
        </div>
      </section>

      {/* Service FAQs */}
      <section className="section-pad border-t border-charcoal/10 bg-paper">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <SectionHeader eyebrow="Common Questions" heading={`${service.title} FAQs`} />
          <div className="mt-8">
            <FAQAccordion items={service.faqs} />
          </div>
        </div>
      </section>

      {/* Related Services */}
      {related.length > 0 && (
        <section className="section-pad border-t border-charcoal/10 bg-white">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between">
              <h2 className="font-serif text-2xl font-bold text-ink">Related Services</h2>
              <Link to="/services" className="text-sm font-semibold text-teal-deep hover:underline">
                View All Services
              </Link>
            </div>
            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
              {related.map((rel, i) => (
                <ServiceCard key={rel.slug} service={rel} index={i} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Ways to Pay (for payment-services and auto-sales-rentals) */}
      {(service.slug === 'payment-services' || service.slug === 'auto-sales-rentals') && (
        <section className="section-pad border-t border-charcoal/10 bg-paper">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <SectionHeader
              eyebrow="Ways to Pay"
              heading="Pay Online or by ACH Bank Transfer"
              lead="Use our online Payment Center for card checkout, or submit an ACH transfer directly using the bank details below."
            />
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                to="/pay"
                className="inline-flex min-h-[44px] items-center rounded-full bg-teal-deep px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-ink-navy"
              >
                Open Online Payment Center
              </Link>
            </div>
            <div className="mt-6">
              <BankTransferDetails compact />
            </div>
          </div>
        </section>
      )}

      <CTABand
        heading={`Ready to Move Forward With ${service.title}?`}
        description="Request a confidential consultation or visit our Payment Center to settle an active balance."
        tone="dark"
      />
    </>
  );
}
