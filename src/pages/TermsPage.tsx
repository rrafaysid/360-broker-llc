import { PageHero } from '@/components/ui/PageHero';
import { SEO } from '@/components/ui/SEO';
import { site } from '@/config/site';
import { buildBreadcrumbJsonLd } from '@/lib/seo';

export function TermsPage() {
  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: 'Terms of Service', path: '/terms' },
  ];

  return (
    <>
      <SEO
        title="Terms of Service | 360 Brokers LLC"
        description="Terms of Service draft for 360 Brokers LLC."
        path="/terms"
        jsonLd={buildBreadcrumbJsonLd(breadcrumbs)}
      />

      <PageHero
        breadcrumbs={breadcrumbs}
        eyebrow="Legal Draft — For Client & Legal Counsel Review"
        title="Terms of"
        italicAccent="Service"
        description="Effective Date: 2026 (Draft for Review)"
        showEmergencyCta={false}
      />

      <section className="section-pad bg-paper">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="space-y-6 rounded-2xl border border-charcoal/15 bg-white p-6 text-base leading-relaxed text-charcoal shadow-[var(--shadow-card)] sm:p-10">
            <div>
              <h2 className="font-serif text-xl font-bold text-ink">1. General Scope</h2>
              <p className="mt-2">
                This website is operated by {site.name}. Information on this site is provided for
                general informational purposes and does not constitute a binding service contract,
                lending commitment, or legal, tax, or financial advice.
              </p>
            </div>

            <div>
              <h2 className="font-serif text-xl font-bold text-ink">
                2. Brokerage &amp; Financing Disclosure
              </h2>
              <p className="mt-2">
                {site.name} is a brokerage that connects clients with third-party lenders and deal
                partners and is not a direct lender unless explicitly stated. Financing is subject
                to lender approval, terms, and eligibility. Nothing on this site is a commitment to
                lend or a guarantee of approval, funding, or contract award.
              </p>
            </div>

            <div>
              <h2 className="font-serif text-xl font-bold text-ink">
                3. Restoration &amp; Insurance Disclosure
              </h2>
              <p className="mt-2">
                Emergency response times vary by location and conditions. Insurance coverage varies
                by policy; {site.name} is not an insurance adjuster. Written scope and authorization
                agreements govern all on-site remediation work.
              </p>
            </div>

            <div>
              <h2 className="font-serif text-xl font-bold text-ink">
                4. Online Payments &amp; Refunds (For Client Review)
              </h2>
              <p className="mt-2">
                Online payments submitted through our payment portal apply strictly to approved
                invoices or deposits. Payments are processed by Stripe. Any refund, dispute, or
                billing adjustment requests are handled in accordance with the applicable written
                service or brokerage agreement; please contact {site.email} promptly with your
                invoice reference number.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
