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
        description="Privacy Policy draft for 360 Brokers LLC."
        path="/privacy"
        jsonLd={buildBreadcrumbJsonLd(breadcrumbs)}
      />

      <PageHero
        breadcrumbs={breadcrumbs}
        eyebrow="Legal Draft — For Client & Legal Counsel Review"
        title="Privacy"
        italicAccent="Policy"
        description="Effective Date: 2026 (Draft for Review)"
        showEmergencyCta={false}
      />

      <section className="section-pad bg-paper">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="space-y-6 rounded-2xl border border-charcoal/15 bg-white p-6 text-base leading-relaxed text-charcoal shadow-[var(--shadow-card)] sm:p-10">
            <div>
              <h2 className="font-serif text-xl font-bold text-ink">1. Information We Collect</h2>
              <p className="mt-2">
                When you submit a quote request, general inquiry, consultation booking, emergency
                dispatch alert, or invoice payment form on {site.name}, we collect the contact and
                project details you voluntarily provide (such as your name, phone number, email
                address, location, and inquiry notes).
              </p>
            </div>

            <div>
              <h2 className="font-serif text-xl font-bold text-ink">2. How We Use Information</h2>
              <p className="mt-2">
                We use your information strictly to respond to your request, dispatch restoration
                teams, evaluate brokerage or financing inquiries, issue invoices, and maintain
                necessary business records. We do not sell your personal information.
              </p>
            </div>

            <div>
              <h2 className="font-serif text-xl font-bold text-ink">3. Online Payments</h2>
              <p className="mt-2">
                Online invoice and deposit payments are processed securely by Stripe. {site.name}{' '}
                never collects, processes, or stores your payment card numbers on our servers.
              </p>
            </div>

            <div>
              <h2 className="font-serif text-xl font-bold text-ink">4. Sensitive Information</h2>
              <p className="mt-2">
                Please do not submit payment card numbers, Social Security numbers, or sensitive
                medical records through website contact or quote forms.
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
