import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  CheckCircle2,
  Info,
  Lightbulb,
  Target,
  UserCheck,
  Users,
} from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CtaBanner } from "@/components/CtaBanner";
import { ProjectViewTracker } from "@/components/ProjectViewTracker";
import { ServiceCard } from "@/components/ServiceCard";
import { ServiceVisual } from "@/components/ServiceVisual";
import { caseStudies, getCaseStudyBySlug } from "@/data/portfolio";
import { getServiceBySlug } from "@/data/services";

interface CaseStudyPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return caseStudies.map((study) => ({ slug: study.slug }));
}

export async function generateMetadata({
  params,
}: CaseStudyPageProps): Promise<Metadata> {
  const { slug } = await params;
  const study = getCaseStudyBySlug(slug);

  if (!study) {
    return { title: "Case Study Not Found | Faizan Khokhar" };
  }

  return {
    title: study.seoTitle,
    description: study.seoDescription,
    alternates: {
      canonical: `/portfolio/${study.slug}/`,
    },
  };
}

export default async function CaseStudyDetailPage({
  params,
}: CaseStudyPageProps) {
  const { slug } = await params;
  const study = getCaseStudyBySlug(slug);

  if (!study) {
    notFound();
  }

  const relatedServices = study.relatedServiceSlugs
    .map((serviceSlug) => getServiceBySlug(serviceSlug))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  const visualMap = {
    "outbound-system": "lead-generation",
    "ecommerce-build": "web-development",
    "tracking-automation": "marketing-technology",
  } as const;

  const primaryServiceSlug =
    study.relatedServiceSlugs[0] || "multiple-services";

  return (
    <>
      <ProjectViewTracker
        slug={study.slug}
        title={study.title}
        category={study.category}
      />

      {/* Hero */}
      <section className="border-b border-[#DCE3EB] bg-white py-10 md:py-14">
        <div className="container-site">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Portfolio", href: "/portfolio/" },
              { label: study.title },
            ]}
          />

          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center rounded-full border border-[#B8EFE6] bg-[#ECFDFA] px-3 py-1 text-xs font-semibold text-[#0E8F81]">
                  {study.statusLabel}
                </span>
                <span className="text-xs font-medium text-[#667085]">
                  {study.category}
                </span>
              </div>

              <h1 className="mt-5 font-heading text-3xl font-bold tracking-tight text-[#101828] sm:text-4xl lg:text-[42px]">
                {study.title}
              </h1>

              <p className="mt-5 text-base leading-relaxed text-[#475467] md:text-lg">
                {study.summary}
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                {study.tools.map((tool) => (
                  <span
                    key={tool}
                    className="rounded-lg border border-[#DCE3EB] bg-[#F5F7FA] px-3 py-1.5 text-xs font-medium text-[#101828]"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6">
              <ServiceVisual visualType={visualMap[study.visualType]} />
            </div>
          </div>
        </div>
      </section>

      {/* Challenge & Objectives */}
      <section className="border-b border-[#DCE3EB] bg-[#F5F7FA] py-12 md:py-16">
        <div className="container-site">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="rounded-2xl border border-[#DCE3EB] bg-white p-7 lg:col-span-6">
              <p className="text-xs font-semibold tracking-[0.14em] text-[#0E8F81] uppercase">
                Challenge
              </p>
              <h2 className="mt-2 font-heading text-2xl font-bold text-[#101828]">
                Problem context
              </h2>
              <div className="mt-4 space-y-4 text-sm leading-relaxed text-[#475467] md:text-base">
                {study.challenge.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-[#DCE3EB] bg-white p-7 lg:col-span-6">
              <div className="flex items-center gap-2">
                <Target className="h-4 w-4 text-[#0E8F81]" aria-hidden="true" />
                <p className="text-xs font-semibold tracking-[0.14em] text-[#0E8F81] uppercase">
                  Objectives
                </p>
              </div>
              <h2 className="mt-2 font-heading text-2xl font-bold text-[#101828]">
                What the system is built to achieve
              </h2>
              <ul className="mt-5 space-y-3.5 text-sm leading-relaxed text-[#475467]">
                {study.objectives.map((obj) => (
                  <li key={obj} className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#16B8A6]"
                      aria-hidden="true"
                    />
                    <span>{obj}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Role Distinction */}
      <section className="border-b border-[#DCE3EB] bg-white py-12 md:py-16">
        <div className="container-site">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.14em] text-[#0E8F81] uppercase">
              Role &amp; Ownership
            </p>
            <h2 className="mt-2 font-heading text-2xl font-bold text-[#101828] md:text-3xl">
              Clear separation of responsibilities
            </h2>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="rounded-2xl border border-[#DCE3EB] bg-[#F5F7FA]/60 p-6 md:p-8">
              <div className="flex items-center gap-2.5">
                <UserCheck
                  className="h-5 w-5 text-[#0E8F81]"
                  aria-hidden="true"
                />
                <h3 className="font-heading text-lg font-bold text-[#101828]">
                  Faizan’s Scope
                </h3>
              </div>
              <ul className="mt-4 space-y-3 text-sm text-[#475467]">
                {study.role.faizanScope.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#16B8A6]"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-[#DCE3EB] bg-white p-6 md:p-8">
              <div className="flex items-center gap-2.5">
                <Users className="h-5 w-5 text-[#0E8F81]" aria-hidden="true" />
                <h3 className="font-heading text-lg font-bold text-[#101828]">
                  Client / Team Scope
                </h3>
              </div>
              <ul className="mt-4 space-y-3 text-sm text-[#475467]">
                {study.role.teamOrClientScope.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#101828]"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Implementation & Deliverables */}
      <section className="border-b border-[#DCE3EB] bg-[#F5F7FA] py-12 md:py-16">
        <div className="container-site">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.14em] text-[#0E8F81] uppercase">
              Implementation
            </p>
            <h2 className="mt-2 font-heading text-2xl font-bold text-[#101828] md:text-3xl">
              Execution sequence &amp; deliverables
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {study.implementation.map((step) => (
              <div
                key={step.phase}
                className="rounded-2xl border border-[#DCE3EB] bg-white p-6"
              >
                <span className="text-xs font-semibold tracking-wider text-[#0E8F81] uppercase">
                  {step.phase}
                </span>
                <h3 className="mt-2 font-heading text-base font-bold text-[#101828]">
                  {step.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#667085]">
                  {step.details}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="rounded-2xl border border-[#DCE3EB] bg-white p-7 lg:col-span-6">
              <h3 className="font-heading text-lg font-bold text-[#101828]">
                Core Deliverables
              </h3>
              <ul className="mt-4 space-y-3 text-sm text-[#475467]">
                {study.deliverables.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#16B8A6]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-[#DCE3EB] bg-white p-7 lg:col-span-6">
              <div className="flex items-center gap-2">
                <Lightbulb
                  className="h-5 w-5 text-[#0E8F81]"
                  aria-hidden="true"
                />
                <h3 className="font-heading text-lg font-bold text-[#101828]">
                  Key Takeaways
                </h3>
              </div>
              <ul className="mt-4 space-y-3 text-sm text-[#475467]">
                {study.takeaways.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#101828]"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Verified Outcomes slot (honest concept disclosure) */}
          <div className="mt-8 flex items-start gap-3 rounded-2xl border border-[#DCE3EB] bg-white p-6">
            <Info
              className="mt-0.5 h-5 w-5 shrink-0 text-[#0E8F81]"
              aria-hidden="true"
            />
            <div>
              <h3 className="font-heading text-base font-bold text-[#101828]">
                Verified Outcomes Policy
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#667085]">
                {study.verifiedOutcomesNote}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Related Services */}
      <section className="border-b border-[#DCE3EB] bg-white py-12 md:py-16">
        <div className="container-site">
          <h2 className="font-heading text-2xl font-bold text-[#101828] md:text-3xl">
            Related services behind this blueprint
          </h2>
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {relatedServices.map((service) => (
              <ServiceCard key={service.slug} service={service} showPillarTag />
            ))}
          </div>
        </div>
      </section>

      <CtaBanner
        heading="Want to apply a similar structure to your business?"
        description="Share your context and goals, and I’ll outline a tailored approach suited to your stack, market, and team."
        primaryLabel="Discuss a Similar Project"
        primaryHref={`/contact/?service=${primaryServiceSlug}`}
        secondaryLabel="Back to Portfolio"
        secondaryHref="/portfolio/"
        trackingLocation={`portfolio_detail_${study.slug}`}
      />
    </>
  );
}
