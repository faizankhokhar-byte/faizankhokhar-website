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
  TrendingUp,
} from "lucide-react";
import { ButtonLink } from "@/components/ButtonLink";
import { CtaBanner } from "@/components/CtaBanner";
import { MotionReveal } from "@/components/MotionReveal";
import { siteConfig, approvedAboutPositioning } from "@/lib/site-config";
import { getServicesByPillar, servicePillars } from "@/data/services";
import { caseStudies } from "@/data/portfolio";

export const metadata: Metadata = {
  title: `${siteConfig.name} | ${siteConfig.title}`,
  description:
    "I help businesses grow through performance marketing, marketing technology, e-commerce development, business automation, and global sourcing. Working with businesses worldwide.",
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
  const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: siteConfig.name,
    jobTitle: siteConfig.title,
    url: siteConfig.url,
    sameAs: [siteConfig.linkedinUrl],
    homeLocation: {
      "@type": "Country",
      name: siteConfig.location,
    },
    description: siteConfig.tagline,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
      />

      {/* Hero Section */}
      <section className="overflow-hidden border-b border-[#DCE3EB] bg-white pt-14 pb-0 md:pt-20 lg:pt-16">
        <div className="container-site">
          <div className="grid grid-cols-1 items-end gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="pb-4 lg:col-span-7 lg:pb-20">
              <p className="inline-flex items-center gap-2 rounded-full border border-[#B8EFE6] bg-[#ECFDFA] px-3.5 py-1.5 text-xs font-semibold tracking-[0.12em] text-[#0E8F81] uppercase">
                DIGITAL GROWTH &amp; AUTOMATION SPECIALIST
              </p>

              <h1 className="mt-6 font-heading text-4xl leading-[1.12] font-bold tracking-tight text-[#101828] sm:text-5xl lg:text-[54px]">
                Building Digital Systems That Drive Business Growth.
              </h1>

              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[#475467]">
                I help businesses grow through performance marketing, marketing
                technology, e-commerce development, business automation, and
                global sourcing.
              </p>

              <p className="mt-4 flex items-center gap-2 text-sm font-medium text-[#667085]">
                <Globe className="h-4 w-4 text-[#0E8F81]" aria-hidden="true" />
                Working with businesses and teams worldwide.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <ButtonLink
                  href="/contact/"
                  variant="primary"
                  size="lg"
                  showArrow
                  trackingLocation="home_hero"
                  trackingLabel="Let’s Work Together"
                >
                  Let’s Work Together
                </ButtonLink>
                <ButtonLink
                  href="/portfolio/"
                  variant="secondary"
                  size="lg"
                  trackingLocation="home_hero"
                  trackingLabel="Explore My Work"
                >
                  Explore My Work
                </ButtonLink>
              </div>

              <div className="mt-10 border-t border-[#DCE3EB] pt-6">
                <p className="text-xs font-medium tracking-wide text-[#667085]">
                  {siteConfig.supportingFocus}
                </p>
              </div>
            </div>

            <div className="flex items-end justify-center lg:col-span-5 lg:justify-end">
              <div className="relative flex w-full max-w-[330px] items-end justify-center sm:max-w-[360px] lg:max-w-[390px]">
                <Image
                  src="/images/faizan-hero-cutout.png"
                  alt="Portrait of Faizan Khokhar, Digital Growth and Automation Specialist"
                  width={636}
                  height={1115}
                  priority
                  sizes="(max-width: 640px) 330px, (max-width: 1024px) 360px, 390px"
                  className="block h-auto w-full select-none"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Positioning Section */}
      <section className="border-b border-[#DCE3EB] bg-[#F5F7FA] py-16 md:py-20">
        <div className="container-site">
          <MotionReveal className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold tracking-[0.14em] text-[#0E8F81] uppercase">
                Positioning
              </p>
              <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight text-[#101828]">
                Connecting Marketing, Technology &amp; Business Operations.
              </h2>
            </div>
            <div className="space-y-4 text-base leading-relaxed text-[#475467] lg:col-span-7">
              <p>
                Most businesses don’t suffer from a shortage of tools. They
                suffer from disconnected execution. Ad accounts run without
                clean conversion tracking, websites don’t align with campaigns,
                leads sit in spreadsheets, and sourcing conversations happen in
                fragmented threads.
              </p>
              <p>
                I work directly with founders and business teams as an
                independent specialist, bringing together acquisition, tracking,
                web development, workflow automation, and product sourcing so
                each piece supports the next.
              </p>
            </div>
          </MotionReveal>
        </div>
      </section>

      {/* Service Pillars Section */}
      <section className="border-b border-[#DCE3EB] bg-white py-16 md:py-24">
        <div className="container-site">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-[0.14em] text-[#0E8F81] uppercase">
                Service Pillars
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
                          Pillar {pillar.code}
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
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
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
      <section className="border-b border-[#DCE3EB] bg-[#F5F7FA] py-16 md:py-24">
        <div className="container-site">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-[0.14em] text-[#0E8F81] uppercase">
                Selected Work
              </p>
              <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight text-[#101828] md:text-4xl">
                How projects are structured in practice.
              </h2>
              <p className="mt-3 text-base text-[#667085]">
                Explore concept case studies showing my architecture,
                deliverables, and collaboration workflow, presented
                transparently without fabricated client claims.
              </p>
            </div>
            <ButtonLink
              href="/portfolio/"
              variant="secondary"
              showArrow
              trackingLocation="home_portfolio"
              trackingLabel="View Portfolio"
            >
              View Portfolio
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
      <section className="border-b border-[#DCE3EB] bg-white py-16 md:py-24">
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
      <section className="overflow-hidden border-b border-[#DCE3EB] bg-[#F5F7FA] py-16 md:py-24">
        <div className="container-site">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="order-2 flex items-center justify-center lg:order-1 lg:col-span-5 lg:justify-start">
              <div className="w-full max-w-[360px] border-b border-[#DCE3EB] sm:max-w-[400px] lg:max-w-[440px]">
                <Image
                  src="/images/faizan-about-cutout.png"
                  alt="Side-angle portrait of Faizan Khokhar looking toward the About section"
                  width={529}
                  height={484}
                  sizes="(max-width: 640px) 360px, (max-width: 1024px) 400px, 440px"
                  className="block h-auto w-full select-none"
                />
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
                      Marketing, analytics, web, automation, and sourcing aligned
                      under one commercial lens.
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
                  <Linkedin className="h-4 w-4 text-[#0E8F81]" aria-hidden="true" />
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
        heading="Let’s Build Something That Moves Your Business Forward."
        description="Share your current priorities, whether you need cleaner paid acquisition, reliable tracking, an e-commerce build, workflow automation, or supplier research, and I’ll outline a practical path forward."
        primaryLabel="Let’s Work Together"
        primaryHref="/contact/"
        secondaryLabel="Browse Services"
        secondaryHref="/services/"
        trackingLocation="home_final_cta"
      />
    </>
  );
}
