import { ButtonLink } from "./ButtonLink";

interface CtaBannerProps {
  eyebrow?: string;
  heading: string;
  description: string;
  primaryLabel: string;
  primaryHref: string;
  primaryExternal?: boolean;
  secondaryLabel?: string;
  secondaryHref?: string;
  trackingLocation: string;
}

export function CtaBanner({
  eyebrow = "Start a conversation",
  heading,
  description,
  primaryLabel,
  primaryHref,
  primaryExternal = false,
  secondaryLabel,
  secondaryHref,
  trackingLocation,
}: CtaBannerProps) {
  return (
    <section className="py-16 md:py-24">
      <div className="container-site">
        <div className="relative overflow-hidden rounded-2xl border border-[#101828] bg-[#101828] px-6 py-12 text-white md:px-14 md:py-16">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-[#16B8A6]/15 blur-3xl"
          />
          <div className="relative max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.14em] text-[#16B8A6] uppercase">
              {eyebrow}
            </p>
            <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight text-white md:text-4xl">
              {heading}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#CBD5E1] md:text-lg">
              {description}
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <ButtonLink
                href={primaryHref}
                external={primaryExternal}
                variant="teal"
                size="lg"
                showArrow
                trackingLocation={trackingLocation}
                trackingLabel={primaryLabel}
              >
                {primaryLabel}
              </ButtonLink>
              {secondaryLabel && secondaryHref ? (
                <ButtonLink
                  href={secondaryHref}
                  variant="secondary"
                  size="lg"
                  className="border-white/20 bg-white/5 text-white hover:border-white/40 hover:bg-white/10"
                  trackingLocation={trackingLocation}
                  trackingLabel={secondaryLabel}
                >
                  {secondaryLabel}
                </ButtonLink>
              ) : null}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
