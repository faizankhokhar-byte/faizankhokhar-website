import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Briefcase, CheckCircle2, FileEdit, Globe } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ButtonLink } from "@/components/ButtonLink";
import { CtaBanner } from "@/components/CtaBanner";
import {
  confirmedDomains,
  confirmedOverview,
  editableExperienceSlots,
} from "@/data/experience";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Experience | Faizan Khokhar",
  description:
    "Overview of Faizan Khokhar’s 6+ years of cross-functional digital growth, marketing technology, e-commerce, automation, and sourcing experience.",
  alternates: {
    canonical: "/experience/",
  },
};

export default function ExperiencePage() {
  return (
    <>
      <section className="border-b border-[#DCE3EB] bg-white py-14 md:py-20">
        <div className="container-site">
          <Breadcrumbs
            items={[{ label: "Home", href: "/" }, { label: "Experience" }]}
          />

          <div className="max-w-3xl">
            <p className="text-xs font-semibold tracking-[0.14em] text-[#0E8F81] uppercase">
              Experience
            </p>
            <h1 className="mt-3 font-heading text-4xl font-bold tracking-tight text-[#101828] md:text-5xl">
              6+ years connecting marketing, technology, and operations.
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-[#475467]">
              {confirmedOverview.summary}
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div className="rounded-2xl border border-[#DCE3EB] bg-[#F5F7FA] p-5">
              <p className="text-xs font-semibold tracking-wider text-[#667085] uppercase">
                Experience
              </p>
              <p className="mt-2 font-heading text-2xl font-bold text-[#101828]">
                {confirmedOverview.yearsSummary}
              </p>
              <p className="mt-1 text-xs text-[#667085]">
                Across marketing, MarTech, web, automation &amp; sourcing
              </p>
            </div>
            <div className="rounded-2xl border border-[#DCE3EB] bg-[#F5F7FA] p-5">
              <p className="text-xs font-semibold tracking-wider text-[#667085] uppercase">
                Practice Model
              </p>
              <p className="mt-2 font-heading text-2xl font-bold text-[#101828]">
                Independent Specialist
              </p>
              <p className="mt-1 text-xs text-[#667085]">
                Direct scoping, implementation, and handover
              </p>
            </div>
            <div className="rounded-2xl border border-[#DCE3EB] bg-[#F5F7FA] p-5">
              <p className="text-xs font-semibold tracking-wider text-[#667085] uppercase">
                Availability
              </p>
              <p className="mt-2 flex items-center gap-2 font-heading text-xl font-bold text-[#101828]">
                <Globe className="h-5 w-5 text-[#0E8F81]" aria-hidden="true" />
                Global Remote
              </p>
              <p className="mt-1 text-xs text-[#667085]">
                Based in {siteConfig.location} · International projects
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Confirmed Functional Domains */}
      <section className="border-b border-[#DCE3EB] bg-[#F5F7FA] py-16 md:py-24">
        <div className="container-site">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.14em] text-[#0E8F81] uppercase">
              Confirmed Capabilities
            </p>
            <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight text-[#101828]">
              Core disciplines practiced across projects.
            </h2>
            <p className="mt-3 text-base text-[#667085]">
              Every capability listed below links directly to its dedicated
              service page detailing scope, workflows, and supported platforms.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {confirmedDomains.map((domain) => (
              <div
                key={domain.title}
                className="flex flex-col justify-between rounded-2xl border border-[#DCE3EB] bg-white p-6"
              >
                <div>
                  <CheckCircle2
                    className="h-5 w-5 text-[#16B8A6]"
                    aria-hidden="true"
                  />
                  <h3 className="mt-4 font-heading text-lg font-bold text-[#101828]">
                    {domain.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#667085]">
                    {domain.description}
                  </p>
                </div>

                <div className="mt-6 border-t border-[#DCE3EB]/80 pt-4">
                  <Link
                    href={`/services/${domain.relatedServiceSlug}/`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#101828] transition-colors hover:text-[#0E8F81]"
                  >
                    View service scope
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Editable Chronological Experience Structure */}
      <section className="border-b border-[#DCE3EB] bg-white py-16 md:py-24">
        <div className="container-site">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-[0.14em] text-[#0E8F81] uppercase">
                Career Timeline Structure
              </p>
              <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight text-[#101828]">
                Verified roles &amp; engagements.
              </h2>
              <p className="mt-3 text-base text-[#667085]">
                In line with keeping every public detail accurate and verified,
                chronological employer and engagement entries are structured as
                editable slots ready for confirmed dates and titles.
              </p>
            </div>
            <ButtonLink
              href={siteConfig.linkedinUrl}
              variant="secondary"
              external
              trackingLocation="experience_timeline"
              trackingLabel="View LinkedIn Profile"
            >
              View LinkedIn Profile
            </ButtonLink>
          </div>

          <div className="mt-10 space-y-5">
            {editableExperienceSlots.map((slot) => (
              <div
                key={slot.id}
                className="rounded-2xl border border-dashed border-[#DCE3EB] bg-[#F5F7FA]/60 p-6 md:p-8"
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#DCE3EB] bg-white text-[#0E8F81]">
                      <Briefcase className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="font-heading text-base font-bold text-[#101828]">
                        {slot.slotLabel}
                      </p>
                      <p className="text-xs text-[#667085]">
                        Editable content slot awaiting confirmed details from
                        the site owner
                      </p>
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#DCE3EB] bg-white px-3 py-1 text-xs font-medium text-[#475467]">
                    <FileEdit className="h-3.5 w-3.5 text-[#0E8F81]" aria-hidden="true" />
                    Editable in src/data/experience.ts
                  </span>
                </div>

                <p className="mt-4 text-sm text-[#475467]">{slot.guidance}</p>

                <ul className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-3">
                  {slot.fieldsToConfirm.map((field) => (
                    <li
                      key={field}
                      className="rounded-lg border border-[#DCE3EB] bg-white px-3.5 py-2.5 text-xs text-[#667085]"
                    >
                      {field}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="mt-8 rounded-xl border border-[#DCE3EB] bg-[#F5F7FA] p-5 text-sm text-[#475467]">
            <span className="font-semibold text-[#101828]">
              Looking for a downloadable CV?
            </span>{" "}
            A direct CV file is intentionally omitted until a finalized,
            owner-approved PDF is supplied. In the meantime, you can review the
            confirmed profile on{" "}
            <a
              href={siteConfig.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-[#0E8F81] underline underline-offset-2"
            >
              LinkedIn
            </a>{" "}
            or reach out directly via the{" "}
            <Link
              href="/contact/"
              className="font-medium text-[#0E8F81] underline underline-offset-2"
            >
              Contact page
            </Link>
            .
          </div>
        </div>
      </section>

      <CtaBanner
        heading="Want to discuss how my background fits your project?"
        description="Share your goals and current setup, and I’ll let you know clearly whether I’m the right specialist to help."
        primaryLabel="Get in Touch"
        primaryHref="/contact/"
        secondaryLabel="Explore Portfolio"
        secondaryHref="/portfolio/"
        trackingLocation="experience_final_cta"
      />
    </>
  );
}
