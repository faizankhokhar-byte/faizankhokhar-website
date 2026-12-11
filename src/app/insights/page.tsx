import type { Metadata } from "next";
import { Info } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { InsightsFilter } from "@/components/InsightsFilter";
import { CtaBanner } from "@/components/CtaBanner";
import { notFound } from "next/navigation";
import { insightCategories, insightDrafts } from "@/data/insights";
import { insightsPublished } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Insights & Editorial Notes | Faizan Khokhar",
  description:
    "Editorial index and article templates covering performance marketing, marketing technology, business automation, and global product sourcing.",
  alternates: {
    canonical: "/insights/",
  },
};

export default function InsightsPage() {
  // Hidden until real articles are published (see insightsPublished in site-config).
  if (!insightsPublished) notFound();

  return (
    <>
      <section className="border-b border-[#DCE3EB] bg-white py-14 md:py-20">
        <div className="container-site">
          <Breadcrumbs
            items={[{ label: "Home", href: "/" }, { label: "Insights" }]}
          />

          <div className="max-w-3xl">
            <p className="text-xs font-semibold tracking-[0.14em] text-[#0E8F81] uppercase">
              Insights
            </p>
            <h1 className="mt-3 font-heading text-4xl font-bold tracking-tight text-[#101828] md:text-5xl">
              Practical notes on digital growth, tracking, and operations.
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-[#475467]">
              An editorial space built for straightforward playbooks and lessons
              learned across marketing, technology, automation, and sourcing.
            </p>
          </div>

          <div className="mt-8 flex items-start gap-3 rounded-2xl border border-[#DCE3EB] bg-[#F5F7FA] p-5 text-sm leading-relaxed text-[#475467]">
            <Info
              className="mt-0.5 h-5 w-5 shrink-0 text-[#0E8F81]"
              aria-hidden="true"
            />
            <p>
              <span className="font-semibold text-[#101828]">
                Editorial status:
              </span>{" "}
              No owner-approved full articles have been supplied yet. The items
              below are clearly labeled{" "}
              <span className="font-medium text-[#101828]">
                Draft Outlines
              </span>{" "}
              demonstrating the category filter, editorial layout, and
              related-service linking structure, without publishing fabricated
              essays or citations.
            </p>
          </div>
        </div>
      </section>

      <section className="border-b border-[#DCE3EB] bg-[#F5F7FA] py-16 md:py-24">
        <div className="container-site">
          <InsightsFilter
            categories={insightCategories}
            articles={insightDrafts}
          />
        </div>
      </section>

      <CtaBanner
        heading="Have a specific challenge you’d like to talk through?"
        description="Skip the general reading and share your actual setup. I’ll give you a straightforward perspective on next steps."
        primaryLabel="Start a Conversation"
        primaryHref="/contact/"
        secondaryLabel="Explore Services"
        secondaryHref="/services/"
        trackingLocation="insights_overview_cta"
      />
    </>
  );
}
