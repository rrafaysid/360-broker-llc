import { Phone, X } from 'lucide-react';
import { getActivePhones } from '@/config/site';
import { trackPhoneClick } from '@/lib/analytics';

interface PhoneLineSheetProps {
  open: boolean;
  onClose: () => void;
}

export function PhoneLineSheet({ open, onClose }: PhoneLineSheetProps) {
  const phones = getActivePhones();
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-ink/50 p-4 sm:items-center"
      role="dialog"
      aria-modal="true"
      aria-labelledby="phone-sheet-title"
    >
      <div className="w-full max-w-md rounded-lg border border-charcoal/20 bg-white p-6 shadow-xl">
        <div className="flex items-center justify-between">
          <h2 id="phone-sheet-title" className="font-serif text-xl font-bold text-ink">
            Select a Phone Line
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close phone line selector"
            className="flex h-10 w-10 items-center justify-center rounded-md text-charcoal hover:bg-paper hover:text-ink"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
        <p className="mt-2 text-sm text-charcoal">
          Tap a line below to call our team directly.
        </p>
        <div className="mt-4 space-y-3">
          {phones.map((line) => (
            <a
              key={line.e164}
              href={`tel:${line.e164}`}
              onClick={() => {
                trackPhoneClick(line.label, line.display);
                onClose();
              }}
              className="flex min-h-[52px] items-center justify-between rounded-md border border-charcoal/15 bg-paper px-4 py-3 transition hover:border-red-soft hover:bg-white"
            >
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-charcoal">
                  {line.label}
                </p>
                <p className="font-serif text-lg font-bold text-ink">{line.display}</p>
              </div>
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-red-soft text-white">
                <Phone className="h-4 w-4" aria-hidden="true" />
              </span>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
