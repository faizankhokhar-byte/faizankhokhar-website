import type { WorkflowStep } from "@/data/services";

interface WorkflowDiagramProps {
  steps: WorkflowStep[];
  heading?: string;
  subheading?: string;
}

export function WorkflowDiagram({
  steps,
  heading = "How I implement this",
  subheading = "A structured four-step process designed for clarity, accountability, and dependable handover.",
}: WorkflowDiagramProps) {
  return (
    <div>
      <div className="max-w-2xl">
        <h2 className="font-heading text-2xl font-bold text-[#101828] md:text-3xl">
          {heading}
        </h2>
        <p className="mt-3 text-base text-[#667085]">{subheading}</p>
      </div>

      <ol className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
        {steps.map((item, idx) => (
          <li
            key={item.step}
            className="relative flex flex-col rounded-2xl border border-[#DCE3EB] bg-white p-6"
          >
            <div className="flex items-center justify-between">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[#ECFDFA] font-heading text-sm font-bold text-[#0E8F81] border border-[#B8EFE6]">
                {item.step}
              </span>
              {idx < steps.length - 1 ? (
                <span
                  aria-hidden="true"
                  className="hidden h-px flex-1 bg-[#DCE3EB] ml-4 lg:block"
                />
              ) : null}
            </div>
            <h3 className="mt-5 font-heading text-base font-bold text-[#101828]">
              {item.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#667085]">
              {item.detail}
            </p>
          </li>
        ))}
      </ol>
    </div>
  );
}
