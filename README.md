# 360 Brokers LLC — Website & Payment Portal

Production-ready, multi-page React + TypeScript website for **360 Brokers LLC**, featuring two divisions (**Biohazard Remediation & Property Restoration** and **Brokerage & Financing**), server-side form handling via Vercel Serverless Functions, **Stripe Checkout** invoice/deposit payments, and static HTML prerendering with `sitemap.xml` and `robots.txt`.

## Tech Stack
- **Frontend:** React, TypeScript, Vite, Tailwind CSS v4, React Router v6, React Hook Form + Zod, Framer Motion, Lucide Icons, `@fontsource/libre-baskerville`, `@fontsource/source-sans-3`
- **Backend (`/api`):** Vercel Serverless Functions (TypeScript), shared Zod schemas (`/shared`), Resend email delivery, Stripe Checkout + Webhook signature verification

## Local Development

1. **Install dependencies:**
   ```bash
   npm install
   ```
2. **Configure environment variables:**
   Copy `.env.example` to `.env.local` and fill in your keys:
   ```bash
   cp .env.example .env.local
   ```
3. **Run frontend dev server:**
   ```bash
   npm run dev
   ```
4. **Run full stack locally (frontend + `/api` serverless functions):**
   ```bash
   npx vercel dev
   ```
5. **Run unit tests, typecheck, and production build (with prerendering):**
   ```bash
   npm test
   npm run typecheck
   npm run build
   ```

## Environment Variables

| Variable | Scope | Purpose |
|---|---|---|
| `VITE_SITE_URL` | Public | Canonical site URL (e.g., `https://360brokersllc.com`) |
| `VITE_STRIPE_PUBLISHABLE_KEY` | Public | Stripe publishable key (`pk_test_...` or `pk_live_...`). If omitted, `/pay` shows a graceful phone-payment fallback. |
| `VITE_GA4_ID` | Public | Optional Google Analytics 4 measurement ID (off when empty) |
| `VITE_SHOW_SAMPLE_REVIEWS` | Public (Dev only) | Set `true` in dev to preview sample review cards |
| `SITE_URL` | Server | Allowed CORS origin and Stripe redirect base URL |
| `STRIPE_SECRET_KEY` | Server Only | Stripe secret key (`sk_test_...` or `sk_live_...`) |
| `STRIPE_WEBHOOK_SECRET` | Server Only | Stripe webhook signing secret (`whsec_...`) |
| `PAYMENT_MIN_USD` | Server Only | Minimum online payment in USD (default `1`) |
| `PAYMENT_MAX_USD` | Server Only | Maximum single online payment in USD (default `100000`) |
| `RESEND_API_KEY` | Server Only | Resend API key for form & payment emails (logs to console in dev if unset) |
| `RESEND_FROM_EMAIL` | Server Only | Verified Resend sender address |
| `NOTIFY_EMAIL` | Server Only | Destination email (`360brokerllc@gmail.com`) |

## Updating Business Content & Config

- **Phones, Email, Address, Map, Socials, Local Service Area:** Edit `src/config/site.ts`.
  - Adding a second phone object to `phones[]` automatically updates the header, footer, contact page, JSON-LD schema, and mobile call sheet.
  - Social icons appear automatically when a URL is added to `social`.
  - Google Maps embeds appear automatically on `/contact` and `/service-areas` when `mapQuery` is set.
- **Biohazard Services:** Edit `src/content/services.ts`.
- **FAQs:** Edit `src/content/faqs.ts`.
- **Reviews:** Add verified client reviews to `REAL_REVIEWS` in `src/content/reviews.ts`.
- **Brand Assets:** Place the exact supplied `logo-360.png` and `iicrc-certification.jpg` in `public/brand/`.

## Stripe Payments: Test Mode & Going Live

### Testing Locally in Stripe Test Mode
1. Create a Stripe account at [stripe.com](https://stripe.com) and toggle **Test mode** on.
2. Copy your **Test Publishable Key** (`pk_test_...`) into `VITE_STRIPE_PUBLISHABLE_KEY` and **Test Secret Key** (`sk_test_...`) into `STRIPE_SECRET_KEY` in `.env.local`.
3. Run `npx vercel dev` and, in another terminal, forward webhooks with the Stripe CLI:
   ```bash
   stripe listen --forward-to localhost:3000/api/stripe-webhook
   ```
4. Copy the webhook signing secret (`whsec_...`) printed by the CLI into `STRIPE_WEBHOOK_SECRET`.
5. Visit `/pay`, enter an invoice reference and amount, and complete checkout using Stripe's test card `4242 4242 4242 4242` (any future expiry, any 3-digit CVC).
6. Confirm redirect to `/pay/success` and check your terminal/inbox for the webhook notification.

### Going Live on Vercel
1. Deploy the project to Vercel and add all server-side environment variables in **Project Settings → Environment Variables**.
2. In your Stripe Dashboard (Live mode), go to **Developers → Webhooks → Add endpoint**:
   - **Endpoint URL:** `https://your-domain.com/api/stripe-webhook`
   - **Events to listen to:** `checkout.session.completed`, `payment_intent.payment_failed`
3. Copy the live webhook signing secret (`whsec_...`) into `STRIPE_WEBHOOK_SECRET` on Vercel, along with your live `pk_live_...` and `sk_live_...` keys.
4. Redeploy on Vercel.
