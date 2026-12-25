import { Globe, Landmark, Lock, ShieldCheck } from 'lucide-react';

const TRUST_ITEMS = [
  {
    icon: Globe,
    title: 'U.S. & International Reach',
    subtitle: 'Corporate finance & brokering across borders',
  },
  {
    icon: Lock,
    title: 'Secure Online Payments',
    subtitle: 'Encrypted Stripe checkout for loans, autos & invoices',
  },
  {
    icon: ShieldCheck,
    title: 'Confidential Consultations',
    subtitle: 'Private-bank discretion on every inquiry',
  },
  {
    icon: Landmark,
    title: 'Multiple Lending Partners',
    subtitle: 'Connections across banks and capital institutions',
  },
];

export function TrustStrip() {
  return (
    <section
      aria-label="Company commitments"
      className="border-y border-charcoal/10 bg-paper"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-2 divide-y divide-charcoal/10 px-4 sm:px-6 lg:grid-cols-4 lg:divide-y-0 lg:divide-x lg:px-8">
        {TRUST_ITEMS.map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.title}
              className="flex items-start gap-3.5 px-3 py-5 sm:px-5 lg:first:pl-0 lg:last:pr-0"
            >
              <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-teal-50 text-teal-deep ring-1 ring-teal/25">
                <Icon className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
              </div>
              <div>
                <p className="font-serif text-sm font-bold text-ink">{item.title}</p>
                <p className="mt-0.5 text-xs leading-snug text-charcoal">{item.subtitle}</p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
