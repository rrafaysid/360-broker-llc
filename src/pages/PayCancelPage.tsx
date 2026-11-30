import { XCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PhoneLink } from '@/components/ui/PhoneLink';
import { SEO } from '@/components/ui/SEO';

export function PayCancelPage() {
  return (
    <>
      <SEO
        title="Payment Canceled | 360 Brokers LLC"
        description="Your online payment checkout was canceled. You can retry anytime or call us directly."
        path="/pay/cancel"
        noIndex
      />

      <section className="bg-paper py-16 sm:py-24">
        <div className="mx-auto max-w-xl px-4 sm:px-6">
          <div className="rounded-lg border border-charcoal/15 bg-white p-8 text-center sm:p-10">
            <XCircle className="mx-auto h-12 w-12 text-charcoal" aria-hidden="true" />
            <h1 className="mt-4 font-serif text-3xl font-bold text-ink">Payment Not Completed</h1>
            <p className="mt-3 text-base leading-relaxed text-charcoal">
              Your checkout session was canceled and no charge was made. You may try again below or
              call our team directly if you need assistance.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Link
                to="/pay"
                className="inline-flex min-h-[44px] items-center rounded-md bg-blue-subtle px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-subtle-hover"
              >
                Try Payment Again
              </Link>
              <PhoneLink className="min-h-[44px] rounded-md bg-red-soft px-5 py-2.5 text-sm font-semibold text-white hover:bg-red-soft-hover">
                Call Us Directly
              </PhoneLink>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
