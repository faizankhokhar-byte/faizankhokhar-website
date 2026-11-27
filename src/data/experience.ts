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

/**
 * Editable placeholders for confirmed timeline entries.
 * Intentionally contains zero fabricated employers, dates, or credentials.
 */
export const editableExperienceSlots: EditableExperienceSlot[] = [
  {
    id: "slot-1",
    slotLabel: "Role / Engagement Slot 01",
    guidance:
      "Add your current or most recent independent consulting practice or confirmed leadership/specialist role here.",
    fieldsToConfirm: [
      "Role title & organization (or Independent Practice)",
      "Verified start and end dates",
      "Confirmed scope of responsibilities and business focus",
    ],
  },
  {
    id: "slot-2",
    slotLabel: "Role / Engagement Slot 02",
    guidance:
      "Add a confirmed previous role, long-term client engagement, or cross-functional digital growth position.",
    fieldsToConfirm: [
      "Role title & organization (with permission to name, or anonymized industry descriptor)",
      "Verified date range",
      "Specific deliverables owned personally vs. team contributions",
    ],
  },
  {
    id: "slot-3",
    slotLabel: "Role / Engagement Slot 03",
    guidance:
      "Add earlier foundational experience in marketing, e-commerce, operations, or sourcing.",
    fieldsToConfirm: [
      "Role title & organization",
      "Verified date range",
      "Confirmed responsibilities",
    ],
  },
];
