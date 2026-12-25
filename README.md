# 360 Brokers LLC — Corporate Finance, Brokerage & Payment Center

Production-ready, multi-page React + TypeScript website for **360 Brokers LLC**, positioned as a diversified holding company providing **Financing Solutions**, **Payment Services**, **Auto Sales & Rentals**, and **Corporate Deal Brokering** across the U.S. and internationally.

## Tech Stack
- **Frontend:** React, TypeScript, Vite, Tailwind CSS v4, React Router v6, React Hook Form + Zod, EmailJS (`@emailjs/browser`), Framer Motion, Lucide Icons, `@fontsource/libre-baskerville`, `@fontsource/source-sans-3`
- **Forms:** Client-side EmailJS delivery using the shared helper in `src/lib/email.ts` (all 4 forms: General Inquiry, Financing/Consultation Request, Consultation Booking, and ACH Payment Notice)
- **Prerendering:** Static HTML generation for all public routes + `sitemap.xml` + `robots.txt` via `scripts/prerender.mjs`, plus installable `manifest.webmanifest` for the Payment Center.

## Local Development

1. **Install dependencies:**
   ```bash
   npm install
   ```
2. **Run dev server:**
   ```bash
   npm run dev
   ```
3. **Run unit tests, typecheck, lint, and production build:**
   ```bash
   npm run lint
   npm run typecheck
   npm test
   npm run build
   ```

## Updating Config & Content (`src/config/site.ts`)
- **Phones, Email, Address, Map, Socials, Hours (`TBD_HOURS`), Local Area (`TBD_LOCAL_AREA`):** Edit `src/config/site.ts`.
  - Adding a second phone to `phones[]` updates the header, footer, contact page, JSON-LD schema, and mobile call sheet automatically.
  - `bank`: Update PNC Bank ACH details (`name`, `accountName`, `routing`, `accountNumber`, `method`).
  - `partners.samhelp`: Update referral partner details.
  - `appLinks`: Set `ios` and/or `android` URLs to display store badges on `/payments`, `/pay`, and the footer.
  - `licenses`: Add `{ label, number }` entries when supplied.
- **Services:** Edit `src/content/services.ts` (9 services across 4 pillars).
- **FAQs:** Edit `src/content/faqs.ts`.
