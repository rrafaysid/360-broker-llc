import { ArrowRight, CreditCard, Mail, Phone } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { PartnerNote } from '@/components/ui/PartnerNote';
import { RingMotif } from '@/components/ui/RingMotif';
import { getActivePhones, getActiveSocials, site } from '@/config/site';
import { getServicesByPillar } from '@/content/services';
import { trackPhoneClick } from '@/lib/analytics';

export function Footer() {
  const [logoSrc, setLogoSrc] = useState('/brand/logo-360.jpg');
  const phones = getActivePhones();
  const socials = getActiveSocials();

  const financing = getServicesByPillar('Financing Solutions');
  const paymentsAndAuto = [
    ...getServicesByPillar('Payment Services'),
    ...getServicesByPillar('Auto Sales & Rentals'),
  ];
  const brokering = getServicesByPillar('Corporate Deal Brokering');

  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-ink-navy pb-24 text-white md:pb-12">
      {/* Subtle rotating 360° watermark */}
      <div className="pointer-events-none absolute -bottom-28 -right-24 opacity-20">
        <RingMotif variant="light" size={420} />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 pt-16 sm:px-6 lg:px-8">
        {/* 4-Column + Brand Grid */}
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand & Contact */}
          <div className="lg:col-span-4">
            <Link to="/" className="inline-flex items-center gap-3">
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white p-1">
                <img
                  src={logoSrc}
                  alt="360 Brokers LLC logo"
                  width={44}
                  height={44}
                  onError={() => setLogoSrc('/brand/favicon.svg')}
                  className="h-full w-full object-contain"
                />
              </span>
              <span className="font-serif text-lg font-bold tracking-wider text-white">
                360 BROKERS LLC
              </span>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/75">
              A holding company providing corporate finance, deal brokering, lending connections,
              and payment services for individuals and businesses across the U.S. and
              internationally.
            </p>

            <div className="mt-5 space-y-2.5 text-sm">
              {phones.map((p) => (
                <div key={p.e164}>
                  <a
                    href={`tel:${p.e164}`}
                    onClick={() => trackPhoneClick(p.label, p.display)}
                    className="inline-flex items-center gap-2 font-semibold text-white transition hover:text-teal"
                  >
                    <Phone className="h-4 w-4 text-teal" aria-hidden="true" />
                    <span>
                      {p.label}: {p.display}
                    </span>
                  </a>
                </div>
              ))}
              <div>
                <a
                  href={`mailto:${site.email}`}
                  className="inline-flex items-center gap-2 text-white/80 transition hover:text-teal"
                >
                  <Mail className="h-4 w-4 text-teal" aria-hidden="true" />
                  <span>{site.email}</span>
                </a>
              </div>
              {site.hours !== 'TBD_HOURS' && (
                <p className="text-xs text-white/75">{site.hours}</p>
              )}
            </div>

            {socials.length > 0 && (
              <div className="mt-5 flex flex-wrap gap-2.5">
                {socials.map((s) => (
                  <a
                    key={s.platform}
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-full border border-white/20 bg-white/5 px-3 py-1 text-xs font-semibold capitalize text-white/85 transition hover:-translate-y-0.5 hover:border-teal hover:text-teal"
                  >
                    {s.platform}
                  </a>
                ))}
              </div>
            )}

            {(site.appLinks.ios || site.appLinks.android) && (
              <div className="mt-5 flex flex-wrap gap-2.5">
                {site.appLinks.ios && (
                  <a
                    href={site.appLinks.ios}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-lg border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-semibold text-white hover:border-teal"
                  >
                    App Store
                  </a>
                )}
                {site.appLinks.android && (
                  <a
                    href={site.appLinks.android}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-lg border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-semibold text-white hover:border-teal"
                  >
                    Google Play
                  </a>
                )}
              </div>
            )}
          </div>

          {/* Column 1: Financing */}
          <div className="lg:col-span-2">
            <h2 className="font-serif text-xs font-bold uppercase tracking-[0.16em] text-teal">
              Financing
            </h2>
            <ul className="mt-4 space-y-2 text-sm">
              {financing.map((svc) => (
                <li key={svc.slug}>
                  <Link
                    to={`/services/${svc.slug}`}
                    className="text-white/75 transition hover:text-teal hover:underline"
                  >
                    {svc.shortTitle}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 2: Payments & Auto */}
          <div className="lg:col-span-2">
            <h2 className="font-serif text-xs font-bold uppercase tracking-[0.16em] text-teal">
              Payments &amp; Auto
            </h2>
            <ul className="mt-4 space-y-2 text-sm">
              {paymentsAndAuto.map((svc) => (
                <li key={svc.slug}>
                  <Link
                    to={`/services/${svc.slug}`}
                    className="text-white/75 transition hover:text-teal hover:underline"
                  >
                    {svc.title}
                  </Link>
                </li>
              ))}
              <li>
                <Link to="/payments" className="text-white/75 transition hover:text-teal hover:underline">
                  Payments Overview
                </Link>
              </li>
              <li>
                <Link to="/pay" className="font-semibold text-teal transition hover:underline">
                  Payment Center
                </Link>
              </li>
              <li>
                <Link
                  to="/pay#bank-transfer"
                  className="text-white/75 transition hover:text-teal hover:underline"
                >
                  Payment instructions
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Deal Brokering */}
          <div className="lg:col-span-2">
            <h2 className="font-serif text-xs font-bold uppercase tracking-[0.16em] text-teal">
              Deal Brokering
            </h2>
            <ul className="mt-4 space-y-2 text-sm">
              {brokering.map((svc) => (
                <li key={svc.slug}>
                  <Link
                    to={`/services/${svc.slug}`}
                    className="text-white/75 transition hover:text-teal hover:underline"
                  >
                    {svc.shortTitle}
                  </Link>
                </li>
              ))}
            </ul>
            <PartnerNote variant="footer" className="mt-4" />
          </div>

          {/* Column 4: Company */}
          <div className="lg:col-span-2">
            <h2 className="font-serif text-xs font-bold uppercase tracking-[0.16em] text-teal">
              Company
            </h2>
            <ul className="mt-4 space-y-2 text-sm">
              <li>
                <Link to="/about" className="text-white/75 transition hover:text-teal hover:underline">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/services" className="text-white/75 transition hover:text-teal hover:underline">
                  All Services
                </Link>
              </li>
              <li>
                <Link to="/service-areas" className="text-white/75 transition hover:text-teal hover:underline">
                  Service Areas
                </Link>
              </li>
              <li>
                <Link to="/faq" className="text-white/75 transition hover:text-teal hover:underline">
                  FAQ
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-white/75 transition hover:text-teal hover:underline">
                  Contact
                </Link>
              </li>
              <li>
                <Link to="/book-consultation" className="text-white/75 transition hover:text-teal hover:underline">
                  Book Consultation
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom 2-Button Action Bar */}
        <div className="mt-12 flex flex-col items-start justify-between gap-4 rounded-2xl border border-teal/25 bg-white/[0.04] p-6 sm:flex-row sm:items-center">
          <div>
            <p className="font-serif text-lg font-bold text-white">
              Ready to Make a Payment or Discuss a Transaction?
            </p>
            <p className="mt-1 text-sm text-white/75">
              Submit payments securely online or schedule a confidential consultation with our team.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              to="/pay"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-teal px-5 py-2.5 text-sm font-semibold text-ink-navy transition hover:bg-white"
            >
              <CreditCard className="h-4 w-4" aria-hidden="true" />
              <span>Make a Payment</span>
            </Link>
            <Link
              to="/request-quote"
              className="group inline-flex min-h-[44px] items-center gap-2 rounded-full border border-white/25 bg-white/10 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-white hover:text-ink-navy"
            >
              <span>Request a Consultation</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>

        {/* Optional Licenses (only when provided) */}
        {site.licenses.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-4 text-xs text-white/65">
            {site.licenses.map((lic) => (
              <span key={lic.number}>
                {lic.label}: {lic.number}
              </span>
            ))}
          </div>
        )}

        {/* Certification Badges */}
        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 sm:flex-row sm:items-center">
          <div className="inline-block rounded-xl bg-white px-4 py-2.5 shadow-sm">
            <img
              src="/brand/certifications-strip.jpg"
              alt="IICRC Certified, Lead-Safe EPA Certified Firm NAT-F296110-1, and OSHA Outreach Instructor On Staff"
              width={480}
              height={160}
              loading="lazy"
              className="h-12 w-auto object-contain sm:h-14"
            />
          </div>
          <p className="text-xs text-white/65">
            EPA Lead-Safe Certified Firm · NAT-F296110-1 · OSHA Outreach Instructor On Staff
          </p>
        </div>

        {/* Legal Disclaimers (Section 8 — For Client / Legal Review) */}
        <div className="mt-10 space-y-2 border-t border-teal/20 pt-8 text-xs leading-relaxed text-white/60">
          <p>
            <strong className="text-white/80">Financing &amp; Brokerage Notice:</strong> 360 Brokers
            LLC arranges, brokers, and facilitates financing and payment services. Financing is
            subject to approval, eligibility, and the terms of the applicable lender or agreement.
            Nothing on this website constitutes an offer or commitment to lend, nor a guarantee of
            approval, funding, terms, or contract awards, and nothing herein constitutes legal, tax,
            or financial advice.
          </p>
          <p>
            <strong className="text-white/80">Online Payments Notice:</strong> Online payments are
            processed securely by Stripe. Refunds, credits, and billing disputes are governed by the
            applicable written agreement; contact {site.email} for payment assistance.
          </p>
        </div>

        <div className="mt-6 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 text-xs text-white/60 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
          <div className="flex items-center gap-5">
            <Link to="/privacy" className="transition hover:text-teal hover:underline">
              Privacy Policy
            </Link>
            <Link to="/terms" className="transition hover:text-teal hover:underline">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
