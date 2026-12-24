import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Compass,
  Cpu,
  Globe,
  Layers,
  Linkedin,
  Mail,
  MapPin,
  Megaphone,
  TrendingUp,
} from "lucide-react";

const aboutGlance = [
  {
    label: "Experience",
    icon: TrendingUp,
    title: "6+ years",
    detail: "in performance marketing",
  },
  {
    label: "Paid ads",
    icon: Megaphone,
    title: "Paid ads",
    detail: "Meta, Google and TikTok",
  },
  {
    label: "Outbound",
    icon: Mail,
    title: "Cold email and LinkedIn outreach",
    detail: "Apollo, Instantly, Dripify",
  },
  {
    label: "Tracking",
    icon: Cpu,
    title: "Conversion tracking",
    detail: "GA4, GTM and Meta CAPI",
  },
  {
    label: "Location",
    icon: MapPin,
    title: "Based in Pakistan",
    detail: "working with clients worldwide",
  },
];
import { ButtonLink } from "@/components/ButtonLink";
import { CtaBanner } from "@/components/CtaBanner";
import { MotionReveal } from "@/components/MotionReveal";
import { siteConfig, approvedAboutPositioning } from "@/lib/site-config";
import {
  jsonLd,
  personSchema,
  professionalServiceSchema,
  websiteSchema,
} from "@/lib/structured-data";
import { getServicesByPillar, servicePillars } from "@/data/services";
import { caseStudies } from "@/data/portfolio";

export const metadata: Metadata = {
  title: `${siteConfig.name} | ${siteConfig.title}`,
  description:
    "Performance marketing and outbound growth specialist. Paid ads on Meta and Google, cold email and LinkedIn outreach, and the GA4, GTM and Meta CAPI tracking that shows which spend drives sales and leads.",
  alternates: {
    canonical: "/",
  },
};

const pillarIcons = {
  "digital-growth": TrendingUp,
  "technology-automation": Cpu,
  "global-sourcing": Globe,
} as const;

