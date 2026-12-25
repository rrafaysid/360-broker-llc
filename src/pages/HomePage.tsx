import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  Briefcase,
  Building2,
  CheckCircle2,
  CreditCard,
  Globe,
  Landmark,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { QuoteForm } from '@/components/forms/QuoteForm';
import { AnimatedCounter } from '@/components/ui/AnimatedCounter';
import { CTABand } from '@/components/ui/CTABand';
import { FAQAccordion } from '@/components/ui/FAQAccordion';
import { MapEmbed } from '@/components/ui/MapEmbed';
import { PhoneLink } from '@/components/ui/PhoneLink';
import { ProcessSteps } from '@/components/ui/ProcessSteps';
import { RingMotif } from '@/components/ui/RingMotif';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { SEO } from '@/components/ui/SEO';
import { ServiceCard } from '@/components/ui/ServiceCard';
import { SiteImage } from '@/components/ui/SiteImage';
import { TrustStrip } from '@/components/ui/TrustStrip';
import { getPrimaryPhone, site } from '@/config/site';
import { ALL_FAQS } from '@/content/faqs';
import { SERVICES } from '@/content/services';
import { fadeUpVariants, staggerContainerVariants } from '@/lib/motion';
import { buildOrganizationJsonLd } from '@/lib/seo';

const HOW_IT_WORKS_4 = [
  {
    title: 'Consult',
    description:
      'Share your financing, vehicle, payment, or corporate deal objective in a confidential intake.',
  },
  {
    title: 'Match',
    description:
      'We align your request with appropriate banking, lending, or commercial deal counterparts.',
  },
  {
    title: 'Structure',
    description:
      'Terms, documentation, and payment schedules are organized with institutional clarity.',
  },
  {
    title: 'Close',
    description:
      'We stay engaged through funding, vehicle delivery, or settlement—with ongoing online payment access.',
  },
];

const WHY_360_POINTS = [
  'Diversified holding-company structure uniting corporate finance, brokering, and payments.',
  'Closes transactions both nationwide across the United States and internationally overseas.',
  'Established relationships with banks and lending partners for personal and commercial needs.',
  'Absolute discretion, clear documentation, and an installable online Payment Center.',
];

