import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Breadcrumbs, type BreadcrumbItem } from './Breadcrumbs';
import { PhoneLink } from './PhoneLink';
import { RingMotif } from './RingMotif';

interface PageHeroProps {
  breadcrumbs: BreadcrumbItem[];
  eyebrow: string;
  title: string;
  italicAccent?: string;
  description: string;
  primaryCtaLabel?: string;
  primaryCtaTo?: string;
  showPhoneCta?: boolean;
  backgroundImage?: string;
}

export function PageHero({
  breadcrumbs,
  eyebrow,
  title,
  italicAccent,
  description,
  primaryCtaLabel = 'Request a Consultation',
  primaryCtaTo = '/request-quote',
  showPhoneCta = true,
  backgroundImage,
}: PageHeroProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="relative overflow-hidden border-b border-white/10 bg-gradient-to-br from-ink-navy via-[#132938] to-teal-900 py-14 text-white sm:py-20">
      {backgroundImage && (
        <>
          <img
            src={backgroundImage}
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-25 contrast-105"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-r from-ink-navy/95 via-ink-navy/85 to-teal-900/75"
          />
        </>
      )}

      {/* Subtle grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            'linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)',
          backgroundSize: '40px 40px',
        }}
      />

      {/* Rotating 360° watermark */}
      <div className="pointer-events-none absolute -right-20 top-1/2 -translate-y-1/2 opacity-30">
        <RingMotif variant="light" size={380} />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="[&_a]:text-teal [&_li]:text-white/75 [&_span[aria-current]]:text-white [&_svg]:text-white/50">
          <Breadcrumbs items={breadcrumbs} />
        </div>

        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-3xl"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-1 text-xs font-semibold tracking-[0.16em] uppercase text-teal backdrop-blur-xs">
            <span className="h-1.5 w-1.5 rounded-full bg-teal" aria-hidden="true" />
            <span>{eyebrow}</span>
          </div>

          <h1 className="mt-4 font-serif text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
            {title}
            {italicAccent && (
              <>
                {' '}
                <span className="block font-serif italic text-teal sm:inline">{italicAccent}</span>
              </>
            )}
          </h1>

          <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/80 sm:text-lg">
            {description}
          </p>

          {(primaryCtaTo || showPhoneCta) && (
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              {primaryCtaTo && (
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
              )}
              {showPhoneCta && (
                <PhoneLink className="min-h-[48px] rounded-full border border-white/30 bg-white/10 px-6 py-3 text-sm font-semibold text-white backdrop-blur-xs transition hover:bg-white hover:text-ink-navy" />
              )}
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
}