const processSteps = [
  {
    number: "01",
    title: "Understand",
    description:
      "Clarify your commercial objectives, target customers, current bottlenecks, and existing tools before recommending any solution.",
  },
  {
    number: "02",
    title: "Strategize",
    description:
      "Map out a practical, prioritized plan connecting channels, tracking, web experience, automation, or supplier workflows.",
  },
  {
    number: "03",
    title: "Execute",
    description:
      "Implement cleanly with documented setups, client approval gates, and clear ownership of every account and asset.",
  },
  {
    number: "04",
    title: "Optimize",
    description:
      "Review reliable performance signals, refine what works, remove friction, and adapt as your business evolves.",
  },
];

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLd(websiteSchema())}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLd(personSchema())}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLd(professionalServiceSchema())}
      />

      {/* Hero Section */}
      <section className="overflow-hidden border-b border-[#DCE3EB] bg-white pt-14 pb-0 md:pt-20 lg:pt-16">
        <div className="container-site">
          <div className="grid grid-cols-1 items-end gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="pb-4 lg:col-span-7 lg:pb-20">
              <h1 className="font-heading text-4xl leading-[1.12] font-bold tracking-tight text-[#101828] sm:text-5xl lg:text-[44px]">
                <span className="block font-sans text-xs leading-relaxed font-semibold tracking-[0.14em] text-[#0E8F81] uppercase lg:text-[11px] lg:tracking-[0.1em]">
                  <span className="text-[#101828]">{siteConfig.name}</span>
                  <span aria-hidden="true"> · </span>
                  {siteConfig.title}
                </span>
                <span className="mt-5 block">
                  Stop guessing where your ad spend goes.
                </span>
              </h1>

              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[#475467]">
                I run paid ads, cold email and LinkedIn outreach that bring in
                sales and qualified leads, with the tracking behind them that
                shows exactly what&apos;s working. For e-commerce, B2B and
                service businesses worldwide.
              </p>

              <p className="mt-4 flex items-center gap-2 text-sm font-medium text-[#667085]">
                <Globe className="h-4 w-4 text-[#0E8F81]" aria-hidden="true" />
                Working with businesses and teams worldwide.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <ButtonLink
                  href={siteConfig.bookingUrl}
                  external
                  variant="primary"
                  size="lg"
                  showArrow
                  trackingLocation="home_hero"
                  trackingLabel={siteConfig.bookingLabel}
                >
                  {siteConfig.bookingLabel}
                </ButtonLink>
                <ButtonLink
                  href="/services/"
                  variant="secondary"
                  size="lg"
                  trackingLocation="home_hero"
                  trackingLabel="See How I Work"
                >
                  See How I Work
                </ButtonLink>
              </div>

              <div className="mt-10 border-t border-[#DCE3EB] pt-6">
                <p className="text-xs font-medium tracking-wide text-[#667085]">
                  {siteConfig.supportingFocus}
                </p>
              </div>
            </div>

            <div className="flex items-end justify-center lg:col-span-5 lg:justify-end">
              <div className="relative flex w-full max-w-[340px] items-end justify-center sm:max-w-[400px] lg:max-w-[460px]">
                <Image
                  src={siteConfig.portraitImage}
                  alt="Portrait of Faizan Khokhar, Performance Marketing and Outbound Growth Specialist"
                  width={740}
                  height={1020}
                  priority
                  sizes="(max-width: 640px) 340px, (max-width: 1024px) 400px, 460px"
                  className="block h-auto w-full select-none"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Positioning Section */}
      <section className="border-b border-[#DCE3EB] bg-[#F5F7FA] py-12 md:py-14">
        <div className="container-site">
          <MotionReveal className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold tracking-[0.14em] text-[#0E8F81] uppercase">
                Positioning
              </p>
              <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight text-[#101828]">
                Most ad accounts aren’t short of budget. They’re short of
                reliable data.
              </h2>
            </div>
            <div className="space-y-4 text-base leading-relaxed text-[#475467] lg:col-span-7">
              <p>
                Campaigns get scaled on numbers nobody trusts. Conversions are
                double-counted or missing, Google Ads and Meta disagree with the
                store, and leads go to a spreadsheet nobody follows up. The
                result is wasted spend and decisions made on guesswork.
              </p>
              <p>
                I fix the foundation first: clean GA4, GTM and Meta Conversions
                API tracking. Then I run and optimise campaigns on that data,
                and connect the website, CRM and follow-up automations behind
                them, so you can see exactly which spend produces revenue.
              </p>
              <p>
                If you sell to other businesses, I also build outbound systems
                so your pipeline doesn&apos;t depend on ads alone: targeted lead
                lists, cold email sequences and LinkedIn outreach, run with
                tools like Apollo, Instantly and Dripify and connected to your
                CRM.
              </p>
            </div>
          </MotionReveal>
        </div>
      </section>

      {/* Service Pillars Section */}
      <section className="border-b border-[#DCE3EB] bg-white py-12 md:py-16">
        <div className="container-site">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-[0.14em] text-[#0E8F81] uppercase">
                Services
              </p>
              <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight text-[#101828] md:text-4xl">
                Focused expertise across three core areas.
              </h2>
              <p className="mt-3 text-base text-[#667085]">
                Every service has its own dedicated page covering scope,
                process, tools, and collaboration details.
              </p>
            </div>
            <ButtonLink
              href="/services/"
              variant="secondary"
              showArrow
              trackingLocation="home_pillars"
              trackingLabel="View All Services"
            >
              View All Services
            </ButtonLink>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {servicePillars.map((pillar, index) => {
              const Icon = pillarIcons[pillar.id];
              const pillarServices = getServicesByPillar(pillar.id);

              return (
                <MotionReveal key={pillar.id} delay={index * 0.06}>
                  <div className="flex h-full flex-col justify-between rounded-2xl border border-[#DCE3EB] bg-white p-7 transition-colors hover:border-[#16B8A6]">
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#B8EFE6] bg-[#ECFDFA] text-[#0E8F81]">
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </span>
                        <span className="text-xs font-semibold tracking-wider text-[#667085] uppercase">
                          {pillarServices.length}{" "}
                          {pillarServices.length === 1 ? "Service" : "Services"}
                        </span>
                      </div>

                      <h3 className="mt-5 font-heading text-xl font-bold text-[#101828]">
                        {pillar.title}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-[#667085]">
                        {pillar.shortDescription}
                      </p>

                      <ul className="mt-6 space-y-2 border-t border-[#DCE3EB] pt-5">
                        {pillarServices.map((service) => (
                          <li key={service.slug}>
                            <Link
                              href={`/services/${service.slug}/`}
                              className="group flex items-center justify-between rounded-lg px-2.5 py-2 text-sm font-medium text-[#101828] transition-colors hover:bg-[#F5F7FA] hover:text-[#0E8F81]"
                            >
                              <span>{service.title}</span>
                              <ArrowRight
                                className="h-3.5 w-3.5 shrink-0 text-[#98A2B3] transition-transform group-hover:translate-x-0.5 group-hover:text-[#0E8F81]"
                                aria-hidden="true"
                              />
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-6 pt-2">
                      <Link
                        href={`/services/#${pillar.id}`}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wide text-[#0E8F81] uppercase hover:text-[#101828]"
                      >
                        Explore {pillar.title}
                        <ArrowRight
                          className="h-3.5 w-3.5"
                          aria-hidden="true"
                        />
                      </Link>
                    </div>
                  </div>
                </MotionReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Selected Work Preview */}
      <section className="border-b border-[#DCE3EB] bg-[#F5F7FA] py-12 md:py-16">
        <div className="container-site">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-[0.14em] text-[#0E8F81] uppercase">
                Project Blueprints
              </p>
              <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight text-[#101828] md:text-4xl">
                How I’d structure your project.
              </h2>
              <p className="mt-3 text-base text-[#667085]">
                Example blueprints showing the architecture, deliverables and
                workflow behind a typical engagement, step by step.
              </p>
            </div>
            <ButtonLink
              href="/portfolio/"
              variant="secondary"
              showArrow
              trackingLocation="home_portfolio"
              trackingLabel="View All Blueprints"
            >
              View All Blueprints
            </ButtonLink>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {caseStudies.map((study, index) => (
              <MotionReveal key={study.slug} delay={index * 0.06}>
                <Link
                  href={`/portfolio/${study.slug}/`}
                  className="group flex h-full flex-col justify-between rounded-2xl border border-[#DCE3EB] bg-white p-7 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#16B8A6] hover:shadow-[0_12px_28px_-14px_rgba(16,24,40,0.14)]"
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="inline-flex items-center rounded-full border border-[#B8EFE6] bg-[#ECFDFA] px-2.5 py-0.5 text-[11px] font-semibold text-[#0E8F81]">
                        Concept Blueprint
                      </span>
                      <span className="text-xs font-medium text-[#667085]">
                        {study.category}
                      </span>
                    </div>

                    <h3 className="mt-4 font-heading text-xl font-bold text-[#101828] transition-colors group-hover:text-[#0E8F81]">
                      {study.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#667085]">
                      {study.summary}
                    </p>

                    <div className="mt-5 flex flex-wrap gap-1.5">
                      {study.tools.slice(0, 4).map((tool) => (
                        <span
                          key={tool}
                          className="rounded-md border border-[#DCE3EB] bg-[#F5F7FA] px-2 py-0.5 text-[11px] font-medium text-[#475467]"
                        >
                          {tool}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-6 flex items-center gap-1.5 border-t border-[#DCE3EB]/80 pt-4 text-sm font-semibold text-[#101828] group-hover:text-[#0E8F81]">
                    Read case study
                    <ArrowRight
                      className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </div>
                </Link>
              </MotionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* How I Work */}
      <section className="border-b border-[#DCE3EB] bg-white py-12 md:py-16">
        <div className="container-site">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.14em] text-[#0E8F81] uppercase">
              How I Work
            </p>
            <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight text-[#101828] md:text-4xl">
              Understand → Strategize → Execute → Optimize.
            </h2>
            <p className="mt-3 text-base text-[#667085]">
              A straightforward working cadence designed for international
              collaboration, clear milestones, and clean handover.
            </p>
          </div>

          <ol className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {processSteps.map((step, index) => (
              <MotionReveal key={step.number} delay={index * 0.05}>
                <li className="flex h-full flex-col rounded-2xl border border-[#DCE3EB] bg-[#F5F7FA]/60 p-6">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#DCE3EB] bg-white font-heading text-sm font-bold text-[#0E8F81]">
                    {step.number}
                  </span>
                  <h3 className="mt-5 font-heading text-lg font-bold text-[#101828]">
                    {step.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#667085]">
                    {step.description}
                  </p>
                </li>
              </MotionReveal>
            ))}
          </ol>
        </div>
      </section>

      {/* About Preview */}
      <section className="overflow-hidden border-b border-[#DCE3EB] bg-[#F5F7FA] py-12 md:py-16">
        <div className="container-site">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="order-2 lg:order-1 lg:col-span-5">
              <div className="mx-auto w-full max-w-[440px] rounded-2xl border border-[#DCE3EB] bg-white p-7 shadow-sm lg:mx-0">
                <p className="text-xs font-semibold tracking-[0.14em] text-[#0E8F81] uppercase">
                  At a glance
                </p>
                <dl className="mt-5 divide-y divide-[#DCE3EB]">
                  {aboutGlance.map((item) => (
                    <div
                      key={item.label}
                      className="flex gap-4 py-3.5 first:pt-0 last:pb-0"
                    >
                      <dt className="flex w-9 shrink-0 justify-center pt-0.5">
                        <item.icon
                          aria-hidden="true"
                          className="h-5 w-5 text-[#0E8F81]"
                        />
                        <span className="sr-only">{item.label}</span>
                      </dt>
                      <dd className="text-sm leading-relaxed text-[#344054]">
                        <span className="block font-semibold text-[#101828]">
                          {item.title}
                        </span>
                        {item.detail}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>

            <div className="order-1 lg:order-2 lg:col-span-7">
              <p className="text-xs font-semibold tracking-[0.14em] text-[#0E8F81] uppercase">
                About Faizan
              </p>
              <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight text-[#101828]">
                Independent specialist. Commercially practical approach.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#475467]">
                {approvedAboutPositioning}
              </p>

              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="flex items-start gap-3 rounded-xl border border-[#DCE3EB] bg-white p-4">
                  <Compass
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#0E8F81]"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-sm font-semibold text-[#101828]">
                      Direct Collaboration
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-[#667085]">
                      You work directly with the specialist planning and
                      implementing your systems, not an agency relay.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3 rounded-xl border border-[#DCE3EB] bg-white p-4">
                  <Layers
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#0E8F81]"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-sm font-semibold text-[#101828]">
                      Cross-Functional Fluency
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-[#667085]">
                      Ads, tracking, website and CRM handled together, so
                      nothing breaks between the tools.
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <ButtonLink
                  href="/about/"
                  variant="primary"
                  showArrow
                  trackingLocation="home_about_preview"
                  trackingLabel="More About Me"
                >
                  More About Me
                </ButtonLink>
                <a
                  href={siteConfig.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#101828] transition-colors hover:text-[#0E8F81]"
                >
                  <Linkedin
                    className="h-4 w-4 text-[#0E8F81]"
                    aria-hidden="true"
                  />
                  Connect on LinkedIn
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <CtaBanner
        eyebrow="Next Step"
        heading="Find out what your tracking is missing."
        description="Book a free 30-minute audit call. We’ll look at your ad accounts and tracking together, and you’ll leave with a clear list of what to fix first, whether or not we work together."
        primaryLabel={siteConfig.bookingLabel}
        primaryHref={siteConfig.bookingUrl}
        primaryExternal
        secondaryLabel="Browse Services"
        secondaryHref="/services/"
        trackingLocation="home_final_cta"
      />
    </>
  );
}
