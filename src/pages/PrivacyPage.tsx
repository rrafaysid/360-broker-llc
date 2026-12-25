import { PageHero } from '@/components/ui/PageHero';
import { SEO } from '@/components/ui/SEO';
import { site } from '@/config/site';
import { buildBreadcrumbJsonLd } from '@/lib/seo';

export function PrivacyPage() {
  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: 'Privacy Policy', path: '/privacy' },
  ];

  return (
    <>
      <SEO
        title="Privacy Policy | 360 Brokers LLC"
        description="Privacy Policy draft for 360 Brokers LLC covering financial inquiries, corporate consultations, and online payments."
        path="/privacy"
        jsonLd={buildBreadcrumbJsonLd(breadcrumbs)}
      />

      <PageHero
        breadcrumbs={breadcrumbs}
        eyebrow="Legal Draft — For Client & Legal Counsel Review"
        title="Privacy"
        italicAccent="Policy"
        description="Effective Date: 2026 (Draft for Review)"
        primaryCtaTo=""
        showPhoneCta={false}
      />

      <section className="section-pad bg-paper">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="space-y-6 rounded-2xl border border-charcoal/15 bg-white p-6 text-base leading-relaxed text-charcoal shadow-[var(--shadow-card)] sm:p-10">
            <div>
              <h2 className="font-serif text-xl font-bold text-ink">1. Information We Collect</h2>
              <p className="mt-2">
                When you submit a financing consultation request, general inquiry, appointment
                booking, or online payment form on {site.name}, we collect the contact and
                transaction reference details you voluntarily provide (such as your name, phone
                number, email address, location, payment type, and inquiry summary).
              </p>
            </div>

            <div>
              <h2 className="font-serif text-xl font-bold text-ink">2. How We Use Information</h2>
              <p className="mt-2">
                We use your information strictly to evaluate and respond to your financing, auto,
                or corporate deal brokering request, connect you with relevant lending or deal
                partners, process payments, and maintain required business records. We do not sell
                your personal information.
              </p>
            </div>

            <div>
              <h2 className="font-serif text-xl font-bold text-ink">3. Online Payments</h2>
              <p className="mt-2">
                Online loan, vehicle, deposit, and invoice payments are processed securely by
                Stripe. {site.name} never collects, processes, or stores your payment card numbers
                on our servers.
              </p>
            </div>

            <div>
              <h2 className="font-serif text-xl font-bold text-ink">4. Sensitive Financial Data</h2>
              <p className="mt-2">
                Please do not submit payment card numbers, Social Security numbers, or bank account
                numbers through general website contact or consultation forms.
              </p>
            </div>

            <div>
              <h2 className="font-serif text-xl font-bold text-ink">5. Contact</h2>
              <p className="mt-2">
                Questions regarding this draft Privacy Policy may be directed to {site.email}.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
