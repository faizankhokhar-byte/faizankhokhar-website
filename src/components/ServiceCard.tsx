import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ServiceItem } from "@/data/services";
import { getPillarById } from "@/data/services";

interface ServiceCardProps {
  service: ServiceItem;
  showPillarTag?: boolean;
}

export function ServiceCard({
  service,
  showPillarTag = false,
}: ServiceCardProps) {
  const pillar = getPillarById(service.pillar);

  return (
    <Link
      href={`/services/${service.slug}/`}
      className="group flex h-full flex-col justify-between rounded-2xl border border-[#DCE3EB] bg-white p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#16B8A6] hover:shadow-[0_12px_28px_-14px_rgba(16,24,40,0.16)] focus-visible:border-[#16B8A6]"
    >
      <div>
        {showPillarTag ? (
          <span className="inline-flex items-center rounded-full border border-[#DCE3EB] bg-[#F5F7FA] px-2.5 py-0.5 text-[11px] font-semibold tracking-wide text-[#475467]">
            {pillar.title}
          </span>
        ) : null}

        <h3
          className={`font-heading text-lg font-bold text-[#101828] transition-colors group-hover:text-[#0E8F81] ${
            showPillarTag ? "mt-3" : ""
          }`}
        >
          {service.title}
        </h3>
        <p className="mt-2.5 text-sm leading-relaxed text-[#667085]">
          {service.summary}
        </p>
      </div>

      <div className="mt-6 flex items-center justify-between border-t border-[#DCE3EB]/70 pt-4">
        <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#101828] transition-colors group-hover:text-[#0E8F81]">
          Explore service
          <ArrowRight
            className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </span>
      </div>
    </Link>
  );
}
