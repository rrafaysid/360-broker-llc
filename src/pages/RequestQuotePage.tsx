import { QuoteForm } from '@/components/forms/QuoteForm';
import { PageHero } from '@/components/ui/PageHero';
import { SEO } from '@/components/ui/SEO';
import { buildBreadcrumbJsonLd } from '@/lib/seo';

export function RequestQuotePage() {
  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: 'Request Financing / Consultation', path: '/request-quote' },
  ];

  return (
    <>
      <SEO
        title="Request Financing or Consultation | 360 Brokers LLC"
        description="Submit a confidential financing, vehicle, payment, or corporate deal brokering consultation request to 360 Brokers LLC."
        path="/request-quote"
        jsonLd={buildBreadcrumbJsonLd(breadcrumbs)}
      />

      <PageHero
        breadcrumbs={breadcrumbs}
        eyebrow="Confidential Intake"
        title="Request Financing or a"
        italicAccent="Consultation"
        description="Every transaction is structured individually. Share a few details below and our advisory team will follow up promptly."
        backgroundImage="/images/payment-services.jpg"
      />

      <section className="section-pad bg-paper">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-charcoal/15 bg-white p-6 shadow-[var(--shadow-glass)] sm:p-10">
            <QuoteForm />
          </div>
        </div>
      </section>
    </>
  );
}
