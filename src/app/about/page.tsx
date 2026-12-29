import type { Metadata } from "next";
import Link from "next/link";
import {
  Briefcase,
  CheckCircle2,
  Facebook,
  Globe,
  GraduationCap,
  Linkedin,
  ArrowRight,
} from "lucide-react";
import { XLogo } from "@/components/XLogo";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ButtonLink } from "@/components/ButtonLink";
import { CtaBanner } from "@/components/CtaBanner";
import { siteConfig, approvedAboutPositioning } from "@/lib/site-config";
import {
  faqPageSchema,
  jsonLd,
  profilePageSchema,
} from "@/lib/structured-data";
import { timelineEntries } from "@/data/experience";
import { aboutFaqs } from "@/data/about-faq";

const profileIcons = {
  LinkedIn: Linkedin,
  Facebook: Facebook,
  X: XLogo,
} as const;

export const metadata: Metadata = {
  title:
    "About Faizan Khokhar | Performance Marketing & Outbound Growth Specialist",
  description:
    "Faizan Khokhar is a performance marketing and outbound growth specialist in Rawalpindi, Pakistan, running paid ads, cold email and LinkedIn outreach for clients worldwide.",
  alternates: {
    canonical: "/about/",
  },
};

const workingPrinciples = [
  {
    title: "Business objectives guide technology",
    description:
      "Tools and platforms are only useful when they solve a real commercial problem. I start with what your business needs to achieve before choosing software or channels.",
  },
  {
    title: "Marketing should be measurable",
    description:
      "Campaigns should rest on clean tracking and honest reporting so you can see how spend translates into real enquiries, orders, and pipeline activity.",
  },
  {
    title: "Automation should simplify work",
    description:
      "Good automation removes repetitive manual friction while staying transparent and easy to maintain, without adding unnecessary fragility.",
  },
  {
    title: "Websites should serve users and business goals",
    description:
      "Every page should load cleanly, communicate clearly on mobile and desktop, and make the next step effortless for prospective customers.",
  },
  {
    title: "Clear communication matters",
    description:
      "International projects run smoothly when scope, milestones, approval gates, and trade-offs are communicated plainly and proactively.",
  },
];

