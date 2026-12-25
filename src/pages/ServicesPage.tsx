import { CTABand } from '@/components/ui/CTABand';
import { PageHero } from '@/components/ui/PageHero';
import { PartnerNote } from '@/components/ui/PartnerNote';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { SEO } from '@/components/ui/SEO';
import { ServiceCard } from '@/components/ui/ServiceCard';
import { getServicesByPillar } from '@/content/services';
import { buildBreadcrumbJsonLd } from '@/lib/seo';

export function ServicesPage() {
  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: 'Services', path: '/services' },
  ];

  const financing = getServicesByPillar('Financing Solutions');
  const paymentsAndAuto = [
    ...getServicesByPillar('Payment Services'),
    ...getServicesByPillar('Auto Sales & Rentals'),
  ];
  const brokering = getServicesByPillar('Corporate Deal Brokering');

  return (
    <>
      <SEO
        title="Services | Financing, Payments, Auto & Brokering | 360 Brokers LLC"
        description="Explore all 9 services offered by 360 Brokers LLC across Financing Solutions, Payment Services, Auto Sales & Rentals, and Corporate Deal Brokering."
        path="/services"
        jsonLd={buildBreadcrumbJsonLd(breadcrumbs)}
      />

      <PageHero
        breadcrumbs={breadcrumbs}
        eyebrow="Holding Company Portfolio"
        title="Services &"
        italicAccent="Financial Solutions"
        description="Structured financing connections, online payment services, auto sales and rentals, and domestic or international corporate deal brokering."
        backgroundImage="/images/home-hero.jpg"
      />

      {/* Group 1: Financing Solutions */}
      <section className="section-pad bg-paper">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Pillar 01"
            heading="Financing Solutions"
            lead="Connecting individuals and businesses with banks and lending partners for personal and commercial capital."
          />
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {financing.map((svc, idx) => (
              <ServiceCard key={svc.slug} service={svc} index={idx} />
            ))}
          </div>
        </div>
      </section>

      {/* Group 2: Payments & Auto */}
      <section className="section-pad bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Pillar 02 & 03"
            heading="Payment Services & Auto Sales / Rentals"
            lead="Streamlined digital payments for loans, vehicle purchases, vehicle rentals, deposits, and corporate invoices."
          />
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {paymentsAndAuto.map((svc, idx) => (
              <ServiceCard key={svc.slug} service={svc} index={idx + 3} />
            ))}
          </div>
        </div>
      </section>

      {/* Group 3: Corporate Deal Brokering */}
      <section className="section-pad border-t border-charcoal/10 bg-paper">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Pillar 04"
            heading="Corporate Deal Brokering"
            lead="Structuring and closing transactions across the United States and internationally."
          />
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {brokering.map((svc, idx) => (
              <ServiceCard key={svc.slug} service={svc} index={idx + 5} />
            ))}
          </div>
          <PartnerNote variant="inline" className="mt-8" />
        </div>
      </section>

      <CTABand
        heading="Ready to Discuss Your Transaction or Financing Need?"
        description="Schedule a confidential consultation or open our online Payment Center."
        tone="dark"
      />
    </>
  );
}
