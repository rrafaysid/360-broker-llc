# 360 Brokers LLC — Audit Progress

Generated: 2026-11-30

## 1. Biohazard removal

- **PARTIAL** — `_export-for-360pro/` exists and contains the separated biohazard/restoration export assets:
  - `_export-for-360pro/README.md`
  - `_export-for-360pro/api/emergency.ts`
  - `_export-for-360pro/components/EmergencyForm.tsx`
  - `_export-for-360pro/components/EmergencyPage.tsx`
  - `_export-for-360pro/content/services.ts`
  - `_export-for-360pro/content/faqs.ts`
  - `_export-for-360pro/components/CredentialsGrid.tsx`
- **DONE** — `_export-for-360pro/` is outside `src`, `api`, and the app include path in `tsconfig.app.json`; Vite entry points do not import it.
- **PARTIAL** — `vercel.json` already has 301 redirects for nine old restoration service URLs and `/emergency`, but it also retains those old slugs in the active configuration file.
- **PARTIAL** — Remaining prohibited references outside `_export-for-360pro/`:
  - `src/components/ui/ErrorBoundary.tsx:34` — “24/7 line”
  - `src/components/ui/ErrorBoundary.tsx:38` — “Call 24/7 Line”
  - `src/lib/analytics.ts:54` — emergency form analytics union
  - `src/components/ui/SiteImage.tsx:13` — `restoration` image category
  - `src/content/services.ts:481` — “certifications” (target search hit; likely benign finance copy)
  - `vercel.json:3-12` — old restoration slugs
  - `vercel.json:12` — `/emergency` redirect
- **DONE** — The active source and public app otherwise appear finance-focused.

## 2. Routes/pages

- **DONE** — `/` (`HomePage.tsx`)
- **DONE** — `/about` (`AboutPage.tsx`)
- **DONE** — `/services` (`ServicesPage.tsx`)
- **DONE** — `/services/auto-financing` (`ServiceDetailPage.tsx`)
- **DONE** — `/services/home-financing`
- **DONE** — `/services/personal-loans`
- **DONE** — `/services/business-commercial-financing`
- **DONE** — `/services/payment-services`
- **DONE** — `/services/auto-sales-rentals`
- **DONE** — `/services/government-contract-brokering`
- **DONE** — `/services/real-estate-property-deals`
- **DONE** — `/services/business-acquisitions`
- **DONE** — `/services/merchandise-brokering`
- **DONE** — `/payments` (`PaymentsInfoPage.tsx`)
- **DONE** — `/pay` (`PayPage.tsx`)
- **DONE** — `/pay/success` (`PaySuccessPage.tsx`)
- **DONE** — `/pay/cancel` (`PayCancelPage.tsx`)
- **DONE** — `/service-areas` (`ServiceAreasPage.tsx`)
- **DONE** — `/reviews` (`ReviewsPage.tsx`)
- **DONE** — `/faq` (`FAQPage.tsx`)
- **DONE** — `/contact` (`ContactPage.tsx`)
- **DONE** — `/request-quote` (`RequestQuotePage.tsx`)
- **DONE** — `/book-consultation` (`BookConsultationPage.tsx`)
- **DONE** — `/privacy` (`PrivacyPage.tsx`)
- **DONE** — `/terms` (`TermsPage.tsx`)
- **DONE** — 404 catch-all (`NotFoundPage.tsx`)

The expected routes are present in `src/routes.tsx`. The build currently does not complete, so prerender output was not verified.

## 3. Redirects and Vite rewrites

- **DONE** — `vercel.json` has `/emergency -> /contact` and old biohazard service slug redirects.
- **PARTIAL** — The rewrite is catch-all `/(.*) -> /index.html`; it also explicitly rewrites `/api/(.*) -> /api/$1`, which is appropriate. It does not add dot-path or static-asset exclusions, although Vercel may serve public files before rewrites.
- **PARTIAL** — Recommended safe Vite rewrite should explicitly cover static asset paths and dotfiles rather than using only the catch-all shown.

## 4. Header, footer, mobile bar, utility bar

- **DONE** — `src/components/layout/Header.tsx` includes finance-oriented CTAs and mega-menu structure.
- **DONE** — `src/components/layout/Footer.tsx` includes finance, payment, brokering, company, and legal/disclaimer content.
- **DONE** — `src/components/layout/MobileCallBar.tsx` provides a mobile Call/Pay-style action bar.
- **PARTIAL** — `src/components/ui/ErrorBoundary.tsx` still says `24/7 line` and `Call 24/7 Line`.
- **DONE** — No active utility-bar crisis/emergency content was identified in the header/footer scan.

## 5. Forms

- **PARTIAL** — Quote, inquiry, and booking forms use Zod, React Hook Form, honeypot fields, loading, success, and error states.
- **MISSING** — EmailJS is not wired: no `@emailjs/browser` imports or `VITE_EMAILJS_*` variables are present. APIs instead use Resend in `api/_utils.ts`.
- **DONE** — Quote and booking service/timeline fields are finance-oriented and urgency has been replaced by timeline choices.
- **DONE** — `website` honeypot and cooldown protection fields/schemas are present in API validation patterns.
- **PARTIAL** — No client-side submission cooldown was identified in the three form components.
- **MISSING** — `.env.example` contains no EmailJS service/public/template variables and no emergency environment variable removal audit can be completed without a source baseline.
- **DONE** — Emergency export is isolated in `_export-for-360pro/`.

## 6. Payments

