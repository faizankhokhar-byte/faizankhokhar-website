import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Privacy Policy | Faizan Khokhar",
  description:
    "How project enquiry data, analytics configuration, and visitor privacy are handled on faizankhokhar.com.",
  alternates: {
    canonical: "/privacy-policy/",
  },
};

export default function PrivacyPolicyPage() {
  return (
    <section className="bg-white py-14 md:py-20">
      <div className="container-site max-w-3xl">
        <Breadcrumbs
          items={[{ label: "Home", href: "/" }, { label: "Privacy Policy" }]}
        />

        <p className="text-xs font-semibold tracking-[0.14em] text-[#0E8F81] uppercase">
          Legal
        </p>
        <h1 className="mt-3 font-heading text-3xl font-bold tracking-tight text-[#101828] md:text-4xl">
          Privacy Policy
        </h1>
        <p className="mt-3 text-sm text-[#667085]">
          Website: {siteConfig.domain} · Operator: {siteConfig.name}
        </p>

        <div className="mt-10 space-y-8 text-base leading-relaxed text-[#475467]">
          <section>
            <h2 className="font-heading text-xl font-bold text-[#101828]">
              1. Information You Provide Voluntarily
            </h2>
            <p className="mt-3">
              When you submit a project enquiry through the{" "}
              <Link
                href="/contact/"
                className="font-medium text-[#0E8F81] underline underline-offset-2"
              >
                Contact page
              </Link>
              , you may provide your full name, work email address, company
              name, website URL, requested service, indicative budget range,
              timeline, and project details. This information is used solely to
              review your enquiry and respond to you.
            </p>
          </section>

          <section>
            <h2 className="font-heading text-xl font-bold text-[#101828]">
              2. Data Processing &amp; Storage Restraint
            </h2>
            <p className="mt-3">
              This website does not maintain an unnecessary database of visitor
              enquiries. When email delivery credentials are configured by the
              site owner, submitted enquiry details are transmitted directly to
              the designated business inbox to enable a response. If email
              delivery is not yet active (demo validation mode), submissions are
              validated without being stored or forwarded.
            </p>
          </section>

          <section>
            <h2 className="font-heading text-xl font-bold text-[#101828]">
              3. Analytics &amp; Measurement
            </h2>
            <p className="mt-3">
              Integration points for Google Analytics 4 (GA4) and Google Tag
              Manager (GTM) are built into this site, but tracking scripts only
              load if real measurement IDs are actively configured by the site
              owner. No placeholder tracking IDs or hidden third-party ad
              trackers are loaded by default.
            </p>
          </section>

          <section>
            <h2 className="font-heading text-xl font-bold text-[#101828]">
              4. External Links
            </h2>
            <p className="mt-3">
              This website contains links to external platforms such as{" "}
              <a
                href={siteConfig.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-[#0E8F81] underline underline-offset-2"
              >
                LinkedIn
              </a>
              . External sites operate under their own privacy policies and data
              practices.
            </p>
          </section>

          <section>
            <h2 className="font-heading text-xl font-bold text-[#101828]">
              5. Your Privacy Requests
            </h2>
            <p className="mt-3">
              You may request access to, correction of, or deletion of any
              correspondence you have sent by reaching out through the{" "}
              <Link
                href="/contact/"
                className="font-medium text-[#0E8F81] underline underline-offset-2"
              >
                Contact page
              </Link>{" "}
              or via LinkedIn.
            </p>
          </section>
        </div>
      </div>
    </section>
  );
}
