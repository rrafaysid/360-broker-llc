import { CheckCircle2 } from 'lucide-react';
import { useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { PhoneLink } from '@/components/ui/PhoneLink';
import { SEO } from '@/components/ui/SEO';
import { trackPaymentCompleted } from '@/lib/analytics';

export function PaySuccessPage() {
  const [searchParams] = useSearchParams();
  const reference = searchParams.get('reference');

  useEffect(() => {
    trackPaymentCompleted(reference ?? undefined);
  }, [reference]);

  return (
    <>
      <SEO
        title="Payment Confirmed | 360 Brokers LLC"
        description="Your online payment to 360 Brokers LLC has been completed."
        path="/pay/success"
        noIndex
      />

      <section className="bg-paper py-16 sm:py-24">
        <div className="mx-auto max-w-xl px-4 sm:px-6">
          <div className="rounded-lg border border-teal-deep/30 bg-white p-8 text-center sm:p-10">
            <CheckCircle2 className="mx-auto h-12 w-12 text-teal-deep" aria-hidden="true" />
            <h1 className="mt-4 font-serif text-3xl font-bold text-ink">Payment Received</h1>
            <p className="mt-3 text-base leading-relaxed text-charcoal">
              Thank you. Your payment has been processed securely via Stripe and our team has been
              notified.
            </p>
            {reference && (
              <div className="mt-5 rounded-md bg-paper px-4 py-3 text-sm text-ink">
                Invoice / Reference: <strong className="font-serif">{reference}</strong>
              </div>
            )}
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Link
                to="/"
                className="inline-flex min-h-[44px] items-center rounded-md bg-blue-subtle px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-subtle-hover"
              >
                Return to Home
              </Link>
              <PhoneLink className="min-h-[44px] rounded-md border border-charcoal/20 bg-white px-5 py-2.5 text-sm font-semibold text-ink hover:bg-paper">
                Questions? Call Us
              </PhoneLink>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
