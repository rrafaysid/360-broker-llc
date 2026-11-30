import { FileText, Phone } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { getActivePhones, getPrimaryPhone } from '@/config/site';
import { trackPhoneClick } from '@/lib/analytics';

interface MobileCallBarProps {
  onOpenPhoneSheet: () => void;
}

const FORM_ROUTES = new Set(['/request-quote', '/book-consultation', '/contact', '/pay']);

export function MobileCallBar({ onOpenPhoneSheet }: MobileCallBarProps) {
  const phones = getActivePhones();
  const primary = getPrimaryPhone();
  const { pathname } = useLocation();
  const [hiddenOnFormScroll, setHiddenOnFormScroll] = useState(false);

  useEffect(() => {
    if (!FORM_ROUTES.has(pathname)) {
      setHiddenOnFormScroll(false);
      return;
    }

    let lastY = window.scrollY;
    function onScroll() {
      const currentY = window.scrollY;
      if (currentY > lastY + 12 && currentY > 180) {
        setHiddenOnFormScroll(true);
      } else if (currentY < lastY - 8) {
        setHiddenOnFormScroll(false);
      }
      lastY = currentY;
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [pathname]);

  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-40 border-t border-white/20 bg-white/90 px-3 py-2.5 shadow-[0_-8px_30px_rgba(14,26,36,0.12)] backdrop-blur-md transition-transform duration-300 md:hidden ${
        hiddenOnFormScroll ? 'translate-y-full' : 'translate-y-0'
      }`}
      style={{ paddingBottom: 'max(0.625rem, env(safe-area-inset-bottom))' }}
    >
      <div className="mx-auto grid max-w-md grid-cols-2 gap-2.5">
        {phones.length > 1 ? (
          <button
            type="button"
            onClick={onOpenPhoneSheet}
            className="flex min-h-[46px] items-center justify-center gap-2 rounded-full bg-red-soft px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-red-soft-hover"
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
            <span>Call Now</span>
          </button>
        ) : (
          <a
            href={`tel:${primary.e164}`}
            onClick={() => trackPhoneClick(primary.label, primary.display)}
            className="flex min-h-[46px] items-center justify-center gap-2 rounded-full bg-red-soft px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-red-soft-hover"
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
            <span>Call Now</span>
          </a>
        )}
        <Link
          to="/request-quote"
          className="flex min-h-[46px] items-center justify-center gap-2 rounded-full bg-blue-subtle px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-subtle-hover"
        >
          <FileText className="h-4 w-4" aria-hidden="true" />
          <span>Quote</span>
        </Link>
      </div>
    </div>
  );
}