- **DONE** — `/pay` includes payment type, payer details, reference number, payer-entered amount, optional phone, and note.
- **DONE** — `api/create-payment-session.ts` creates Stripe Checkout sessions and metadata.
- **DONE** — `api/stripe-webhook.ts` verifies Stripe signatures.
- **PARTIAL** — The webhook stores no persistent idempotency state; `processedEvents` is process-memory-only and is reset between serverless instances.
- **PARTIAL** — The webhook sends notification and payer emails, despite the target handoff saying webhook events should log without sending email.
- **DONE** — Missing Stripe keys return a 503/activation fallback in the API, and `/pay` hides the form behind an activation message.
- **DONE** — No Stripe secret key is visible in client payment code.
- **DONE** — Success and cancel pages exist.
- **DONE** — Web app manifest exists at `public/manifest.webmanifest`.
- **PARTIAL** — Manifest icon uses a JPEG logo rather than a PWA-ready 192/512 PNG or WebP set.
- **DONE** — `.env.example` documents Stripe test keys, webhook secret, and amount limits.

## 7. Content

- **DONE** — `src/content/services.ts` contains exactly ten finance services.
- **DONE** — FAQ content is rewritten into finance-oriented categories.
- **DONE** — Reviews use an empty real-review array and do not display fabricated reviews by default.
- **DONE** — `AboutPage.tsx` presents a holding-company message, four pillars, and Listen/Structure/Execute.
- **DONE** — Privacy and Terms use finance, payment, and legal-review language.
- **DONE** — Legal copy is explicitly marked as a draft for client/legal review.

## 8. SEO

- **DONE** — `SEO.tsx` provides title, description, canonical, OG, and Twitter metadata.
- **DONE** — Organization/FinancialService, Service, FAQPage, and Breadcrumb JSON-LD helpers exist.
- **DONE** — Service pages use shared SEO, breadcrumb, Service, and FAQ JSON-LD.
- **DONE** — `scripts/prerender.mjs` includes all public routes and success/cancel routes and generates sitemap and robots output.
- **DONE** — No founder, `hasCredential`, or `AggregateRating` property was identified in the JSON-LD helper.
- **PARTIAL** — Unique route metadata exists, but title and description length limits still need automated validation.
- **PARTIAL** — The target `/pricing` search should not be confused with legitimate implementation variables such as rate-limit constants.

## 9. Images

- **DONE** — `IMAGES.md` exists and inventories the six local image assets.
- **DONE** — The active assets are local under `public/images/` rather than hotlinked.
- **PARTIAL** — Only six source JPEG assets exist; many requested subject slots use reused images.
- **PARTIAL** — No 480/768/1280/1920 WebP derivatives or responsive `srcset` assets were identified.
- **DONE** — `SiteImage` supports width/height/aspect and lazy-loading-oriented rendering.
- **PARTIAL** — `PageHero`/image weight and 1.5 MB mobile budget have not been measured.
- **PARTIAL** — Source/license documentation relies on “bespoke AI-generated” claims and does not identify original source URLs or photographer/license evidence.
- **DONE** — No active gray placeholder boxes were identified in the reviewed pages.

## 10. Quality

- **MISSING** — Build fails before Vite/SSG:
  - `src/pages/ServiceAreasPage.tsx:5:10` — unused `SectionHeader` import under `noUnusedLocals`.
- **DONE** — `npm run lint` exits successfully, with warnings.
- **DONE** — `npm run test` passes: 2 test files, 7 tests.
- **PARTIAL** — Lint warnings include Fast Refresh warnings, React set-state/effect warnings, and the unused import at `ServiceAreasPage.tsx`.
- **NOT TESTED** — Lighthouse mobile thresholds were not run.
- **NOT TESTED** — 360/390/768/1024/1440 overflow and keyboard navigation were not tested with a browser.
- **NOT TESTED** — AA contrast and target-size behavior were not fully measured.

## Build and test errors

```text
src/pages/ServiceAreasPage.tsx(5,10): error TS6133: 'SectionHeader' is declared but its value is never read.
```

Lint: passes with warnings.

Tests: 2 files passed, 7 tests passed.

## Numbered TODO list (priority order)

1. Remove the build blocker by removing the unused `SectionHeader` import from `src/pages/ServiceAreasPage.tsx`.
2. Remove remaining finance-site prohibited references: `24/7` copy in `ErrorBoundary`, `emergency` analytics union, and `restoration` image category.
3. Decide or implement the form transport: wire EmailJS and one template ID per form, or confirm Resend is the intentional replacement, then update `.env.example` and README consistently.
4. Add a client-side submission cooldown to quote, inquiry, and booking forms.
5. Adjust Stripe webhook behavior to log payment events idempotently and stop adding webhook-generated customer emails; replace memory-only dedupe with persistent storage if available.
6. Improve Vercel rewrites/static exclusions and verify old 301 redirects.
7. Generate or obtain the requested responsive WebP assets and update `IMAGES.md` with source URLs, photographer/license details, and slot coverage.
8. Replace the JPEG PWA icon with 192×192 and 512×512 PNG/WebP icons and verify home-screen installation.
9. Add automated SEO title/description length and JSON-LD checks for every route.
10. Run browser QA at 360, 390, 768, 1024, and 1440 px; verify horizontal overflow, keyboard navigation, AA contrast, image weight, and Lighthouse mobile scores.
11. Obtain client-supplied items still marked pending: address, business hours, social links, licenses, Stripe account credentials, EmailJS or Resend configuration, approved photos, and real reviews.
