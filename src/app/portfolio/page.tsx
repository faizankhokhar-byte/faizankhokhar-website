import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Info } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CtaBanner } from "@/components/CtaBanner";
import { caseStudies } from "@/data/portfolio";
import { getServiceBySlug } from "@/data/services";

export const metadata: Metadata = {
  title: "Portfolio & Case Study Concepts | Faizan Khokhar",
  description:
    "Explore structured concept case studies detailing Faizan Khokhar’s architecture, deliverables, and collaboration methodology across outbound systems, e-commerce, and tracking automation.",
  alternates: {
    canonical: "/portfolio/",
  },
};

export default function PortfolioPage() {
  return (
    <>
      <section className="border-b border-[#DCE3EB] bg-white py-10 md:py-14">
        <div className="container-site">
          <Breadcrumbs
            items={[{ label: "Home", href: "/" }, { label: "Portfolio" }]}
          />

          <div className="grid gap-x-12 gap-y-4 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold tracking-[0.14em] text-[#0E8F81] uppercase">
                Portfolio
              </p>
              <h1 className="mt-3 font-heading text-4xl font-bold tracking-tight text-[#101828] md:text-5xl">
                Structured case studies &amp; implementation blueprints.
              </h1>
            </div>
            <p className="mt-1 text-lg lg:col-span-5 lg:mt-0 leading-relaxed text-[#475467]">
              Each project page walks through the business challenge,
              objectives, role boundaries, implementation phases, deliverables,
              and tools so you can evaluate how I think and execute.
            </p>
          </div>

          <div className="mt-8 flex items-start gap-3 rounded-2xl border border-[#DCE3EB] bg-[#F5F7FA] p-5 text-sm leading-relaxed text-[#475467]">
            <Info
              className="mt-0.5 h-5 w-5 shrink-0 text-[#0E8F81]"
              aria-hidden="true"
            />
            <p>
              <span className="font-semibold text-[#101828]">
                Transparency note:
              </span>{" "}
              To protect client confidentiality and avoid unverified claims, the
              entries below are presented as{" "}
              <span className="font-medium text-[#101828]">
                concept case studies
              </span>{" "}
              focused on real architecture and deliverables. Client names and
              verified metrics are only published with explicit written
              authorization.
            </p>
          </div>
        </div>
      </section>

      <section className="border-b border-[#DCE3EB] bg-[#F5F7FA] py-12 md:py-16">
        <div className="container-site">
          <div className="grid grid-cols-1 gap-8">
            {caseStudies.map((study) => (
              <article
                key={study.slug}
                className="rounded-2xl border border-[#DCE3EB] bg-white p-7 transition-colors hover:border-[#16B8A6] md:p-9"
              >
                <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
                  <div className="lg:col-span-8">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="inline-flex items-center rounded-full border border-[#B8EFE6] bg-[#ECFDFA] px-3 py-0.5 text-xs font-semibold text-[#0E8F81]">
                        {study.statusLabel}
                      </span>
                      <span className="text-xs font-medium text-[#667085]">
                        {study.category}
                      </span>
                    </div>

                    <h2 className="mt-4 font-heading text-2xl font-bold text-[#101828] md:text-3xl">
                      <Link
                        href={`/portfolio/${study.slug}/`}
                        className="transition-colors hover:text-[#0E8F81]"
                      >
                        {study.title}
                      </Link>
                    </h2>

                    <p className="mt-3 text-base leading-relaxed text-[#475467]">
                      {study.summary}
                    </p>

                    <div className="mt-6 flex flex-wrap gap-2">
                      {study.tools.map((tool) => (
                        <span
                          key={tool}
                          className="rounded-lg border border-[#DCE3EB] bg-[#F5F7FA] px-3 py-1 text-xs font-medium text-[#475467]"
                        >
                          {tool}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-col justify-between border-t border-[#DCE3EB] pt-6 lg:col-span-4 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
                    <div>
                      <p className="text-xs font-semibold tracking-wider text-[#667085] uppercase">
                        Related Services
                      </p>
                      <ul className="mt-3 space-y-2">
                        {study.relatedServiceSlugs.map((slug) => {
                          const service = getServiceBySlug(slug);
                          if (!service) return null;
                          return (
                            <li key={slug}>
                              <Link
                                href={`/services/${slug}/`}
                                className="text-sm font-medium text-[#101828] transition-colors hover:text-[#0E8F81]"
                              >
                                {service.title}
                              </Link>
                            </li>
                          );
                        })}
                      </ul>
                    </div>

                    <div className="mt-6">
                      <Link
                        href={`/portfolio/${study.slug}/`}
                        className="inline-flex items-center gap-2 rounded-lg bg-[#101828] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#1D2939]"
                      >
                        Read full breakdown
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner
        heading="Planning a similar project for your business?"
        description="Tell me what you’re building or fixing, and I’ll share how I would structure the deliverables and timeline."
        primaryLabel="Discuss Your Project"
        primaryHref="/contact/"
        secondaryLabel="Explore Services"
        secondaryHref="/services/"
        trackingLocation="portfolio_overview_cta"
      />
    </>
  );
}
