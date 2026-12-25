import { BookingForm } from '@/components/forms/BookingForm';
import { PageHero } from '@/components/ui/PageHero';
import { SEO } from '@/components/ui/SEO';
import { buildBreadcrumbJsonLd } from '@/lib/seo';

export function BookConsultationPage() {
  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: 'Book a Consultation', path: '/book-consultation' },
  ];

  return (
    <>
      <SEO
        title="Book a Consultation | 360 Brokers LLC"
        description="Request a phone, video, or in-person consultation with 360 Brokers LLC for financing, payments & auto, or corporate deal brokering."
        path="/book-consultation"
        jsonLd={buildBreadcrumbJsonLd(breadcrumbs)}
      />

      <PageHero
        breadcrumbs={breadcrumbs}
        eyebrow="Schedule With Us"
        title="Book a"
        italicAccent="Consultation"
        description="Choose your preferred date, time window, and meeting format below. All consultation submissions are requests and will be confirmed by our team."
        backgroundImage="/images/business-acquisitions.jpg"
      />

      <section className="section-pad bg-paper">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-charcoal/15 bg-white p-6 shadow-[var(--shadow-glass)] sm:p-10">
            <BookingForm />
          </div>
        </div>
      </section>
    </>
  );
}
