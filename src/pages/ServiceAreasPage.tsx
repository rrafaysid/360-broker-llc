import { Building2, Globe, MapPin } from 'lucide-react';
import { CTABand } from '@/components/ui/CTABand';
import { MapEmbed } from '@/components/ui/MapEmbed';
import { PageHero } from '@/components/ui/PageHero';
import { SEO } from '@/components/ui/SEO';
import { SiteImage } from '@/components/ui/SiteImage';
import { site } from '@/config/site';
import { buildBreadcrumbJsonLd } from '@/lib/seo';

export function ServiceAreasPage() {
  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: 'Service Areas', path: '/service-areas' },
  ];

  const localAreaLabel =
    site.localServiceArea !== 'TBD_LOCAL_AREA'
      ? site.localServiceArea
      : 'Primary regional market (exact metro area to be confirmed)';

  return (
    <>
      <SEO
        title="Service Areas | Local, Nationwide U.S. & International | 360 Brokers LLC"
        description="360 Brokers LLC provides corporate finance, lending connections, vehicle sales/rentals, and deal brokering locally, nationwide across the U.S., and internationally."
        path="/service-areas"
        jsonLd={buildBreadcrumbJsonLd(breadcrumbs)}
      />

      <PageHero
        breadcrumbs={breadcrumbs}
        eyebrow="Geographic Reach"
        title="Local Market."
        italicAccent="Nationwide & International Reach."
        description="Structured to serve clients remotely, across all 50 U.S. states, and internationally across borders for corporate finance, deal brokering, and online payment services."
        backgroundImage="/images/home-hero.jpg"
      />

      <section className="section-pad bg-paper">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            <div className="rounded-2xl border border-charcoal/15 bg-white p-7 shadow-[var(--shadow-card)] transition hover:-translate-y-1 hover:shadow-[var(--shadow-card-hover)]">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-teal-50 text-teal-deep">
                <MapPin className="h-6 w-6" aria-hidden="true" />
              </div>
              <h2 className="mt-5 font-serif text-xl font-bold text-ink">1. Local Market</h2>
              <p className="mt-2 text-sm font-semibold text-teal-deep">{localAreaLabel}</p>
              <p className="mt-3 text-sm leading-relaxed text-charcoal">
                Direct regional support for auto sales and rentals, in-person consultations,
                and local commercial or residential financing introductions.
              </p>
            </div>

            <div className="rounded-2xl border border-charcoal/15 bg-white p-7 shadow-[var(--shadow-card)] transition hover:-translate-y-1 hover:shadow-[var(--shadow-card-hover)]">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-teal-50 text-teal-deep">
                <Building2 className="h-6 w-6" aria-hidden="true" />
              </div>
              <h2 className="mt-5 font-serif text-xl font-bold text-ink">
                2. Nationwide (United States)
              </h2>
              <p className="mt-2 text-sm font-semibold text-blue-subtle">All 50 States</p>
              <p className="mt-3 text-sm leading-relaxed text-charcoal">
                Remote advisory, digital payment processing, lending partner connections, and
                U.S.-wide brokering for government contracts, real estate, and acquisitions.
              </p>
            </div>

            <div className="rounded-2xl border border-charcoal/15 bg-white p-7 shadow-[var(--shadow-card)] transition hover:-translate-y-1 hover:shadow-[var(--shadow-card-hover)]">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-mist text-blue-subtle">
                <Globe className="h-6 w-6" aria-hidden="true" />
              </div>
              <h2 className="mt-5 font-serif text-xl font-bold text-ink">
                3. International / Overseas
              </h2>
              <p className="mt-2 text-sm font-semibold text-blue-subtle">Cross-Border</p>
              <p className="mt-3 text-sm leading-relaxed text-charcoal">
                International deal brokering, wholesale merchandise trade, cross-border property
                transactions, and global corporate finance inquiries.
              </p>
            </div>
          </div>

          <div className="mt-14 grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <SiteImage
                slot="service-areas-visual"
                src="/images/home-hero.jpg"
                alt="Global financial network and urban skyline"
                category="global"
                aspectClass="aspect-[4/3]"
              />
            </div>
            <div className="overflow-hidden rounded-2xl shadow-[var(--shadow-card)] lg:col-span-7">
              <MapEmbed />
            </div>
          </div>
        </div>
      </section>

      <CTABand
        heading="Transacting Across Borders or Remotely?"
        description="Request a consultation to discuss domestic U.S. or international financing and deal brokering."
        tone="dark"
      />
    </>
  );
}
