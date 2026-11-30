import { QuoteForm } from '@/components/forms/QuoteForm';
import { PageHero } from '@/components/ui/PageHero';
import { SEO } from '@/components/ui/SEO';
import { buildBreadcrumbJsonLd } from '@/lib/seo';

export function RequestQuotePage() {
  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: 'Request a Quote', path: '/request-quote' },
  ];

  return (
    <>
      <SEO
        title="Request a Custom Quote | 360 Brokers LLC"
        description="Request a confidential custom quote for biohazard remediation, property restoration, or deal brokering and financing."
        path="/request-quote"
        jsonLd={buildBreadcrumbJsonLd(breadcrumbs)}
      />

      <PageHero
        breadcrumbs={breadcrumbs}
        eyebrow="Confidential Intake"
        title="Request a"
        italicAccent="Custom Quote"
        description="Every situation is different. Share a few details below and our team will respond promptly—or call our 24/7 line directly for immediate assistance."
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
