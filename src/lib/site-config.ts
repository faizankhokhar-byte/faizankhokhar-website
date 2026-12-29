export const siteConfig = {
  name: "Faizan Khokhar",
  title: "Performance Marketing & Outbound Growth Specialist",
  supportingFocus:
    "Paid Ads · Cold Email · LinkedIn Outreach · Conversion Tracking · Automation",
  tagline:
    "I run the paid ads, cold email and LinkedIn outreach that bring in customers, and set up the tracking that shows what's working, for e-commerce, B2B and service businesses worldwide.",
  domain: "faizankhokhar.com",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://www.faizankhokhar.com",
  location: "Rawalpindi, Pakistan",
  /** Where Faizan is based, used in the structured data (no street address). */
  address: {
    locality: "Rawalpindi",
    region: "Punjab",
    countryCode: "PK",
  },
  /** Education as listed on his LinkedIn profile. */
  education: {
    school: "HITEC University",
    schoolLocality: "Taxila",
    degree: "Bachelor's degree in Computer Science",
    years: "2019–2023",
  },
  availability: "Available for international projects worldwide",
  linkedinUrl: "https://www.linkedin.com/in/faizankhokhar/",
  /**
   * Every public profile that belongs to Faizan. They are linked in the footer
   * and on the About page, and listed as `sameAs` in the structured data so
   * Google treats them and this site as the same person. Add new profiles here.
   */
  socialProfiles: [
    {
      label: "LinkedIn",
      url: "https://www.linkedin.com/in/faizankhokhar/",
    },
    { label: "Facebook", url: "https://www.facebook.com/faizan.khokharr/" },
    { label: "X", url: "https://x.com/Faizank040" },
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
    { label: "Insights", href: "/insights/" },
    { label: "Contact", href: "/contact/" },
  ],
} as const;

export const approvedAboutPositioning =
  "I’m Faizan Khokhar, a performance marketing and outbound growth specialist with 6+ years of experience. I help businesses win customers two ways: paid ads on Meta, Google and TikTok, backed by clean conversion tracking (GA4, GTM, Meta CAPI), and outbound systems built on cold email and LinkedIn outreach that fill a B2B sales pipeline with qualified leads."

/**
 * Date shown to search engines as "last modified" in the sitemap.
 * Change it whenever you edit page content (format YYYY-MM-DD).
 */
export const siteLastUpdated = "2026-12-29";

/** Shows the Insights section (nav link, pages, sitemap). Articles live in src/data/insights.ts. */
export const insightsPublished = true;
