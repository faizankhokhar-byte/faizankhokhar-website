export interface CaseStudy {
  slug: string;
  title: string;
  category: string;
  statusLabel: string;
  isConcept: boolean;
  summary: string;
  seoTitle: string;
  seoDescription: string;
  challenge: string[];
  objectives: string[];
  role: {
    faizanScope: string[];
    teamOrClientScope: string[];
  };
  implementation: {
    phase: string;
    title: string;
    details: string;
  }[];
  deliverables: string[];
  tools: string[];
  verifiedOutcomesNote: string;
  verifiedOutcomes: string[];
  takeaways: string[];
  relatedServiceSlugs: string[];
  visualType: "outbound-system" | "ecommerce-build" | "tracking-automation";
}

export const caseStudies: CaseStudy[] = [
  {
    slug: "b2b-lead-generation-outbound-system",
    title: "B2B Lead Generation & Outbound System",
    category: "Digital Growth · Outbound Architecture",
    statusLabel: "Concept Case Study · Process & Deliverables",
    isConcept: true,
    summary:
      "A structured B2B prospecting and outbound framework connecting ICP definition, data enrichment, deliverability-safe email sequences, and LinkedIn outreach coordination.",
    seoTitle: "B2B Lead Generation & Outbound System (Concept) | Faizan Khokhar",
    seoDescription:
      "Concept case study outlining the architecture, deliverables, and workflow behind a structured B2B lead generation and outbound email/LinkedIn system.",
    challenge: [
      "Many B2B service and product companies depend heavily on referrals and struggle to create a consistent, repeatable way to start conversations with qualified international buyers.",
      "Common failure points include unverified contact lists, sending cold campaigns from a primary corporate domain, and disconnected follow-ups across email and LinkedIn.",
    ],
    objectives: [
      "Define clear, filterable Ideal Customer Profile (ICP) criteria across target industries, roles, and geographies",
      "Build a repeatable prospect sourcing, enrichment, and email verification workflow",
      "Configure isolated sending infrastructure with proper authentication and conservative pacing",
      "Align messaging across cold email and LinkedIn outreach with clean human handoff on reply",
    ],
    role: {
      faizanScope: [
        "ICP translation into structured search and exclusion criteria",
        "Prospect sourcing, enrichment, and verification workflow design",
        "Sending infrastructure planning, DNS authentication review, and Instantly setup",
        "Sales Navigator search organization, Dripify workflow design, and sequence drafting",
      ],
      teamOrClientScope: [
        "Commercial sign-off on offer positioning, target segments, and exclusion lists",
        "Written approval on all outbound email and LinkedIn message copy",
        "Handling live discovery calls, proposals, and deal closing once prospects reply",
      ],
    },
    implementation: [
      {
        phase: "Phase 01",
        title: "ICP Filtering & Sample Validation",
        details:
          "Documented firmographic filters, job-title inclusions/exclusions, and validated a sample prospect sheet before scaling enrichment.",
      },
      {
        phase: "Phase 02",
        title: "Enrichment & Verification Pipeline",
        details:
          "Combined Apollo.io sourcing with Clay enrichment and verification checks to normalize company names, remove duplicates, and strip invalid addresses.",
      },
      {
        phase: "Phase 03",
        title: "Deliverability & Campaign Configuration",
        details:
          "Set up dedicated outbound sending domains, verified SPF/DKIM/DMARC records, configured Instantly workspaces, and structured conservative sending schedules.",
      },
      {
        phase: "Phase 04",
        title: "Sequence Deployment & Reply Routing",
        details:
          "Aligned plain-text email sequences with a parallel Sales Navigator and Dripify outreach path, pausing automation automatically upon prospect reply.",
      },
    ],
    deliverables: [
      "Documented ICP & targeting specification sheet",
      "Cleaned, enriched, and verified segmented prospect tables",
      "Configured Instantly sending workspaces with warm-up & deliverability checklist",
      "Client-approved multi-step email & LinkedIn messaging framework",
      "Simple campaign tracking sheet for ongoing review",
    ],
    tools: ["Apollo.io", "Clay", "Instantly", "LinkedIn Sales Navigator", "Dripify"],
    verifiedOutcomesNote:
      "This entry is presented as a structured concept case study illustrating my methodology and deliverables. No confidential client identities or unverified outcome metrics are claimed here; verified client results will only be added with explicit written client authorization.",
    verifiedOutcomes: [],
    takeaways: [
      "Data quality and deliverability discipline do more for outbound consistency than high sending volume.",
      "Separating list approval and message sign-off from campaign launch prevents brand misalignment.",
      "Automation should initiate organized conversations, while humans own every real reply.",
    ],
    relatedServiceSlugs: [
      "lead-generation",
      "email-marketing",
      "linkedin-outreach",
    ],
    visualType: "outbound-system",
  },
  {
    slug: "ecommerce-website-development",
    title: "E-commerce Website Development",
    category: "Technology · Storefront Architecture",
    statusLabel: "Concept Case Study · Process & Deliverables",
    isConcept: true,
    summary:
      "A conversion-focused Shopify storefront blueprint covering clear catalog architecture, responsive product templates, usability cleanup, and lifecycle email/tracking readiness.",
    seoTitle: "E-commerce Website Development (Concept) | Faizan Khokhar",
    seoDescription:
      "Concept case study detailing the storefront architecture, theme customization, mobile UX, and analytics readiness process for e-commerce development.",
    challenge: [
      "Growing e-commerce brands often outgrow patchwork store templates: navigation becomes cluttered, mobile product pages bury essential buying details, and analytics tags are added inconsistently across apps.",
      "A storefront needs to communicate product value clearly, load smoothly on mobile devices, and stay easy for the internal team to update without constant developer intervention.",
    ],
    objectives: [
      "Simplify collection hierarchy and on-site navigation so shoppers reach products in fewer clicks",
      "Redesign product detail pages around clear imagery, key specifications, shipping clarity, and mobile ergonomics",
      "Configure clean theme sections that the client team can edit independently",
      "Prepare clean e-commerce tracking events and Klaviyo lifecycle integration hooks",
    ],
    role: {
      faizanScope: [
        "Information architecture, sitemap, and responsive layout planning",
        "Shopify theme customization, collection structure, and product template setup",
        "Mobile usability review, asset optimization, and checkout/navigation QA",
        "GA4 e-commerce measurement and Klaviyo event integration readiness",
      ],
      teamOrClientScope: [
        "Product photography, SKU catalog details, pricing, and brand policies",
        "Payment gateway, tax, and shipping carrier accounts owned directly by the merchant",
        "Final merchandising sign-off prior to storefront launch",
      ],
    },
    implementation: [
      {
        phase: "Phase 01",
        title: "Catalog & Navigation Architecture",
        details:
          "Structured collections, filters, and top-level navigation to mirror how real customers browse rather than internal SKU codes.",
      },
      {
        phase: "Phase 02",
        title: "Modular Theme Customization",
        details:
          "Built clean, reusable sections for homepage storytelling, product highlights, FAQs, and trust information without bloating the codebase.",
      },
      {
        phase: "Phase 03",
        title: "Mobile Checkout & Speed Hygiene",
        details:
          "Audited image sizing, removed redundant scripts, verified sticky/accessible mobile CTAs, and tested full cart-to-checkout flows.",
      },
      {
        phase: "Phase 04",
        title: "Analytics & Retention Readiness",
        details:
          "Verified view-item, add-to-cart, begin-checkout, and purchase signals alongside Klaviyo list capture and abandoned-cart flow triggers.",
      },
    ],
    deliverables: [
      "Responsive Shopify storefront with customized modular theme sections",
      "Organized collections, product page templates, and core policy pages",
      "Desktop and mobile usability QA checklist",
      "Verified e-commerce event tracking and Klaviyo integration foundation",
      "Short handover guide for day-to-day catalog and content edits",
    ],
    tools: ["Shopify", "Klaviyo", "Google Tag Manager", "Google Analytics 4 (GA4)"],
    verifiedOutcomesNote:
      "This entry is presented as a structured concept case study illustrating storefront methodology and deliverables. No fictional store names, fabricated conversion lifts, or unverified revenue figures are included.",
    verifiedOutcomes: [],
    takeaways: [
      "Clear product hierarchy and mobile readability remove friction far more reliably than flashy widgets.",
      "Designing the storefront alongside tracking and lifecycle email prevents costly retrofits later.",
      "A clean, maintainable theme lowers ongoing operational overhead for the business owner.",
    ],
    relatedServiceSlugs: [
      "web-development",
      "marketing-technology",
      "email-marketing",
    ],
    visualType: "ecommerce-build",
  },
  {
    slug: "marketing-tracking-automation-implementation",
    title: "Marketing Tracking & Automation Implementation",
    category: "Technology · Measurement & Operations",
    statusLabel: "Concept Case Study · Process & Deliverables",
    isConcept: true,
    summary:
      "An end-to-end measurement and lead-routing architecture linking GTM, GA4, Google Ads, Meta Conversions API, and automated CRM/notification workflows.",
    seoTitle: "Marketing Tracking & Automation Implementation (Concept) | Faizan Khokhar",
    seoDescription:
      "Concept case study showing how GTM, GA4, ad conversion tracking, Meta CAPI, and automated CRM lead routing connect into one reliable system.",
    challenge: [
      "Businesses running paid campaigns across multiple channels frequently deal with broken attribution: ad managers over-report or under-report conversions, GA4 events don’t match real enquiries, and submitted leads sit unattended in shared email inboxes.",
      "Without reliable tracking and fast internal routing, marketing budgets are optimized blindly and warm prospects cool off waiting for a response.",
    ],
    objectives: [
      "Establish a single, clean measurement specification across website forms and key conversion actions",
      "Implement GTM, GA4, Google Ads conversions, and Meta Pixel + Conversions API with deduplication",
      "Automate enquiry capture into the CRM with immediate structured alerts for the right team member",
      "Document the entire tracking and workflow stack for ongoing visibility",
    ],
    role: {
      faizanScope: [
        "Measurement audit, event taxonomy specification, and GTM container cleanup",
        "GA4 key event setup, Google Ads conversion actions, and Meta Pixel/CAPI configuration",
        "Lead capture, field normalization, CRM routing, and internal notification workflow build",
        "End-to-end debug verification and technical handover documentation",
      ],
      teamOrClientScope: [
        "Access to website CMS/codebase, GTM, GA4, ad accounts, and CRM workspace",
        "Confirmation of regional privacy/consent policies and internal lead assignment rules",
        "Ongoing sales follow-up once leads arrive in the CRM",
      ],
    },
    implementation: [
      {
        phase: "Phase 01",
        title: "Container Audit & Event Taxonomy",
        details:
          "Catalogued existing scripts, removed duplicate legacy tags, and defined standardized conversion events (form_start, generate_lead, cta_click).",
      },
      {
        phase: "Phase 02",
        title: "Multi-Platform Conversion Instrumentation",
        details:
          "Configured GTM triggers to fire verified conversions to GA4, Google Ads, and Meta Pixel/CAPI only after confirmed backend form success.",
      },
      {
        phase: "Phase 03",
        title: "Automated Lead Routing & Sync",
        details:
          "Connected enquiry payloads directly to CRM records with structured service tags, source parameters, and instant team notifications.",
      },
      {
        phase: "Phase 04",
        title: "Live QA & Documentation",
        details:
          "Validated payloads across preview modes, event debuggers, and test submissions, delivering a concise map of all active triggers and workflows.",
      },
    ],
    deliverables: [
      "Measurement plan & standardized event specification",
      "Cleaned Google Tag Manager container and GA4 configuration",
      "Verified Google Ads and Meta Pixel / Conversions API event setup",
      "Automated lead capture, CRM synchronization, and alert workflow",
      "Plain-English handover documentation and troubleshooting guide",
    ],
    tools: [
      "Google Tag Manager",
      "Google Analytics 4 (GA4)",
      "Google Ads",
      "Meta Pixel & Conversions API",
      "CRM & Webhook Integrations",
    ],
    verifiedOutcomesNote:
      "This entry is presented as a structured concept case study illustrating technical architecture and deliverables. Verified client performance numbers are intentionally omitted unless backed by authorized client data.",
    verifiedOutcomes: [],
    takeaways: [
      "Firing lead conversions strictly after server-confirmed submission eliminates false conversion inflation.",
      "Connecting tracking and operational routing turns marketing data into faster sales response.",
      "Clean documentation keeps measurement trustworthy as websites and campaigns evolve.",
    ],
    relatedServiceSlugs: [
      "marketing-technology",
      "automation",
      "performance-marketing",
    ],
    visualType: "tracking-automation",
  },
];

export function getCaseStudyBySlug(slug: string): CaseStudy | undefined {
  return caseStudies.find((study) => study.slug === slug);
}
