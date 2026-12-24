import type { Metadata } from "next";
import { Cpu, Globe, TrendingUp } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ServiceCard } from "@/components/ServiceCard";
import { CtaBanner } from "@/components/CtaBanner";
import { getServicesByPillar, servicePillars } from "@/data/services";

export const metadata: Metadata = {
  title:
    "Services: Digital Growth, Technology, Automation & Sourcing | Faizan Khokhar",
  description:
    "Explore specialized digital services across performance marketing, marketing technology, email systems, lead generation, web development, automation, social media, LinkedIn outreach, and global sourcing.",
  alternates: {
    canonical: "/services/",
  },
};

const pillarIcons = {
  "digital-growth": TrendingUp,
  "technology-automation": Cpu,
  "global-sourcing": Globe,
} as const;

export default function ServicesOverviewPage() {
  return (
    <>
      <section className="border-b border-[#DCE3EB] bg-white py-10 md:py-14">
        <div className="container-site">
          <Breadcrumbs
            items={[{ label: "Home", href: "/" }, { label: "Services" }]}
          />

          <div className="grid gap-x-12 gap-y-4 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold tracking-[0.14em] text-[#0E8F81] uppercase">
                Services
              </p>
              <h1 className="mt-3 font-heading text-4xl font-bold tracking-tight text-[#101828] md:text-5xl">
                Digital Expertise for Businesses Ready to Grow.
              </h1>
            </div>
            <p className="mt-1 text-lg lg:col-span-5 lg:mt-0 leading-relaxed text-[#475467]">
              I offer specialized digital services across customer acquisition,
              technology implementation, business automation, and international
              sourcing. I focus on understanding requirements and delivering
              solutions aligned with business objectives.
            </p>
          </div>

          {/* Quick pillar navigation */}
          <div className="mt-10 flex flex-wrap gap-3">
            {servicePillars.map((pillar) => (
              <a
                key={pillar.id}
                href={`#${pillar.id}`}
                className="inline-flex items-center gap-2 rounded-full border border-[#DCE3EB] bg-[#F5F7FA] px-4 py-2 text-sm font-medium text-[#101828] transition-colors hover:border-[#16B8A6] hover:bg-white hover:text-[#0E8F81]"
              >
                {pillar.title}
              </a>
            ))}
          </div>
        </div>
      </section>

      {servicePillars.map((pillar, index) => {
        const Icon = pillarIcons[pillar.id];
        const pillarServices = getServicesByPillar(pillar.id);
        const isAlternating = index % 2 === 0;

        return (
          <section
            key={pillar.id}
            id={pillar.id}
            className={`scroll-mt-24 border-b border-[#DCE3EB] py-12 md:py-16 ${
              isAlternating ? "bg-[#F5F7FA]" : "bg-white"
            }`}
          >
            <div className="container-site">
              <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
                <div className="max-w-2xl">
                  <div className="flex items-center gap-3">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#B8EFE6] bg-[#ECFDFA] text-[#0E8F81]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="text-xs font-semibold tracking-[0.14em] text-[#0E8F81] uppercase">
                      Pillar {pillar.code}
                    </span>
                  </div>
                  <h2 className="mt-4 font-heading text-3xl font-bold tracking-tight text-[#101828]">
                    {pillar.title}
                  </h2>
                  <p className="mt-3 text-base text-[#667085]">
                    {pillar.shortDescription}
                  </p>
                </div>
                <p className="text-xs font-medium text-[#667085]">
                  {pillarServices.length}{" "}
                  {pillarServices.length === 1
                    ? "dedicated service"
                    : "dedicated services"}
                </p>
              </div>

              <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                {pillarServices.map((service) => (
                  <ServiceCard key={service.slug} service={service} />
                ))}
              </div>
            </div>
          </section>
        );
      })}

      <CtaBanner
        eyebrow="Not sure where to start?"
        heading="Need a combination of marketing, technology, and automation?"
        description="Many projects span more than one discipline, such as pairing a website build with clean GA4 tracking and automated lead routing. Share your goals and I’ll help prioritize the right starting point."
        primaryLabel="Discuss Multiple Services"
        primaryHref="/contact/?service=multiple-services"
        secondaryLabel="View Case Study Concepts"
        secondaryHref="/portfolio/"
        trackingLocation="services_overview_cta"
      />
    </>
  );
}
