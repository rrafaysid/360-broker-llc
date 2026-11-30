import { AlertTriangle, PhoneCall } from 'lucide-react';
import { EmergencyForm } from '@/components/forms/EmergencyForm';
import { PageHero } from '@/components/ui/PageHero';
import { PhoneLink } from '@/components/ui/PhoneLink';
import { ProcessSteps } from '@/components/ui/ProcessSteps';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { SEO } from '@/components/ui/SEO';
import { getPrimaryPhone } from '@/config/site';
import { buildBreadcrumbJsonLd } from '@/lib/seo';

const IMMEDIATE_STEPS = [
  'Stay out of the affected area to avoid exposure to bloodborne pathogens or airborne hazards.',
  'Do not touch, wipe, or attempt to clean the scene with household products.',
  'Ventilate the area only if it is safe to do so without entering the contaminated zone.',
  'Keep all family members, children, employees, and pets away from the room.',
  'Call our 24/7 emergency line for immediate guidance and dispatch.',
  'If safe from outside the zone, take brief photos for insurance records—never put yourself at risk.',
];

const CALL_SEQUENCE = [
  {
    title: 'Dispatch',
    description: 'Immediate live intake 24/7 with an honest arrival window.',
  },
  {
    title: 'Arrival',
    description: 'Discreet on-site arrival in protective equipment.',
  },
  {
    title: 'Containment',
    description: 'Isolation of the affected area to protect the rest of the property.',
  },
  {
    title: 'Remediation',
    description: 'IICRC-compliant removal, disinfection, and odor neutralization.',
  },
  {
    title: 'Documentation',
    description: 'Organized post-remediation summary for your records or insurer.',
  },
];

export function EmergencyPage() {
  const primary = getPrimaryPhone();
  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: '24/7 Emergency', path: '/emergency' },
  ];

  return (
    <>
      <SEO
        title="24/7 Emergency Biohazard Dispatch | Call 754-224-0742 | 360 Brokers LLC"
        description="Immediate 24/7 emergency biohazard cleanup dispatch. Call 754-224-0742 or send an urgent callback request."
        path="/emergency"
        jsonLd={buildBreadcrumbJsonLd(breadcrumbs)}
      />

      <PageHero
        breadcrumbs={breadcrumbs}
        eyebrow="Dispatch Open · 24/7/365"
        title="Immediate Biohazard &"
        italicAccent="Restoration Dispatch"
        description="When an unexpected emergency happens, you need calm, immediate help. Our line is answered 24 hours a day, 7 days a week—including nights, weekends, and holidays."
        tone="urgent"
        showEmergencyCta={false}
      />

      <section className="section-pad bg-paper">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex items-start gap-3 rounded-2xl border border-red-soft/35 bg-white p-5 text-sm text-ink shadow-xs">
            <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-red-soft" aria-hidden="true" />
            <p>
              <strong>Life-Safety Notice:</strong> If anyone is in immediate danger or requires
              medical or law enforcement assistance, <strong>call 911 first</strong>.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
            <div className="space-y-8 lg:col-span-7">
              {/* Oversized Call Box */}
              <div className="rounded-2xl border border-red-soft/25 bg-ink-navy p-6 text-white shadow-[var(--shadow-glass)] sm:p-8">
                <div className="inline-flex items-center gap-2">
                  <span className="relative flex h-2.5 w-2.5" aria-hidden="true">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-teal opacity-75" />
                    <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-teal" />
                  </span>
                  <span className="text-xs font-semibold uppercase tracking-[0.16em] text-teal">
                    Live 24/7 Emergency Intake
                  </span>
                </div>
                <h2 className="mt-3 font-serif text-2xl font-bold text-white">
                  Speak With Our Dispatch Team Now
                </h2>
                <div className="mt-5">
                  <PhoneLink className="inline-flex min-h-[58px] w-full items-center justify-center gap-3 rounded-full bg-red-soft px-8 py-4 font-serif text-xl font-bold text-white shadow-lg transition hover:bg-red-soft-hover sm:w-auto">
                    <PhoneCall className="h-6 w-6 shrink-0" aria-hidden="true" />
                    <span>Call Now: {primary.display}</span>
                  </PhoneLink>
                </div>
              </div>

              {/* First 5 Minutes Checklist as Numbered Cards */}
              <div>
                <SectionHeader
                  eyebrow="First 5 Minutes"
                  heading="Immediate Steps While You Wait"
                />
                <ol className="mt-6 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                  {IMMEDIATE_STEPS.map((step, i) => (
                    <li
                      key={step}
                      className="flex items-start gap-3.5 rounded-2xl border border-charcoal/15 bg-white p-5 shadow-[var(--shadow-card)]"
                    >
                      <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-teal-50 font-serif text-sm font-bold text-teal-deep">
                        {i + 1}
                      </span>
                      <span className="text-sm leading-relaxed text-charcoal">{step}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>

            {/* Urgent Mini-Form */}
            <div className="rounded-2xl border border-red-soft/25 bg-white p-6 shadow-[var(--shadow-glass)] sm:p-8 lg:col-span-5 lg:sticky lg:top-24">
              <p className="text-xs font-semibold tracking-[0.16em] uppercase text-red-soft">
                Urgent Callback
              </p>
              <h2 className="mt-1 font-serif text-2xl font-bold text-ink">
                Request Urgent Dispatch
              </h2>
              <p className="mt-2 text-sm text-charcoal">
                Prefer a rapid callback or cannot speak aloud right now? Send this brief alert.
              </p>
              <div className="mt-5">
                <EmergencyForm />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* What Happens When You Call */}
      <section className="section-pad bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader eyebrow="Clear Expectations" heading="What Happens When You Call" />
          <div className="mt-10">
            <ProcessSteps steps={CALL_SEQUENCE} columns={5} />
          </div>
        </div>
      </section>
    </>
  );
}
