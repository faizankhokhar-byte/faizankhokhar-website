import Image from "next/image";
import {
  Activity,
  ArrowRight,
  Bell,
  Bookmark,
  CheckCircle2,
  Database,
  Filter,
  Grid3X3,
  Heart,
  Layers,
  Mail,
  MessageSquare,
  PauseCircle,
  Search,
  Send,
  ShieldCheck,
  Sliders,
  Sparkles,
  Tag,
  UserCheck,
  Workflow,
} from "lucide-react";
import type { ServiceItem } from "@/data/services";

interface ServiceVisualProps {
  visualType: ServiceItem["visualType"];
}

export function ServiceVisual({ visualType }: ServiceVisualProps) {
  if (visualType === "web-development") {
    return (
      <figure className="overflow-hidden rounded-2xl border border-[#DCE3EB] bg-white shadow-xs">
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#F5F7FA]">
          <Image
            src="/images/web-ecommerce.jpg"
            alt="Minimal modern studio desk with laptop and tablet showing clean geometric storefront wireframe blocks and neutral brand swatches"
            fill
            sizes="(max-width: 1024px) 100vw, 560px"
            className="object-cover"
          />
        </div>
        <figcaption className="flex items-center justify-between border-t border-[#DCE3EB] bg-[#F5F7FA] px-5 py-3 text-xs text-[#667085]">
          <span>Shopify &amp; WordPress architecture focused on clarity and speed</span>
          <span className="font-medium text-[#101828]">Editorial visual</span>
        </figcaption>
      </figure>
    );
  }

  if (visualType === "global-sourcing") {
    return (
      <figure className="overflow-hidden rounded-2xl border border-[#DCE3EB] bg-white shadow-xs">
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#F5F7FA]">
          <Image
            src="/images/global-sourcing.jpg"
            alt="Overhead studio inspection desk showing material swatches, unbranded packaging prototypes, digital calipers, and technical specification sheet"
            fill
            sizes="(max-width: 1024px) 100vw, 560px"
            className="object-cover"
          />
        </div>
        <figcaption className="flex items-center justify-between border-t border-[#DCE3EB] bg-[#F5F7FA] px-5 py-3 text-xs text-[#667085]">
          <span>Specification clarity, supplier comparison &amp; sample coordination</span>
          <span className="font-medium text-[#101828]">China focus</span>
        </figcaption>
      </figure>
    );
  }

  if (visualType === "social-media-management") {
    const highlights = [
      { label: "About", icon: Sparkles },
      { label: "Services", icon: Layers },
      { label: "Process", icon: Workflow },
      { label: "FAQs", icon: MessageSquare },
    ];

    const gridPosts = [
      {
        tag: "Brand Positioning",
        title: "Clear value statement",
        bg: "bg-[#101828] text-white",
        accent: "text-[#5EEAD4]",
      },
      {
        tag: "Carousel · 01",
        title: "Buyer problem breakdown",
        bg: "bg-[#F5F7FA] text-[#101828]",
        accent: "text-[#0E8F81]",
      },
      {
        tag: "Product / Offer",
        title: "Core service overview",
        bg: "bg-[#ECFDFA] text-[#101828]",
        accent: "text-[#0E8F81]",
      },
      {
        tag: "Process",
        title: "4-step collaboration",
        bg: "bg-white text-[#101828]",
        accent: "text-[#475467]",
      },
      {
        tag: "Visual Anchor",
        title: "Clean studio detail",
        bg: "bg-[#1D2939] text-white",
        accent: "text-[#5EEAD4]",
      },
      {
        tag: "Educational",
        title: "Practical checklist",
        bg: "bg-[#F5F7FA] text-[#101828]",
        accent: "text-[#0E8F81]",
      },
      {
        tag: "FAQ Post",
        title: "Common client questions",
        bg: "bg-white text-[#101828]",
        accent: "text-[#475467]",
      },
      {
        tag: "Behind the Work",
        title: "Workflow transparency",
        bg: "bg-[#ECFDFA] text-[#101828]",
        accent: "text-[#0E8F81]",
      },
      {
        tag: "Enquiry CTA",
        title: "How to get started",
        bg: "bg-[#101828] text-white",
        accent: "text-[#5EEAD4]",
      },
    ];

    return (
      <div className="overflow-hidden rounded-2xl border border-[#DCE3EB] bg-white shadow-xs">
        <div className="flex items-center justify-between border-b border-[#DCE3EB] bg-[#F5F7FA] px-4 py-2.5 text-xs">
          <span className="font-semibold text-[#101828]">
            Instagram Launch-Grid Mockup
          </span>
          <span className="rounded-full border border-[#B8EFE6] bg-[#ECFDFA] px-2.5 py-0.5 text-[11px] font-medium text-[#0E8F81]">
            Illustrative example (not a client result)
          </span>
        </div>

        <div className="mx-auto max-w-[400px] p-5">
          {/* Mockup profile header */}
          <div className="flex items-center gap-4">
            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full border-2 border-[#16B8A6] bg-[#101828] font-heading text-sm font-bold text-white">
              NS
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2">
                <p className="truncate font-heading text-sm font-bold text-[#101828]">
                  nordline.studio
                </p>
                <span className="rounded bg-[#F5F7FA] px-1.5 py-0.5 text-[10px] font-medium text-[#667085]">
                  Fictional Brand
                </span>
              </div>
              <p className="mt-1 text-xs font-medium text-[#475467]">
                Modular Home Workspace Goods
              </p>
              <p className="mt-0.5 text-[11px] leading-snug text-[#667085]">
                Thoughtful desk architecture &amp; accessories · Clear specs ·
                Worldwide delivery
              </p>
              <p className="mt-1 text-[11px] font-medium text-[#0E8F81]">
                example-brand-link.test
              </p>
            </div>
          </div>

          {/* Action buttons */}
          <div className="mt-4 grid grid-cols-2 gap-2">
            <div className="rounded-lg bg-[#101828] py-1.5 text-center text-xs font-medium text-white">
              Follow
            </div>
            <div className="rounded-lg border border-[#DCE3EB] bg-[#F5F7FA] py-1.5 text-center text-xs font-medium text-[#101828]">
              Contact
            </div>
          </div>

          {/* Story Highlights */}
          <div className="mt-4 flex items-center justify-between gap-2 border-y border-[#DCE3EB] py-3">
            {highlights.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.label}
                  className="flex flex-col items-center gap-1 text-center"
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-full border border-[#DCE3EB] bg-[#F5F7FA] text-[#101828]">
                    <Icon className="h-4 w-4 text-[#0E8F81]" aria-hidden="true" />
                  </span>
                  <span className="text-[10px] font-medium text-[#475467]">
                    {item.label}
                  </span>
                </div>
              );
            })}
          </div>

          {/* Grid indicator */}
          <div className="mt-3 flex items-center justify-center gap-6 text-[#667085]">
            <Grid3X3 className="h-4 w-4 text-[#101828]" aria-hidden="true" />
            <Heart className="h-4 w-4" aria-hidden="true" />
            <Bookmark className="h-4 w-4" aria-hidden="true" />
          </div>

          {/* 3x3 Launch Grid */}
          <div className="mt-3 grid grid-cols-3 gap-1.5">
            {gridPosts.map((post) => (
              <div
                key={post.tag}
                className={`flex aspect-square flex-col justify-between rounded-md border border-[#DCE3EB]/80 p-2 ${post.bg}`}
              >
                <span className={`text-[9px] font-semibold uppercase ${post.accent}`}>
                  {post.tag}
                </span>
                <span className="font-heading text-[10px] leading-tight font-semibold">
                  {post.title}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (visualType === "linkedin-outreach") {
    const steps = [
      {
        icon: Search,
        stage: "Step 1 · Sales Navigator",
        title: "Structured Search Criteria",
        detail:
          "Role, seniority, industry, company size, geography, and exclusion filters.",
        badge: "Targeting",
      },
      {
        icon: ShieldCheck,
        stage: "Step 2 · Client Approval Gate",
        title: "Prospect List & Message Sign-Off",
        detail:
          "Client reviews sample prospects and approves every message before launch.",
        badge: "Required Gate",
      },
      {
        icon: Send,
        stage: "Step 3 · Dripify Sequence",
        title: "Paced Connection & Follow-Up",
        detail:
          "Conservative daily caps, working-hour cadence, policy-aligned steps.",
        badge: "Controlled Pace",
      },
      {
        icon: PauseCircle,
        stage: "Step 4 · Automatic Reply Stop",
        title: "Human Conversation Handoff",
        detail:
          "Automation pauses immediately on reply so you continue personally.",
        badge: "Human Led",
      },
    ];

    return (
      <div className="overflow-hidden rounded-2xl border border-[#DCE3EB] bg-white shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#DCE3EB] bg-[#F5F7FA] px-5 py-3 text-xs">
          <span className="font-semibold text-[#101828]">
            LinkedIn Outreach Workflow Architecture
          </span>
          <span className="rounded-full border border-[#B8EFE6] bg-[#ECFDFA] px-2.5 py-0.5 text-[11px] font-medium text-[#0E8F81]">
            Illustrative workflow (fictional example)
          </span>
        </div>

        <div className="space-y-3 p-5">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <div
                key={step.stage}
                className="relative flex items-start gap-3.5 rounded-xl border border-[#DCE3EB] bg-[#F5F7FA]/60 p-4"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#101828] text-[#16B8A6]">
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-[11px] font-semibold tracking-wide text-[#0E8F81] uppercase">
                      {step.stage}
                    </span>
                    <span className="rounded-full border border-[#DCE3EB] bg-white px-2 py-0.5 text-[10px] font-medium text-[#475467]">
                      {step.badge}
                    </span>
                  </div>
                  <p className="mt-0.5 font-heading text-sm font-bold text-[#101828]">
                    {step.title}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[#667085]">
                    {step.detail}
                  </p>
                </div>
                {index < steps.length - 1 ? (
                  <span
                    aria-hidden="true"
                    className="absolute -bottom-3 left-8 h-3 w-px bg-[#DCE3EB]"
                  />
                ) : null}
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  if (visualType === "performance-marketing") {
    return (
      <div className="overflow-hidden rounded-2xl border border-[#DCE3EB] bg-white shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#DCE3EB] bg-[#F5F7FA] px-5 py-3 text-xs">
          <span className="font-semibold text-[#101828]">
            Outcome-Driven Paid Acquisition Loop
          </span>
          <span className="rounded-full border border-[#DCE3EB] bg-white px-2.5 py-0.5 text-[11px] font-medium text-[#667085]">
            Illustrative architecture
          </span>
        </div>

        <div className="space-y-4 p-5">
          <div>
            <p className="text-[11px] font-semibold tracking-wider text-[#667085] uppercase">
              Acquisition Channels
            </p>
            <div className="mt-2 grid grid-cols-3 gap-2.5">
              {["Meta Ads", "Google Ads", "TikTok Ads"].map((channel) => (
                <div
                  key={channel}
                  className="rounded-xl border border-[#DCE3EB] bg-[#F5F7FA] px-3 py-3 text-center"
                >
                  <p className="font-heading text-xs font-bold text-[#101828]">
                    {channel}
                  </p>
                  <p className="mt-0.5 text-[11px] text-[#667085]">
                    Structured funnel
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-center text-[#0E8F81]">
            <ArrowRight className="h-4 w-4 rotate-90" aria-hidden="true" />
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div className="rounded-xl border border-[#DCE3EB] bg-white p-4">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#101828]">
                <Sliders className="h-4 w-4 text-[#0E8F81]" aria-hidden="true" />
                Audience &amp; Offer Alignment
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-[#667085]">
                Cold intent capture separated cleanly from warm retargeting and
                remarketing segments.
              </p>
            </div>
            <div className="rounded-xl border border-[#DCE3EB] bg-white p-4">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#101828]">
                <Activity className="h-4 w-4 text-[#0E8F81]" aria-hidden="true" />
                Verified Conversion Signals
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-[#667085]">
                Clean lead &amp; purchase signals feed back into account decisions
                and plain-English reporting.
              </p>
            </div>
          </div>

          <div className="rounded-xl bg-[#101828] px-4 py-3 text-xs text-[#CBD5E1]">
            <span className="font-semibold text-[#16B8A6]">Core principle:</span>{" "}
            Every budget adjustment is tied to qualified business enquiries or
            verified orders, not vanity impressions.
          </div>
        </div>
      </div>
    );
  }

  if (visualType === "marketing-technology") {
    return (
      <div className="overflow-hidden rounded-2xl border border-[#DCE3EB] bg-white shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#DCE3EB] bg-[#F5F7FA] px-5 py-3 text-xs">
          <span className="font-semibold text-[#101828]">
            Clean Measurement &amp; Event Architecture
          </span>
          <span className="rounded-full border border-[#DCE3EB] bg-white px-2.5 py-0.5 text-[11px] font-medium text-[#667085]">
            Illustrative data flow
          </span>
        </div>

        <div className="space-y-4 p-5">
          <div className="rounded-xl border border-[#DCE3EB] bg-[#F5F7FA] p-4">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#101828]">
              <Database className="h-4 w-4 text-[#0E8F81]" aria-hidden="true" />
              Website / Storefront Data Layer
            </div>
            <div className="mt-2.5 flex flex-wrap gap-1.5">
              {[
                "view_item",
                "add_to_cart",
                "form_start",
                "generate_lead",
                "purchase",
              ].map((evt) => (
                <code
                  key={evt}
                  className="rounded-md border border-[#DCE3EB] bg-white px-2 py-0.5 text-[11px] font-medium text-[#101828]"
                >
                  {evt}
                </code>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#B8EFE6] bg-[#ECFDFA] px-3.5 py-1.5 text-xs font-semibold text-[#0E8F81]">
              <Tag className="h-3.5 w-3.5" aria-hidden="true" />
              Google Tag Manager (Validated Triggers &amp; Deduplication)
            </span>
          </div>

          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
            {[
              {
                name: "GA4",
                desc: "Key events & e-commerce funnel",
              },
              {
                name: "Google Ads",
                desc: "Verified conversion actions",
              },
              {
                name: "Meta Pixel + CAPI",
                desc: "Browser & server deduplication",
              },
            ].map((dest) => (
              <div
                key={dest.name}
                className="rounded-xl border border-[#DCE3EB] bg-white p-3.5"
              >
                <p className="font-heading text-xs font-bold text-[#101828]">
                  {dest.name}
                </p>
                <p className="mt-1 text-[11px] leading-snug text-[#667085]">
                  {dest.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (visualType === "email-marketing") {
    return (
      <div className="overflow-hidden rounded-2xl border border-[#DCE3EB] bg-white shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#DCE3EB] bg-[#F5F7FA] px-5 py-3 text-xs">
          <span className="font-semibold text-[#101828]">
            Retention &amp; Outbound Email System
          </span>
          <span className="rounded-full border border-[#DCE3EB] bg-white px-2.5 py-0.5 text-[11px] font-medium text-[#667085]">
            Illustrative architecture
          </span>
        </div>

        <div className="grid grid-cols-1 gap-4 p-5 sm:grid-cols-2">
          <div className="rounded-xl border border-[#DCE3EB] bg-[#F5F7FA]/70 p-4">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-2.5 py-0.5 text-[11px] font-semibold text-[#0E8F81] border border-[#DCE3EB]">
              <Mail className="h-3.5 w-3.5" aria-hidden="true" />
              Klaviyo · Lifecycle
            </span>
            <ul className="mt-3 space-y-2 text-xs text-[#475467]">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#16B8A6]" aria-hidden="true" />
                Welcome &amp; onboarding flows
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#16B8A6]" aria-hidden="true" />
                Cart &amp; checkout recovery
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#16B8A6]" aria-hidden="true" />
                Engagement segmentation
              </li>
            </ul>
          </div>

          <div className="rounded-xl border border-[#DCE3EB] bg-[#F5F7FA]/70 p-4">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-2.5 py-0.5 text-[11px] font-semibold text-[#101828] border border-[#DCE3EB]">
              <Send className="h-3.5 w-3.5 text-[#0E8F81]" aria-hidden="true" />
              Instantly · B2B Outbound
            </span>
            <ul className="mt-3 space-y-2 text-xs text-[#475467]">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#16B8A6]" aria-hidden="true" />
                Dedicated sending domains
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#16B8A6]" aria-hidden="true" />
                SPF, DKIM &amp; DMARC hygiene
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#16B8A6]" aria-hidden="true" />
                Structured follow-up cadence
              </li>
            </ul>
          </div>

          <div className="rounded-xl bg-[#101828] px-4 py-3 text-xs text-[#CBD5E1] sm:col-span-2">
            <span className="font-semibold text-[#16B8A6]">Deliverability first:</span>{" "}
            Clean authentication, verified lists, and conservative sending caps
            protect long-term domain reputation.
          </div>
        </div>
      </div>
    );
  }

  if (visualType === "lead-generation") {
    const stages = [
      {
        icon: Filter,
        title: "1. ICP Criteria",
        text: "Industry, geography, company size, buyer role & exclusions",
      },
      {
        icon: Search,
        title: "2. Prospect Sourcing",
        text: "Structured account & decision-maker research (Apollo.io)",
      },
      {
        icon: UserCheck,
        title: "3. Enrichment & Verification",
        text: "Clay data enrichment, normalization & contact verification",
      },
      {
        icon: Layers,
        title: "4. Segmented Pipeline",
        text: "Clean tables ready for CRM, email, or LinkedIn outreach",
      },
    ];

    return (
      <div className="overflow-hidden rounded-2xl border border-[#DCE3EB] bg-white shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#DCE3EB] bg-[#F5F7FA] px-5 py-3 text-xs">
          <span className="font-semibold text-[#101828]">
            Sales Intelligence &amp; Data Pipeline
          </span>
          <span className="rounded-full border border-[#DCE3EB] bg-white px-2.5 py-0.5 text-[11px] font-medium text-[#667085]">
            Illustrative workflow
          </span>
        </div>

        <div className="grid grid-cols-1 gap-3 p-5 sm:grid-cols-2">
          {stages.map((stage) => {
            const Icon = stage.icon;
            return (
              <div
                key={stage.title}
                className="rounded-xl border border-[#DCE3EB] bg-[#F5F7FA]/60 p-4"
              >
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#101828] text-[#16B8A6]">
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </span>
                <p className="mt-2.5 font-heading text-xs font-bold text-[#101828]">
                  {stage.title}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[#667085]">
                  {stage.text}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  // automation
  return (
    <div className="overflow-hidden rounded-2xl border border-[#DCE3EB] bg-white shadow-xs">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#DCE3EB] bg-[#F5F7FA] px-5 py-3 text-xs">
        <span className="font-semibold text-[#101828]">
          Operational Automation Blueprint
        </span>
        <span className="rounded-full border border-[#DCE3EB] bg-white px-2.5 py-0.5 text-[11px] font-medium text-[#667085]">
          Illustrative workflow
        </span>
      </div>

      <div className="space-y-3 p-5">
        <div className="rounded-xl border border-[#DCE3EB] bg-[#F5F7FA] p-4">
          <p className="text-[11px] font-semibold tracking-wide text-[#0E8F81] uppercase">
            Incoming Trigger
          </p>
          <p className="mt-1 font-heading text-sm font-bold text-[#101828]">
            Website Enquiry · Ad Lead · Customer Support Chat
          </p>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          {[
            {
              icon: Database,
              title: "CRM Sync",
              desc: "Create or update contact & deal fields automatically",
            },
            {
              icon: Bell,
              title: "Instant Routing",
              desc: "Notify the right owner with structured lead context",
            },
            {
              icon: MessageSquare,
              title: "AI Support Triage",
              desc: "Answer common FAQs and escalate cleanly to humans",
            },
          ].map((node) => {
            const Icon = node.icon;
            return (
              <div
                key={node.title}
                className="rounded-xl border border-[#DCE3EB] bg-white p-3.5"
              >
                <Icon className="h-4 w-4 text-[#0E8F81]" aria-hidden="true" />
                <p className="mt-2 font-heading text-xs font-bold text-[#101828]">
                  {node.title}
                </p>
                <p className="mt-1 text-[11px] leading-snug text-[#667085]">
                  {node.desc}
                </p>
              </div>
            );
          })}
        </div>

        <div className="rounded-xl bg-[#101828] px-4 py-3 text-xs text-[#CBD5E1]">
          <span className="font-semibold text-[#16B8A6]">Guardrails built in:</span>{" "}
          Validation, error alerts, and human fallback paths prevent dropped
          enquiries.
        </div>
      </div>
    </div>
  );
}
