import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { InsightsFilter } from "@/components/InsightsFilter";
import { CtaBanner } from "@/components/CtaBanner";
import {
  formatInsightDate,
  getPublishedInsights,
  insightCategories,
  readingTimeMinutes,
} from "@/data/insights";
import { insightsPublished, siteConfig } from "@/lib/site-config";

// Re-check every hour so scheduled articles appear on their publish date.
export const revalidate = 3600;

export const metadata: Metadata = {
  title: "Insights on Paid Ads, Tracking & Outbound | Faizan Khokhar",
  description:
    "Practical articles by Faizan Khokhar on Meta ads and conversion tracking, cold email deliverability, LinkedIn outreach and lead generation.",
  alternates: {
    canonical: "/insights/",
  },
};

export default function InsightsPage() {
  // Hidden unless the Insights section is switched on in site-config.
  const publishedInsights = getPublishedInsights();
  if (!insightsPublished || publishedInsights.length === 0) notFound();

  const cards = publishedInsights.map((article) => ({
    slug: article.slug,
    title: article.title,
    category: article.category,
    summary: article.summary,
    publishedAt: article.publishedAt,
    dateLabel: formatInsightDate(article.publishedAt),
    readingMinutes: readingTimeMinutes(article),
  }));

  return (
    <>
      <section className="border-b border-[#DCE3EB] bg-white py-10 md:py-14">
        <div className="container-site">
          <Breadcrumbs
            items={[{ label: "Home", href: "/" }, { label: "Insights" }]}
          />

          <div className="grid gap-x-12 gap-y-4 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <h1 className="font-heading text-4xl font-bold tracking-tight text-[#101828] md:text-5xl">
                <span className="block font-sans text-xs leading-relaxed font-semibold tracking-[0.14em] text-[#0E8F81] uppercase">
                  Insights by {siteConfig.name}
                </span>
                <span className="mt-3 block">
                  Practical notes on paid ads, tracking and outbound.
                </span>
              </h1>
            </div>
            <p className="mt-1 text-lg lg:col-span-5 lg:mt-0 leading-relaxed text-[#475467]">
              Straightforward guides from the work I do every day: setting up
              tracking that ad platforms can trust, keeping cold email out of
              spam, starting real conversations on LinkedIn, and building lead
              generation that doesn&apos;t depend on luck.
            </p>
          </div>
        </div>
      </section>

      <section className="border-b border-[#DCE3EB] bg-[#F5F7FA] py-12 md:py-16">
        <div className="container-site">
          <InsightsFilter categories={insightCategories} articles={cards} />
        </div>
      </section>

      <CtaBanner
        heading="Have a specific challenge you’d like to talk through?"
        description="Share your actual setup and goals. I’ll give you a straightforward view on what to fix first."
        primaryLabel="Start a Conversation"
        primaryHref="/contact/"
        secondaryLabel="Explore Services"
        secondaryHref="/services/"
        trackingLocation="insights_overview_cta"
      />
    </>
  );
}
