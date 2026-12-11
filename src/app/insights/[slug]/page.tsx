import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, FileEdit, Info } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CtaBanner } from "@/components/CtaBanner";
import { ServiceCard } from "@/components/ServiceCard";
import { getInsightBySlug, insightDrafts } from "@/data/insights";
import { getServiceBySlug } from "@/data/services";
import { insightsPublished } from "@/lib/site-config";

interface InsightDetailPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return insightDrafts.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
  params,
}: InsightDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = getInsightBySlug(slug);

  if (!article) {
    return { title: "Article Not Found | Faizan Khokhar" };
  }

  return {
    title: article.seoTitle,
    description: article.seoDescription,
    alternates: {
      canonical: `/insights/${article.slug}/`,
    },
  };
}

export default async function InsightDetailPage({
  params,
}: InsightDetailPageProps) {
  const { slug } = await params;
  const article = getInsightBySlug(slug);

  if (!article || !insightsPublished) {
    notFound();
  }

  const relatedServices = article.relatedServiceSlugs
    .map((serviceSlug) => getServiceBySlug(serviceSlug))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  return (
    <>
      <article className="border-b border-[#DCE3EB] bg-white py-14 md:py-20">
        <div className="container-site max-w-3xl">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Insights", href: "/insights/" },
              { label: article.title },
            ]}
          />

          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#DCE3EB] bg-[#F5F7FA] px-3 py-1 text-xs font-semibold text-[#475467]">
              <FileEdit className="h-3.5 w-3.5 text-[#0E8F81]" aria-hidden="true" />
              {article.status}
            </span>
            <span className="text-xs font-semibold tracking-wide text-[#0E8F81] uppercase">
              {article.category}
            </span>
            <span className="text-xs text-[#667085]">
              · {article.readingTimeEstimate}
            </span>
          </div>

          <h1 className="mt-5 font-heading text-3xl leading-[1.16] font-bold tracking-tight text-[#101828] sm:text-4xl">
            {article.title}
          </h1>

          <p className="mt-5 text-lg leading-relaxed text-[#475467]">
            {article.summary}
          </p>

          <div className="mt-8 flex items-start gap-3 rounded-2xl border border-dashed border-[#16B8A6] bg-[#ECFDFA]/70 p-5 text-sm leading-relaxed text-[#101828]">
            <Info
              className="mt-0.5 h-5 w-5 shrink-0 text-[#0E8F81]"
              aria-hidden="true"
            />
            <p>
              <strong>Draft Outline Template:</strong> This page is a structured
              editorial placeholder ready for Faizan’s authored copy in{" "}
              <code className="rounded bg-white px-1.5 py-0.5 text-xs">
                src/data/insights.ts
              </code>
              . No fabricated research citations, statistics, or claims are
              included.
            </p>
          </div>

          <div className="mt-10 space-y-10 border-t border-[#DCE3EB] pt-10">
            {article.sections.map((section) => (
              <section key={section.heading}>
                <h2 className="font-heading text-2xl font-bold text-[#101828]">
                  {section.heading}
                </h2>
                <p className="mt-3 text-base leading-relaxed text-[#475467]">
                  {section.placeholderBody}
                </p>
                <ul className="mt-4 space-y-2 rounded-xl border border-[#DCE3EB] bg-[#F5F7FA] p-5 text-sm text-[#475467]">
                  {section.keyPoints.map((point) => (
                    <li key={point} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#16B8A6]"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>

          <div className="mt-12 border-t border-[#DCE3EB] pt-6">
            <Link
              href="/insights/"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#101828] hover:text-[#0E8F81]"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Back to Insights
            </Link>
          </div>
        </div>
      </article>

      {relatedServices.length > 0 ? (
        <section className="border-b border-[#DCE3EB] bg-[#F5F7FA] py-16 md:py-20">
          <div className="container-site">
            <h2 className="font-heading text-2xl font-bold text-[#101828]">
              Related services
            </h2>
            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {relatedServices.map((service) => (
                <ServiceCard key={service.slug} service={service} showPillarTag />
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <CtaBanner
        heading="Want help implementing this in your business?"
        description="Reach out with a short summary of your setup and goals."
        primaryLabel="Discuss Your Project"
        primaryHref={`/contact/?service=${article.relatedServiceSlugs[0] || "other"}`}
        trackingLocation={`insight_detail_${article.slug}`}
      />
    </>
  );
}
