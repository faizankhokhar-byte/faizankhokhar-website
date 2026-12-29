import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Lightbulb } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CtaBanner } from "@/components/CtaBanner";
import { ServiceCard } from "@/components/ServiceCard";
import {
  formatInsightDate,
  getInsightBySlug,
  getPublishedInsights,
  readingTimeMinutes,
  type InsightBlock,
} from "@/data/insights";
import { getServiceBySlug } from "@/data/services";
import { insightsPublished, siteConfig } from "@/lib/site-config";
import { articleSchema, jsonLd } from "@/lib/structured-data";

interface InsightDetailPageProps {
  params: Promise<{ slug: string }>;
}

// Re-check every hour: a scheduled article returns 404 until its publish
// date (Pakistan time), then appears without a new deploy.
export const revalidate = 3600;

export function generateStaticParams() {
  return getPublishedInsights().map((article) => ({ slug: article.slug }));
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
    authors: [{ name: siteConfig.name, url: "/about/" }],
    alternates: {
      canonical: `/insights/${article.slug}/`,
    },
    openGraph: {
      type: "article",
      title: article.title,
      description: article.seoDescription,
      publishedTime: article.publishedAt,
      modifiedTime: article.updatedAt ?? article.publishedAt,
      authors: [siteConfig.name],
    },
  };
}

