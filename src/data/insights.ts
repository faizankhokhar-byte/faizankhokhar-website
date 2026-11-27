export type InsightCategory =
  | "Performance Marketing"
  | "MarTech & Analytics"
  | "Automation & Systems"
  | "Global Sourcing";

export interface InsightArticle {
  slug: string;
  title: string;
  category: InsightCategory;
  status: "Draft Outline";
  readingTimeEstimate: string;
  summary: string;
  seoTitle: string;
  seoDescription: string;
  relatedServiceSlugs: string[];
  sections: {
    heading: string;
    placeholderBody: string;
    keyPoints: string[];
  }[];
}

export const insightCategories: InsightCategory[] = [
  "Performance Marketing",
  "MarTech & Analytics",
  "Automation & Systems",
  "Global Sourcing",
];

export const insightDrafts: InsightArticle[] = [
  {
    slug: "reliable-conversion-tracking-before-scaling-paid-ads",
    title: "Why Reliable Conversion Tracking Should Come Before Scaling Paid Ads",
    category: "MarTech & Analytics",
    status: "Draft Outline",
    readingTimeEstimate: "Template · Ready for author draft",
    summary:
      "Draft editorial outline covering how clean GTM, GA4, and Conversions API setups prevent wasted ad spend and keep campaign reporting trustworthy.",
    seoTitle:
      "Draft Outline: Reliable Conversion Tracking Before Scaling Ads | Faizan Khokhar",
    seoDescription:
      "Editorial draft template on aligning Google Tag Manager, GA4, Google Ads, and Meta Conversions API before scaling paid acquisition budgets.",
    relatedServiceSlugs: ["marketing-technology", "performance-marketing"],
    sections: [
      {
        heading: "1. The Hidden Cost of Broken Conversion Signals",
        placeholderBody:
          "[Author draft slot] Outline practical signs that an ad account is optimizing on noisy or incomplete conversion data, without citing unverified third-party statistics.",
        keyPoints: [
          "Duplicate firing on thank-you page reloads",
          "Mismatch between form clicks and confirmed backend submissions",
          "Missing value or currency parameters in e-commerce checkouts",
        ],
      },
      {
        heading: "2. A Practical Pre-Launch Measurement Checklist",
        placeholderBody:
          "[Author draft slot] Walk through the baseline measurement foundation before increasing spend across Meta Ads, Google Ads, or TikTok Ads.",
        keyPoints: [
          "Define one clear primary conversion per business funnel",
          "Structure GTM containers cleanly with documented naming",
          "Verify browser and server-side event deduplication",
        ],
      },
      {
        heading: "3. Keeping Tracking Maintainable Over Time",
        placeholderBody:
          "[Author draft slot] Explain how lightweight documentation and periodic QA checks protect data quality whenever landing pages or checkouts change.",
        keyPoints: [
          "Test conversion triggers after every site or theme update",
          "Review key events monthly alongside actual CRM/order records",
        ],
      },
    ],
  },
  {
    slug: "structuring-b2b-outbound-without-damaging-domain-reputation",
    title: "Structuring B2B Outbound Without Damaging Your Brand or Domain",
    category: "Performance Marketing",
    status: "Draft Outline",
    readingTimeEstimate: "Template · Ready for author draft",
    summary:
      "Draft editorial outline on combining tight ICP research, verified contact data, secondary sending domains, and measured follow-ups across email and LinkedIn.",
    seoTitle:
      "Draft Outline: Structuring B2B Outbound Safely | Faizan Khokhar",
    seoDescription:
      "Editorial draft template covering ICP targeting, data verification, email deliverability, and policy-conscious LinkedIn outreach.",
    relatedServiceSlugs: [
      "lead-generation",
      "email-marketing",
      "linkedin-outreach",
    ],
    sections: [
      {
        heading: "1. Start With Tight ICP Criteria, Not List Size",
        placeholderBody:
          "[Author draft slot] Explain why smaller, carefully filtered lists consistently outperform broad unverified contact exports.",
        keyPoints: [
          "Define explicit exclusion rules alongside inclusion filters",
          "Validate sample batches before full enrichment",
        ],
      },
      {
        heading: "2. Protect Deliverability With Technical Hygiene",
        placeholderBody:
          "[Author draft slot] Cover domain isolation, DNS authentication (SPF, DKIM, DMARC), gradual warm-up, and conservative daily limits.",
        keyPoints: [
          "Never run cold sequences from your primary corporate domain",
          "Verify email addresses prior to campaign import",
        ],
      },
      {
        heading: "3. Respectful Messaging and Human Handoff",
        placeholderBody:
          "[Author draft slot] Detail how clear, concise messaging and automatic stop-on-reply rules keep email and LinkedIn outreach grounded in genuine conversation.",
        keyPoints: [
          "Client reviews and approves targeting and copy before launch",
          "Transition immediately to personal replies once a prospect responds",
        ],
      },
    ],
  },
  {
    slug: "simplifying-business-processes-before-automating",
    title: "Simplify the Process First: A Practical Guide to Business Automation",
    category: "Automation & Systems",
    status: "Draft Outline",
    readingTimeEstimate: "Template · Ready for author draft",
    summary:
      "Draft editorial outline on identifying high-friction operational handoffs, from lead routing to support workflows, and automating only what genuinely saves time.",
    seoTitle:
      "Draft Outline: Practical Business Automation Guide | Faizan Khokhar",
    seoDescription:
      "Editorial draft template on mapping workflows, avoiding unnecessary tool complexity, and building dependable CRM and operational automations.",
    relatedServiceSlugs: ["automation", "marketing-technology"],
    sections: [
      {
        heading: "1. Where Manual Work Actually Slows Teams Down",
        placeholderBody:
          "[Author draft slot] Identify repeatable operational tasks that benefit most from automation, such as lead capture routing, CRM syncing, and internal notifications.",
        keyPoints: [
          "Repetitive data copying between forms, sheets, and CRMs",
          "Delayed lead response caused by manual inbox sorting",
        ],
      },
      {
        heading: "2. Choosing Reliability Over Complexity",
        placeholderBody:
          "[Author draft slot] Explain how to design resilient workflows with clear fallback paths and sensible human review steps.",
        keyPoints: [
          "Keep integrations as direct and documented as possible",
          "Add clear error notifications so nothing fails silently",
        ],
      },
    ],
  },
  {
    slug: "preparing-clear-rfqs-for-china-supplier-sourcing",
    title: "Preparing Clear RFQs and Comparisons When Sourcing Products From China",
    category: "Global Sourcing",
    status: "Draft Outline",
    readingTimeEstimate: "Template · Ready for author draft",
    summary:
      "Draft editorial outline explaining how structured product specifications, standardized quote matrices, and disciplined sample reviews reduce sourcing friction.",
    seoTitle:
      "Draft Outline: Clear RFQs for China Product Sourcing | Faizan Khokhar",
    seoDescription:
      "Editorial draft template on preparing supplier RFQs, comparing manufacturer quotes fairly, and coordinating product samples from China.",
    relatedServiceSlugs: ["global-sourcing", "web-development"],
    sections: [
      {
        heading: "1. Why Vague Enquiries Produce Unreliable Quotes",
        placeholderBody:
          "[Author draft slot] Explain how missing dimensions, material specs, or packaging assumptions cause wide price discrepancies across manufacturers.",
        keyPoints: [
          "Prepare a concise spec sheet before approaching suppliers",
          "Clarify realistic initial order quantities upfront",
        ],
      },
      {
        heading: "2. Comparing Quotations Apples-to-Apples",
        placeholderBody:
          "[Author draft slot] Show how a structured comparison matrix highlights true unit cost, MOQ tiers, customization limits, and production lead times.",
        keyPoints: [
          "Separate product cost, customization/tooling, and packaging terms",
          "Track sample revisions systematically before ordering",
        ],
      },
    ],
  },
];

export function getInsightBySlug(slug: string): InsightArticle | undefined {
  return insightDrafts.find((article) => article.slug === slug);
}
