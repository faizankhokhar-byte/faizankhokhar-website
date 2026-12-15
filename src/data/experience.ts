export interface ConfirmedCapabilityDomain {
  title: string;
  description: string;
  relatedServiceSlug: string;
}

export interface EditableExperienceSlot {
  id: string;
  slotLabel: string;
  guidance: string;
  fieldsToConfirm: string[];
}

export const confirmedOverview = {
  yearsSummary: "6+ Years",
  roleTitle: "Digital Growth & Automation Specialist",
  location: "Pakistan · Available for international projects",
  summary:
    "Over 6+ years working across digital marketing, marketing technology, e-commerce development, business automation, lead generation, and global product sourcing, helping businesses connect marketing execution, technical implementation, and day-to-day operations.",
};

export const confirmedDomains: ConfirmedCapabilityDomain[] = [
  {
    title: "Performance Marketing & Paid Acquisition",
    description:
      "Campaign architecture, audience targeting, lead generation, retargeting, and conversion-oriented optimization across Meta Ads, Google Ads, and TikTok Ads.",
    relatedServiceSlug: "performance-marketing",
  },
  {
    title: "Marketing Technology & Analytics",
    description:
      "Google Tag Manager implementation, GA4 configuration, Google Ads conversion tracking, Meta Pixel & Conversions API, and measurement audits.",
    relatedServiceSlug: "marketing-technology",
  },
  {
    title: "Email Marketing, Lead Generation & LinkedIn Outreach",
    description:
      "Klaviyo lifecycle flows, Instantly outbound systems, Apollo.io & Clay B2B prospecting workflows, and Sales Navigator + Dripify sales development.",
    relatedServiceSlug: "email-marketing",
  },
  {
    title: "Web Development & E-commerce",
    description:
      "Shopify storefront builds, WordPress websites, theme customization, landing pages, and usability/performance improvements.",
    relatedServiceSlug: "web-development",
  },
  {
    title: "Business Automation & AI Solutions",
    description:
      "Workflow design, CRM automation, lead routing, data synchronization, customer support workflows, and practical AI chatbot implementation.",
    relatedServiceSlug: "automation",
  },
  {
    title: "Social Media Setup & Global Product Sourcing",
    description:
      "Instagram brand setup, launch-grid planning, and ongoing management alongside China-focused product research, supplier evaluation, and procurement coordination.",
    relatedServiceSlug: "global-sourcing",
  },
];

export interface TimelineEntry {
  role: string;
  organization: string; // e.g. "Independent Practice" or "UK e-commerce brand (anonymised)"
  dates: string; // e.g. "2022 – Present"
  highlights: string[];
}

/**
 * Real career entries, newest first. The "Career timeline" section on
 * /experience/ stays hidden until at least one entry is added here.
 *
 * Example:
 * {
 *   role: "Performance Marketing & Outbound Growth Specialist",
 *   organization: "Independent Practice",
 *   dates: "2022 – Present",
 *   highlights: [
 *     "Set up GA4, GTM and Meta CAPI tracking for e-commerce clients",
 *     "Managed Google and Meta ad budgets for lead-gen campaigns",
 *   ],
 * },
 */
export const timelineEntries: TimelineEntry[] = [];