function Block({ block }: { block: InsightBlock }) {
  switch (block.type) {
    case "h2":
      return (
        <h2 className="pt-4 font-heading text-2xl font-bold text-[#101828]">
          {block.text}
        </h2>
      );
    case "h3":
      return (
        <h3 className="font-heading text-xl font-bold text-[#101828]">
          {block.text}
        </h3>
      );
    case "ul":
      return (
        <ul className="space-y-2.5">
          {block.items.map((item) => (
            <li key={item} className="flex items-start gap-3">
              <span
                aria-hidden="true"
                className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#16B8A6]"
              />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      );
    case "ol":
      return (
        <ol className="list-decimal space-y-2.5 pl-5 marker:font-semibold marker:text-[#0E8F81]">
          {block.items.map((item) => (
            <li key={item} className="pl-1">
              {item}
            </li>
          ))}
        </ol>
      );
    case "tip":
      return (
        <div className="flex items-start gap-3 rounded-2xl border border-[#B8EFE6] bg-[#ECFDFA] p-5 text-[#101828]">
          <Lightbulb
            className="mt-0.5 h-5 w-5 shrink-0 text-[#0E8F81]"
            aria-hidden="true"
          />
          <p>
            <strong className="font-semibold">{block.title}:</strong>{" "}
            {block.text}
          </p>
        </div>
      );
    default:
      return <p>{block.text}</p>;
  }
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

  const moreArticles = getPublishedInsights()
    .filter((other) => other.slug !== article.slug)
    .slice(0, 3);

  const updated =
    article.updatedAt && article.updatedAt !== article.publishedAt;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLd(articleSchema(article))}
      />
      <article className="border-b border-[#DCE3EB] bg-white py-10 md:py-14">
        <div className="container-site">
          <div className="mx-auto max-w-3xl">
            <Breadcrumbs
              items={[
                { label: "Home", href: "/" },
                { label: "Insights", href: "/insights/" },
                { label: article.title },
              ]}
            />

            <p className="text-xs font-semibold tracking-wide text-[#0E8F81] uppercase">
              {article.category}
            </p>

            <h1 className="mt-4 font-heading text-3xl leading-[1.16] font-bold tracking-tight text-[#101828] sm:text-4xl">
              {article.title}
            </h1>

            <p className="mt-5 text-lg leading-relaxed text-[#475467]">
              {article.summary}
            </p>

            <div className="mt-7 flex items-center gap-3 border-y border-[#DCE3EB] py-4">
              <Image
                src="/images/faizan-khokhar-portrait.png"
                alt={siteConfig.name}
                width={44}
                height={44}
                className="h-11 w-11 rounded-full border border-[#DCE3EB] bg-[#F5F7FA] object-cover object-top"
              />
              <div className="text-sm">
                <p className="font-semibold text-[#101828]">
                  By{" "}
                  <Link
                    href="/about/"
                    rel="author"
                    className="underline-offset-4 hover:text-[#0E8F81] hover:underline"
                  >
                    {siteConfig.name}
                  </Link>
                </p>
                <p className="text-[#667085]">
                  {siteConfig.title} ·{" "}
                  <time dateTime={article.publishedAt}>
                    {formatInsightDate(article.publishedAt)}
                  </time>
                  {updated ? (
                    <>
                      {" "}
                      · Updated{" "}
                      <time dateTime={article.updatedAt}>
                        {formatInsightDate(article.updatedAt!)}
                      </time>
                    </>
                  ) : null}{" "}
                  · {readingTimeMinutes(article)} min read
                </p>
              </div>
            </div>

            <div className="mt-8 rounded-2xl border border-[#B8EFE6] bg-[#ECFDFA] p-5 md:p-6">
              <p className="text-xs font-semibold tracking-[0.14em] text-[#0A6B60] uppercase">
                Short answer
              </p>
              <p className="mt-2 text-base leading-relaxed font-medium text-[#101828] md:text-[17px]">
                {article.shortAnswer}
              </p>
            </div>

            <div className="mt-10 space-y-6 text-base leading-relaxed text-[#475467] md:text-[17px]">
              {article.body.map((block, index) => (
                <Block key={index} block={block} />
              ))}
            </div>

            {article.sources && article.sources.length > 0 ? (
              <div className="mt-12 rounded-2xl border border-[#DCE3EB] bg-[#F5F7FA] p-6">
                <h2 className="font-heading text-lg font-bold text-[#101828]">
                  Sources
                </h2>
                <ul className="mt-3 space-y-2 text-sm">
                  {article.sources.map((source) => (
                    <li key={source.url}>
                      <a
                        href={source.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-medium text-[#0E8F81] underline underline-offset-2 hover:text-[#101828]"
                      >
                        {source.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}

            <div className="mt-12 border-t border-[#DCE3EB] pt-6">
              <Link
                href="/insights/"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#101828] hover:text-[#0E8F81]"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                All insights
              </Link>
            </div>
          </div>
        </div>
      </article>

      {moreArticles.length > 0 ? (
        <section className="border-b border-[#DCE3EB] bg-white py-12 md:py-14">
          <div className="container-site">
            <h2 className="font-heading text-2xl font-bold text-[#101828]">
              More insights
            </h2>
            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
              {moreArticles.map((other) => (
                <Link
                  key={other.slug}
                  href={`/insights/${other.slug}/`}
                  className="group flex h-full flex-col justify-between rounded-2xl border border-[#DCE3EB] bg-white p-6 transition-colors hover:border-[#16B8A6]"
                >
                  <div>
                    <p className="text-xs font-semibold tracking-wide text-[#0E8F81] uppercase">
                      {other.category}
                    </p>
                    <h3 className="mt-3 font-heading text-lg font-bold text-[#101828] group-hover:text-[#0E8F81]">
                      {other.title}
                    </h3>
                  </div>
                  <span className="mt-5 inline-flex items-center gap-1 text-xs font-semibold text-[#101828] group-hover:text-[#0E8F81]">
                    Read article
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {relatedServices.length > 0 ? (
        <section className="border-b border-[#DCE3EB] bg-[#F5F7FA] py-12 md:py-14">
          <div className="container-site">
            <h2 className="font-heading text-2xl font-bold text-[#101828]">
              Related services
            </h2>
            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {relatedServices.map((service) => (
                <ServiceCard
                  key={service.slug}
                  service={service}
                  showPillarTag
                />
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <CtaBanner
        heading="Want help putting this into practice?"
        description="Send a short summary of your setup and goals, and I’ll tell you honestly where I’d start."
        primaryLabel="Discuss Your Project"
        primaryHref={`/contact/?service=${article.relatedServiceSlugs[0] || "other"}`}
        trackingLocation={`insight_detail_${article.slug}`}
      />
    </>
  );
}
