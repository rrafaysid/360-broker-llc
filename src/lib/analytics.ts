declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

const GA4_ID = import.meta.env.VITE_GA4_ID as string | undefined;

let initialized = false;

export function initAnalytics(): void {
  if (initialized || !GA4_ID || typeof window === 'undefined' || typeof document === 'undefined') {
    return;
  }
  initialized = true;

  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag(...args: unknown[]) {
    window.dataLayer?.push(args);
  };
  window.gtag('js', new Date());
  window.gtag('config', GA4_ID, { send_page_view: false });

  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA4_ID)}`;
  document.head.appendChild(script);
}

export function trackPageView(path: string, title?: string): void {
  if (!GA4_ID || typeof window === 'undefined' || typeof window.gtag !== 'function') return;
  window.gtag('event', 'page_view', {
    page_path: path,
    page_title: title ?? document.title,
  });
}

export function trackEvent(
  eventName: string,
  params?: Record<string, string | number | boolean | undefined>
): void {
  if (!GA4_ID || typeof window === 'undefined' || typeof window.gtag !== 'function') return;
  window.gtag('event', eventName, params ?? {});
}

export function trackPhoneClick(phoneLabel: string, phoneNumber: string): void {
  trackEvent('phone_call_click', {
    phone_label: phoneLabel,
    phone_number: phoneNumber,
  });
}

export function trackFormSubmit(formType: 'quote' | 'inquiry' | 'booking' | 'emergency'): void {
  trackEvent('form_submit', {
    form_type: formType,
  });
}

export function trackPaymentCompleted(invoiceReference?: string): void {
  trackEvent('payment_completed', {
    invoice_reference: invoiceReference ?? 'unknown',
  });
}
