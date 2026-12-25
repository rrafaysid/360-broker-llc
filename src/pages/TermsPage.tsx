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
        description="Terms of Service draft for 360 Brokers LLC covering financing, brokering, and online payment terms."
        path="/terms"
        jsonLd={buildBreadcrumbJsonLd(breadcrumbs)}
      />

      <PageHero
        breadcrumbs={breadcrumbs}
        eyebrow="Legal Draft — For Client & Legal Counsel Review"
        title="Terms of"
        italicAccent="Service"
        description="Effective Date: 2026 (Draft for Review)"
        primaryCtaTo=""
        showPhoneCta={false}
      />

      <section className="section-pad bg-paper">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="space-y-6 rounded-2xl border border-charcoal/15 bg-white p-6 text-base leading-relaxed text-charcoal shadow-[var(--shadow-card)] sm:p-10">
            <div>
              <h2 className="font-serif text-xl font-bold text-ink">1. General Scope</h2>
              <p className="mt-2">
                This website is operated by {site.name}. Information on this site is provided for
                general informational purposes and does not constitute a binding service contract,
                offer or commitment to lend, or legal, tax, or financial advice.
              </p>
            </div>

            <div>
              <h2 className="font-serif text-xl font-bold text-ink">
                2. Financing &amp; Brokering Disclosure
              </h2>
              <p className="mt-2">
                {site.name} arranges, brokers, and facilitates financing, vehicle transactions,
                and corporate deals. Financing is subject to approval, eligibility, and the terms
                of the applicable lender or written agreement. Nothing on this site is a guarantee
                of approval, funding, terms, or contract awards.
              </p>
            </div>

            <div>
              <h2 className="font-serif text-xl font-bold text-ink">
                3. Online Payments &amp; Refunds (For Client Review)
              </h2>
              <p className="mt-2">
                Online payments submitted through our Payment Center apply strictly to active
                loans, vehicle purchases or rentals, deposits, or invoices. Card payments are
                processed securely by Stripe. For ACH bank transfers, payers must include their
                agreement, loan, or invoice reference number in the transfer memo so funds can be
                matched accurately. Any refund, credit, or billing dispute requests are governed by
                the applicable written agreement; please contact {site.email} promptly with your
                reference number.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
