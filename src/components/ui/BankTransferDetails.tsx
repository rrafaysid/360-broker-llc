import { Check, Copy, Eye, EyeOff, Landmark, ShieldCheck } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { getPrimaryPhone, site } from '@/config/site';
import { PhoneLink } from './PhoneLink';

interface BankTransferDetailsProps {
  id?: string;
  compact?: boolean;
  defaultExpanded?: boolean;
}

export function BankTransferDetails({
  id = 'bank-transfer',
  compact = false,
}: BankTransferDetailsProps) {
  const { pathname } = useLocation();
  const [revealed, setRevealed] = useState(false);
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const [announcement, setAnnouncement] = useState('');
  const primaryPhone = getPrimaryPhone();

  // Reset revealed state on route change so sensitive numbers are never persisted across views
  useEffect(() => {
    setRevealed(false);
    setCopiedField(null);
    setAnnouncement('');
  }, [pathname]);

  async function handleCopy(label: string, value: string) {
    try {
      if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
        await navigator.clipboard.writeText(value);
      } else {
        const textarea = document.createElement('textarea');
        textarea.value = value;
        textarea.setAttribute('readonly', '');
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
      }
      setCopiedField(label);
      setAnnouncement(`${label} copied to clipboard`);
      window.setTimeout(() => {
        setCopiedField((prev) => (prev === label ? null : prev));
      }, 2200);
    } catch {
      setAnnouncement(`Unable to copy ${label}. Please copy it manually.`);
    }
  }

  const rows = [
    { key: 'Bank', value: site.bank.name, sensitive: false },
    { key: 'Account name', value: site.bank.accountName, sensitive: false },
    { key: 'ABA routing number', value: site.bank.routing, sensitive: true },
    { key: 'Account number', value: site.bank.accountNumber, sensitive: true },
  ];

  return (
    <div
      id={id}
      className="scroll-mt-28 rounded-2xl border border-charcoal/15 bg-white p-6 shadow-[var(--shadow-glass)] sm:p-8 print:shadow-none"
    >
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="flex items-start gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-teal-deep ring-1 ring-teal/25">
            <Landmark className="h-5 w-5" aria-hidden="true" />
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-teal-deep">
              {site.bank.method} Credit
            </p>
            <h2 className="mt-0.5 font-serif text-xl font-bold text-ink sm:text-2xl">
              Pay by Bank Transfer (ACH)
            </h2>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setRevealed((prev) => !prev)}
          aria-expanded={revealed}
          className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-teal-deep/40 bg-teal-50/70 px-4 py-2 text-xs font-semibold text-teal-deep transition hover:bg-teal-deep hover:text-white print:hidden"
        >
          {revealed ? (
            <>
              <EyeOff className="h-4 w-4" aria-hidden="true" />
              <span>Hide bank details</span>
            </>
          ) : (
            <>
              <Eye className="h-4 w-4" aria-hidden="true" />
              <span>Show bank details</span>
            </>
          )}
        </button>
      </div>

      {/* Screen-reader live region for copy confirmations */}
      <div className="sr-only" aria-live="polite" aria-atomic="true">
        {announcement}
      </div>

      {/* Bank detail rows (routing & account numbers rendered only after user click) */}
      <dl className="mt-6 divide-y divide-charcoal/10 rounded-xl border border-charcoal/15 bg-paper">
        {rows.map((row) => {
          const isHidden = row.sensitive && !revealed;
          const isCopied = copiedField === row.key;

          return (
            <div
              key={row.key}
              className="flex flex-wrap items-center justify-between gap-3 px-4 py-3.5"
            >
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wider text-charcoal">
                  {row.key}
                </dt>
                <dd className="mt-0.5 font-mono text-sm font-bold text-ink sm:text-base">
                  {isHidden ? '•••••••••' : row.value}
                </dd>
              </div>

              {!isHidden ? (
                <button
                  type="button"
                  onClick={() => handleCopy(row.key, row.value)}
                  aria-label={`Copy ${row.key}`}
                  className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-charcoal/20 bg-white px-3 py-1.5 text-xs font-semibold text-ink transition hover:border-teal-deep hover:text-teal-deep print:hidden"
                >
                  {isCopied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-teal-deep" aria-hidden="true" />
                      <span className="text-teal-deep">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              ) : (
                <span className="text-xs font-medium text-charcoal/70 print:hidden">
                  Click &ldquo;Show bank details&rdquo;
                </span>
              )}
            </div>
          );
        })}
      </dl>

      {/* Instructions */}
      {!compact && (
        <div className="mt-6">
          <h3 className="font-serif text-base font-bold text-ink">How to Send an ACH Transfer</h3>
          <ol className="mt-3 space-y-2.5 text-sm leading-relaxed text-charcoal">
            <li className="flex items-start gap-2.5">
              <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-teal-50 text-xs font-bold text-teal-deep">
                1
              </span>
              <span>
                Log in to your bank and add <strong>{site.bank.accountName}</strong> as a payee
                using ACH / bank transfer.
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-teal-50 text-xs font-bold text-teal-deep">
                2
              </span>
              <span>Use the routing and account numbers shown above.</span>
            </li>
            <li className="flex items-start gap-2.5">
              <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-teal-50 text-xs font-bold text-teal-deep">
                3
              </span>
              <span>
                Put your agreement, invoice, or reference number in the memo / description field.
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-teal-50 text-xs font-bold text-teal-deep">
                4
              </span>
              <span>
                After sending, use the{' '}
                <Link
                  to="/contact?subject=payment-sent"
                  className="font-semibold text-teal-deep underline underline-offset-2 hover:text-ink-navy"
                >
                  I’ve sent my payment
                </Link>{' '}
                link or call{' '}
                <PhoneLink
                  showIcon={false}
                  className="font-semibold text-teal-deep underline underline-offset-2"
                />{' '}
                so we can match it.
              </span>
            </li>
          </ol>
          <p className="mt-3 text-xs text-charcoal">
            ACH transfers typically take 1–3 business days, depending on your bank.
          </p>
        </div>
      )}

      {compact && (
        <p className="mt-4 text-xs leading-relaxed text-charcoal">
          Include your agreement or invoice reference in the memo, then{' '}
          <Link
            to="/contact?subject=payment-sent"
            className="font-semibold text-teal-deep underline underline-offset-2"
          >
            let us know you’ve sent your payment
          </Link>{' '}
          or call{' '}
          <PhoneLink showIcon={false} className="font-semibold text-teal-deep underline" />. ACH
          transfers typically take 1–3 business days, depending on your bank.
        </p>
      )}

      {/* Fraud-safety notice */}
      <div className="mt-5 flex items-start gap-3 rounded-xl border border-blue-subtle/20 bg-blue-mist/60 p-4 text-xs leading-relaxed text-ink">
        <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-blue-subtle" aria-hidden="true" />
        <p>
          <strong>Fraud Protection:</strong> To protect you from fraud, confirm these details by
          phone before your first payment:{' '}
          <PhoneLink showIcon={false} className="font-semibold text-blue-subtle underline">
            {primaryPhone.display}
          </PhoneLink>
          . We will never change our bank details by email or text.
        </p>
      </div>

      {/* Scope note */}
      <p className="mt-3 text-xs text-charcoal">
        These details are for ACH bank transfers. For wire transfers, please call{' '}
        <PhoneLink showIcon={false} className="font-semibold text-teal-deep underline">
          {primaryPhone.display}
        </PhoneLink>
        .
      </p>
    </div>
  );
}