export default function AboutPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLd(profilePageSchema())}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLd(faqPageSchema(aboutFaqs))}
      />
      <section className="border-b border-[#DCE3EB] bg-white py-10 md:py-14">
        <div className="container-site">
          <Breadcrumbs
            items={[{ label: "Home", href: "/" }, { label: "About" }]}
          />

          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <h1 className="font-heading text-4xl font-bold tracking-tight text-[#101828] md:text-5xl">
                <span className="block font-sans text-xs leading-relaxed font-semibold tracking-[0.14em] text-[#0E8F81] uppercase">
                  About {siteConfig.name}
                </span>
                <span className="mt-3 block">
                  Clean data first. Then campaigns that scale on it.
                </span>
              </h1>

              <blockquote className="mt-8 rounded-2xl border border-[#B8EFE6] bg-[#ECFDFA]/70 p-6 text-base leading-relaxed font-medium text-[#101828] md:text-lg">
                “{approvedAboutPositioning}”
              </blockquote>

              <div className="mt-8 space-y-4 text-base leading-relaxed text-[#475467]">
                <p>
                  Many businesses end up coordinating separate freelancers or
                  vendors for paid ads, conversion tracking, website edits,
                  email systems, outbound prospecting, automation, and product
                  sourcing. When those areas aren’t connected, valuable context
                  gets lost between handoffs.
                </p>
                <p>
                  Because my work spans marketing execution, analytics,
                  Shopify/WordPress web development, email and LinkedIn
                  outbound, lead intelligence, operational automation, and
                  China-focused product sourcing, I help teams build cohesive
                  systems where every part supports the broader commercial goal.
                </p>
                <p>
                  You work directly with me, the person scoping, building and
                  refining your setup, with no account managers or hand-offs in
                  between.
                </p>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <ButtonLink
                  href="/contact/"
                  variant="primary"
                  size="lg"
                  showArrow
                  trackingLocation="about_hero"
                  trackingLabel="Discuss a Project"
                >
                  Discuss a Project
                </ButtonLink>
                <ButtonLink
                  href={siteConfig.linkedinUrl}
                  variant="secondary"
                  size="lg"
                  external
                  trackingLocation="about_hero"
                  trackingLabel="View LinkedIn Profile"
                >
                  <Linkedin
                    className="h-4 w-4 text-[#0E8F81]"
                    aria-hidden="true"
                  />
                  LinkedIn Profile
                </ButtonLink>
              </div>
            </div>

            {/* Profile Details */}
            <div className="lg:col-span-5">
              <div className="mx-auto max-w-[420px] lg:ml-auto">
                <div className="space-y-4 rounded-2xl border border-[#DCE3EB] bg-white p-6 shadow-xs">
                  <div>
                    <p className="font-heading text-lg font-bold text-[#101828]">
                      {siteConfig.name}
                    </p>
                    <p className="text-sm text-[#667085]">{siteConfig.title}</p>
                  </div>

                  <div className="space-y-2.5 border-t border-[#DCE3EB] pt-4 text-sm text-[#475467]">
                    <div className="flex items-center gap-2.5">
                      <Globe
                        className="h-4 w-4 shrink-0 text-[#0E8F81]"
                        aria-hidden="true"
                      />
                      <span>
                        Based in {siteConfig.location} · Available for
                        international projects
                      </span>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <GraduationCap
                        className="h-4 w-4 shrink-0 text-[#0E8F81]"
                        aria-hidden="true"
                      />
                      <span>
                        Bachelor&apos;s in Computer Science,{" "}
                        {siteConfig.education.school}
                      </span>
                    </div>
                    {siteConfig.socialProfiles.map((profile) => {
                      const Icon = profileIcons[profile.label];
                      return (
                        <div
                          key={profile.url}
                          className="flex items-center gap-2.5"
                        >
                          <Icon
                            className="h-4 w-4 shrink-0 text-[#0E8F81]"
                            aria-hidden="true"
                          />
                          <a
                            href={profile.url}
                            target="_blank"
                            rel="noopener noreferrer me"
                            className="font-medium text-[#101828] underline-offset-4 hover:text-[#0E8F81] hover:underline"
                          >
                            {profile.label}: {siteConfig.name}
                          </a>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Career so far (from src/data/experience.ts) */}
      {timelineEntries.length > 0 ? (
        <section className="border-b border-[#DCE3EB] bg-white py-12 md:py-16">
          <div className="container-site grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="text-xs font-semibold tracking-[0.14em] text-[#0E8F81] uppercase">
                Career So Far
              </p>
              <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight text-[#101828]">
                Where I&apos;ve done this work.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#475467]">
                In-house roles and freelance work since 2020, across paid ads,
                outbound and e-commerce. The two most recent are below.
              </p>
              <Link
                href="/experience/"
                className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-[#0E8F81] underline-offset-4 hover:text-[#101828] hover:underline"
              >
                See the full career timeline
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
            <ol className="space-y-4 lg:col-span-8">
              {timelineEntries.slice(0, 2).map((entry) => (
                <li
                  key={`${entry.role}-${entry.dates}`}
                  className="flex items-start gap-4 rounded-2xl border border-[#DCE3EB] bg-white p-5"
                >
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#B8EFE6] bg-[#ECFDFA] text-[#0E8F81]">
                    <Briefcase className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                      <p className="font-heading text-base font-bold text-[#101828]">
                        {entry.role}
                      </p>
                      <span className="text-xs font-medium text-[#667085]">
                        {entry.dates}
                      </span>
                    </div>
                    <p className="mt-0.5 text-sm text-[#475467]">
                      {entry.organization}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>
      ) : null}

      {/* Guiding Principles */}
      <section className="border-b border-[#DCE3EB] bg-[#F5F7FA] py-12 md:py-16">
        <div className="container-site">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.14em] text-[#0E8F81] uppercase">
              Working Principles
            </p>
            <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight text-[#101828]">
              How I approach every engagement.
            </h2>
            <p className="mt-3 text-base text-[#667085]">
              Practical standards that shape my decisions across marketing,
              technology, automation, and sourcing.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {workingPrinciples.map((principle) => (
              <div
                key={principle.title}
                className="rounded-2xl border border-[#DCE3EB] bg-white p-6"
              >
                <CheckCircle2
                  className="h-5 w-5 text-[#16B8A6]"
                  aria-hidden="true"
                />
                <h3 className="mt-4 font-heading text-lg font-bold text-[#101828]">
                  {principle.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#667085]">
                  {principle.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quick answers (from src/data/about-faq.ts, also sent as FAQPage data) */}
      <section
        id="faq"
        className="scroll-mt-24 border-b border-[#DCE3EB] bg-white py-12 md:py-16"
      >
        <div className="container-site grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="text-xs font-semibold tracking-[0.14em] text-[#0E8F81] uppercase">
              Quick Answers
            </p>
            <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight text-[#101828]">
              Questions people ask about me.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#475467]">
              The short version of who I am, what I do and how to work with
              me.
            </p>
          </div>
          <dl className="divide-y divide-[#DCE3EB] border-y border-[#DCE3EB] lg:col-span-8">
            {aboutFaqs.map((faq) => (
              <div key={faq.question} className="py-5">
                <dt className="font-heading text-base font-bold text-[#101828] md:text-lg">
                  {faq.question}
                </dt>
                <dd className="mt-2 text-base leading-relaxed text-[#475467]">
                  {faq.answer}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <CtaBanner
        heading="Ready to discuss your business priorities?"
        description="Tell me what you’re working on and where you want clearer execution. I work with businesses internationally across time zones."
        primaryLabel={siteConfig.bookingLabel}
        primaryHref={siteConfig.bookingUrl}
        primaryExternal
        secondaryLabel="Explore Services"
        secondaryHref="/services/"
        trackingLocation="about_final_cta"
      />
    </>
  );
}
