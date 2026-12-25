import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PhoneLink } from './PhoneLink';
import { RingMotif } from './RingMotif';

interface CTABandProps {
  eyebrow?: string;
  heading: string;
  description: string;
  primaryCtaLabel?: string;
  primaryCtaTo?: string;
  secondaryCtaLabel?: string;
  secondaryCtaTo?: string;
  showPhone?: boolean;
  tone?: 'paper' | 'mist' | 'dark';
}

export function CTABand({
  eyebrow = 'Advisory & Payments',
  heading,
  description,
  primaryCtaLabel = 'Request a Consultation',
  primaryCtaTo = '/request-quote',
  secondaryCtaLabel = 'Make a Payment',
  secondaryCtaTo = '/pay',
  showPhone = false,
  tone = 'dark',
}: CTABandProps) {
  const isDark = tone === 'dark';
  const bgClass = isDark
    ? 'bg-gradient-to-r from-ink-navy via-[#132938] to-teal-900 text-white border-white/10'
    : tone === 'paper'
      ? 'bg-paper text-ink border-charcoal/15'
      : 'bg-blue-mist text-ink border-blue-subtle/20';

  const headingClass = isDark ? 'text-white' : 'text-ink';
  const descClass = isDark ? 'text-white/80' : 'text-charcoal';
  const eyebrowClass = isDark ? 'text-teal' : 'text-teal-deep';

  return (
    <section className={`relative overflow-hidden border-y py-16 sm:py-20 ${bgClass}`}>
      {isDark && (
        <div className="pointer-events-none absolute -right-16 -top-16 opacity-35">
          <RingMotif variant="light" size={300} />
        </div>
      )}

      <div className="relative z-10 mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-4 sm:px-6 lg:flex-row lg:items-center lg:px-8">
        <div className="max-w-2xl">
          <p className={`text-xs font-semibold tracking-[0.18em] uppercase ${eyebrowClass}`}>
            {eyebrow}
          </p>
          <h2 className={`mt-2.5 font-serif text-2xl font-bold sm:text-3xl lg:text-4xl ${headingClass}`}>
            {heading}
          </h2>
          <p className={`mt-3 text-base leading-relaxed sm:text-lg ${descClass}`}>{description}</p>
        </div>

        <div className="flex flex-wrap items-center gap-3.5">
          <Link
            to={primaryCtaTo}
            className="group inline-flex min-h-[48px] items-center gap-2 rounded-full bg-teal px-6 py-3 text-sm font-semibold text-ink-navy shadow-md transition hover:bg-white"
          >
            <span>{primaryCtaLabel}</span>
            <ArrowRight
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>
          {showPhone ? (
            <PhoneLink
              className={`min-h-[48px] rounded-full px-6 py-3 text-sm font-semibold transition ${
                isDark
                  ? 'border border-white/30 bg-white/10 text-white hover:bg-white hover:text-ink-navy'
                  : 'border border-blue-subtle text-blue-subtle hover:bg-blue-subtle hover:text-white'
              }`}
            />
          ) : (
            <Link
              to={secondaryCtaTo}
              className={`inline-flex min-h-[48px] items-center rounded-full px-6 py-3 text-sm font-semibold transition ${
                isDark
                  ? 'border border-white/30 bg-white/10 text-white backdrop-blur-xs hover:bg-white hover:text-ink-navy'
                  : 'bg-blue-subtle text-white hover:bg-blue-subtle-hover'
              }`}
            >
              {secondaryCtaLabel}
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}
