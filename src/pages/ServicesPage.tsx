import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { CTABand } from '@/components/ui/CTABand';
import { PageHero } from '@/components/ui/PageHero';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { SEO } from '@/components/ui/SEO';
import { ServiceCard } from '@/components/ui/ServiceCard';
import { ADDITIONAL_IICRC_CAPABILITIES, BIOHAZARD_SERVICES } from '@/content/services';
import { buildBreadcrumbJsonLd } from '@/lib/seo';

export function ServicesPage() {
  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: 'Services', path: '/services' },
  ];

  return (
    <>
      <SEO
        title="Services | Biohazard Remediation & Brokerage | 360 Brokers LLC"
        description="Explore all 9 IICRC-compliant biohazard cleanup services, additional restoration capabilities, and our brokerage and financing division."
        path="/services"
        jsonLd={buildBreadcrumbJsonLd(breadcrumbs)}
      />

      <PageHero
        breadcrumbs={breadcrumbs}
        eyebrow="Full-Spectrum Capabilities"
        title="Services &"
        italicAccent="Divisions"
        description="24/7 IICRC-certified biohazard remediation and property restoration, paired with national and international deal brokering and financing connections."
        secondaryCtaLabel="Request a Quote"
        secondaryCtaTo="/request-quote"
      />

      {/* Division 1: Biohazard & Restoration (9 Core Services) */}
      <section className="section-pad bg-paper">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Division 01"
            heading="Biohazard Remediation & Property Restoration"
            lead="Discreet, compassionate, 24/7 emergency response for residential, commercial, and industrial properties."
          />

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {BIOHAZARD_SERVICES.map((svc, idx) => (
              <ServiceCard key={svc.slug} service={svc} index={idx} />
            ))}
          </div>

          {/* Additional IICRC-certified capabilities */}
          <div className="mt-16 rounded-2xl border border-charcoal/15 bg-white p-6 shadow-[var(--shadow-card)] sm:p-10">
            <SectionHeader
              eyebrow="Additional IICRC-Certified Capabilities"
              heading="Full Property Recovery Support"
              lead="Select any capability below to request a custom quote with that service pre-selected."
            />

            <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
              {ADDITIONAL_IICRC_CAPABILITIES.map((cap) => (
                <Link
                  key={cap.slug}
                  to={`/request-quote?service=${cap.slug}`}
                  className="group flex flex-col justify-between rounded-xl border border-charcoal/15 bg-paper p-5 transition hover:-translate-y-0.5 hover:border-teal hover:bg-white hover:shadow-sm"
                >
                  <div>
                    <div className="flex items-center gap-2 text-teal-deep">
                      <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span className="text-xs font-semibold uppercase tracking-wider">
                        IICRC Area
                      </span>
                    </div>
                    <h3 className="mt-2 font-serif text-lg font-bold text-ink group-hover:text-teal-deep">
                      {cap.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-charcoal">{cap.summary}</p>
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-teal-deep">
                    Request Quote{' '}
                    <ArrowRight
                      className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Division 2: Brokerage & Financing */}
      <section className="section-pad bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-white/10 bg-ink-navy p-8 text-white shadow-[var(--shadow-glass)] sm:p-12">
            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-8">
                <p className="text-xs font-semibold tracking-[0.16em] uppercase text-teal">
                  Division 02
                </p>
                <h2 className="mt-2 font-serif text-3xl font-bold text-white">
                  Brokerage &amp; Financing
                </h2>
                <p className="mt-3 text-base leading-relaxed text-white/80">
                  We broker government contracts, real estate and property transactions, business
                  acquisitions, merchandise, and other commercial opportunities—both across the U.S.
                  and internationally. We also connect individuals and businesses with banks and
                  lending partners for auto, home, personal, and commercial financing.
                </p>
              </div>
              <div className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end">
                <Link
                  to="/brokerage-financing"
                  className="group inline-flex min-h-[48px] items-center gap-2 rounded-full bg-teal px-6 py-3 text-sm font-semibold text-ink-navy transition hover:bg-white"
                >
                  <span>Explore Brokerage &amp; Financing</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CTABand
        heading="Every Situation Is Different"
        description="Call our 24/7 line or request a custom quote tailored to your property or transaction."
        tone="mist"
      />
    </>
  );
}
