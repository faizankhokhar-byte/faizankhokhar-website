export type ServicePillarId =
  | "digital-growth"
  | "technology-automation"
  | "global-sourcing";

export interface ServicePillar {
  id: ServicePillarId;
  code: string;
  title: string;
  shortDescription: string;
  serviceSlugs: string[];
}

export interface WorkflowStep {
  step: string;
  title: string;
  detail: string;
}

export interface ServiceItem {
  slug: string;
  pillar: ServicePillarId;
  title: string;
  shortTitle: string;
  headline: string;
  summary: string;
  heroIntro: string;
  seoTitle: string;
  seoDescription: string;
  ctaText: string;
  visualType:
    | "performance-marketing"
    | "marketing-technology"
    | "email-marketing"
    | "lead-generation"
    | "web-development"
    | "automation"
    | "global-sourcing"
    | "social-media-management"
    | "linkedin-outreach";
  businessProblem: {
    heading: string;
    paragraphs: string[];
    painPoints: string[];
  };
  deliverables: {
    title: string;
    description: string;
  }[];
  workflow: WorkflowStep[];
  platformsNote?: string;
  platforms: string[];
  collaboration: {
    clientProvides: string[];
    howWeWork: string[];
  };
  complianceNote?: string;
  exampleSection: {
    badge: string;
    isIllustrative: boolean;
    title: string;
    description: string;
    highlights: string[];
    relatedPortfolioSlug?: string;
  };
  relatedServices: string[];
}

export const servicePillars: ServicePillar[] = [
  {
    id: "digital-growth",
    code: "A",
    title: "Digital Growth",
    shortDescription:
      "Paid acquisition, email and outbound systems, B2B lead research, social media foundations, and structured LinkedIn outreach built around commercial goals.",
    serviceSlugs: [
      "performance-marketing",
      "email-marketing",
      "lead-generation",
      "social-media-management",
      "linkedin-outreach",
    ],
  },
  {
    id: "technology-automation",
    code: "B",
    title: "Technology & Automation",
    shortDescription:
      "Reliable conversion tracking, analytics architecture, conversion-focused websites and storefronts, and practical business workflow automation.",
    serviceSlugs: ["marketing-technology", "web-development", "automation"],
  },
  {
    id: "global-sourcing",
    code: "C",
    title: "Global Product Sourcing",
    shortDescription:
      "Structured supplier research, quotation comparisons, sample coordination, and procurement support focused on China-based manufacturing.",
    serviceSlugs: ["global-sourcing"],
  },
];

