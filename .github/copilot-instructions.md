# Project: 360 Brokers LLC website

Stack: React 18 + TypeScript + Vite, React Router, Tailwind, React Hook Form + zod,
Framer Motion, EmailJS (@emailjs/browser) for forms, Stripe Checkout via serverless
functions in /api (Vercel), vite-react-ssg (or equivalent) for prerendering.

## What the business is now (finance-only)
360 Brokers LLC is a professional HOLDING COMPANY: corporate finance, deal brokering,
financing, and payment services, U.S. and international. All biohazard/restoration content
was moved to a separate domain ("360 Pro") and must NOT appear on this site.
Pillars: Financing (auto, home, personal loans, business/commercial) · Payment Services +
Auto Sales & Rentals (customers pay via an online Payment Center) · Corporate Deal
Brokering (government contracts, real estate/property, business acquisitions, merchandise).

## Hard rules
- NO pricing anywhere: no rates, APRs, fees, rental rates, packages, approval guarantees.
  (The only dollar input is the payer-entered amount on /pay.)
- NO owner name or bio. Company brand only.
- NO invented reviews, statistics, years in business, deal counts, licenses, addresses, or
  social URLs. Use only verifiable claims. Use placeholders from src/config/site.ts.
- NO biohazard/restoration/IICRC/emergency/24-7 content. Only /_export-for-360pro/ may contain it
  and it must be excluded from the build.
- Logo (circular "360", teal + black/gray arcs) is used exactly as supplied; never recolor.
- Phone 754-224-0742, email 360brokerllc@gmail.com. All contact data comes from
  src/config/site.ts (phones is an array so a second line can be added).
- Tone: professional, authoritative, composed, results-oriented. No hype, no crisis language.
- Design: clean, classic, presidential; white + ink-navy bands; teal #00A8B5 (use #007C87 for
  small text), blue #2F5D8A, charcoal #4A4A4A, ink #111; red only as a tiny accent.
  Serif headings, sans body. Subtle motion; respect prefers-reduced-motion.
- Responsive mobile-first (360–1536px), no horizontal scroll, 44px touch targets, WCAG 2.2 AA.
- Never put secret keys in frontend code. Stripe secret/webhook keys only in /api via env.
- Keep the build passing. Prefer small, typed, reusable components. Don't add heavy deps.
- Do not hotlink images; store optimized WebP in /public/images and log sources/licenses
  in IMAGES.md.
