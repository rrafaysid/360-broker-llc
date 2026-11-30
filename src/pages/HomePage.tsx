import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  Briefcase,
  Building2,
  CheckCircle2,
  Globe,
  Mail,
  MapPin,
  MessageSquareQuote,
  Phone,
  ShieldCheck,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { QuoteForm } from '@/components/forms/QuoteForm';
import { AnimatedCounter } from '@/components/ui/AnimatedCounter';
import { CredentialsGrid } from '@/components/ui/CredentialsGrid';
import { CTABand } from '@/components/ui/CTABand';
import { FAQAccordion } from '@/components/ui/FAQAccordion';
import { MapEmbed } from '@/components/ui/MapEmbed';
import { PhoneLink } from '@/components/ui/PhoneLink';
import { ProcessSteps } from '@/components/ui/ProcessSteps';
import { ReviewCard } from '@/components/ui/ReviewCard';
import { RingMotif } from '@/components/ui/RingMotif';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { SEO } from '@/components/ui/SEO';
import { ServiceCard } from '@/components/ui/ServiceCard';
import { ServiceIcon } from '@/components/ui/ServiceIcon';
import { SiteImage } from '@/components/ui/SiteImage';
import { TrustStrip } from '@/components/ui/TrustStrip';
import { getPrimaryPhone, site } from '@/config/site';
import { ALL_FAQS } from '@/content/faqs';
import { getDisplayReviews } from '@/content/reviews';
import { BIOHAZARD_SERVICES } from '@/content/services';
import {
  fadeUpVariants,
  staggerContainerVariants,
  staggerItemVariants,
  viewportOnce,
} from '@/lib/motion';
import { buildOrganizationJsonLd } from '@/lib/seo';

const BROKERAGE_TILES = [
  { slug: 'government-contracts', title: 'Government Contracts', subtitle: 'Public-sector procurement' },
  { slug: 'real-estate', title: 'Real Estate & Property', subtitle: 'Commercial & residential' },
  { slug: 'business-acquisitions', title: 'Business Acquisitions', subtitle: 'Confidential transfers' },
  { slug: 'merchandise', title: 'Merchandise', subtitle: 'Wholesale & bulk goods' },
  { slug: 'auto-financing', title: 'Auto Financing', subtitle: 'Vehicle lending partners' },
  { slug: 'home-financing', title: 'Home Financing', subtitle: 'Residential mortgage links' },
  { slug: 'personal-loans', title: 'Personal Loans', subtitle: 'Individual credit options' },
  { slug: 'business-financing', title: 'Business Financing', subtitle: 'Commercial capital access' },
];

const HOW_IT_WORKS_4 = [
  {
    title: 'Call 24/7 or Request Online',
    description:
      'Reach our live dispatch line any hour or submit a confidential quote request in under a minute.',
  },
  {
    title: 'Assess & Contain',
    description:
      'For restoration, technicians arrive discreetly to isolate hazards. For brokerage, we evaluate your deal scope.',
  },
  {
    title: 'Remediate or Match',
    description:
      'Biohazards are remediated to IICRC standards; brokerage and financing requests are matched with vetted partners.',
  },
  {
    title: 'Document & Resolve',
    description:
      'We deliver insurance-ready restoration records or guide your transaction steadily toward closing.',
  },
];

const WHY_360_POINTS = [
  'Closes transactions both nationwide across the U.S. and internationally overseas.',
  'Active IICRC certification in good standing across eight specialized restoration areas.',
  'Calm, non-judgmental, discreet service for sensitive residential and commercial scenes.',
  'Broad brokerage mandate—built to evaluate serious deals and lending needs.',
];

