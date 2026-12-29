# Your Tax Guide (`yourtaxguide.co.in`)

Production-ready, SEO-first Next.js (App Router) + React + TypeScript + Tailwind CSS website for **Your Tax Guide** — a private tax, accounting, and business-compliance consultancy serving Agra, Uttar Pradesh and clients online across India.

## Project Structure

- `src/config/site.ts` — Central business & contact configuration (name, domain, email, configurable phone/WhatsApp, Agra service area, private consultancy notice).
- `src/data/services.ts` — Structured content & SEO metadata for all 9 dedicated service landing pages.
- `src/data/blog.ts` — Educational tax & compliance articles with publication/updated dates and official source links.
- `src/app/` — App Router pages:
  - `/` (`page.tsx`) — Homepage
  - `/about/` — About page
  - `/services/` & `/services/[slug]/` — Services Hub + 9 dedicated SEO landing pages
  - `/blog/` & `/blog/[slug]/` — Blog index with category/search filter + individual article pages
  - `/contact/` — Contact page with service enquiry form
  - `/privacy-policy/`, `/disclaimer/`, `/terms/` — Editable legal drafts (review before launch)
  - `/admin/enquiries/` — Token-protected enquiry viewer & CSV export (`noindex`)
  - `/api/enquiries/` — Server-side enquiry submission (Zod validation, honeypot, rate limit, Turnstile verification, PostgreSQL insert, Resend email notification)
  - `/api/admin/enquiries/` — Token-protected GET/PATCH/CSV endpoints
  - `/sitemap.xml` (`sitemap.ts`), `/robots.txt` (`robots.ts`), `not-found.tsx`
- `db/schema.sql` & `db/migrations/001_create_enquiries.sql` — PostgreSQL / Supabase schema for `enquiries`.
- `public/images/Logo-c.png` — Original high-resolution brand logo, plus optimized web variants (`logo-256.png`, `icon-192.png`, `icon-512.png`, `apple-touch-icon.png`).

## 1. Local Development Setup

```bash
npm install
cp .env.example .env.local
```

Fill in `.env.local` with your PostgreSQL `DATABASE_URL`, `EMAIL_PROVIDER_API_KEY`, and `ADMIN_ACCESS_TOKEN`, then start the dev server:

```bash
npm run dev
```

Open `http://localhost:3000`.

## 2. Database Setup (Supabase / PostgreSQL)

1. Create a Supabase project (or any managed PostgreSQL database).
2. Run the SQL in `db/migrations/001_create_enquiries.sql` inside the Supabase SQL Editor (or `psql "$DATABASE_URL" -f db/migrations/001_create_enquiries.sql`).
3. Set `DATABASE_URL` in `.env.local` (and in your hosting provider's environment variables).

## 3. Email Provider Setup (Resend)

1. Create an account at [Resend](https://resend.com/) and verify your sending domain (`yourtaxguide.co.in`).
2. Create an API key and set `EMAIL_PROVIDER_API_KEY` in your server environment variables.
3. Set `EMAIL_FROM` (e.g. `Your Tax Guide <connect@yourtaxguide.co.in>`) and `CONTACT_NOTIFICATION_EMAIL=connect@yourtaxguide.co.in` (or configure `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS` for Hostinger Email).
4. Optionally set `SEND_CUSTOMER_ACKNOWLEDGEMENT=true` if you want automated non-promissory acknowledgement emails sent to customers after consent.

## 4. Spam Protection (Cloudflare Turnstile)

1. Create a Turnstile widget in Cloudflare for `yourtaxguide.co.in`.
2. Set `NEXT_PUBLIC_TURNSTILE_SITE_KEY` and `TURNSTILE_SECRET_KEY` in environment variables.
3. If left blank in local development, the form still enforces client + server Zod validation, the honeypot field, and IP rate limiting.

## 5. Verification Commands

```bash
npm run typecheck
npm run lint
npm test
npm run build
```

## 6. Deployment (Vercel or Compatible Node Host)

1. Push the repository to GitHub/GitLab/Bitbucket and import it into Vercel (or deploy to a Node.js host supporting Next.js App Router server routes).
2. Configure all environment variables from `.env.example` in the host dashboard.
3. Connect `yourtaxguide.co.in` and `www.yourtaxguide.co.in`, enable automatic HTTPS, and redirect `www` to the canonical apex domain (or vice versa).
4. Set `NEXT_PUBLIC_SITE_ENV=production` on production only (keep `preview` on staging/preview deployments so `robots.txt` and meta robots prevent indexing).

## 7. Google Search Console & Testing the Enquiry Form

1. Add `NEXT_PUBLIC_GSC_VERIFICATION` from Google Search Console (HTML tag method) and redeploy.
2. Submit `https://yourtaxguide.co.in/sitemap.xml` in Search Console.
3. Test the enquiry form on `/contact/`:
   - Submit with missing/invalid fields to verify inline validation.
   - Submit a valid test enquiry and verify:
     - Thank-you confirmation appears with a Reference ID.
     - Row is saved in PostgreSQL `enquiries` table.
     - Notification email arrives at `CONTACT_NOTIFICATION_EMAIL`.
     - Enquiry appears in `/admin/enquiries/` when unlocked with `ADMIN_ACCESS_TOKEN` and exports cleanly to CSV.

## Owner-Supplied Values Still Required Before Launch

1. **Confirmed public phone & WhatsApp number**: `NEXT_PUBLIC_CONTACT_PHONE` and `NEXT_PUBLIC_WHATSAPP_NUMBER` (currently omitted from public UI until confirmed).
2. **Verified notification inbox**: Confirm `connect@yourtaxguide.co.in` is configured via SMTP (`SMTP_HOST`/`SMTP_USER`/`SMTP_PASS`) or Resend (`EMAIL_PROVIDER_API_KEY`).
3. **Database & Email credentials**: `DATABASE_URL`, `EMAIL_PROVIDER_API_KEY`, `EMAIL_FROM`, `ADMIN_ACCESS_TOKEN`.
4. **Cloudflare Turnstile keys**: `NEXT_PUBLIC_TURNSTILE_SITE_KEY`, `TURNSTILE_SECRET_KEY`.
5. **Google Search Console & GA4 IDs** (optional): `NEXT_PUBLIC_GSC_VERIFICATION`, `NEXT_PUBLIC_GA_MEASUREMENT_ID`.
6. **Google Business Profile URL** (optional): `NEXT_PUBLIC_GOOGLE_BUSINESS_PROFILE_URL`.
7. **Legal & content review**: Review the draft `/privacy-policy/`, `/disclaimer/`, `/terms/`, and About page editable placeholder before going live.
