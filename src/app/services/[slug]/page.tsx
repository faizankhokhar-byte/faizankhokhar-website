import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Handshake,
  Info,
  Layers,
  Wrench,
} from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ButtonLink } from "@/components/ButtonLink";
import { CtaBanner } from "@/components/CtaBanner";
import { ServiceCard } from "@/components/ServiceCard";
import { ServiceVisual } from "@/components/ServiceVisual";
import { WorkflowDiagram } from "@/components/WorkflowDiagram";
import {
  getPillarById,
  getServiceBySlug,
  services,
} from "@/data/services";
import { getCaseStudyBySlug } from "@/data/portfolio";

interface ServicePageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: ServicePageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    return {
      title: "Service Not Found | Faizan Khokhar",
    };
  }

  return {
    title: service.seoTitle,
    description: service.seoDescription,
    alternates: {
      canonical: `/services/${service.slug}/`,
    },
    openGraph: {
      title: service.seoTitle,
      description: service.seoDescription,
      url: `/services/${service.slug}/`,
    },
  };
}

export default async function ServiceDetailPage({ params }: ServicePageProps) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  const pillar = getPillarById(service.pillar);
  const contactHref = `/contact/?service=${service.slug}`;
  const relatedServices = service.relatedServices
    .map((relatedSlug) => getServiceBySlug(relatedSlug))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  const linkedPortfolio = service.exampleSection.relatedPortfolioSlug
    ? getCaseStudyBySlug(service.exampleSection.relatedPortfolioSlug)
    : undefined;

  return (
    <>
      {/* 1 & 2. Breadcrumbs + Service Hero */}
      <section className="border-b border-[#DCE3EB] bg-white py-14 md:py-20">
        <div className="container-site">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Services", href: "/services/" },
              { label: service.title },
            ]}
          />

          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <span className="inline-flex items-center rounded-full border border-[#B8EFE6] bg-[#ECFDFA] px-3 py-1 text-xs font-semibold tracking-wide text-[#0E8F81]">
                {pillar.title} · {service.shortTitle}
              </span>

              <h1 className="mt-5 font-heading text-3xl leading-[1.14] font-bold tracking-tight text-[#101828] sm:text-4xl lg:text-[44px]">
                {service.headline}
              </h1>

              <p className="mt-5 text-base leading-relaxed text-[#475467] md:text-lg">
                {service.heroIntro}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <ButtonLink
                  href={contactHref}
                  variant="primary"
                  size="lg"
                  showArrow
                  trackingLocation={`service_hero_${service.slug}`}
                  trackingLabel="Discuss Your Project"
                >
                  Discuss Your Project
                </ButtonLink>
                <ButtonLink
                  href="#deliverables"
                  variant="secondary"
                  size="lg"
                >
                  What’s Included
                </ButtonLink>
              </div>
            </div>

            <div className="lg:col-span-6">
              <ServiceVisual visualType={service.visualType} />
            </div>
          </div>
        </div>
      </section>

      {/* 3. Business Problem */}
      <section className="border-b border-[#DCE3EB] bg-[#F5F7FA] py-16 md:py-24">
        <div className="container-site">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold tracking-[0.14em] text-[#0E8F81] uppercase">
                The Business Problem
              </p>
              <h2 className="mt-3 font-heading text-2xl font-bold tracking-tight text-[#101828] md:text-3xl">
                {service.businessProblem.heading}
              </h2>
              <div className="mt-5 space-y-4 text-base leading-relaxed text-[#475467]">
                {service.businessProblem.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="rounded-2xl border border-[#DCE3EB] bg-white p-6 md:p-8">
                <p className="font-heading text-sm font-bold text-[#101828]">
                  Common challenges this service addresses
                </p>
                <ul className="mt-5 space-y-4">
                  {service.businessProblem.painPoints.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-3 text-sm leading-relaxed text-[#475467]"
                    >
                      <AlertCircle
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#0E8F81]"
                        aria-hidden="true"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. What the Service Includes */}
      <section
        id="deliverables"
        className="scroll-mt-24 border-b border-[#DCE3EB] bg-white py-16 md:py-24"
      >
        <div className="container-site">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.14em] text-[#0E8F81] uppercase">
              Scope &amp; Deliverables
            </p>
            <h2 className="mt-3 font-heading text-2xl font-bold tracking-tight text-[#101828] md:text-3xl">
              What {service.title} includes
            </h2>
            <p className="mt-3 text-base text-[#667085]">
              Practical, deliverable-focused work tailored to your current stage
              and commercial priorities.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {service.deliverables.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-[#DCE3EB] bg-[#F5F7FA]/55 p-6"
              >
                <CheckCircle2
                  className="h-5 w-5 text-[#16B8A6]"
                  aria-hidden="true"
                />
                <h3 className="mt-4 font-heading text-base font-bold text-[#101828]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#667085]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>

          {service.complianceNote ? (
            <div className="mt-8 flex items-start gap-3 rounded-2xl border border-[#DCE3EB] bg-[#F5F7FA] p-5 text-sm leading-relaxed text-[#475467]">
              <Info
                className="mt-0.5 h-5 w-5 shrink-0 text-[#0E8F81]"
                aria-hidden="true"
              />
              <p>{service.complianceNote}</p>
            </div>
          ) : null}
        </div>
      </section>

      {/* 5. Process / Workflow Diagram */}
      <section className="border-b border-[#DCE3EB] bg-[#F5F7FA] py-16 md:py-24">
        <div className="container-site">
          <WorkflowDiagram steps={service.workflow} />
        </div>
      </section>

      {/* 6 & 7. Platforms & Collaboration */}
      <section className="border-b border-[#DCE3EB] bg-white py-16 md:py-24">
        <div className="container-site">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Platforms */}
            <div className="rounded-2xl border border-[#DCE3EB] bg-[#F5F7FA]/60 p-6 md:p-8 lg:col-span-5">
              <div className="flex items-center gap-2.5">
                <Wrench className="h-5 w-5 text-[#0E8F81]" aria-hidden="true" />
                <h2 className="font-heading text-xl font-bold text-[#101828]">
                  Platforms &amp; Focus Areas
                </h2>
              </div>

              {service.platformsNote ? (
                <p className="mt-3 text-sm leading-relaxed text-[#667085]">
                  {service.platformsNote}
                </p>
              ) : (
                <p className="mt-3 text-sm leading-relaxed text-[#667085]">
                  Implementation focuses on the platforms and ecosystems aligned
                  with this scope:
                </p>
              )}

              <ul className="mt-5 flex flex-wrap gap-2">
                {service.platforms.map((platform) => (
                  <li
                    key={platform}
                    className="rounded-lg border border-[#DCE3EB] bg-white px-3.5 py-2 text-sm font-medium text-[#101828]"
                  >
                    {platform}
                  </li>
                ))}
              </ul>
            </div>

            {/* Collaboration */}
            <div className="rounded-2xl border border-[#DCE3EB] bg-white p-6 md:p-8 lg:col-span-7">
              <div className="flex items-center gap-2.5">
                <Handshake
                  className="h-5 w-5 text-[#0E8F81]"
                  aria-hidden="true"
                />
                <h2 className="font-heading text-xl font-bold text-[#101828]">
                  How Collaboration Works
                </h2>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
                <div>
                  <h3 className="text-xs font-semibold tracking-wider text-[#667085] uppercase">
                    What you provide
                  </h3>
                  <ul className="mt-3 space-y-2.5 text-sm text-[#475467]">
                    {service.collaboration.clientProvides.map((item) => (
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

                <div>
                  <h3 className="text-xs font-semibold tracking-wider text-[#667085] uppercase">
                    What to expect from me
                  </h3>
                  <ul className="mt-3 space-y-2.5 text-sm text-[#475467]">
                    {service.collaboration.howWeWork.map((item) => (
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
          </div>
        </div>
      </section>

      {/* 8. Relevant Example / Illustrative Blueprint */}
      <section className="border-b border-[#DCE3EB] bg-[#F5F7FA] py-16 md:py-20">
        <div className="container-site">
          <div className="rounded-2xl border border-[#DCE3EB] bg-white p-7 md:p-10">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#B8EFE6] bg-[#ECFDFA] px-3 py-1 text-xs font-semibold text-[#0E8F81]">
                <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                {service.exampleSection.badge}
              </span>
              {service.exampleSection.isIllustrative ? (
                <span className="text-xs text-[#667085]">
                  Presented for clarity (not an unverified client metric claim)
                </span>
              ) : null}
            </div>

            <div className="mt-5 grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <h2 className="font-heading text-2xl font-bold text-[#101828]">
                  {service.exampleSection.title}
                </h2>
                <p className="mt-3 text-base leading-relaxed text-[#475467]">
                  {service.exampleSection.description}
                </p>

                {linkedPortfolio ? (
                  <div className="mt-6">
                    <Link
                      href={`/portfolio/${linkedPortfolio.slug}/`}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-[#0E8F81] hover:text-[#101828]"
                    >
                      Explore full concept case study
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                ) : null}
              </div>

              <div className="lg:col-span-5">
                <div className="rounded-xl border border-[#DCE3EB] bg-[#F5F7FA] p-5">
                  <p className="text-xs font-semibold tracking-wider text-[#101828] uppercase">
                    Key Architectural Highlights
                  </p>
                  <ul className="mt-3 space-y-2.5 text-sm text-[#475467]">
                    {service.exampleSection.highlights.map((highlight) => (
                      <li key={highlight} className="flex items-start gap-2.5">
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#16B8A6]"
                          aria-hidden="true"
                        />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 9. Related Services */}
      <section className="border-b border-[#DCE3EB] bg-white py-16 md:py-24">
        <div className="container-site">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold tracking-[0.14em] text-[#0E8F81] uppercase">
                Connected Capabilities
              </p>
              <h2 className="mt-2 font-heading text-2xl font-bold text-[#101828] md:text-3xl">
                Related services
              </h2>
            </div>
            <Link
              href="/services/"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#101828] hover:text-[#0E8F81]"
            >
              All services
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {relatedServices.map((related) => (
              <ServiceCard key={related.slug} service={related} showPillarTag />
            ))}
          </div>
        </div>
      </section>

      {/* 10. Service-specific Enquiry CTA (preselects this service) */}
      <CtaBanner
        eyebrow={service.title}
        heading={`${service.ctaText}.`}
        description="Share a brief overview of your current setup, timeline, and goals. Selecting the button below pre-fills this service on the enquiry page."
        primaryLabel={service.ctaText}
        primaryHref={contactHref}
        secondaryLabel="Browse All Services"
        secondaryHref="/services/"
        trackingLocation={`service_bottom_cta_${service.slug}`}
      />
    </>
  );
}
