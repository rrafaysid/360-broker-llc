import { CheckCircle2, HeartHandshake, ShieldCheck } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { QuoteForm } from '@/components/forms/QuoteForm';
import { CTABand } from '@/components/ui/CTABand';
import { FAQAccordion } from '@/components/ui/FAQAccordion';
import { PageHero } from '@/components/ui/PageHero';
import { PhoneLink } from '@/components/ui/PhoneLink';
import { ProcessSteps } from '@/components/ui/ProcessSteps';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { SEO } from '@/components/ui/SEO';
import { ServiceCard } from '@/components/ui/ServiceCard';
import { SiteImage } from '@/components/ui/SiteImage';
import { getPrimaryPhone } from '@/config/site';
import { BIOHAZARD_SERVICES, getServiceBySlug } from '@/content/services';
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
    .map((s) => BIOHAZARD_SERVICES.find((item) => item.slug === s))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: 'Services', path: '/services' },
    { name: service.title, path: `/services/${service.slug}` },
  ];

  return (
    <>
      <SEO
        title={`${service.title} | 24/7 IICRC Remediation | 360 Brokers LLC`}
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
        eyebrow="IICRC-Certified · 24/7 Emergency Response"
        title={service.title}
        description={service.heroPromise}
        secondaryCtaLabel="Request a Quote"
        secondaryCtaTo="#service-quote-form"
      />

      {/* Main Content + Sticky Desktop Quote Card */}
      <section className="section-pad bg-paper">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          {/* Left Column: Overview, Covers, Discretion, Visual */}
          <div className="space-y-8 lg:col-span-7">
            <SiteImage
              slot={service.imageSlot}
              alt={service.imageAlt}
              category="restoration"
              serviceSlug={service.slug}
              aspectClass="aspect-[16/9]"
              priority
            />

            <div className="space-y-4">
              <SectionHeader
                eyebrow="Service Overview"
                heading="Thorough, Dignified Remediation"
              />
              {service.overviewParagraphs.map((para, i) => (
                <p key={i} className="text-base leading-relaxed text-charcoal">
                  {para}
                </p>
              ))}
            </div>

            {/* Discretion & Compassion Note */}
            <div className="rounded-2xl border border-blue-subtle/20 bg-blue-mist p-6 sm:p-8">
              <div className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-blue-subtle shadow-xs">
                  <HeartHandshake className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-serif text-lg font-bold text-ink">
                    Discretion &amp; Compassion
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-charcoal">
                    {service.discretionNote}
                  </p>
                </div>
              </div>
            </div>

            {/* What This Service Covers */}
            <div className="rounded-2xl border border-charcoal/15 bg-white p-6 shadow-[var(--shadow-card)] sm:p-8">
              <h2 className="font-serif text-2xl font-bold text-ink">What This Service Covers</h2>
              <ul className="mt-5 space-y-3">
                {service.covers.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm leading-relaxed text-ink">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-teal-deep" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-6 flex items-center gap-2 border-t border-charcoal/10 pt-4 text-xs font-semibold text-teal-deep">
                <ShieldCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>IICRC Certified in Good Standing · Every situation is different</span>
              </div>
            </div>

            {/* When to Call Us */}
            <div className="rounded-2xl border border-charcoal/15 bg-white p-6 shadow-[var(--shadow-card)] sm:p-8">
              <h2 className="font-serif text-2xl font-bold text-ink">When to Call Us</h2>
              <ul className="mt-4 space-y-2.5">
                {service.whenToCall.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm leading-relaxed text-charcoal">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-teal-deep" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right Column: Sticky Get a Quote Sidebar */}
          <aside id="service-quote-form" className="lg:col-span-5">
            <div className="rounded-2xl border border-charcoal/15 bg-white p-6 shadow-[var(--shadow-glass)] sm:p-8 lg:sticky lg:top-24">
              <div className="mb-5 rounded-xl bg-ink-navy p-4 text-white">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-teal">
                  24/7 Immediate Dispatch
                </p>
                <div className="mt-1">
                  <PhoneLink className="font-serif text-xl font-bold text-white hover:text-teal">
                    {primaryPhone.display}
                  </PhoneLink>
                </div>
              </div>

              <h2 className="font-serif text-xl font-bold text-ink">
                Request a Quote for {service.shortTitle}
              </h2>
              <p className="mt-1.5 text-xs leading-relaxed text-charcoal">
                Confidential intake. Every situation is different—call us or submit below.
              </p>

              <div className="mt-5">
                <QuoteForm defaultService={service.slug} compact />
              </div>
            </div>
          </aside>
        </div>
      </section>

      {/* Our Process */}
      <section className="section-pad bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader eyebrow="Step-by-Step" heading="Our Remediation Process" />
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

      <CTABand
        heading={`Need ${service.title} Right Away?`}
        description="Our dispatch line is open 24/7/365. Call now or request a confidential callback."
        tone="dark"
      />
    </>
  );
}
