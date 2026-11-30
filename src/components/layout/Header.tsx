import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, ChevronDown, Mail, Menu, Phone, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { ServiceIcon } from '@/components/ui/ServiceIcon';
import { getActivePhones, getActiveSocials, getPrimaryPhone, site } from '@/config/site';
import { BIOHAZARD_SERVICES } from '@/content/services';
import { trackPhoneClick } from '@/lib/analytics';

interface HeaderProps {
  onOpenPhoneSheet: () => void;
}

const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/emergency', label: 'Emergency' },
  { to: '/service-areas', label: 'Service Areas' },
  { to: '/reviews', label: 'Reviews' },
  { to: '/faq', label: 'FAQ' },
  { to: '/contact', label: 'Contact' },
];

export function Header({ onOpenPhoneSheet }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [logoSrc, setLogoSrc] = useState('/brand/logo-360.jpg');
  const prefersReducedMotion = useReducedMotion();

  const phones = getActivePhones();
  const primaryPhone = getPrimaryPhone();
  const socials = getActiveSocials();

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 18);
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-30 border-b transition-all duration-300 ${
        scrolled
          ? 'border-charcoal/15 bg-white/90 py-2 shadow-sm backdrop-blur-md'
          : 'border-charcoal/10 bg-white/95 py-3 backdrop-blur-xs'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Brand Logo & Wordmark */}
        <Link to="/" className="flex shrink-0 items-center gap-3 focus:outline-none">
          <img
            src={logoSrc}
            alt="360 Brokers LLC circular logo"
            width={52}
            height={52}
            onError={() => setLogoSrc('/brand/favicon.svg')}
            className={`object-contain transition-all duration-300 ${
              scrolled ? 'h-10 w-10 sm:h-11 sm:w-11' : 'h-12 w-12 sm:h-[52px] sm:w-[52px]'
            }`}
          />
          <div className="leading-tight">
            <span className="block font-serif text-base font-bold tracking-wider text-ink sm:text-lg">
              360 BROKERS LLC
            </span>
            <span className="hidden text-[11px] font-semibold tracking-[0.14em] uppercase text-teal-deep sm:block">
              Restoration · Brokerage · Financing
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav aria-label="Main navigation" className="hidden items-center gap-1 lg:flex">
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              `group relative px-3 py-2 text-sm font-semibold transition ${
                isActive ? 'text-teal-deep' : 'text-ink hover:text-teal-deep'
              }`
            }
          >
            {({ isActive }) => (
              <>
                <span>Home</span>
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-3 bottom-1 h-[2px] origin-center bg-teal transition-transform duration-300 ${
                    isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                  }`}
                />
              </>
            )}
          </NavLink>

          <NavLink
            to="/about"
            className={({ isActive }) =>
              `group relative px-3 py-2 text-sm font-semibold transition ${
                isActive ? 'text-teal-deep' : 'text-ink hover:text-teal-deep'
              }`
            }
          >
            {({ isActive }) => (
              <>
                <span>About</span>
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-3 bottom-1 h-[2px] origin-center bg-teal transition-transform duration-300 ${
                    isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                  }`}
                />
              </>
            )}
          </NavLink>

          {/* Services Mega-Menu */}
          <div
            className="relative"
            onMouseEnter={() => setMegaOpen(true)}
            onMouseLeave={() => setMegaOpen(false)}
          >
            <button
              type="button"
              aria-expanded={megaOpen}
              aria-haspopup="true"
              onClick={() => setMegaOpen((prev) => !prev)}
              className="group relative inline-flex items-center gap-1 px-3 py-2 text-sm font-semibold text-ink transition hover:text-teal-deep"
            >
              <span>Services</span>
              <ChevronDown
                className={`h-4 w-4 transition-transform ${megaOpen ? 'rotate-180 text-teal-deep' : ''}`}
                aria-hidden="true"
              />
            </button>

            <AnimatePresence>
              {megaOpen && (
                <motion.div
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReducedMotion ? undefined : { opacity: 0, y: 6 }}
                  transition={{ duration: 0.18 }}
                  className="absolute left-1/2 top-full z-40 w-[720px] -translate-x-1/2 pt-2.5"
                >
                  <div className="grid grid-cols-12 gap-6 rounded-2xl border border-charcoal/15 bg-white p-6 shadow-2xl">
                    <div className="col-span-7 border-r border-charcoal/10 pr-5">
                      <div className="flex items-center justify-between">
                        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-teal-deep">
                          Biohazard &amp; Restoration
                        </p>
                        <Link
                          to="/services"
                          onClick={() => setMegaOpen(false)}
                          className="inline-flex items-center gap-1 text-xs font-semibold text-blue-subtle hover:underline"
                        >
                          <span>View All</span>
                          <ArrowRight className="h-3 w-3" aria-hidden="true" />
                        </Link>
                      </div>
                      <ul className="mt-3 grid grid-cols-1 gap-1">
                        {BIOHAZARD_SERVICES.map((svc) => (
                          <li key={svc.slug}>
                            <Link
                              to={`/services/${svc.slug}`}
                              onClick={() => setMegaOpen(false)}
                              className="group/item flex items-start gap-2.5 rounded-lg px-2.5 py-2 transition hover:bg-teal-50/70"
                            >
                              <ServiceIcon
                                slug={svc.slug}
                                className="mt-0.5 h-4 w-4 shrink-0 text-teal-deep"
                              />
                              <div>
                                <span className="block text-sm font-semibold text-ink group-hover/item:text-teal-deep">
                                  {svc.title}
                                </span>
                                <span className="block line-clamp-1 text-xs text-charcoal">
                                  {svc.tagline}
                                </span>
                              </div>
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="col-span-5 flex flex-col justify-between">
                      <div className="rounded-xl border border-teal/25 bg-teal-50/60 p-4">
                        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-teal-900">
                          Brokerage &amp; Financing
                        </p>
                        <p className="mt-2 text-xs leading-relaxed text-charcoal">
                          National &amp; international deal brokering plus lending partner
                          connections for individuals and businesses.
                        </p>
                        <ul className="mt-3 space-y-1.5 text-sm">
                          <li>
                            <Link
                              to="/brokerage-financing"
                              onClick={() => setMegaOpen(false)}
                              className="block rounded-md px-2.5 py-1.5 font-semibold text-ink transition hover:bg-white hover:text-blue-subtle"
                            >
                              Deal Brokering &amp; Financing
                            </Link>
                          </li>
                          <li>
                            <Link
                              to="/book-consultation"
                              onClick={() => setMegaOpen(false)}
                              className="block rounded-md px-2.5 py-1.5 font-medium text-charcoal transition hover:bg-white hover:text-blue-subtle"
                            >
                              Book a Consultation
                            </Link>
                          </li>
                          <li>
                            <Link
                              to="/pay"
                              onClick={() => setMegaOpen(false)}
                              className="block rounded-md px-2.5 py-1.5 font-medium text-charcoal transition hover:bg-white hover:text-teal-deep"
                            >
                              Pay Invoice Online
                            </Link>
                          </li>
                        </ul>
                      </div>

                      <div className="mt-4 rounded-xl bg-ink-navy p-4 text-white">
                        <p className="text-xs font-semibold uppercase tracking-wider text-teal">
                          24/7 Emergency Dispatch
                        </p>
                        <p className="mt-1 text-xs text-white/80">{site.hours}</p>
                        <p className="mt-2 font-serif text-base font-bold text-white">
                          {primaryPhone.display}
                        </p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {NAV_LINKS.slice(2).map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `group relative px-3 py-2 text-sm font-semibold transition ${
                  isActive ? 'text-teal-deep' : 'text-ink hover:text-teal-deep'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <span>{item.label}</span>
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-3 bottom-1 h-[2px] origin-center bg-teal transition-transform duration-300 ${
                      isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                    }`}
                  />
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden items-center gap-2.5 lg:flex">
          {socials.length > 0 && (
            <div className="mr-1 flex items-center gap-2">
              {socials.map((s) => (
                <a
                  key={s.platform}
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.platform}
                  className="text-xs font-semibold uppercase text-charcoal transition hover:-translate-y-0.5 hover:text-teal-deep"
                >
                  {s.platform.slice(0, 2)}
                </a>
              ))}
            </div>
          )}

          <div className="relative">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 rounded-full bg-red-soft animate-pulse-ring"
            />
            {phones.length > 1 ? (
              <button
                type="button"
                onClick={onOpenPhoneSheet}
                className="relative inline-flex min-h-[44px] items-center gap-2 rounded-full bg-red-soft px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-red-soft-hover"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                <span>Call 24/7</span>
              </button>
            ) : (
              <a
                href={`tel:${primaryPhone.e164}`}
                onClick={() => trackPhoneClick(primaryPhone.label, primaryPhone.display)}
                className="relative inline-flex min-h-[44px] items-center gap-2 rounded-full bg-red-soft px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-red-soft-hover"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                <span>Call 24/7</span>
              </a>
            )}
          </div>

          <Link
            to="/request-quote"
            className="inline-flex min-h-[44px] items-center rounded-full border border-blue-subtle px-4 py-2 text-sm font-semibold text-blue-subtle transition hover:bg-blue-subtle hover:text-white"
          >
            Request a Quote
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav-drawer"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-charcoal/20 text-ink transition hover:bg-paper lg:hidden"
        >
          {mobileOpen ? (
            <X className="h-6 w-6" aria-hidden="true" />
          ) : (
            <Menu className="h-6 w-6" aria-hidden="true" />
          )}
        </button>
      </div>

      {/* Full-Height Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-nav-drawer"
            initial={prefersReducedMotion ? false : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="flex max-h-[calc(100vh-80px)] flex-col justify-between overflow-y-auto border-t border-charcoal/15 bg-white px-4 pb-8 pt-4 lg:hidden"
          >
            <nav aria-label="Mobile navigation" className="space-y-1">
              <Link
                to="/"
                onClick={() => setMobileOpen(false)}
                className="block rounded-xl px-4 py-3 text-base font-semibold text-ink hover:bg-paper"
              >
                Home
              </Link>
              <Link
                to="/about"
                onClick={() => setMobileOpen(false)}
                className="block rounded-xl px-4 py-3 text-base font-semibold text-ink hover:bg-paper"
              >
                About
              </Link>

              <div>
                <button
                  type="button"
                  aria-expanded={mobileServicesOpen}
                  onClick={() => setMobileServicesOpen((prev) => !prev)}
                  className="flex w-full items-center justify-between rounded-xl px-4 py-3 text-base font-semibold text-ink hover:bg-paper"
                >
                  <span>Services</span>
                  <ChevronDown
                    className={`h-5 w-5 transition-transform ${
                      mobileServicesOpen ? 'rotate-180 text-teal-deep' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
                {mobileServicesOpen && (
                  <div className="mt-1 space-y-1 border-l-2 border-teal pl-4 ml-4">
                    <Link
                      to="/services"
                      onClick={() => setMobileOpen(false)}
                      className="block py-2 text-sm font-semibold text-teal-deep"
                    >
                      All Restoration Services
                    </Link>
                    {BIOHAZARD_SERVICES.map((svc) => (
                      <Link
                        key={svc.slug}
                        to={`/services/${svc.slug}`}
                        onClick={() => setMobileOpen(false)}
                        className="block py-1.5 text-sm text-charcoal hover:text-ink"
                      >
                        {svc.title}
                      </Link>
                    ))}
                    <Link
                      to="/brokerage-financing"
                      onClick={() => setMobileOpen(false)}
                      className="block py-2 text-sm font-semibold text-blue-subtle"
                    >
                      Brokerage &amp; Financing
                    </Link>
                  </div>
                )}
              </div>

              {NAV_LINKS.slice(2).map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={() => setMobileOpen(false)}
                  className="block rounded-xl px-4 py-3 text-base font-semibold text-ink hover:bg-paper"
                >
                  {item.label}
                </Link>
              ))}

              <div className="mt-4 grid grid-cols-1 gap-2.5 border-t border-charcoal/10 pt-4">
                <Link
                  to="/book-consultation"
                  onClick={() => setMobileOpen(false)}
                  className="flex min-h-[48px] items-center justify-center rounded-full border border-blue-subtle px-4 py-2.5 text-sm font-semibold text-blue-subtle"
                >
                  Book a Consultation
                </Link>
                <Link
                  to="/pay"
                  onClick={() => setMobileOpen(false)}
                  className="flex min-h-[48px] items-center justify-center rounded-full border border-teal-deep/40 px-4 py-2.5 text-sm font-semibold text-teal-deep"
                >
                  Pay Invoice Online
                </Link>
              </div>
            </nav>

            {/* Pinned phone & email at bottom of mobile drawer */}
            <div className="mt-6 rounded-2xl bg-ink-navy p-4 text-white">
              <p className="text-xs font-semibold uppercase tracking-wider text-teal">
                24/7 Direct Line
              </p>
              <a
                href={`tel:${primaryPhone.e164}`}
                onClick={() => trackPhoneClick(primaryPhone.label, primaryPhone.display)}
                className="mt-1 block font-serif text-lg font-bold text-white"
              >
                {primaryPhone.display}
              </a>
              <a
                href={`mailto:${site.email}`}
                className="mt-1 inline-flex items-center gap-1.5 text-xs text-white/80"
              >
                <Mail className="h-3.5 w-3.5 text-teal" aria-hidden="true" />
                <span>{site.email}</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
