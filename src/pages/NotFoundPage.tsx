import { Link } from 'react-router-dom';
import { PhoneLink } from '@/components/ui/PhoneLink';
import { RingMotif } from '@/components/ui/RingMotif';
import { SEO } from '@/components/ui/SEO';

export function NotFoundPage() {
  return (
    <>
      <SEO
        title="Page Not Found | 360 Brokers LLC"
        description="The page you requested could not be found."
        path="/404"
        noIndex
      />

      <section className="relative overflow-hidden bg-ink-navy py-24 text-white sm:py-32">
        <div className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 opacity-20">
          <RingMotif variant="light" size={420} />
        </div>
        <div className="relative z-10 mx-auto max-w-xl px-4 text-center sm:px-6">
          <p className="text-xs font-semibold tracking-[0.18em] uppercase text-teal">404</p>
          <h1 className="mt-2 font-serif text-3xl font-bold text-white sm:text-4xl">
            Page Not Found
          </h1>
          <p className="mt-4 text-base text-white/80">
            The page you’re looking for may have moved. You can return home, explore our services,
            or call our 24/7 line directly.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3.5">
            <Link
              to="/"
              className="inline-flex min-h-[48px] items-center rounded-full bg-teal px-6 py-3 text-sm font-semibold text-ink-navy transition hover:bg-white"
            >
              Return Home
            </Link>
            <PhoneLink className="min-h-[48px] rounded-full bg-red-soft px-6 py-3 text-sm font-semibold text-white transition hover:bg-red-soft-hover">
              Call 24/7 Line
            </PhoneLink>
          </div>
        </div>
      </section>
    </>
  );
}