export function HomePage() {
  const prefersReducedMotion = useReducedMotion();
  const primaryPhone = getPrimaryPhone();
  const homeFaqs = ALL_FAQS.slice(0, 6);

  return (
    <>
      <SEO
        title="360 Brokers LLC | Corporate Finance, Brokerage & Payments"
        description="360 Brokers LLC is a holding company providing corporate finance, deal brokering, lending connections, auto sales/rentals, and online payment services."
        path="/"
        jsonLd={buildOrganizationJsonLd()}
      />

      {/* 6.1 Image-Backed Presidential Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-ink-navy via-[#122836] to-teal-900 pt-10 pb-20 text-white sm:pt-16 sm:pb-28 lg:min-h-[82vh] lg:pt-20 lg:pb-36">
        <img
          src="/images/home-hero.jpg"
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-30 contrast-105"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-ink-navy/95 via-ink-navy/80 to-teal-900/70"
        />

        {/* Ambient rotating 360° arc rings */}
        <div className="pointer-events-none absolute -right-24 -top-20 opacity-25 lg:right-8 lg:top-8">
          <RingMotif variant="light" size={520} />
        </div>
        <div className="pointer-events-none absolute -left-32 bottom-0 opacity-15">
          <RingMotif variant="light" size={340} />
        </div>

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
              <Landmark className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Holding Company · Corporate Finance · Brokerage</span>
            </motion.div>

            <motion.h1
              variants={prefersReducedMotion ? undefined : fadeUpVariants}
              className="hero-title-fluid mt-5 font-serif font-bold text-white"
            >
              Financial Solutions, Structured for Results.
              <span className="mt-1 block font-serif italic text-teal">
                Brokered with Precision.
              </span>
            </motion.h1>

            <motion.p
              variants={prefersReducedMotion ? undefined : fadeUpVariants}
              className="mt-5 max-w-2xl text-base leading-relaxed text-white/85 sm:text-lg"
            >
              360 Brokers LLC provides corporate finance, lending connections, auto sales and
              rentals, deal brokering, and streamlined online payment services across the U.S. and
              internationally.
            </motion.p>

            {/* Primary CTAs */}
            <motion.div
              variants={prefersReducedMotion ? undefined : fadeUpVariants}
              className="mt-7 flex flex-wrap items-center gap-3.5"
            >
              <Link
                to="/request-quote"
                className="group inline-flex min-h-[50px] items-center gap-2 rounded-full bg-teal px-7 py-3 text-base font-semibold text-ink-navy shadow-lg transition hover:bg-white"
              >
                <span>Request a Consultation</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
              <Link
                to="/pay"
                className="inline-flex min-h-[50px] items-center gap-2 rounded-full border border-white/35 bg-white/10 px-6 py-3 text-base font-semibold text-white backdrop-blur-xs transition hover:bg-white hover:text-ink-navy"
              >
                <CreditCard className="h-4 w-4" aria-hidden="true" />
                <span>Make a Payment</span>
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Overlapping Floating Glass Advisor Panel */}
      <section aria-label="Advisor Contact Panel" className="relative z-20 -mt-12 px-4 sm:px-6 lg:-mt-20 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="rounded-2xl border border-charcoal/15 bg-white/95 p-6 shadow-[var(--shadow-glass)] backdrop-blur-md sm:p-8">
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-5 lg:border-r lg:border-charcoal/10 lg:pr-6">
                <p className="text-xs font-semibold tracking-[0.16em] uppercase text-teal-deep">
                  Speak With a Specialist
                </p>
                <div className="mt-2">
                  <PhoneLink className="font-serif text-2xl font-bold text-ink transition hover:text-teal-deep sm:text-3xl">
                    {primaryPhone.display}
                  </PhoneLink>
                </div>
                <p className="mt-1 text-xs text-charcoal">
                  Direct advisory line for financing, corporate deals, vehicle inquiries, and
                  payment support.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:col-span-7">
                {[
                  'Confidential consultations',
                  'Nationwide & international',
                  'Lender relationships',
                  'Secure online payments',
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

      {/* Trust Strip */}
      <div className="mt-8">
        <TrustStrip />
      </div>

      {/* Three-Pillar Split: Financing · Payments & Auto · Deal Brokering */}
      <section className="section-pad bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Core Capabilities"
            heading="One Holding Company. Integrated Financial Services."
            lead="Structured capital access, vehicle sales and rentals, digital payment convenience, and domestic or international deal brokering."
          />

          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {/* Pillar 1: Financing */}
            <article className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-charcoal/15 bg-paper p-7 shadow-[var(--shadow-card)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[var(--shadow-card-hover)]">
              <div>
                <SiteImage
                  slot="home-pillar-financing"
                  src="/images/payment-services.jpg"
                  alt="Financial advisor desk with structured financing documents"
                  aspectClass="aspect-[16/10]"
                  zoomOnGroupHover
                />
                <h3 className="mt-6 font-serif text-2xl font-bold text-ink">
                  Financing Solutions
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-charcoal">
                  Auto financing, personal loans, and business or commercial capital
                  coordinated through our banking and lending network.
                </p>
              </div>
              <div className="mt-6 border-t border-charcoal/10 pt-4">
                <Link
                  to="/services/business-commercial-financing"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-teal-deep hover:underline"
                >
                  <span>Explore financing</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </article>

            {/* Pillar 2: Payments & Auto */}
            <article className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-charcoal/15 bg-paper p-7 shadow-[var(--shadow-card)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[var(--shadow-card-hover)]">
              <div>
                <SiteImage
                  slot="home-pillar-payments"
                  src="/images/payment-services.jpg"
                  alt="Secure mobile and card payment checkout"
                  aspectClass="aspect-[16/10]"
                  zoomOnGroupHover
                />
                <h3 className="mt-6 font-serif text-2xl font-bold text-ink">
                  Payments &amp; Auto
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-charcoal">
                  Vehicle sales and rentals paired with our online Payment Center—pay loan
                  installments, auto purchases, rentals, deposits, and invoices anytime.
                </p>
              </div>
              <div className="mt-6 flex items-center justify-between border-t border-charcoal/10 pt-4">
                <Link
                  to="/pay"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-teal-deep hover:underline"
                >
                  <span>Open Payment Center</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </article>

            {/* Pillar 3: Deal Brokering */}
            <article className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-ink-navy p-7 text-white shadow-[var(--shadow-card)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[var(--shadow-card-hover)]">
              <div>
                <SiteImage
                  slot="home-pillar-brokering"
                  src="/images/business-acquisitions.jpg"
                  alt="Executive handshake over corporate transaction agreements"
                  aspectClass="aspect-[16/10]"
                  zoomOnGroupHover
                />
                <h3 className="mt-6 font-serif text-2xl font-bold text-white">
                  Corporate Deal Brokering
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-white/80">
                  Government contracts, real estate and property transactions, business
                  acquisitions, and commercial merchandise brokered in the U.S. and overseas.
                </p>
              </div>
              <div className="mt-6 border-t border-white/10 pt-4">
                <Link
                  to="/services/business-acquisitions"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-teal hover:underline"
                >
                  <span>Explore deal brokering</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* Services Grid (10 Numbered Cards + Mobile Scroll-Snap Carousel) */}
      <section className="section-pad border-y border-charcoal/10 bg-paper">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <SectionHeader
              eyebrow="Full Portfolio"
              heading="Financing, Payments, Auto & Brokering"
              lead="Nine specialized services structured under one holding company."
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
            {SERVICES.map((svc, idx) => (
              <div key={svc.slug} className="w-[82vw] shrink-0 snap-center sm:w-[360px] md:w-auto">
                <ServiceCard service={svc} index={idx} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works (4 Stages) */}
      <section className="section-pad bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Structured Execution"
            heading="How It Works"
            lead="A disciplined four-stage process from initial consultation to closing and ongoing payment support."
          />
          <div className="mt-10">
            <ProcessSteps steps={HOW_IT_WORKS_4} columns={4} />
          </div>
        </div>
      </section>

      {/* Why 360 Brokers + Verifiable Big Numbers (Dark Ink-Navy Band) */}
      <section className="section-pad bg-ink-navy text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <SectionHeader
                theme="dark"
                eyebrow="Why 360 Brokers LLC"
                heading="Holding-Company Discipline. Built to Close."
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
                src="/images/business-acquisitions.jpg"
                alt="Corporate advisory boardroom and financial strategy session"
                category="facility"
                aspectClass="aspect-[4/3]"
              />
            </div>
          </div>

          {/* Verifiable Numbers Row */}
          <div className="mt-14 grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-6">
            <AnimatedCounter
              targetNumber={3}
              displayValue="3"
              label="Financing Solutions"
              sublabel="Auto, personal & commercial"
            />
            <AnimatedCounter
              targetNumber={4}
              displayValue="4"
              label="Brokering Specialties"
              sublabel="Contracts, real estate, M&A & goods"
            />
            <AnimatedCounter
              displayValue="U.S. + Int'l"
              label="Global Reach"
              sublabel="Domestic & overseas deal execution"
            />
            <AnimatedCounter
              displayValue="Secure"
              label="Online Payments"
              sublabel="Encrypted Stripe Payment Center"
            />
          </div>
        </div>
      </section>

      {/* Mid-Page CTA Band */}
      <CTABand
        eyebrow="Advisory & Payments"
        heading="Ready to Structure Your Financing or Settle a Payment?"
        description="Submit a loan, vehicle, or invoice payment online or request a confidential consultation with our team."
        tone="dark"
      />

      {/* Service Areas */}
      <section className="section-pad bg-paper">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Geographic Reach"
            heading="Local, Nationwide U.S. & International"
            lead="Structured to serve clients remotely, domestically across all 50 states, and across international borders."
          />

          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
            <div className="rounded-2xl border border-charcoal/15 bg-white p-6 shadow-[var(--shadow-card)]">
              <MapPin className="h-6 w-6 text-teal-deep" aria-hidden="true" />
              <h3 className="mt-4 font-serif text-xl font-bold text-ink">Local Market</h3>
              <p className="mt-2 text-sm text-charcoal">
                {site.localServiceArea !== 'TBD_LOCAL_AREA'
                  ? site.localServiceArea
                  : 'Primary metro & regional client support for financing, auto sales/rentals, and consultations.'}
              </p>
            </div>
            <div className="rounded-2xl border border-charcoal/15 bg-white p-6 shadow-[var(--shadow-card)]">
              <Building2 className="h-6 w-6 text-teal-deep" aria-hidden="true" />
              <h3 className="mt-4 font-serif text-xl font-bold text-ink">Nationwide (U.S.)</h3>
              <p className="mt-2 text-sm text-charcoal">
                Lending connections, digital payment processing, and corporate deal brokering across
                the United States.
              </p>
            </div>
            <div className="rounded-2xl border border-charcoal/15 bg-white p-6 shadow-[var(--shadow-card)]">
              <Globe className="h-6 w-6 text-blue-subtle" aria-hidden="true" />
              <h3 className="mt-4 font-serif text-xl font-bold text-ink">International</h3>
              <p className="mt-2 text-sm text-charcoal">
                Cross-border transactions, overseas merchandise, and corporate acquisition
                brokering.
              </p>
            </div>
          </div>

          <div className="mt-8 overflow-hidden rounded-2xl shadow-[var(--shadow-card)]">
            <MapEmbed />
          </div>
        </div>
      </section>

      {/* FAQ Preview */}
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

      {/* Contact / Quote Two-Column Section */}
      <section className="section-pad border-t border-charcoal/10 bg-blue-mist/50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5">
              <SectionHeader
                eyebrow="Confidential Intake"
                heading="Request Financing or a Consultation"
                lead="All inquiries are reviewed confidentially. Tell us about your financing, vehicle, payment, or deal objective."
              />

              <div className="mt-8 space-y-4">
                <div className="rounded-xl border border-charcoal/15 bg-white p-5 shadow-xs">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-teal-50 text-teal-deep">
                      <Phone className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-charcoal">
                        {primaryPhone.label}
                      </p>
                      <PhoneLink
                        showIcon={false}
                        className="font-serif text-lg font-bold text-ink hover:text-teal-deep"
                      >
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

                <div className="rounded-xl border border-charcoal/15 bg-white p-5 shadow-xs">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-mist text-blue-subtle">
                      <Briefcase className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-charcoal">
                        Need to Pay an Agreement?
                      </p>
                      <Link to="/pay" className="font-semibold text-blue-subtle hover:underline">
                        Go to Payment Center →
                      </Link>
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
