export const siteConfig = {
  name: "Faizan Khokhar",
  title: "Performance Marketing & Tracking Specialist",
  supportingFocus:
    "Paid Ads · Conversion Tracking · GA4 & GTM · Marketing Automation",
  tagline:
    "I set up the tracking, campaigns and automation that turn paid traffic into measurable sales — for e-commerce and service businesses worldwide.",
  domain: "faizankhokhar.com",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://www.faizankhokhar.com",
  location: "Pakistan",
  availability: "Available for international projects worldwide",
  linkedinUrl: "https://www.linkedin.com/in/faizan-khokhar-45685928a/",
  /**
   * Every public profile that belongs to Faizan. They are linked in the footer
   * and on the About page, and listed as `sameAs` in the structured data so
   * Google treats them and this site as the same person. Add new profiles here.
   */
  socialProfiles: [
    {
      label: "LinkedIn",
      url: "https://www.linkedin.com/in/faizan-khokhar-45685928a/",
    },
    { label: "Facebook", url: "https://www.facebook.com/faizan.khokharr/" },
    { label: "Instagram", url: "https://www.instagram.com/faizan.khokharr/" },
  ],
  /** Main portrait, used on the homepage, in link previews and in the structured data. */
  portraitImage: "/images/faizan-khokhar-performance-marketing-specialist.png",
  contactEmail: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "hello@faizankhokhar.com",
  contactEmailActive: process.env.NEXT_PUBLIC_CONTACT_EMAIL_ACTIVE === "true",
  /** Calendly booking page used by every "Book a call" button. */
  bookingUrl:
    process.env.NEXT_PUBLIC_BOOKING_URL || "https://calendly.com/faizankhokhar040/30min",
  bookingLabel: "Book a Free Audit Call",
  /** WhatsApp number in international format, digits only. */
  whatsappNumber:
    process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.replace(/\D/g, "") || "923035429187",
  responseTime: "I reply to every enquiry within 1 business day.",
  logo: {
    src: "/brand/fk-logo-header.png",
    footerSrc: "/brand/fk-logo-footer.png",
    alt: "Faizan Khokhar monogram logo",
    width: 734,
    height: 452,
  },
  navLinks: [
    { label: "Home", href: "/" },
    { label: "About", href: "/about/" },
    { label: "Services", href: "/services/" },
    { label: "Portfolio", href: "/portfolio/" },
    { label: "Experience", href: "/experience/" },
    { label: "Contact", href: "/contact/" },
  ],
} as const;

export const approvedAboutPositioning =
  "I’m Faizan Khokhar, a performance marketing and tracking specialist with 6+ years of experience. I help e-commerce and service businesses stop guessing where their ad spend goes: I set up clean conversion tracking (GA4, GTM, Meta CAPI), run and optimise paid campaigns, and connect the website, CRM and automations behind them, so every lead and sale can be traced back to what produced it."

/**
 * Date shown to search engines as "last modified" in the sitemap.
 * Change it whenever you edit page content (format YYYY-MM-DD).
 */
export const siteLastUpdated = "2026-12-11";

/** Set to true once at least two real articles exist in src/data/insights.ts. */
export const insightsPublished = false;
