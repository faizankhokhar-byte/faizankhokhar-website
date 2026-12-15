"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight } from "lucide-react";
import type { InsightCategory } from "@/data/insights";

export interface InsightCardData {
  slug: string;
  title: string;
  category: InsightCategory;
  summary: string;
  dateLabel: string;
  publishedAt: string;
  readingMinutes: number;
}

interface InsightsFilterProps {
  categories: InsightCategory[];
  articles: InsightCardData[];
}

export function InsightsFilter({ categories, articles }: InsightsFilterProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  // Only offer filters for categories that have at least one article.
  const usedCategories = categories.filter((category) =>
    articles.some((article) => article.category === category),
  );

  const visibleArticles =
    selectedCategory === "All"
      ? articles
      : articles.filter((article) => article.category === selectedCategory);

  return (
    <div>
      {usedCategories.length > 1 ? (
        <div
          role="tablist"
          aria-label="Filter insights by topic"
          className="flex flex-wrap gap-2"
        >
          {["All", ...usedCategories].map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(category)}
                className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                  active
                    ? "bg-[#101828] text-white"
                    : "border border-[#DCE3EB] bg-white text-[#475467] hover:border-[#16B8A6] hover:text-[#101828]"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      ) : null}

      <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
        {visibleArticles.map((article) => (
          <Link
            key={article.slug}
            href={`/insights/${article.slug}/`}
            className="group flex h-full flex-col justify-between rounded-2xl border border-[#DCE3EB] bg-white p-7 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#16B8A6] hover:shadow-[0_12px_28px_-14px_rgba(16,24,40,0.14)]"
          >
            <div>
              <p className="text-xs font-semibold tracking-wide text-[#0E8F81] uppercase">
                {article.category}
              </p>

              <h2 className="mt-3 font-heading text-xl font-bold text-[#101828] transition-colors group-hover:text-[#0E8F81]">
                {article.title}
              </h2>

              <p className="mt-3 text-sm leading-relaxed text-[#667085]">
                {article.summary}
              </p>
            </div>

            <div className="mt-6 flex items-center justify-between border-t border-[#DCE3EB]/80 pt-4 text-xs">
              <span className="text-[#667085]">
                <time dateTime={article.publishedAt}>{article.dateLabel}</time> ·{" "}
                {article.readingMinutes} min read
              </span>
              <span className="inline-flex items-center gap-1 font-semibold text-[#101828] group-hover:text-[#0E8F81]">
                Read article
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
