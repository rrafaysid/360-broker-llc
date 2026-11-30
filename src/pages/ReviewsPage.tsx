import { MessageSquareQuote } from 'lucide-react';
import { Link } from 'react-router-dom';
import { CTABand } from '@/components/ui/CTABand';
import { PageHero } from '@/components/ui/PageHero';
import { ReviewCard } from '@/components/ui/ReviewCard';
import { SEO } from '@/components/ui/SEO';
import { getDisplayReviews } from '@/content/reviews';
import { buildBreadcrumbJsonLd } from '@/lib/seo';

export function ReviewsPage() {
  const { reviews, showingSamples } = getDisplayReviews();
  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: 'Reviews', path: '/reviews' },
  ];

  return (
    <>
      <SEO
        title="Client Reviews & Testimonials | 360 Brokers LLC"
        description="Verified client feedback for 360 Brokers LLC across biohazard remediation and deal brokering."
        path="/reviews"
        jsonLd={buildBreadcrumbJsonLd(breadcrumbs)}
      />

      <PageHero
        breadcrumbs={breadcrumbs}
        eyebrow="Client Feedback"
        title="Client"
        italicAccent="Reviews"
        description="We publish only genuine, verified feedback from real clients we have served across restoration and brokerage."
        secondaryCtaLabel="Share Your Experience"
        secondaryCtaTo="/contact"
      />

      <section className="section-pad bg-paper">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {reviews.length > 0 ? (
            <>
              {showingSamples && (
                <div className="mb-6 rounded-xl border border-blue-subtle/30 bg-blue-mist px-4 py-3 text-sm font-medium text-blue-subtle">
                  Design Preview Mode: Displaying sample placeholder reviews (`VITE_SHOW_SAMPLE_REVIEWS=true`).
                </div>
              )}
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                {reviews.map((review) => (
                  <ReviewCard key={review.id} review={review} />
                ))}
              </div>
            </>
          ) : (
            <div className="mx-auto max-w-2xl rounded-2xl border border-charcoal/15 bg-white p-10 text-center shadow-[var(--shadow-card)] sm:p-14">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-teal-50 text-teal-deep ring-1 ring-teal/25">
                <MessageSquareQuote className="h-8 w-8" aria-hidden="true" />
              </div>
              <h2 className="mt-6 font-serif text-2xl font-bold text-ink sm:text-3xl">
                Reviews Coming Soon
              </h2>
              <p className="mt-3 text-base leading-relaxed text-charcoal">
                We never fabricate testimonials or ratings. As verified client feedback is
                collected and approved for publication, it will appear right here.
              </p>
              <div className="mt-8">
                <Link
                  to="/contact"
                  className="inline-flex min-h-[48px] items-center rounded-full bg-blue-subtle px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-subtle-hover"
                >
                  Share Your Experience
                </Link>
              </div>
            </div>
          )}
        </div>
      </section>

      <CTABand
        heading="Need Help Today?"
        description="Speak directly with our team 24/7 or request a custom quote online."
        tone="dark"
      />
    </>
  );
}
