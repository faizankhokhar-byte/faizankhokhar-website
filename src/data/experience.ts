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
  roleTitle: "Performance Marketing & Outbound Growth Specialist",
  location: "Pakistan · Available for international projects",
  summary:
    "6+ years in digital marketing since 2020: running paid campaigns on Meta, Google and TikTok, building cold email and LinkedIn outbound systems for B2B lead generation, launching and scaling e-commerce stores, and setting up the tracking that ties results back to spend.",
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
export const timelineEntries: TimelineEntry[] = [
  {
    role: "Social Media Manager & Email Marketing Specialist",
    organization: "BeetleOPS · Full-time",
    dates: "Feb 2026 – Present",
    // Details to be added from Faizan's LinkedIn once he updates this role.
    highlights: [],
  },
  {
    role: "Digital Marketer & Outbound Growth Specialist",
    organization: "DevDetector IT Services · Full-time",
    dates: "Nov 2023 – Dec 2025",
    highlights: [
      "Planned, ran and improved paid campaigns on Meta (Facebook & Instagram) and Google Ads to grow visibility, engagement and lead flow",
      "Ran cold email and outbound automation with Apollo, Instantly, Dripify and Zapier, consistently generating qualified leads",
      "Managed LinkedIn outreach campaigns for B2B lead generation and pipeline growth",
      "Launched and ran four e-commerce brands end to end, from naming and branding to fulfilment: Desi Swaad (honey), Odorm (humidifiers and diffusers), Alaroos (bakhoor burners) and The Beautex (health & beauty)",
      "Built sales funnels and landing pages to raise conversion rates and lower acquisition costs",
      "Tracked results in Google Analytics and Meta Business Suite and reported them to clients in plain language",
    ],
  },
  {
    role: "Digital Marketing Specialist",
    organization: "Wassup · Full-time",
    dates: "Jun 2022 – May 2023",
    highlights: [
      "Managed paid campaigns on Meta, Google and TikTok, mixing prospecting and retargeting to drive traffic and online sales",
      "Ran Google Shopping campaigns to capture high-intent shoppers",
      "Adapted brand content for TikTok with native-style video and Spark Ads",
      "Monitored the path from ad click to checkout and recommended creative and landing-page improvements",
    ],
  },
  {
    role: "E-commerce & Social Media Marketing",
    organization: "Freelance · Self-employed",
    dates: "Sep 2020 – May 2022",
    highlights: [
      "Planned, ran and scaled Meta ad campaigns for international clients in e-commerce, real estate, SaaS and services",
      "A/B tested creatives, hooks, audiences and placements to find winning combinations",
      "Set up and maintained Facebook Pixel, Conversions API and custom tracking events, with ROI-focused reporting",
      "Built and customised Shopify stores and ran a full-cycle e-commerce store, from product sourcing to fulfilment",
      "Created UGC-style creatives for paid and organic social",
    ],
  },
];
