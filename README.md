# Faizan Khokhar — Multi-Page Website (`faizankhokhar.com`)

Production-ready multi-page website built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS v4**, and **Framer Motion**, configured for Vercel deployment.

## Routes Included

- `/` — Home
- `/about/` — About
- `/services/` — Services overview (grouped under Digital Growth, Technology & Automation, Global Product Sourcing)
- `/services/performance-marketing/` — Performance Marketing & Paid Acquisition
- `/services/marketing-technology/` — Marketing Technology & Analytics
- `/services/email-marketing/` — Email Marketing & Outbound Systems
- `/services/lead-generation/` — Lead Generation & Sales Intelligence
- `/services/web-development/` — Web Development & E-commerce
- `/services/automation/` — Business Automation & AI Solutions
- `/services/global-sourcing/` — Global Product Sourcing & Procurement
- `/services/social-media-management/` — Social Media Setup & Management
- `/services/linkedin-outreach/` — LinkedIn Outreach & Sales Development
- `/portfolio/` — Portfolio overview
- `/portfolio/[project-slug]/` — Individual concept case studies
- `/experience/` — Experience overview & editable career timeline slots
- `/insights/` — Insights editorial index (draft outline templates)
- `/insights/[article-slug]/` — Individual article template
- `/contact/` — Project enquiry form with `?service=<slug>` preselection & `/api/contact/` server validation
- `/privacy-policy/` — Privacy Policy
- `/terms/` — Terms of Use
- `/sitemap.xml`, `/robots.txt`, and custom 404 page

## Running Locally

```bash
npm install
npm run dev
```

Build and run production server:

```bash
npm run build
npm run start
```

## Environment Variables (`.env.local`)

Copy `.env.example` to `.env.local` and supply real credentials when ready:

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Canonical production URL (`https://www.faizankhokhar.com`) |
| `NEXT_PUBLIC_BOOKING_URL` | Calendly link used by every “Book a call” button |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | WhatsApp number, digits only (e.g. `923001234567`); link hidden while blank |
| `NEXT_PUBLIC_CONTACT_EMAIL` | Display email (defaults to `hello@faizankhokhar.com`) |
| `NEXT_PUBLIC_CONTACT_EMAIL_ACTIVE` | Set to `true` only once the email inbox is active |
| `NEXT_PUBLIC_GA4_MEASUREMENT_ID` | Real GA4 Measurement ID (`G-XXXXXXX`) — leave blank until live |
| `NEXT_PUBLIC_GTM_ID` | Real GTM Container ID (`GTM-XXXXXXX`) — leave blank until live |
| `RESEND_API_KEY` | Resend API key for real contact form email delivery |
| `CONTACT_TO_EMAIL` | Verified recipient inbox for project enquiries |
| `CONTACT_FROM_EMAIL` | Verified sender address in Resend (e.g. `enquiries@faizankhokhar.com`) |

Until `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, and `CONTACT_FROM_EMAIL` are configured, `/api/contact/` runs in honest validation/demo mode—validating inputs without falsely claiming email delivery and without firing `generate_lead`.

## Editable Content Files

- `src/data/services.ts` — All 9 services, pillars, deliverables, workflows, and platforms
- `src/data/portfolio.ts` — Portfolio concept case studies (replace with authorized client evidence when approved)
- `src/data/experience.ts` — Confirmed capabilities and `timelineEntries` (the career timeline appears once you add an entry)
- `src/data/insights.ts` — Article content. `/insights/` stays hidden (404, out of nav and sitemap) until `insightsPublished` is set to `true` in `src/lib/site-config.ts`
- `src/lib/site-config.ts` — Global brand, navigation, LinkedIn URL, and contact settings
