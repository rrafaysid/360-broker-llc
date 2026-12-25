import { Calendar, Clock, CreditCard, FileText, Mail, MapPin, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { InquiryForm } from '@/components/forms/InquiryForm';
import { MapEmbed } from '@/components/ui/MapEmbed';
import { PageHero } from '@/components/ui/PageHero';
import { PartnerNote } from '@/components/ui/PartnerNote';
import { SEO } from '@/components/ui/SEO';
import { SiteImage } from '@/components/ui/SiteImage';
import { getActivePhones, getActiveSocials, site } from '@/config/site';
import { trackPhoneClick } from '@/lib/analytics';
import { buildBreadcrumbJsonLd, buildOrganizationJsonLd } from '@/lib/seo';

export function ContactPage() {
  const phones = getActivePhones();
  const socials = getActiveSocials();
  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <>
      <SEO
        title="Contact 360 Brokers LLC | Advisory & Client Support"
        description="Contact 360 Brokers LLC by phone at (888) 304-8808 or email at 360brokerllc@gmail.com for financing, corporate deal brokering, auto sales/rentals, and payment support."
        path="/contact"
        jsonLd={[buildOrganizationJsonLd(), buildBreadcrumbJsonLd(breadcrumbs)]}
      />

      <PageHero
        breadcrumbs={breadcrumbs}
        eyebrow="Get in Touch"
        title="Contact"
        italicAccent="360 Brokers LLC"
        description="Connect with our team regarding financing solutions, vehicle sales or rentals, corporate deal brokering, or online payment assistance."
        backgroundImage="/images/business-acquisitions.jpg"
      />

      <section className="section-pad bg-paper">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          {/* Contact Details */}
          <div className="space-y-6 lg:col-span-5">
            <SiteImage
              slot="contact-office"
              src="/images/business-acquisitions.jpg"
              alt="Modern corporate reception and client advisory office"
              aspectClass="aspect-[16/10]"
            />

            <div className="rounded-2xl border border-charcoal/15 bg-white p-6 shadow-[var(--shadow-card)] sm:p-8">
              <h2 className="font-serif text-xl font-bold text-ink">Direct Contact</h2>

              <div className="mt-5 space-y-4 text-sm">
                {phones.map((p) => (
                  <div key={p.e164} className="flex items-start gap-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-teal-50 text-teal-deep">
                      <Phone className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-charcoal">
                        {p.label}
                      </p>
                      <a
                        href={`tel:${p.e164}`}
                        onClick={() => trackPhoneClick(p.label, p.display)}
                        className="font-serif text-lg font-bold text-ink hover:text-teal-deep"
                      >
                        {p.display}
                      </a>
                    </div>
                  </div>
                ))}

                <div className="flex items-start gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-teal-50 text-teal-deep">
                    <Mail className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-charcoal">
                      Email
                    </p>
                    <a
                      href={`mailto:${site.email}`}
                      className="font-semibold text-teal-deep hover:underline"
                    >
                      {site.email}
                    </a>
                  </div>
                </div>

                {site.hours !== 'TBD_HOURS' && (
                  <div className="flex items-start gap-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-teal-50 text-teal-deep">
                      <Clock className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-charcoal">
                        Hours
                      </p>
                      <p className="font-semibold text-ink">{site.hours}</p>
                    </div>
                  </div>
                )}

                {site.address && (
                  <div className="flex items-start gap-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-teal-50 text-teal-deep">
                      <MapPin className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-charcoal">
                        Office Address
                      </p>
                      <p className="text-ink">
                        {site.address.street}, {site.address.city}, {site.address.state}{' '}
                        {site.address.zip}
                      </p>
                    </div>
                  </div>
                )}
              </div>

              {socials.length > 0 && (
                <div className="mt-6 border-t border-charcoal/10 pt-4">
                  <p className="text-xs font-semibold uppercase tracking-wider text-charcoal">
                    Social Channels
                  </p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {socials.map((s) => (
                      <a
                        key={s.platform}
                        href={s.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="rounded-full border border-charcoal/20 px-3 py-1 text-xs font-semibold capitalize text-ink hover:border-teal-deep hover:text-teal-deep"
                      >
                        {s.platform}
                      </a>
                    ))}
                  </div>
                </div>
              )}

              <PartnerNote variant="inline" className="mt-5 border-t border-charcoal/10 pt-4 text-xs" />
            </div>

            {/* Quick Action Links */}
            <div className="rounded-2xl border border-charcoal/15 bg-white p-6 shadow-[var(--shadow-card)] sm:p-8">
              <h2 className="font-serif text-lg font-bold text-ink">Dedicated Portals</h2>
              <div className="mt-4 space-y-2.5">
                <Link
                  to="/request-quote"
                  className="flex min-h-[48px] items-center gap-3 rounded-xl border border-charcoal/15 bg-paper px-4 py-2.5 text-sm font-semibold text-ink transition hover:border-teal hover:bg-teal-50/40"
                >
                  <FileText className="h-4 w-4 text-teal-deep" aria-hidden="true" />
                  <span>Request Financing / Consultation</span>
                </Link>
                <Link
                  to="/book-consultation"
                  className="flex min-h-[48px] items-center gap-3 rounded-xl border border-charcoal/15 bg-paper px-4 py-2.5 text-sm font-semibold text-ink transition hover:border-blue-subtle hover:bg-blue-mist/40"
                >
                  <Calendar className="h-4 w-4 text-blue-subtle" aria-hidden="true" />
                  <span>Book a Consultation</span>
                </Link>
                <Link
                  to="/pay"
                  className="flex min-h-[48px] items-center gap-3 rounded-xl border border-charcoal/15 bg-paper px-4 py-2.5 text-sm font-semibold text-ink transition hover:border-teal hover:bg-teal-50/40"
                >
                  <CreditCard className="h-4 w-4 text-teal-deep" aria-hidden="true" />
                  <span>Open Payment Center</span>
                </Link>
              </div>
            </div>
          </div>

          {/* General Inquiry Form */}
          <div className="rounded-2xl border border-charcoal/15 bg-white p-6 shadow-[var(--shadow-glass)] sm:p-10 lg:col-span-7">
            <h2 className="font-serif text-2xl font-bold text-ink">Send a General Inquiry</h2>
            <p className="mt-2 text-sm text-charcoal">
              Have a question about financing, vehicle sales or rentals, deal brokering, or billing?
              Send us a message below.
            </p>
            <div className="mt-6">
              <InquiryForm />
            </div>
          </div>
        </div>

        <div className="mx-auto mt-12 max-w-7xl overflow-hidden rounded-2xl px-4 shadow-[var(--shadow-card)] sm:px-6 lg:px-8">
          <MapEmbed />
        </div>
      </section>
    </>
  );
}