export function HomePage() {
  const prefersReducedMotion = useReducedMotion();
  const primaryPhone = getPrimaryPhone();
  const { reviews, showingSamples } = getDisplayReviews();
  const homeFaqs = ALL_FAQS.slice(0, 6);

  return (
    <>
      <SEO
        title="360 Brokers LLC | Biohazard Remediation & Deal Brokerage"
        description="IICRC-certified 24/7 biohazard cleanup and property restoration, plus national and international deal brokering and financing connections."
        path="/"
        jsonLd={buildOrganizationJsonLd()}
      />

      {/* 4.1 Full-Bleed Presidential Hero (~90vh desktop, call CTA above fold at 360x640) */}
      <section className="relative overflow-hidden bg-gradient-to-br from-ink-navy via-[#122836] to-teal-900 pt-10 pb-20 text-white sm:pt-16 sm:pb-28 lg:min-h-[82vh] lg:pt-20 lg:pb-36">
        {/* Subtle architectural grid */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage:
              'linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)',
            backgroundSize: '44px 44px',
          }}
        />

        {/* Ambient rotating 360° arc rings */}
        <div className="pointer-events-none absolute -right-24 -top-20 opacity-25 lg:right-8 lg:top-8">
          <RingMotif variant="light" size={520} />
        </div>
        <div className="pointer-events-none absolute -left-32 bottom-0 opacity-15">
          <RingMotif variant="light" size={340} />
        </div>

        {/* Dark gradient scrim for crisp contrast */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink-navy/90 via-ink-navy/35 to-transparent"
        />

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={prefersReducedMotion ? undefined : staggerContainerVariants}
            initial={prefersReducedMotion ? undefined : 'hidden'}
            animate={prefersReducedMotion ? undefined : 'visible'}
            className="max-w-3xl"
          >
            <motion.div
              variants={prefersReducedMotion ? undefined : fadeUpVariants}
              className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-xs font-semibold tracking-wide text-teal backdrop-blur-xs"
            >
              <ShieldCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>IICRC Certified · 24/7/365 · U.S. &amp; International</span>
            </motion.div>

            <motion.h1
              variants={prefersReducedMotion ? undefined : fadeUpVariants}
              className="hero-title-fluid mt-5 font-serif font-bold text-white"
            >
              Certified Restoration.
              <span className="mt-1 block font-serif italic text-teal">
                Trusted Brokerage. 360° of Service.
              </span>
            </motion.h1>

            <motion.p
              variants={prefersReducedMotion ? undefined : fadeUpVariants}
              className="mt-5 max-w-2xl text-base leading-relaxed text-white/85 sm:text-lg"
            >
              Discreet, IICRC-certified biohazard remediation paired with results-driven deal
              brokering and lending partner connections—built to restore properties and close deals.
            </motion.p>

            {/* Primary CTAs — visible above fold on 360x640 */}
            <motion.div
              variants={prefersReducedMotion ? undefined : fadeUpVariants}
              className="mt-7 flex flex-wrap items-center gap-3.5"
            >
              <div className="relative">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 rounded-full bg-red-soft animate-pulse-ring"
                />
                <PhoneLink className="relative min-h-[50px] rounded-full bg-red-soft px-6 py-3 text-base font-semibold text-white shadow-lg transition hover:bg-red-soft-hover">
                  Call {primaryPhone.display}
                </PhoneLink>
              </div>
              <Link
                to="/request-quote"
                className="group inline-flex min-h-[50px] items-center gap-2 rounded-full border border-white/35 bg-white/10 px-6 py-3 text-base font-semibold text-white backdrop-blur-xs transition hover:bg-white hover:text-ink-navy"
              >
                <span>Request a Callback</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Overlapping Floating Glass Dispatch Panel */}
      <section aria-label="24/7 Dispatch Status" className="relative z-20 -mt-12 px-4 sm:px-6 lg:-mt-20 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="rounded-2xl border border-charcoal/15 bg-white/95 p-6 shadow-[var(--shadow-glass)] backdrop-blur-md sm:p-8">
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-5 lg:border-r lg:border-charcoal/10 lg:pr-6">
                <div className="inline-flex items-center gap-2">
                  <span className="relative flex h-2.5 w-2.5" aria-hidden="true">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-teal opacity-75" />
                    <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-teal" />
                  </span>
                  <span className="text-xs font-semibold tracking-[0.16em] uppercase text-teal-deep">
                    Dispatch Open · 24/7/365
                  </span>
                </div>
                <div className="mt-2">
                  <PhoneLink className="font-serif text-2xl font-bold text-ink transition hover:text-red-soft sm:text-3xl">
                    {primaryPhone.display}
                  </PhoneLink>
                </div>
                <p className="mt-1 text-xs text-charcoal">
                  Direct line for emergency biohazard dispatch &amp; confidential brokerage intake.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:col-span-7">
                {[
                  'Discreet, respectful arrival',
                  'IICRC-certified technicians',
                  'Documentation for insurance',
                  'U.S. and overseas reach',
                ].map((point) => (
                  <div
                    key={point}
                    className="flex items-center gap-2.5 rounded-xl bg-paper px-3.5 py-2.5 text-sm font-semibold text-ink"
                  >
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-teal-deep" aria-hidden="true" />
                    <span>{point}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4.2 Trust Strip */}
      <div className="mt-8">
        <TrustStrip />
      </div>

      {/* 4.3 Two-Division 50/50 Split */}
      <section className="section-pad bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Two Divisions, One Standard"
            heading="Built to Restore Properties and Close Deals"
            lead="One accountable firm uniting certified emergency remediation with domestic and international commercial brokering."
          />

          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
            {/* Left Card: Biohazard & Restoration */}
            <div className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-charcoal/15 bg-paper p-8 shadow-[var(--shadow-card)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[var(--shadow-card-hover)] sm:p-10">
              <span
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-teal to-teal-deep"
              />
              <div>
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-teal-50 text-teal-deep ring-1 ring-teal/25">
                  <ShieldCheck className="h-6 w-6" aria-hidden="true" />
                </div>
                <h3 className="mt-6 font-serif text-2xl font-bold text-ink sm:text-3xl">
                  Biohazard Remediation &amp; Property Restoration
                </h3>
                <p className="mt-3 text-base leading-relaxed text-charcoal">
                  Discreet, compassionate, IICRC-certified cleanup for crime scenes, unattended
                  deaths, blood and bodily fluids, hoarding, sewage backups, and infectious disease
                  decontamination.
                </p>
                <ul className="mt-6 space-y-2.5 text-sm font-medium text-ink">
                  <li className="flex items-center gap-2.5">
                    <CheckCircle2 className="h-4 w-4 text-teal-deep" aria-hidden="true" />
                    <span>24/7 emergency dispatch for residential &amp; commercial sites</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <CheckCircle2 className="h-4 w-4 text-teal-deep" aria-hidden="true" />
                    <span>Compliant containment, sanitization, and waste disposal</span>
                  </li>
                </ul>
              </div>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  to="/services"
                  className="group/btn inline-flex min-h-[46px] items-center gap-2 rounded-full bg-teal-deep px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-ink-navy"
                >
                  <span>Explore Restoration</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform group-hover/btn:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
                <Link
                  to="/emergency"
                  className="inline-flex min-h-[46px] items-center rounded-full border border-red-soft/40 bg-white px-5 py-2.5 text-sm font-semibold text-red-soft transition hover:bg-red-soft hover:text-white"
                >
                  Emergency Guide
                </Link>
              </div>
            </div>

            {/* Right Card: Brokerage & Financing (Ink-Navy) */}
            <div className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-ink-navy p-8 text-white shadow-[var(--shadow-card)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[var(--shadow-card-hover)] sm:p-10">
              <div className="pointer-events-none absolute -right-12 -top-12 opacity-20">
                <RingMotif variant="light" size={240} />
              </div>
              <div className="relative z-10">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/10 text-teal ring-1 ring-white/15">
                  <Briefcase className="h-6 w-6" aria-hidden="true" />
                </div>
                <h3 className="mt-6 font-serif text-2xl font-bold text-white sm:text-3xl">
                  Brokerage &amp; Financing
                </h3>
                <p className="mt-3 text-base leading-relaxed text-white/80">
                  Results-driven deal brokering across government contracts, real estate, business
                  acquisitions, and merchandise—plus introductions to banks and lending partners for
                  auto, home, personal, and commercial financing.
                </p>
                <ul className="mt-6 space-y-2.5 text-sm font-medium text-white/90">
                  <li className="flex items-center gap-2.5">
                    <CheckCircle2 className="h-4 w-4 text-teal" aria-hidden="true" />
                    <span>Closes deals nationwide in the U.S. and internationally</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <CheckCircle2 className="h-4 w-4 text-teal" aria-hidden="true" />
                    <span>Broad mandate—built to evaluate serious opportunities</span>
                  </li>
                </ul>
              </div>
              <div className="relative z-10 mt-8 flex flex-wrap gap-3">
                <Link
                  to="/brokerage-financing"
                  className="group/btn inline-flex min-h-[46px] items-center gap-2 rounded-full bg-teal px-6 py-2.5 text-sm font-semibold text-ink-navy transition hover:bg-white"
                >
                  <span>Explore Brokerage</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform group-hover/btn:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
                <Link
                  to="/book-consultation"
                  className="inline-flex min-h-[46px] items-center rounded-full border border-white/25 bg-white/5 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-white/15"
                >
                  Book Consultation
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4.4 Services Grid (9 Numbered Cards + Mobile Scroll-Snap Carousel) */}
      <section className="section-pad border-y border-charcoal/10 bg-paper">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <SectionHeader
              eyebrow="Specialized Remediation"
              heading="Biohazard & Restoration Services"
              lead="Nine dedicated, IICRC-compliant remediation services for homes, multi-family properties, and commercial facilities."
            />
            <Link
              to="/services"
              className="group inline-flex shrink-0 items-center gap-2 rounded-full border border-teal-deep/30 bg-white px-5 py-2.5 text-sm font-semibold text-teal-deep transition hover:bg-teal-deep hover:text-white"
            >
              <span>View all services</span>
              <ArrowRight
                className="h-4 w-4 transition-transform group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </div>

          <div className="mobile-carousel -mx-4 mt-10 flex snap-x snap-mandatory gap-5 overflow-x-auto px-4 pb-4 md:mx-0 md:grid md:grid-cols-2 md:overflow-visible md:px-0 md:pb-0 lg:grid-cols-3">
            {BIOHAZARD_SERVICES.map((svc, idx) => (
              <div key={svc.slug} className="w-[82vw] shrink-0 snap-center sm:w-[360px] md:w-auto">
                <ServiceCard service={svc} index={idx} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4.5 "How It Works" (4-Stage Visual Stepper) */}
      <section className="section-pad bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Clear Process"
            heading="How It Works"
            lead="A calm, structured four-stage path from your first call to full resolution."
          />
          <div className="mt-10">
            <ProcessSteps steps={HOW_IT_WORKS_4} columns={4} />
          </div>
        </div>
      </section>

      {/* 4.6 Credentials Showcase (Dark Ink-Navy Band) */}
      <section className="section-pad bg-ink-navy text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <CredentialsGrid compact dark />
        </div>
      </section>

      {/* 4.7 Brokerage & Financing Feature (Blue-Mist Band) */}
      <section className="section-pad border-y border-blue-subtle/15 bg-blue-mist">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <SectionHeader
                eyebrow="National & Overseas Reach"
                heading="Deal Brokering & Lending Connections Built to Close"
                lead="We keep our brokerage mandate intentionally broad so qualified clients are never turned away—structuring domestic and overseas deals while connecting borrowers with banks and lenders."
              />

              <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-blue-subtle/25 bg-white px-4 py-1.5 text-xs font-semibold text-blue-subtle">
                <Globe className="h-4 w-4 text-teal-deep" aria-hidden="true" />
                <span>National (U.S.) · International Coverage</span>
              </div>

              <div className="mt-7">
                <Link
                  to="/brokerage-financing"
                  className="group inline-flex min-h-[48px] items-center gap-2 rounded-full bg-blue-subtle px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-subtle-hover"
                >
                  <span>Explore Brokerage &amp; Financing</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </div>

            <motion.div
              variants={prefersReducedMotion ? undefined : staggerContainerVariants}
              initial={prefersReducedMotion ? undefined : 'hidden'}
              whileInView={prefersReducedMotion ? undefined : 'visible'}
              viewport={viewportOnce}
              className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:col-span-7"
            >
              {BROKERAGE_TILES.map((tile) => (
                <motion.div
                  key={tile.title}
                  variants={prefersReducedMotion ? undefined : staggerItemVariants}
                  className="group rounded-xl border border-charcoal/10 bg-white p-5 shadow-xs transition-all duration-300 hover:-translate-y-0.5 hover:border-teal hover:shadow-[0_0_24px_-6px_rgba(0,168,181,0.35)]"
                >
                  <div className="flex items-start gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-teal-50 text-teal-deep transition-colors group-hover:bg-teal-deep group-hover:text-white">
                      <ServiceIcon slug={tile.slug} className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-serif text-base font-bold text-ink">{tile.title}</h3>
                      <p className="mt-0.5 text-xs text-charcoal">{tile.subtitle}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* 4.8 "Why 360" + Verifiable Big Numbers (Dark Ink-Navy Band) */}
      <section className="section-pad bg-ink-navy text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <SectionHeader
                theme="dark"
                eyebrow="Why 360 Brokers LLC"
                heading="Authoritative Standards. Results-Driven Execution."
              />
              <ul className="mt-7 space-y-4">
                {WHY_360_POINTS.map((pt) => (
                  <li key={pt} className="flex items-start gap-3 text-base leading-relaxed text-white/85">
                    <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-teal" aria-hidden="true" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-6">
              <SiteImage
                slot="home-why-360"
                alt="360 Brokers LLC certified restoration and brokerage operations"
                category="facility"
                aspectClass="aspect-[4/3]"
              />
            </div>
          </div>

          {/* Verifiable Big-Numbers Row */}
          <div className="mt-14 grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-6">
            <AnimatedCounter
              displayValue="24/7"
              label="Emergency Dispatch"
              sublabel="Live phone intake 365 days a year"
            />
            <AnimatedCounter
              targetNumber={8}
              displayValue="8"
              label="IICRC Areas"
              sublabel="Certified in good standing"
            />
            <AnimatedCounter
              targetNumber={9}
              displayValue="9"
              label="Biohazard Services"
              sublabel="Residential & commercial protocols"
            />
            <AnimatedCounter
              displayValue="U.S. + Int'l"
              label="Global Reach"
              sublabel="Domestic & overseas deal execution"
            />
          </div>
        </div>
      </section>

      {/* 4.9 Reviews (Real Reviews Only or Intentional Illustrated Empty State) */}
      <section className="section-pad bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <SectionHeader eyebrow="Client Feedback" heading="Client Reviews" />
            <Link
              to="/reviews"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-teal-deep hover:underline"
            >
              <span>Visit reviews page</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          {reviews.length > 0 ? (
            <div className="mt-10">
              {showingSamples && (
                <p className="mb-4 text-xs font-semibold uppercase tracking-wider text-blue-subtle">
                  Dev Preview: Sample Reviews Enabled
                </p>
              )}
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                {reviews.map((r) => (
                  <ReviewCard key={r.id} review={r} />
                ))}
              </div>
            </div>
          ) : (
            <div className="mt-10 rounded-2xl border border-charcoal/15 bg-paper p-8 text-center sm:p-12">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-teal-50 text-teal-deep ring-1 ring-teal/25">
                <MessageSquareQuote className="h-7 w-7" aria-hidden="true" />
              </div>
              <h3 className="mt-5 font-serif text-2xl font-bold text-ink">
                Verified Client Reviews Coming Soon
              </h3>
              <p className="mx-auto mt-3 max-w-xl text-base leading-relaxed text-charcoal">
                We only publish verified feedback from real clients—never fabricated ratings or
                testimonials. Have you worked with 360 Brokers LLC?
              </p>
              <div className="mt-7">
                <Link
                  to="/contact"
                  className="inline-flex min-h-[46px] items-center rounded-full border border-blue-subtle bg-white px-6 py-2.5 text-sm font-semibold text-blue-subtle transition hover:bg-blue-subtle hover:text-white"
                >
                  Share Your Experience
                </Link>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 4.10 Mid-Page CTA Band */}
      <CTABand
        eyebrow="24/7 Direct Line"
        heading="Need Help Right Now? We Answer 24/7."
        description="Every situation is different. Call our dispatch line for immediate biohazard assistance or request a confidential callback."
        primaryCtaLabel="Request a Callback"
        tone="dark"
      />

      {/* 4.11 Service Areas */}
      <section className="section-pad bg-paper">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Where We Operate"
            heading="Local Dispatch. Nationwide & International Reach."
            lead="Structured to respond rapidly locally and mobilize nationwide or overseas."
          />

          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
            <div className="rounded-2xl border border-charcoal/15 bg-white p-6 shadow-[var(--shadow-card)]">
              <MapPin className="h-6 w-6 text-teal-deep" aria-hidden="true" />
              <h3 className="mt-4 font-serif text-xl font-bold text-ink">Local Service Area</h3>
              <p className="mt-2 text-sm text-charcoal">
                {site.localServiceArea !== 'TBD_LOCAL_AREA'
                  ? site.localServiceArea
                  : 'Primary metro & surrounding counties — 24/7 rapid response.'}
              </p>
            </div>
            <div className="rounded-2xl border border-charcoal/15 bg-white p-6 shadow-[var(--shadow-card)]">
              <Building2 className="h-6 w-6 text-teal-deep" aria-hidden="true" />
              <h3 className="mt-4 font-serif text-xl font-bold text-ink">Nationwide (U.S.)</h3>
              <p className="mt-2 text-sm text-charcoal">
                Out-of-area commercial restoration mobilization and U.S.-wide deal brokering.
              </p>
            </div>
            <div className="rounded-2xl border border-charcoal/15 bg-white p-6 shadow-[var(--shadow-card)]">
              <Globe className="h-6 w-6 text-blue-subtle" aria-hidden="true" />
              <h3 className="mt-4 font-serif text-xl font-bold text-ink">International</h3>
              <p className="mt-2 text-sm text-charcoal">
                Cross-border transactions, overseas deal brokering, and requests by arrangement.
              </p>
            </div>
          </div>

          <div className="mt-8 overflow-hidden rounded-2xl shadow-[var(--shadow-card)]">
            <MapEmbed />
          </div>
        </div>
      </section>

      {/* 4.12 FAQ Preview */}
      <section className="section-pad bg-white">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <SectionHeader eyebrow="Common Questions" heading="Frequently Asked Questions" />
            <Link
              to="/faq"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-teal-deep hover:underline"
            >
              <span>View all FAQs</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
          <div className="mt-8">
            <FAQAccordion items={homeFaqs} />
          </div>
        </div>
      </section>

      {/* 4.13 Contact / Quote Two-Column Section */}
      <section className="section-pad border-t border-charcoal/10 bg-blue-mist/50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5">
              <SectionHeader
                eyebrow="Confidential Intake"
                heading="Tell Us How We Can Help"
                lead="All inquiries are strictly confidential and routed directly to our team. Every situation is different—call us or request a custom quote."
              />

              <div className="mt-8 space-y-4">
                <div className="rounded-xl border border-charcoal/15 bg-white p-5 shadow-xs">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-red-soft/10 text-red-soft">
                      <Phone className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-charcoal">
                        24/7 Emergency &amp; Main Line
                      </p>
                      <PhoneLink showIcon={false} className="font-serif text-lg font-bold text-ink hover:text-red-soft">
                        {primaryPhone.display}
                      </PhoneLink>
                    </div>
                  </div>
                </div>

                <div className="rounded-xl border border-charcoal/15 bg-white p-5 shadow-xs">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-teal-50 text-teal-deep">
                      <Mail className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-charcoal">
                        Direct Email
                      </p>
                      <a
                        href={`mailto:${site.email}`}
                        className="font-semibold text-teal-deep hover:underline"
                      >
                        {site.email}
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-charcoal/15 bg-white p-6 shadow-[var(--shadow-glass)] sm:p-10 lg:col-span-7">
              <QuoteForm compact />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
