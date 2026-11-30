import { motion, useReducedMotion } from 'framer-motion';
import { CheckCircle2, ShieldCheck } from 'lucide-react';
import { useState } from 'react';
import { staggerContainerVariants, staggerItemVariants, viewportOnce } from '@/lib/motion';
import { IICRC_CERTIFIED_AREAS } from '@/lib/seo';

interface CredentialsGridProps {
  compact?: boolean;
  dark?: boolean;
}

export function CredentialsGrid({ compact = false, dark = true }: CredentialsGridProps) {
  const [imgError, setImgError] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const cardSurface = dark
    ? 'border-white/10 bg-white/[0.04] text-white'
    : 'border-charcoal/15 bg-white text-ink shadow-[var(--shadow-card)]';

  const pillSurface = dark
    ? 'border-white/10 bg-white/[0.06] text-white'
    : 'border-charcoal/10 bg-paper text-ink';

  return (
    <div className={`overflow-hidden rounded-2xl border p-6 sm:p-10 ${cardSurface}`}>
      <div
        className={`grid gap-8 ${
          compact ? 'lg:grid-cols-12 lg:items-center' : 'lg:grid-cols-12 lg:items-start'
        }`}
      >
        <div className="lg:col-span-7">
          <div className="inline-flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-teal" aria-hidden="true" />
            <p className={`text-xs font-semibold tracking-[0.18em] uppercase ${dark ? 'text-teal' : 'text-teal-deep'}`}>
              Verified Industry Standards
            </p>
          </div>

          <h3 className={`mt-2.5 font-serif text-2xl font-bold sm:text-3xl ${dark ? 'text-white' : 'text-ink'}`}>
            IICRC-Certified in Good Standing
          </h3>
          <p className={`mt-3 text-base leading-relaxed ${dark ? 'text-white/80' : 'text-charcoal'}`}>
            360 Brokers LLC maintains active IICRC certification in good standing across eight
            specialized restoration and biohazard remediation disciplines:
          </p>

          <motion.ul
            variants={prefersReducedMotion ? undefined : staggerContainerVariants}
            initial={prefersReducedMotion ? undefined : 'hidden'}
            whileInView={prefersReducedMotion ? undefined : 'visible'}
            viewport={viewportOnce}
            className="mt-6 grid grid-cols-1 gap-2.5 sm:grid-cols-2"
          >
            {IICRC_CERTIFIED_AREAS.map((area) => (
              <motion.li
                key={area}
                variants={prefersReducedMotion ? undefined : staggerItemVariants}
                className={`flex items-center gap-2.5 rounded-lg border px-3.5 py-2.5 text-sm font-medium ${pillSurface}`}
              >
                <CheckCircle2
                  className={`h-4 w-4 shrink-0 ${dark ? 'text-teal' : 'text-teal-deep'}`}
                  aria-hidden="true"
                />
                <span>{area}</span>
              </motion.li>
            ))}
          </motion.ul>

          <p className={`mt-5 text-xs leading-relaxed ${dark ? 'text-white/60' : 'text-charcoal'}`}>
            Statement reflects active IICRC certification in good standing in the areas listed.
            Listing does not imply endorsement by the IICRC.
          </p>
        </div>

        <div className="lg:col-span-5">
          {!imgError ? (
            <div className="overflow-hidden rounded-xl border border-white/15 bg-white p-2 shadow-2xl transition-transform duration-500 lg:rotate-1 lg:hover:rotate-0">
              <img
                src="/brand/iicrc-certification.jpg"
                alt="IICRC certification good-standing statement and eight certified areas"
                width={640}
                height={480}
                loading="lazy"
                onError={() => setImgError(true)}
                className="h-auto w-full rounded-lg object-contain"
              />
            </div>
          ) : (
            <div
              className={`flex flex-col items-center justify-center rounded-xl border border-dashed p-8 text-center transition-transform duration-500 lg:rotate-1 lg:hover:rotate-0 ${
                dark
                  ? 'border-teal/40 bg-ink-navy/80 text-white shadow-2xl'
                  : 'border-charcoal/25 bg-paper text-ink'
              }`}
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-teal/15 text-teal ring-1 ring-teal/30">
                <ShieldCheck className="h-7 w-7" aria-hidden="true" />
              </div>
              <p className={`mt-4 font-serif text-lg font-bold ${dark ? 'text-white' : 'text-ink'}`}>
                IICRC Good-Standing Credential
              </p>
              <p className={`mt-2 text-xs leading-relaxed ${dark ? 'text-white/70' : 'text-charcoal'}`}>
                Active certification across all 8 listed restoration &amp; trauma areas. Image
                slot: <code className="rounded bg-white/10 px-1.5 py-0.5">/brand/iicrc-certification.jpg</code>
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Marquee Ticker of the 8 Certified Areas */}
      <div
        aria-hidden="true"
        className={`mt-8 overflow-hidden border-t pt-5 ${
          dark ? 'border-white/10' : 'border-charcoal/10'
        }`}
      >
        <div className="flex w-max animate-marquee items-center gap-8">
          {[...IICRC_CERTIFIED_AREAS, ...IICRC_CERTIFIED_AREAS].map((area, i) => (
            <span
              key={`${area}-${i}`}
              className={`inline-flex items-center gap-2.5 whitespace-nowrap text-xs font-semibold tracking-[0.14em] uppercase ${
                dark ? 'text-white/70' : 'text-charcoal'
              }`}
            >
              <span className="h-1.5 w-1.5 rounded-full bg-teal" />
              {area}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
