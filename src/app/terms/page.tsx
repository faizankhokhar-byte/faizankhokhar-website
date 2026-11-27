import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Terms of Use | Faizan Khokhar",
  description:
    "Terms governing use of faizankhokhar.com, illustrative examples, service descriptions, and independent consulting engagements.",
  alternates: {
    canonical: "/terms/",
  },
};

export default function TermsPage() {
  return (
    <section className="bg-white py-14 md:py-20">
      <div className="container-site max-w-3xl">
        <Breadcrumbs
          items={[{ label: "Home", href: "/" }, { label: "Terms of Use" }]}
        />

        <p className="text-xs font-semibold tracking-[0.14em] text-[#0E8F81] uppercase">
          Legal
        </p>
        <h1 className="mt-3 font-heading text-3xl font-bold tracking-tight text-[#101828] md:text-4xl">
          Terms of Use
        </h1>
        <p className="mt-3 text-sm text-[#667085]">
          Website: {siteConfig.domain} · Operator: {siteConfig.name}
        </p>

        <div className="mt-10 space-y-8 text-base leading-relaxed text-[#475467]">
          <section>
            <h2 className="font-heading text-xl font-bold text-[#101828]">
              1. Informational Purpose
            </h2>
            <p className="mt-3">
              The content on {siteConfig.domain} is provided for general
              informational purposes to describe the independent consulting and
              implementation services offered by {siteConfig.name}. Submitting
              an enquiry does not establish a client-consultant agreement until
              scope, pricing, timelines, and terms are mutually agreed in
              writing.
            </p>
          </section>

          <section>
            <h2 className="font-heading text-xl font-bold text-[#101828]">
              2. Illustrative Examples &amp; Concept Case Studies
            </h2>
            <p className="mt-3">
              Where mockups, workflow diagrams, or concept case studies appear
              on this website (including social media launch-grid previews,
              LinkedIn outreach diagrams, and portfolio process blueprints),
              they are explicitly labeled as illustrative examples demonstrating
              methodology and deliverables, not claims of verified client
              outcomes or third-party endorsements.
            </p>
          </section>

          <section>
            <h2 className="font-heading text-xl font-bold text-[#101828]">
              3. No Guaranteed Commercial Outcomes
            </h2>
            <p className="mt-3">
              Digital marketing, outbound email, lead research, LinkedIn
              outreach, social media management, and sourcing depend on market
              demand, product positioning, budget, and third-party platform
              policies. Nothing on this site guarantees specific lead volumes,
              reply rates, follower counts, meetings, or revenue.
            </p>
          </section>

          <section>
            <h2 className="font-heading text-xl font-bold text-[#101828]">
              4. Third-Party Platforms &amp; Compliance
            </h2>
            <p className="mt-3">
              Services involving third-party platforms (such as Meta Ads, Google
              Ads, TikTok Ads, Shopify, WordPress, Klaviyo, Instantly,
              Apollo.io, Clay, LinkedIn Sales Navigator, Dripify, or Instagram)
              remain subject to each platform’s own terms of service and
              applicable regional regulations.
            </p>
          </section>

          <section>
            <h2 className="font-heading text-xl font-bold text-[#101828]">
              5. Questions
            </h2>
            <p className="mt-3">
              Questions regarding these terms can be raised through the{" "}
              <Link
                href="/contact/"
                className="font-medium text-[#0E8F81] underline underline-offset-2"
              >
                Contact page
              </Link>
              .
            </p>
          </section>
        </div>
      </div>
    </section>
  );
}
