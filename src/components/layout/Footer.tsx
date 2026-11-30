import { ArrowRight, Mail, Phone } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { RingMotif } from '@/components/ui/RingMotif';
import { getActivePhones, getActiveSocials, getPrimaryPhone, site } from '@/config/site';
import { BIOHAZARD_SERVICES } from '@/content/services';
import { trackPhoneClick } from '@/lib/analytics';

export function Footer() {
  const [logoSrc, setLogoSrc] = useState('/brand/logo-360.jpg');
  const phones = getActivePhones();
  const primary = getPrimaryPhone();
  const socials = getActiveSocials();

  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-ink-navy pb-24 text-white md:pb-12">
      {/* Subtle rotating 360° watermark */}
      <div className="pointer-events-none absolute -bottom-28 -right-24 opacity-20">
        <RingMotif variant="light" size={420} />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 pt-16 sm:px-6 lg:px-8">
        {/* 4-Column Grid */}
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Column 1: Brand & 24/7 Dispatch */}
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
              IICRC-certified biohazard remediation and property restoration paired with national and
              international deal brokering and financing connections.
            </p>

            <div className="mt-5 space-y-2.5 text-sm">
              {phones.map((p) => (
                <div key={p.e164}>
                  <a
                    href={`tel:${p.e164}`}
                    onClick={() => trackPhoneClick(p.label, p.display)}
                    className="inline-flex items-center gap-2 font-semibold text-white transition hover:text-teal"
                  >
                    <Phone className="h-4 w-4 text-red-soft" aria-hidden="true" />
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
              <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-teal">
                <span className="h-1.5 w-1.5 rounded-full bg-teal" aria-hidden="true" />
                {site.hours}
              </p>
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
          </div>

          {/* Column 2: Biohazard Services */}
          <div className="lg:col-span-3">
            <h2 className="font-serif text-xs font-bold uppercase tracking-[0.16em] text-teal">
              Biohazard &amp; Restoration
            </h2>
            <ul className="mt-4 space-y-2 text-sm">
              {BIOHAZARD_SERVICES.map((svc) => (
                <li key={svc.slug}>
                  <Link
                    to={`/services/${svc.slug}`}
                    className="text-white/75 transition hover:text-teal hover:underline"
                  >
                    {svc.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Brokerage & Financing */}
          <div className="lg:col-span-2">
            <h2 className="font-serif text-xs font-bold uppercase tracking-[0.16em] text-teal">
              Brokerage
            </h2>
            <ul className="mt-4 space-y-2 text-sm">
              <li>
                <Link
                  to="/brokerage-financing"
                  className="text-white/75 transition hover:text-teal hover:underline"
                >
                  Overview
                </Link>
              </li>
              <li>
                <Link
                  to="/request-quote?service=government-contract-brokering"
                  className="text-white/75 transition hover:text-teal hover:underline"
                >
                  Government Contracts
                </Link>
              </li>
              <li>
                <Link
                  to="/request-quote?service=real-estate-property"
                  className="text-white/75 transition hover:text-teal hover:underline"
                >
                  Real Estate &amp; Property
                </Link>
              </li>
              <li>
                <Link
                  to="/request-quote?service=business-acquisition"
                  className="text-white/75 transition hover:text-teal hover:underline"
                >
                  Business Acquisitions
                </Link>
              </li>
              <li>
                <Link
                  to="/book-consultation"
                  className="text-white/75 transition hover:text-teal hover:underline"
                >
                  Book Consultation
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Company & Portals */}
          <div className="lg:col-span-3">
            <h2 className="font-serif text-xs font-bold uppercase tracking-[0.16em] text-teal">
              Company &amp; Portals
            </h2>
            <ul className="mt-4 grid grid-cols-2 gap-2 text-sm">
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
                <Link to="/emergency" className="text-white/75 transition hover:text-teal hover:underline">
                  24/7 Emergency
                </Link>
              </li>
              <li>
                <Link to="/service-areas" className="text-white/75 transition hover:text-teal hover:underline">
                  Service Areas
                </Link>
              </li>
              <li>
                <Link to="/reviews" className="text-white/75 transition hover:text-teal hover:underline">
                  Reviews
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
                <Link to="/pay" className="font-semibold text-teal transition hover:underline">
                  Pay Invoice
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom 2-Button Action Bar */}
        <div className="mt-12 flex flex-col items-start justify-between gap-4 rounded-2xl border border-teal/25 bg-white/[0.04] p-6 sm:flex-row sm:items-center">
          <div>
            <p className="font-serif text-lg font-bold text-white">
              Need Immediate Assistance or a Confidential Callback?
            </p>
            <p className="mt-1 text-sm text-white/75">
              Our line is answered 24/7/365 for restoration emergencies and brokerage inquiries.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href={`tel:${primary.e164}`}
              onClick={() => trackPhoneClick(primary.label, primary.display)}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-red-soft px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-red-soft-hover"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              <span>Call 24/7</span>
            </a>
            <Link
              to="/request-quote"
              className="group inline-flex min-h-[44px] items-center gap-2 rounded-full border border-white/25 bg-white/10 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-white hover:text-ink-navy"
            >
              <span>Request a Callback</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>

        {/* Legal Disclaimers (Section 13) */}
        <div className="mt-10 space-y-2 border-t border-teal/20 pt-8 text-xs leading-relaxed text-white/60">
          <p>
            <strong className="text-white/80">Brokerage &amp; Financing Notice:</strong> 360 Brokers
            LLC is a brokerage that connects clients with third-party lenders and deal partners and
            is not a direct lender unless explicitly stated. Financing is subject to lender
            approval, terms, and eligibility. Nothing on this website constitutes a commitment to
            lend or a guarantee of approval, funding, or contract award, nor legal, tax, or
            financial advice.
          </p>
          <p>
            <strong className="text-white/80">Restoration &amp; Credentials Notice:</strong> Response
            times vary by location and conditions. Insurance coverage varies by policy; 360 Brokers
            LLC is not an insurance adjuster. 360 Brokers LLC is IICRC-certified in good standing in
            the areas listed; listing does not imply endorsement by the IICRC.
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
