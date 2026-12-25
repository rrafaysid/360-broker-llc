import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, ChevronDown, CreditCard, Mail, Menu, Phone, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { ServiceIcon } from '@/components/ui/ServiceIcon';
import { getActivePhones, getActiveSocials, getPrimaryPhone, site } from '@/config/site';
import { getServicesByPillar, SERVICES } from '@/content/services';
import { trackPhoneClick } from '@/lib/analytics';

interface HeaderProps {
  onOpenPhoneSheet: () => void;
}

const NAV_LINKS_AFTER_SERVICES = [
  { to: '/payments', label: 'Payments' },
  { to: '/service-areas', label: 'Service Areas' },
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

  const financingServices = getServicesByPillar('Financing Solutions');
  const paymentsAndAuto = [
    ...getServicesByPillar('Payment Services'),
    ...getServicesByPillar('Auto Sales & Rentals'),
  ];
  const brokeringServices = getServicesByPillar('Corporate Deal Brokering');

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
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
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
            <span className="hidden text-[10px] font-semibold tracking-[0.14em] uppercase text-teal-deep sm:block">
              Corporate Finance · Brokerage · Payments
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav aria-label="Main navigation" className="hidden items-center gap-0.5 xl:flex">
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              `group relative px-2.5 py-2 text-sm font-semibold transition ${
                isActive ? 'text-teal-deep' : 'text-ink hover:text-teal-deep'
              }`
            }
          >
            {({ isActive }) => (
              <>
                <span>Home</span>
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-2.5 bottom-1 h-[2px] origin-center bg-teal transition-transform duration-300 ${
                    isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                  }`}
                />
              </>
            )}
          </NavLink>

          <NavLink
            to="/about"
            className={({ isActive }) =>
              `group relative px-2.5 py-2 text-sm font-semibold transition ${
                isActive ? 'text-teal-deep' : 'text-ink hover:text-teal-deep'
              }`
            }
          >
            {({ isActive }) => (
              <>
                <span>About</span>
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-2.5 bottom-1 h-[2px] origin-center bg-teal transition-transform duration-300 ${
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
              className="group relative inline-flex items-center gap-1 px-2.5 py-2 text-sm font-semibold text-ink transition hover:text-teal-deep"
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
                  className="absolute left-1/2 top-full z-40 w-[820px] -translate-x-1/2 pt-2.5"
                >
                  <div className="grid grid-cols-12 gap-5 rounded-2xl border border-charcoal/15 bg-white p-6 shadow-2xl">
                    {/* Col 1: Financing */}
                    <div className="col-span-4 border-r border-charcoal/10 pr-4">
                      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-teal-deep">
                        Financing Solutions
                      </p>
                      <ul className="mt-3 space-y-1">
                        {financingServices.map((svc) => (
                          <li key={svc.slug}>
                            <Link
                              to={`/services/${svc.slug}`}
                              onClick={() => setMegaOpen(false)}
                              className="group/item flex items-start gap-2.5 rounded-lg px-2 py-2 transition hover:bg-teal-50/70"
                            >
                              <ServiceIcon
                                slug={svc.slug}
                                className="mt-0.5 h-4 w-4 shrink-0 text-teal-deep"
                              />
                              <span className="text-sm font-semibold text-ink group-hover/item:text-teal-deep">
                                {svc.title}
                              </span>
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Col 2: Payments & Auto */}
                    <div className="col-span-4 border-r border-charcoal/10 pr-4">
                      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-blue-subtle">
                        Payments &amp; Auto
                      </p>
                      <ul className="mt-3 space-y-1">
                        {paymentsAndAuto.map((svc) => (
                          <li key={svc.slug}>
                            <Link
                              to={`/services/${svc.slug}`}
                              onClick={() => setMegaOpen(false)}
                              className="group/item flex items-start gap-2.5 rounded-lg px-2 py-2 transition hover:bg-blue-mist/50"
                            >
                              <ServiceIcon
                                slug={svc.slug}
                                className="mt-0.5 h-4 w-4 shrink-0 text-blue-subtle"
                              />
                              <div>
                                <span className="block text-sm font-semibold text-ink group-hover/item:text-blue-subtle">
                                  {svc.title}
                                </span>
                                <span className="block text-xs text-charcoal">
                                  {svc.slug === 'payment-services'
                                    ? 'Loans, autos & invoices'
                                    : 'Sales & rentals portal'}
                                </span>
                              </div>
                            </Link>
                          </li>
                        ))}
                      </ul>
                      <div className="mt-4 rounded-xl bg-teal-50/80 p-3">
                        <Link
                          to="/pay"
                          onClick={() => setMegaOpen(false)}
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-teal-deep hover:underline"
                        >
                          <CreditCard className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Open Payment Center</span>
                        </Link>
                      </div>
                    </div>

                    {/* Col 3: Deal Brokering */}
                    <div className="col-span-4 flex flex-col justify-between">
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-ink">
                          Deal Brokering
                        </p>
                        <ul className="mt-3 space-y-1">
                          {brokeringServices.map((svc) => (
                            <li key={svc.slug}>
                              <Link
                                to={`/services/${svc.slug}`}
                                onClick={() => setMegaOpen(false)}
                                className="group/item flex items-start gap-2.5 rounded-lg px-2 py-2 transition hover:bg-paper"
                              >
                                <ServiceIcon
                                  slug={svc.slug}
                                  className="mt-0.5 h-4 w-4 shrink-0 text-teal-deep"
                                />
                                <span className="text-sm font-semibold text-ink group-hover/item:text-teal-deep">
                                  {svc.shortTitle}
                                </span>
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                      <Link
                        to="/services"
                        onClick={() => setMegaOpen(false)}
                        className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-teal-deep hover:underline"
                      >
                        <span>View all 9 services</span>
                        <ArrowRight className="h-3 w-3" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {NAV_LINKS_AFTER_SERVICES.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `group relative px-2.5 py-2 text-sm font-semibold transition ${
                  isActive ? 'text-teal-deep' : 'text-ink hover:text-teal-deep'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <span>{item.label}</span>
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-2.5 bottom-1 h-[2px] origin-center bg-teal transition-transform duration-300 ${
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

          {phones.length > 1 ? (
            <button
              type="button"
              onClick={onOpenPhoneSheet}
              className="inline-flex items-center gap-1.5 px-2 py-2 text-sm font-semibold text-ink transition hover:text-teal-deep"
            >
              <Phone className="h-4 w-4 text-teal-deep" aria-hidden="true" />
              <span>{primaryPhone.display}</span>
            </button>
          ) : (
            <a
              href={`tel:${primaryPhone.e164}`}
              onClick={() => trackPhoneClick(primaryPhone.label, primaryPhone.display)}
              className="inline-flex items-center gap-1.5 px-2 py-2 text-sm font-semibold text-ink transition hover:text-teal-deep"
            >
              <Phone className="h-4 w-4 text-teal-deep" aria-hidden="true" />
              <span>{primaryPhone.display}</span>
            </a>
          )}

          <Link
            to="/pay"
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full bg-teal-deep px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-ink-navy"
          >
            <CreditCard className="h-4 w-4" aria-hidden="true" />
            <span>Make a Payment</span>
          </Link>

          <Link
            to="/request-quote"
            className="inline-flex min-h-[44px] items-center rounded-full border border-blue-subtle px-4 py-2 text-sm font-semibold text-blue-subtle transition hover:bg-blue-subtle hover:text-white"
          >
            Request a Consultation
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav-drawer"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-charcoal/20 text-ink transition hover:bg-paper xl:hidden"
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
            className="flex max-h-[calc(100vh-80px)] flex-col justify-between overflow-y-auto border-t border-charcoal/15 bg-white px-4 pb-8 pt-4 xl:hidden"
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
                  <div className="ml-4 mt-1 space-y-1 border-l-2 border-teal pl-4">
                    <Link
                      to="/services"
                      onClick={() => setMobileOpen(false)}
                      className="block py-2 text-sm font-semibold text-teal-deep"
                    >
                      All Services Overview
                    </Link>
                    {SERVICES.map((svc) => (
                      <Link
                        key={svc.slug}
                        to={`/services/${svc.slug}`}
                        onClick={() => setMobileOpen(false)}
                        className="block py-1.5 text-sm text-charcoal hover:text-ink"
                      >
                        {svc.title}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              {NAV_LINKS_AFTER_SERVICES.map((item) => (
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
                  to="/pay"
                  onClick={() => setMobileOpen(false)}
                  className="flex min-h-[48px] items-center justify-center rounded-full bg-teal-deep px-4 py-2.5 text-sm font-semibold text-white"
                >
                  Make a Payment
                </Link>
                <Link
                  to="/request-quote"
                  onClick={() => setMobileOpen(false)}
                  className="flex min-h-[48px] items-center justify-center rounded-full border border-blue-subtle px-4 py-2.5 text-sm font-semibold text-blue-subtle"
                >
                  Request a Consultation
                </Link>
              </div>
            </nav>

            {/* Pinned phone & email at bottom of mobile drawer */}
            <div className="mt-6 rounded-2xl bg-ink-navy p-4 text-white">
              <p className="text-xs font-semibold uppercase tracking-wider text-teal">
                Direct Advisory Line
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