export const services: ServiceItem[] = [
  {
    slug: "performance-marketing",
    pillar: "digital-growth",
    title: "Performance Marketing & Paid Acquisition",
    shortTitle: "Performance Marketing",
    headline: "Advertising strategies built around business outcomes.",
    summary:
      "Structured paid campaigns across Meta Ads, Google Ads, and TikTok Ads focused on qualified leads, conversions, and transparent performance reporting.",
    heroIntro:
      "I plan, structure, and manage paid acquisition campaigns that tie ad spend directly to commercial goals, connecting audience strategy, landing experience, and clean conversion data.",
    seoTitle: "Performance Marketing & Paid Acquisition | Faizan Khokhar",
    seoDescription:
      "Campaign strategy, audience targeting, lead generation, retargeting, and conversion-focused optimization across Meta Ads, Google Ads, and TikTok Ads.",
    ctaText: "Let’s Discuss Your Advertising Goals",
    visualType: "performance-marketing",
    businessProblem: {
      heading: "Why paid advertising often underperforms",
      paragraphs: [
        "Many businesses spend steadily on ads without knowing which campaigns genuinely contribute to qualified leads or profitable orders. Disconnected account structures, overlapping audiences, and incomplete tracking make it difficult to decide where to scale or cut spend.",
        "I treat paid acquisition as a system rather than isolated ad boosts, aligning campaign architecture, creative testing, landing pages, and conversion signals so every adjustment is grounded in real account data.",
      ],
      painPoints: [
        "Ad spend spread thinly across unstructured campaigns with unclear objectives",
        "Clicks and impressions reported without visibility into lead quality or sales impact",
        "Weak alignment between ad messaging, audience intent, and landing page experience",
        "Retargeting that repeats the same message instead of addressing buyer objections",
      ],
    },
    deliverables: [
      {
        title: "Campaign Strategy & Account Structure",
        description:
          "Clean account architecture organized by funnel stage, offer, and commercial objective so budgets stay controllable and readable.",
      },
      {
        title: "Audience Research & Targeting",
        description:
          "Intent-based keyword structures, custom audience segmentation, and structured testing across cold and warm buyer segments.",
      },
      {
        title: "Lead Generation Campaigns",
        description:
          "End-to-end acquisition campaigns designed to capture qualified enquiries with clear qualification steps and CRM handoff.",
      },
      {
        title: "Conversion-Focused Campaign Optimization",
        description:
          "Ongoing bid, budget, placement, and creative angle refinement guided by conversion quality rather than vanity metrics.",
      },
      {
        title: "Retargeting & Remarketing",
        description:
          "Thoughtful follow-up sequences for high-intent visitors, cart abandoners, and engaged prospects without fatiguing your audience.",
      },
      {
        title: "Performance Analysis & Reporting",
        description:
          "Clear, plain-English performance reviews covering spend, conversion trends, lessons learned, and next-cycle priorities.",
      },
    ],
    workflow: [
      {
        step: "01",
        title: "Audit & Commercial Alignment",
        detail:
          "Review margins, offer positioning, historical account data, and tracking readiness before allocating spend.",
      },
      {
        step: "02",
        title: "Account & Funnel Architecture",
        detail:
          "Build clean campaign structures, targeting segments, ad copy frameworks, and conversion event mapping.",
      },
      {
        step: "03",
        title: "Controlled Launch & Testing",
        detail:
          "Launch prioritized campaigns with structured creative and audience tests to gather reliable signal early.",
      },
      {
        step: "04",
        title: "Iterate & Report Clearly",
        detail:
          "Reallocate budget toward proven segments, refine messaging, and share practical reporting on what moved the needle.",
      },
    ],
    platforms: ["Meta Ads", "Google Ads", "TikTok Ads"],
    collaboration: {
      clientProvides: [
        "Admin or partner access to ad accounts, pages, and existing analytics",
        "Clear offer details, unit economics, target geographies, and ideal customer profile",
        "Brand assets, product photography, or raw video clips for creative adaptation",
        "Feedback on lead quality and closed-deal signals to guide optimization",
      ],
      howWeWork: [
        "You retain full ownership of all ad accounts, billing methods, and historical data",
        "Tracking accuracy is verified before scaling spend so reporting remains trustworthy",
        "Regular structured updates keep campaign priorities and testing roadmaps transparent",
      ],
    },
    exampleSection: {
      badge: "Illustrative Concept Blueprint",
      isIllustrative: true,
      title: "Full-Funnel Acquisition & Tracking Alignment",
      description:
        "Paid acquisition works best when paired with clean server-side and client-side tracking. Review the Marketing Tracking & Automation concept to see how conversion signals feed directly into campaign decisions.",
      highlights: [
        "Separates prospecting and remarketing budgets for transparent acquisition costs",
        "Connects lead form and e-commerce conversion events back to ad platforms",
        "Establishes a repeatable weekly optimization and reporting cadence",
      ],
      relatedPortfolioSlug: "marketing-tracking-automation-implementation",
    },
    relatedServices: [
      "marketing-technology",
      "web-development",
      "email-marketing",
    ],
  },
  {
    slug: "marketing-technology",
    pillar: "technology-automation",
    title: "Marketing Technology & Analytics",
    shortTitle: "MarTech & Analytics",
    headline: "Reliable tracking. Better marketing decisions.",
    summary:
      "Accurate Google Tag Manager, GA4, Google Ads conversion tracking, Meta Pixel & Conversions API setup, and tracking audits so your numbers are dependable.",
    heroIntro:
      "I implement and audit measurement setups across web and e-commerce properties so marketing platforms receive accurate conversion signals and teams can make decisions with confidence.",
    seoTitle: "Marketing Technology & Analytics (GTM, GA4, CAPI) | Faizan Khokhar",
    seoDescription:
      "Google Tag Manager implementation, GA4 configuration, Google Ads conversion tracking, Meta Pixel and Conversions API, custom events, and tracking audits.",
    ctaText: "Improve Your Tracking Setup",
    visualType: "marketing-technology",
    businessProblem: {
      heading: "Decisions break down when tracking is unreliable",
      paragraphs: [
        "Browser privacy changes, duplicate tags, broken data layers, and unverified conversion triggers quietly distort campaign performance. When ad platforms optimize on incomplete or duplicated conversions, acquisition efficiency drops and reporting loses trust.",
        "I build structured, documented tracking architectures, verifying every tag, parameter, and deduplication rule before changes go live.",
      ],
      painPoints: [
        "Discrepancies between GA4, ad managers, and actual backend orders or enquiries",
        "Duplicate conversion firing or missing purchase values skewing bidding algorithms",
        "Unorganized tag containers filled with legacy scripts that slow down page loads",
        "No visibility into key micro-conversions such as form starts, checkout steps, or outbound clicks",
      ],
    },
    deliverables: [
      {
        title: "Google Tag Manager Implementation",
        description:
          "Clean, structured GTM containers with clear naming conventions, reusable variables, and organized trigger logic.",
      },
      {
        title: "GA4 Configuration",
        description:
          "Proper GA4 property setup including key events, referral exclusions, cross-domain tracking where needed, and clean reporting alignment.",
      },
      {
        title: "Google Ads Conversion Tracking",
        description:
          "Accurate primary and secondary conversion actions with dynamic values and clean attribution signals for bidding.",
      },
      {
        title: "Meta Pixel & Conversions API",
        description:
          "Browser and server-side event implementation with proper event matching parameters and deduplication setup.",
      },
      {
        title: "Custom Event Tracking",
        description:
          "Bespoke tracking for multi-step forms, lead submissions, booking widgets, file downloads, and key user interactions.",
      },
      {
        title: "E-commerce Measurement",
        description:
          "Full funnel tracking covering product views, add-to-cart, checkout initiation, and verified purchase events.",
      },
      {
        title: "Tracking Audits & Troubleshooting",
        description:
          "Diagnostic review of existing containers and pixels to uncover firing errors, missing parameters, and attribution gaps.",
      },
    ],
    workflow: [
      {
        step: "01",
        title: "Measurement Plan & Audit",
        detail:
          "Map business KPIs to exact site events and inspect existing GTM, GA4, and pixel configurations.",
      },
      {
        step: "02",
        title: "Data Layer & Event Spec",
        detail:
          "Define clean event names and parameters (value, currency, item details, event IDs) across key templates.",
      },
      {
        step: "03",
        title: "Implementation & Deduplication",
        detail:
          "Configure GTM tags, GA4 events, Google Ads conversions, and Meta Pixel/CAPI with strict testing.",
      },
      {
        step: "04",
        title: "QA Verification & Handover",
        detail:
          "Verify live payloads in preview and debug consoles and deliver concise documentation for your team.",
      },
    ],
    platforms: [
      "Google Tag Manager",
      "Google Analytics 4 (GA4)",
      "Google Ads Conversion Tracking",
      "Meta Pixel & Conversions API",
    ],
    collaboration: {
      clientProvides: [
        "Access to GTM, GA4, website CMS/codebase, and relevant ad managers",
        "List of key conversion actions (forms, checkouts, calls, or bookings)",
        "Any regional consent or cookie banner requirements in place on the site",
      ],
      howWeWork: [
        "Every tag change is tested in staging or preview mode before publishing",
        "Only verified, active tracking IDs are deployed, with no unused legacy snippets left behind",
        "You receive a plain-language tracking map documenting what each event measures",
      ],
    },
    exampleSection: {
      badge: "Case Study Concept",
      isIllustrative: true,
      title: "Marketing Tracking & Automation Implementation",
      description:
        "See how clean event instrumentation connects website behaviour, ad platform conversion feedback, and downstream operational workflows.",
      highlights: [
        "Unified event taxonomy across GA4, Google Ads, and Meta",
        "Verified deduplication between browser pixel and Conversions API events",
        "Eliminates guesswork before scaling paid media spend",
      ],
      relatedPortfolioSlug: "marketing-tracking-automation-implementation",
    },
    relatedServices: [
      "performance-marketing",
      "web-development",
      "automation",
    ],
  },
  {
    slug: "email-marketing",
    pillar: "digital-growth",
    title: "Email Marketing & Outbound Systems",
    shortTitle: "Email & Outbound",
    headline: "Build email systems that create opportunities.",
    summary:
      "Lifecycle email flows in Klaviyo and structured B2B outbound systems in Instantly, supported by clean segmentation, deliverability practices, and ongoing monitoring.",
    heroIntro:
      "I build both customer-retention email ecosystems and structured B2B outbound campaigns, focusing on inbox placement, relevant segmentation, and messaging that respects the recipient.",
    seoTitle: "Email Marketing & Outbound Systems (Klaviyo & Instantly) | Faizan Khokhar",
    seoDescription:
      "Klaviyo lifecycle flows and segmentation, Instantly cold email setup, sending infrastructure, deliverability management, and follow-up automation.",
    ctaText: "Build Your Email System",
    visualType: "email-marketing",
    businessProblem: {
      heading: "Why email channels fail to reach the inbox or convert",
      paragraphs: [
        "On the retention side, many e-commerce brands rely on sporadic blasts to their entire list without lifecycle flows for new subscribers, abandoned carts, or repeat buyers. On the outbound side, poorly configured sending domains and generic templates land directly in spam.",
        "I structure email as dependable revenue and pipeline infrastructure, pairing clean technical setup with thoughtful segmentation and clear messaging.",
      ],
      painPoints: [
        "Missing or under-built lifecycle flows leaving warm e-commerce traffic uncaptured",
        "Sending to unsegmented lists, increasing unsubscribes and weakening sender reputation",
        "Cold outbound launched from primary domains without authentication or warm-up discipline",
        "Inconsistent follow-ups and lack of visibility into bounce rates, reply quality, and deliverability",
      ],
    },
    deliverables: [
      {
        title: "Klaviyo Campaigns & Automated Flows",
        description:
          "Design and implementation of core lifecycle sequences (welcome, browse/cart abandonment, post-purchase, win-back) plus structured campaign calendars.",
      },
      {
        title: "Customer Segmentation",
        description:
          "Behavioral and engagement-based segments so subscribers receive relevant messages while protecting domain health.",
      },
      {
        title: "Instantly Campaign Configuration",
        description:
          "Structured workspace setup, campaign scheduling, inbox rotation, and clean prospect import workflows in Instantly.",
      },
      {
        title: "Cold Email Sequences",
        description:
          "Concise, plain-text B2B email sequences built around clear business relevance rather than pushy templates.",
      },
      {
        title: "Sending Infrastructure & Deliverability Management",
        description:
          "Domain and mailbox planning, SPF/DKIM/DMARC alignment, sending limits, warm-up hygiene, and inbox health monitoring.",
      },
      {
        title: "Follow-Up Automation & Performance Monitoring",
        description:
          "Structured follow-up cadence, reply routing workflows, and regular reviews of deliverability, engagement, and response patterns.",
      },
    ],
    workflow: [
      {
        step: "01",
        title: "Channel & Infrastructure Audit",
        detail:
          "Review current sending domains, DNS records, list hygiene, and platform setup (Klaviyo or Instantly).",
      },
      {
        step: "02",
        title: "Technical Setup & Segmentation",
        detail:
          "Configure authentication, sending accounts, data integrations, and audience segments.",
      },
      {
        step: "03",
        title: "Flow & Sequence Build",
        detail:
          "Write, structure, and test lifecycle flows or B2B outbound sequences with clear review checkpoints.",
      },
      {
        step: "04",
        title: "Monitor Deliverability & Refine",
        detail:
          "Track bounce rates, placement indicators, and engagement signals to refine messaging and cadence.",
      },
    ],
    platforms: ["Klaviyo", "Instantly"],
    collaboration: {
      clientProvides: [
        "Access to DNS/domain settings, Klaviyo or Instantly workspaces, and storefront/CRM integrations",
        "Approved brand voice, core offers, and product or service positioning",
        "Approval on all outbound copy, prospect lists, and compliance requirements before sending",
      ],
      howWeWork: [
        "Primary corporate domains are protected when building cold outbound infrastructure",
        "Deliverability and recipient relevance take priority over high-volume blasting",
        "All sequences are reviewed and approved by you prior to activation",
      ],
    },
    exampleSection: {
      badge: "Case Study Concept",
      isIllustrative: true,
      title: "B2B Lead Generation & Outbound System",
      description:
        "Explore how verified prospect data, secondary sending infrastructure, and multi-step follow-up workflows fit together cleanly.",
      highlights: [
        "Structured domain setup and inbox health discipline before launch",
        "Segmented messaging aligned with specific buyer roles and industries",
        "Clean handoff of positive replies into your sales workflow",
      ],
      relatedPortfolioSlug: "b2b-lead-generation-outbound-system",
    },
    relatedServices: [
      "lead-generation",
      "linkedin-outreach",
      "web-development",
    ],
  },
  {
    slug: "lead-generation",
    pillar: "digital-growth",
    title: "Lead Generation & Sales Intelligence",
    shortTitle: "Lead Generation",
    headline: "Find the right prospects. Build better pipelines.",
    summary:
      "Structured B2B prospect research, ICP definition, data enrichment, verification, and segmentation using Apollo.io, Clay, and targeted research workflows.",
    heroIntro:
      "I help B2B teams move beyond scraped, outdated contact lists by building clean, verified, segmented prospect pipelines tailored to your ideal customer profile.",
    seoTitle: "B2B Lead Generation & Sales Intelligence | Faizan Khokhar",
    seoDescription:
      "Ideal customer profile research, B2B prospect sourcing, contact enrichment, email verification, and prospecting workflows using Apollo.io and Clay.",
    ctaText: "Build Your Lead Pipeline",
    visualType: "lead-generation",
    businessProblem: {
      heading: "Outbound and sales teams stall when data quality is poor",
      paragraphs: [
        "Even strong sales messaging underperforms when it goes to mismatched industries, wrong job titles, or invalid email addresses. High bounce rates damage domain reputation and waste hours of manual follow-up.",
        "I build repeatable research and enrichment workflows that filter accounts against clear commercial criteria before a single message is sent.",
      ],
      painPoints: [
        "Broad, unfiltered contact lists filled with irrelevant roles or inactive companies",
        "High email bounce rates caused by unverified or stale contact records",
        "Sales teams spending valuable time manually researching basic company context",
        "No clean segmentation by industry, company size, region, or buying trigger",
      ],
    },
    deliverables: [
      {
        title: "Ideal Customer Profile (ICP) Research",
        description:
          "Translating your commercial goals into concrete firmographic, role-based, and contextual targeting filters.",
      },
      {
        title: "Target Market Identification",
        description:
          "Mapping reachable account segments across priority geographies, industries, and company sizes.",
      },
      {
        title: "B2B Prospect Sourcing",
        description:
          "Structured account and decision-maker sourcing aligned to agreed inclusion and exclusion criteria.",
      },
      {
        title: "Contact & Company Research",
        description:
          "Gathering relevant company context so outreach teams can communicate with substance rather than generic scripts.",
      },
      {
        title: "Data Enrichment & Verification",
        description:
          "Multi-step enrichment and contact verification to reduce invalid addresses and clean up formatting before import.",
      },
      {
        title: "Lead Segmentation & Prospecting Workflows",
        description:
          "Organized, ready-to-use datasets and repeatable Clay/Apollo workflows structured for CRM, email, or LinkedIn outreach.",
      },
    ],
    workflow: [
      {
        step: "01",
        title: "ICP & Criteria Definition",
        detail:
          "Clarify target industries, geographies, company headcount, job titles, and disqualification rules.",
      },
      {
        step: "02",
        title: "Account & Contact Sourcing",
        detail:
          "Build targeted account lists and identify relevant decision-makers using structured search filters.",
      },
      {
        step: "03",
        title: "Enrichment & Verification",
        detail:
          "Enrich company attributes, normalize fields, deduplicate records, and verify contact validity.",
      },
      {
        step: "04",
        title: "Segmented Delivery & Handoff",
        detail:
          "Deliver clean, categorized lists ready for your CRM, Instantly email sequences, or LinkedIn workflow.",
      },
    ],
    platforms: ["Apollo.io", "Clay", "Targeted B2B Research Tools"],
    complianceNote:
      "Note on expectations: Lead research and data enrichment improve targeting accuracy and pipeline hygiene, but no ethical provider can guarantee specific reply rates, meetings, or closed sales.",
    collaboration: {
      clientProvides: [
        "Clear definition of your offer, best-fit customer traits, and target regions",
        "Any existing exclusion lists (current clients, competitors, or do-not-contact domains)",
        "Preferred export format or CRM field structure",
      ],
      howWeWork: [
        "A small sample batch is reviewed and approved before building full prospect lists",
        "Every dataset is deduplicated and structured for clean personalization variables",
        "Transparent sourcing criteria ensure you understand why each account was included",
      ],
    },
    exampleSection: {
      badge: "Case Study Concept",
      isIllustrative: true,
      title: "B2B Lead Generation & Outbound System",
      description:
        "Review how ICP filtering, multi-source enrichment, and list segmentation connect seamlessly to outbound email and sales workflows.",
      highlights: [
        "Sample-first validation prevents wasted research credits",
        "Clean normalization of company names, roles, and verified emails",
        "Segmented tables built for tailored outbound messaging",
      ],
      relatedPortfolioSlug: "b2b-lead-generation-outbound-system",
    },
    relatedServices: [
      "email-marketing",
      "linkedin-outreach",
      "automation",
    ],
  },
  {
    slug: "web-development",
    pillar: "technology-automation",
    title: "Web Development & E-commerce",
    shortTitle: "Web & E-commerce",
    headline: "Digital experiences designed around your business.",
    summary:
      "Shopify storefronts, WordPress business websites, theme customization, focused landing pages, and usability improvements built to support real business goals.",
    heroIntro:
      "I build clean, fast, commercially practical websites and e-commerce stores on Shopify and WordPress, structured so visitors understand your offer quickly and can take action effortlessly.",
    seoTitle: "Web Development & E-commerce (Shopify & WordPress) | Faizan Khokhar",
    seoDescription:
      "Shopify store development, WordPress website development, theme customization, landing pages, website redesigns, and usability improvements.",
    ctaText: "Discuss Your Website",
    visualType: "web-development",
    businessProblem: {
      heading: "When a website slows growth instead of supporting it",
      paragraphs: [
        "A slow, cluttered, or confusing website undermines every dollar spent on marketing and outreach. Visitors struggle to find essential information on mobile, checkout friction causes drop-offs, and teams depend on developers for minor content updates.",
        "I focus on clear information architecture, responsive layouts, dependable CMS/e-commerce configuration, and clean technical foundations that integrate smoothly with your analytics and marketing stack.",
      ],
      painPoints: [
        "Outdated layouts that fail to build credibility with international buyers",
        "Poor mobile readability, cluttered product pages, or friction-heavy checkout flows",
        "Landing pages disconnected from paid ad messaging and conversion tracking",
        "Bloated themes and unnecessary plugins slowing down site speed and maintenance",
      ],
    },
    deliverables: [
      {
        title: "Shopify Store Development",
        description:
          "Structured e-commerce storefronts with clean navigation, clear product page hierarchy, collections, and essential store settings.",
      },
      {
        title: "WordPress Website Development",
        description:
          "Maintainable business websites built with clean structure, responsive templates, and easy content editing for your team.",
      },
      {
        title: "Theme Customization",
        description:
          "Tailored layout, styling, and section refinements so your storefront or site reflects your brand without fragile hacks.",
      },
      {
        title: "Focused Landing Pages",
        description:
          "Purpose-built campaign and service landing pages designed for clarity, speed, and conversion tracking readiness.",
      },
      {
        title: "E-commerce Setup & Website Redesign",
        description:
          "Catalog organization, payment/shipping configuration support, and full visual/structural refreshes of existing sites.",
      },
      {
        title: "Performance & Usability Improvements",
        description:
          "Asset optimization, mobile layout fixes, navigation simplification, and technical cleanup on existing Shopify or WordPress builds.",
      },
    ],
    workflow: [
      {
        step: "01",
        title: "Discovery & Site Structure",
        detail:
          "Define business goals, target audience journeys, sitemap, and required integrations.",
      },
      {
        step: "02",
        title: "Layout & Content Alignment",
        detail:
          "Establish visual hierarchy, responsive page layouts, and scannable copy blocks before full build.",
      },
      {
        step: "03",
        title: "Development & Configuration",
        detail:
          "Build templates, configure Shopify/WordPress settings, optimize assets, and connect tracking.",
      },
      {
        step: "04",
        title: "QA Testing & Launch Handover",
        detail:
          "Test across desktop and mobile viewports, verify forms and checkout paths, and walk your team through ongoing edits.",
      },
    ],
    platforms: ["Shopify", "WordPress"],
    collaboration: {
      clientProvides: [
        "Brand logo, core brand guidelines (if available), and product or service information",
        "Domain, hosting (for WordPress), or Shopify store account ownership",
        "Product photography, pricing, and legal/shipping policies for e-commerce builds",
      ],
      howWeWork: [
        "Built on platforms your team can genuinely maintain after launch",
        "Designed mobile-first with clean visual hierarchy and conversion clarity",
        "Ready for GA4, GTM, and pixel tracking from day one",
      ],
    },
    exampleSection: {
      badge: "Case Study Concept",
      isIllustrative: true,
      title: "E-commerce Website Development",
      description:
        "Walk through the architecture, storefront hierarchy, and conversion-readiness deliverables behind a modern e-commerce build.",
      highlights: [
        "Clear collection structure and mobile-friendly product detail pages",
        "Streamlined cart and checkout setup with clean analytics hooks",
        "Focused on maintainability and fast page loading",
      ],
      relatedPortfolioSlug: "ecommerce-website-development",
    },
    relatedServices: [
      "marketing-technology",
      "performance-marketing",
      "email-marketing",
    ],
  },
  {
    slug: "automation",
    pillar: "technology-automation",
    title: "Business Automation & AI Solutions",
    shortTitle: "Business Automation",
    headline: "Make your business work smarter.",
    summary:
      "Practical workflow design, CRM automation, AI chatbot development, lead capture and routing, automated notifications, and third-party system integrations.",
    heroIntro:
      "I design and implement business automations that remove repetitive manual handoffs, connecting your forms, CRM, support channels, and internal tools into reliable everyday workflows.",
    seoTitle: "Business Automation & AI Solutions | Faizan Khokhar",
    seoDescription:
      "Workflow design, CRM automation, AI chatbot development, lead capture and routing, automated notifications, data synchronization, and third-party integrations.",
    ctaText: "Explore Automation Opportunities",
    visualType: "automation",
    businessProblem: {
      heading: "Manual admin work quietly slows down growing teams",
      paragraphs: [
        "As enquiries, orders, and tools multiply, teams often end up copying data between spreadsheets, inboxes, and CRMs by hand. Leads wait too long for a response, follow-ups slip through the cracks, and simple reporting eats up hours every week.",
        "I start by simplifying the underlying business process first, then automate the repeatable steps with clear error handling so your team spends time on work that actually needs human judgment.",
      ],
      painPoints: [
        "Website and ad leads sitting in inboxes without timely routing or CRM updates",
        "Manual copy-pasting of customer details across disconnected software tools",
        "Repetitive customer questions consuming support capacity around the clock",
        "Fragile ad-hoc setups with no visibility when a step fails",
      ],
    },
    deliverables: [
      {
        title: "Workflow Design & Implementation",
        description:
          "Mapping manual bottlenecks and building structured, maintainable automated workflows tailored to how your team operates.",
      },
      {
        title: "CRM Automation",
        description:
          "Automated deal creation, pipeline stage updates, task assignments, and follow-up reminders inside your CRM.",
      },
      {
        title: "AI Chatbot Development",
        description:
          "Focused, guarded AI assistants designed to answer common customer questions, capture structured enquiries, and escalate cleanly to humans.",
      },
      {
        title: "Lead Capture & Routing",
        description:
          "Instant routing of incoming leads from forms, ads, or chat into the right pipeline with immediate team alerts.",
      },
      {
        title: "Automated Notifications & Data Synchronization",
        description:
          "Keeping records consistent across tools and sending timely internal alerts when key business events occur.",
      },
      {
        title: "Customer Support Workflows & Third-Party Integrations",
        description:
          "Connecting helpdesk, email, booking, and operational apps via clean APIs and webhooks to streamline service delivery.",
      },
    ],
    workflow: [
      {
        step: "01",
        title: "Process Mapping & Bottleneck Review",
        detail:
          "Document current manual steps, data sources, edge cases, and commercial priorities.",
      },
      {
        step: "02",
        title: "Workflow & Integration Architecture",
        detail:
          "Select the cleanest integration approach suited to your existing stack while avoiding unnecessary tool bloat.",
      },
      {
        step: "03",
        title: "Build, Guardrails & Testing",
        detail:
          "Implement workflows and AI guardrails, test edge cases, and configure clear failure alerts.",
      },
      {
        step: "04",
        title: "Deployment & Team Documentation",
        detail:
          "Roll out cleanly with simple documentation so your team understands how each automation behaves.",
      },
    ],
    platformsNote:
      "Tooling is selected based on your existing stack, APIs, security requirements, and budget rather than forcing a one-size-fits-all platform.",
    platforms: [
      "Existing CRM & Helpdesk APIs",
      "Webhook & Third-Party App Integrations",
      "Structured AI Assistant Workflows",
    ],
    collaboration: {
      clientProvides: [
        "Walkthrough of the current manual process and examples of typical inputs/outputs",
        "API or admin access to the business tools involved in the workflow",
        "Clear rules for human escalation, tone, and data handling (especially for AI chat)",
      ],
      howWeWork: [
        "Every automation starts with business value. We don’t automate broken processes.",
        "Clear fallback paths ensure no lead or customer enquiry is silently dropped",
        "Documentation is delivered alongside every active workflow",
      ],
    },
    exampleSection: {
      badge: "Case Study Concept",
      isIllustrative: true,
      title: "Marketing Tracking & Automation Implementation",
      description:
        "See how automated lead routing, CRM synchronization, and internal notifications complement a clean digital marketing foundation.",
      highlights: [
        "Instant lead capture-to-CRM syncing with structured field mapping",
        "Clear notification rules so enquiries receive timely human follow-up",
        "Built for maintainability and operational clarity",
      ],
      relatedPortfolioSlug: "marketing-tracking-automation-implementation",
    },
    relatedServices: [
      "marketing-technology",
      "lead-generation",
      "web-development",
    ],
  },
  {
    slug: "global-sourcing",
    pillar: "global-sourcing",
    title: "Global Product Sourcing & Procurement",
    shortTitle: "Global Sourcing",
    headline: "Connect your business with global supply opportunities.",
    summary:
      "Product and manufacturer research, supplier communication, quotation comparisons, price negotiation support, and sample coordination focused on China.",
    heroIntro:
      "I help businesses evaluate product opportunities and work through supplier research, structured quotation comparisons, and sample coordination with manufacturers, primarily in China.",
    seoTitle: "Global Product Sourcing & Procurement (China Focus) | Faizan Khokhar",
    seoDescription:
      "Product research, supplier and manufacturer research, quotation comparisons, price negotiation support, sample coordination, and procurement support focused on China.",
    ctaText: "Discuss Your Sourcing Requirements",
    visualType: "global-sourcing",
    businessProblem: {
      heading: "Navigating overseas suppliers requires structure and clarity",
      paragraphs: [
        "Finding reliable manufacturers is rarely as simple as messaging the first listing on a supplier directory. Specifications get misunderstood, quotes arrive in inconsistent formats, MOQs and lead times vary widely, and communication slows down across time zones.",
        "I bring organized commercial discipline to early-stage and ongoing sourcing, helping you compare options apples-to-apples, clarify product specifications, and coordinate samples systematically.",
      ],
      painPoints: [
        "Time lost sorting through trading intermediaries versus genuine manufacturers",
        "Inconsistent supplier quotes that hide differences in materials, packaging, or MOQs",
        "Unclear specification sheets leading to unexpected sample revisions",
        "Disorganized supplier communication across multiple threads and spreadsheets",
      ],
    },
    deliverables: [
      {
        title: "Product Research & Identification",
        description:
          "Structured research into product specifications, viable variations, and supplier availability aligned with your target market.",
      },
      {
        title: "Supplier & Manufacturer Research",
        description:
          "Shortlisting relevant China-based suppliers and manufacturers matched to your product category and order volume.",
      },
      {
        title: "Supplier Communication",
        description:
          "Clear, structured outreach and specification clarification with shortlisted suppliers to gather accurate answers.",
      },
      {
        title: "Quotation Comparisons",
        description:
          "Side-by-side comparison matrices normalizing unit costs, MOQs, lead times, customization options, and payment terms.",
      },
      {
        title: "Price Negotiation Support",
        description:
          "Commercially grounded negotiation support based on competing quotes, volume tiers, and specification adjustments.",
      },
      {
        title: "Sample & Procurement Coordination",
        description:
          "Coordinating sample specifications, feedback rounds, and supplier-side procurement communication cleanly.",
      },
    ],
    workflow: [
      {
        step: "01",
        title: "Product & Requirement Brief",
        detail:
          "Define product specs, target unit economics, target order quantities, and customization needs.",
      },
      {
        step: "02",
        title: "Supplier Shortlisting & Outreach",
        detail:
          "Identify candidate manufacturers in China and issue clear, standardized RFQ enquiries.",
      },
      {
        step: "03",
        title: "Quotation Matrix & Negotiation",
        detail:
          "Compare responses side by side, clarify spec gaps, and support commercial term negotiations.",
      },
      {
        step: "04",
        title: "Sample & Procurement Coordination",
        detail:
          "Coordinate sample requests, review feedback loops, and organize supplier details for your ordering decision.",
      },
    ],
    platforms: ["China Manufacturer & Supplier Sourcing Workflows"],
    complianceNote:
      "Scope clarity: This service covers product research, supplier identification, communication, quotation comparison, negotiation support, and sample/procurement coordination. It does not include freight forwarding, customs clearance, third-party physical inspections, or shipping services. Those remain handled directly by your chosen licensed logistics or inspection partners.",
    collaboration: {
      clientProvides: [
        "Product specifications, reference images, dimensions, materials, or target packaging details",
        "Estimated initial order quantity (MOQ expectations) and target landed-cost parameters",
        "Decision-making feedback on shortlisted quotes and received physical samples",
      ],
      howWeWork: [
        "Transparent supplier details and quote breakdowns so you maintain full commercial control",
        "Structured RFQ sheets reduce miscommunication before samples are produced",
        "Clear boundary between procurement coordination and external logistics/customs specialists",
      ],
    },
    exampleSection: {
      badge: "Illustrative Procurement Deliverable",
      isIllustrative: true,
      title: "Standardized Supplier RFQ & Comparison Sheet",
      description:
        "Every sourcing engagement is anchored by a clear comparison workbook rather than scattered chat messages, so you can weigh cost, MOQ, customization capability, and lead time calmly.",
      highlights: [
        "Side-by-side comparison of shortlisted suppliers on identical product specs",
        "Clear tracking of MOQ tiers, unit pricing, tooling fees, and production lead times",
        "Documented sample revision notes before committing to production quantities",
      ],
    },
    relatedServices: [
      "web-development",
      "performance-marketing",
      "automation",
    ],
  },
  {
    slug: "social-media-management",
    pillar: "digital-growth",
    title: "Social Media Setup & Management",
    shortTitle: "Social Media Management",
    headline:
      "Build a professional social presence that is ready to launch and grow.",
    summary:
      "Instagram account setup, profile optimization, visual direction, launch-grid concepts, Story Highlights, publishing calendars, and structured ongoing management.",
    heroIntro:
      "I help businesses establish a cohesive, credible Instagram presence from the ground up, combining clean visual direction, launch-ready grid planning, and practical ongoing management.",
    seoTitle: "Social Media Setup & Management (Instagram) | Faizan Khokhar",
    seoDescription:
      "Instagram account setup, profile optimization, visual direction, launch-grid design concepts, Story Highlights, publishing calendars, and ongoing social media management.",
    ctaText: "Discuss Your Social Media",
    visualType: "social-media-management",
    businessProblem: {
      heading: "An inconsistent social profile erodes trust before prospects enquire",
      paragraphs: [
        "Even when prospective customers discover your business through ads, referrals, or search, they frequently check your Instagram profile to gauge legitimacy. Incomplete bios, mismatched visuals, unorganized highlights, and long gaps between posts make an active business look inactive.",
        "I build a structured, recognizable foundation first, then support consistent publishing and profile upkeep with realistic, sustainable workflows.",
      ],
      painPoints: [
        "New or neglected Instagram accounts lacking clear bio positioning and visual cohesion",
        "Ad-hoc posting with no content pillars, publishing cadence, or visual consistency",
        "Missing Story Highlights that fail to answer basic buyer questions quickly",
        "Unrealistic agency promises about overnight virality instead of steady brand credibility",
      ],
    },
    deliverables: [
      {
        title: "Instagram Account Setup & Profile Optimization",
        description:
          "Clean business/creator account setup, bio positioning, category selection, link-in-bio structure, and contact action buttons.",
      },
      {
        title: "Visual Direction & Content Planning",
        description:
          "Cohesive typography, color usage, layout templates, and practical content pillars aligned with your brand and audience.",
      },
      {
        title: "Launch-Grid Post Concepts & Design",
        description:
          "A curated initial grid of static and carousel post concepts so new visitors immediately understand what you offer.",
      },
      {
        title: "Story Highlights Planning & Covers",
        description:
          "Structured Story Highlight categories (e.g., About, Products/Services, Process, FAQs) paired with clean, on-brand cover icons.",
      },
      {
        title: "Publishing Calendar",
        description:
          "Organized monthly content schedule mapping topics, formats, captions, visual assets, and review dates.",
      },
      {
        title: "Ongoing Social Media Management",
        description:
          "Structured ongoing support covering content planning, posting coordination, profile upkeep, engagement workflow guidelines, and practical performance reviews.",
      },
    ],
    workflow: [
      {
        step: "01",
        title: "Brand & Audience Review",
        detail:
          "Align on brand identity, target audience, core messages, and competitor landscape.",
      },
      {
        step: "02",
        title: "Profile & Visual System",
        detail:
          "Optimize bio and profile structure, define visual direction, and design Story Highlight covers.",
      },
      {
        step: "03",
        title: "Launch Grid & Calendar",
        detail:
          "Create launch-grid post concepts, captions, and a clear publishing schedule for client review.",
      },
      {
        step: "04",
        title: "Ongoing Coordination & Review",
        detail:
          "Coordinate scheduled publishing, maintain profile hygiene, support engagement workflows, and review insights regularly.",
      },
    ],
    platforms: ["Instagram"],
    complianceNote:
      "Scope & expectations: Ongoing management can cover content planning, posting coordination, profile upkeep, engagement workflow, and practical performance reporting. I focus on consistency and brand quality, and I do not promise guaranteed follower counts or viral reach.",
    collaboration: {
      clientProvides: [
        "Brand logo, color palette/fonts (if existing), and raw product or behind-the-scenes media",
        "Key business updates, launches, offers, and FAQ details",
        "Timely review and approval of monthly content calendars before scheduling",
      ],
      howWeWork: [
        "You retain full ownership of your Instagram account and content assets",
        "Every batch of posts and captions is shared for review ahead of publishing",
        "Reporting focuses on clear observations and practical next-month content adjustments",
      ],
    },
    exampleSection: {
      badge: "Illustrative Example (Not a Client Result)",
      isIllustrative: true,
      title: "Illustrative Instagram Profile & Launch-Grid Mockup",
      description:
        "The interactive mockup above demonstrates how a cohesive bio, structured Story Highlights, and balanced 9-post launch grid work together to create an immediately credible brand presence. This is a fictional illustrative example created specifically for this website.",
      highlights: [
        "Clear value-first bio paired with a structured link and contact actions",
        "Organized Story Highlights covering core offers, process, and FAQs",
        "Balanced grid alternating brand positioning, educational carousels, and offer clarity",
      ],
    },
    relatedServices: [
      "performance-marketing",
      "web-development",
      "email-marketing",
    ],
  },
  {
    slug: "linkedin-outreach",
    pillar: "digital-growth",
    title: "LinkedIn Outreach & Sales Development",
    shortTitle: "LinkedIn Outreach",
    headline:
      "Create a more structured way to find and start conversations with prospects.",
    summary:
      "LinkedIn Sales Navigator targeting, account research, Dripify campaign setup, personalized connection and follow-up messaging, and structured campaign review.",
    heroIntro:
      "I help B2B founders and sales teams build an organized, respectful LinkedIn outreach process, combining Sales Navigator targeting, clear messaging approval, and disciplined Dripify workflows.",
    seoTitle: "LinkedIn Outreach & Sales Development (Sales Navigator & Dripify) | Faizan Khokhar",
    seoDescription:
      "LinkedIn Sales Navigator setup, prospect research, Dripify campaign configuration, personalized messaging, follow-up workflows, and campaign review.",
    ctaText: "Discuss Your LinkedIn Outreach",
    visualType: "linkedin-outreach",
    businessProblem: {
      heading: "Unstructured LinkedIn outreach wastes time and alienates buyers",
      paragraphs: [
        "Many teams know their buyers are active on LinkedIn, yet outreach falls into one of two traps: sporadic manual messaging that stops whenever work gets busy, or aggressive pitch-slaps that damage brand reputation.",
        "I build a measured, well-organized outreach system with tight targeting filters, conversational messaging approved by you, and sensible pacing that respects platform rules.",
      ],
      painPoints: [
        "Broad Sales Navigator searches pulling in mismatched roles and regions",
        "Generic, overly salesy connection notes that prospects ignore immediately",
        "No consistent follow-up cadence once a prospect accepts a connection request",
        "Lack of campaign organization and visibility into what targeting or messaging resonates",
      ],
    },
    deliverables: [
      {
        title: "LinkedIn Sales Navigator Setup & Search Criteria",
        description:
          "Structured lead and account search lists using layered filters (role, seniority, industry, headcount, geography, exclusions).",
      },
      {
        title: "Prospect & Account Research",
        description:
          "Reviewing search lists to filter out poor-fit contacts so campaigns stay focused on relevant decision-makers.",
      },
      {
        title: "Dripify Campaign Setup",
        description:
          "Clean campaign configuration, conservative daily limits, working-hour scheduling, and clear step logic inside Dripify.",
      },
      {
        title: "Personalized Message & Connection-Request Drafting",
        description:
          "Natural, respectful connection notes and conversation-starting messages written around genuine buyer context.",
      },
      {
        title: "Follow-Up Workflow Design",
        description:
          "Multi-step follow-up sequences that automatically pause the moment a prospect replies so human conversation takes over.",
      },
      {
        title: "Campaign Organization & Performance Review",
        description:
          "Structured campaign naming, segment tracking, and periodic reviews of acceptance and conversation patterns to refine targeting.",
      },
    ],
    workflow: [
      {
        step: "01",
        title: "ICP & Sales Navigator Filters",
        detail:
          "Build precise Sales Navigator search criteria and review sample prospect lists together.",
      },
      {
        step: "02",
        title: "Messaging Draft & Client Approval",
        detail:
          "Draft connection requests and follow-up messages for your explicit sign-off before anything runs.",
      },
      {
        step: "03",
        title: "Dripify Workflow Configuration",
        detail:
          "Configure paced, policy-conscious sequences with automatic reply-stop conditions.",
      },
      {
        step: "04",
        title: "Human Handoff & Iteration",
        detail:
          "You or your team handle live replies personally while we review campaign signals and refine lists.",
      },
    ],
    platforms: ["LinkedIn Sales Navigator", "Dripify"],
    complianceNote:
      "Policy & expectation notice: You review and approve all targeting criteria and messaging before activation. Outreach workflows are designed to stay paced and aligned with LinkedIn and applicable tool policies. Because human buyers decide whether to respond, I do not promise specific meeting counts, reply rates, or closed sales.",
    collaboration: {
      clientProvides: [
        "Active LinkedIn profile and LinkedIn Sales Navigator / Dripify access as agreed",
        "Approval on target audience lists, exclusions, and every message in the sequence",
        "Prompt human follow-up once a prospect replies positively",
      ],
      howWeWork: [
        "Nothing launches without your written sign-off on both targeting and copy",
        "Sequences pause automatically on reply so conversations stay authentically human",
        "Conservative daily pacing protects account standing and brand reputation",
      ],
    },
    exampleSection: {
      badge: "Illustrative Workflow (Fictional Example Only)",
      isIllustrative: true,
      title: "Structured LinkedIn Sales Development Flow",
      description:
        "The visual diagram above illustrates a typical Sales Navigator → Approval → Dripify → Human Conversation workflow using fictional structural steps, with no real personal profiles or fabricated prospect data.",
      highlights: [
        "Explicit client sign-off gate between prospect filtering and sequence launch",
        "Conservative pacing and automatic stop-on-reply guardrails",
        "Clean handoff into direct human dialogue and CRM tracking",
      ],
      relatedPortfolioSlug: "b2b-lead-generation-outbound-system",
    },
    relatedServices: [
      "lead-generation",
      "email-marketing",
      "automation",
    ],
  },
];

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return services.find((service) => service.slug === slug);
}

export function getServicesByPillar(pillarId: ServicePillarId): ServiceItem[] {
  return services.filter((service) => service.pillar === pillarId);
}

export function getPillarById(pillarId: ServicePillarId): ServicePillar {
  const found = servicePillars.find((pillar) => pillar.id === pillarId);
  if (!found) {
    throw new Error(`Unknown pillar: ${pillarId}`);
  }
  return found;
}
