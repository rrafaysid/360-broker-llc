import { CTABand } from '@/components/ui/CTABand';
import { FAQAccordion } from '@/components/ui/FAQAccordion';
import { PageHero } from '@/components/ui/PageHero';
import { SEO } from '@/components/ui/SEO';
import { ALL_FAQS, FAQ_CATEGORIES } from '@/content/faqs';
import { buildBreadcrumbJsonLd, buildFaqJsonLd } from '@/lib/seo';

export function FAQPage() {
  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: 'FAQ', path: '/faq' },
  ];

  return (
    <>
      <SEO
        title="Frequently Asked Questions | 360 Brokers LLC"
        description="Answers on financing solutions, online payments, auto sales and rentals, corporate deal brokering, and client confidentiality."
        path="/faq"
        jsonLd={[buildBreadcrumbJsonLd(breadcrumbs), buildFaqJsonLd(ALL_FAQS)]}
      />

      <PageHero
        breadcrumbs={breadcrumbs}
        eyebrow="Client Information"
        title="Frequently Asked"
        italicAccent="Questions"
        description="Clear, direct answers about our financing connections, online Payment Center, auto sales and rentals, and corporate deal brokering."
        backgroundImage="/images/business-acquisitions.jpg"
      />

      <section className="border-b border-charcoal/10 bg-white py-5">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav aria-label="FAQ categories" className="flex flex-wrap gap-2">
            {FAQ_CATEGORIES.map((cat) => (
              <a
                key={cat.id}
                href={`#${cat.id}`}
                className="rounded-full border border-charcoal/15 bg-paper px-4 py-2 text-xs font-semibold text-ink transition hover:border-teal hover:bg-teal-50 hover:text-teal-deep"
              >
                {cat.title}
              </a>
            ))}
          </nav>
        </div>
      </section>

      <section className="section-pad bg-paper">
        <div className="mx-auto max-w-4xl space-y-14 px-4 sm:px-6 lg:px-8">
          {FAQ_CATEGORIES.map((cat) => (
            <div key={cat.id} id={cat.id} className="scroll-mt-28">
              <h2 className="font-serif text-2xl font-bold text-ink sm:text-3xl">{cat.title}</h2>
              <p className="mt-1.5 text-sm text-charcoal">{cat.description}</p>
              <div className="mt-6">
                <FAQAccordion items={cat.items} allowMultiple />
              </div>
            </div>
          ))}
        </div>
      </section>

      <CTABand
        heading="Have a Specific Question?"
        description="Speak directly with our advisory team or request a confidential consultation online."
        tone="dark"
      />
    </>
  );
}
