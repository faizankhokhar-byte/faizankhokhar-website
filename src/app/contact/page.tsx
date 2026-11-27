import type { Metadata } from "next";
import { Suspense } from "react";
import { Globe, Info, Linkedin, Mail, ShieldCheck } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ContactForm } from "@/components/ContactForm";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Contact & Project Enquiry | Faizan Khokhar",
  description:
    "Start a conversation about performance marketing, marketing technology, email systems, lead generation, web development, business automation, social media, LinkedIn outreach, or global sourcing.",
  alternates: {
    canonical: "/contact/",
  },
};

export default function ContactPage() {
  const isDeliveryConfigured = Boolean(
    process.env.RESEND_API_KEY?.trim() &&
      process.env.CONTACT_TO_EMAIL?.trim() &&
      process.env.CONTACT_FROM_EMAIL?.trim()
  );

  return (
    <section className="bg-[#F5F7FA] py-14 md:py-20">
      <div className="container-site">
        <Breadcrumbs
          items={[{ label: "Home", href: "/" }, { label: "Contact" }]}
        />

        <div className="max-w-3xl">
          <p className="text-xs font-semibold tracking-[0.14em] text-[#0E8F81] uppercase">
            Contact &amp; Enquiry
          </p>
          <h1 className="mt-3 font-heading text-4xl font-bold tracking-tight text-[#101828] md:text-5xl">
            Tell me about what you’re building.
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-[#475467]">
            Share a clear summary of your goals, current tools, and timeline. I
            work directly with international clients and teams from Pakistan.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          {/* Form Column */}
          <div className="lg:col-span-8">
            <Suspense
              fallback={
                <div className="rounded-2xl border border-[#DCE3EB] bg-white p-8 text-sm text-[#667085]">
                  Loading project enquiry form...
                </div>
              }
            >
              <ContactForm />
            </Suspense>
          </div>

          {/* Direct Channels & Honesty Notice */}
          <aside className="space-y-6 lg:col-span-4">
            <div className="rounded-2xl border border-[#DCE3EB] bg-white p-6">
              <h2 className="font-heading text-lg font-bold text-[#101828]">
                Direct channels
              </h2>

              <div className="mt-5 space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <Linkedin
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#0E8F81]"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-semibold text-[#101828]">LinkedIn</p>
                    <a
                      href={siteConfig.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-0.5 block text-[#0E8F81] underline underline-offset-2 hover:text-[#101828]"
                    >
                      Connect or message directly
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3 border-t border-[#DCE3EB] pt-4">
                  <Mail
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#0E8F81]"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-semibold text-[#101828]">Email</p>
                    {siteConfig.contactEmailActive ? (
                      <a
                        href={`mailto:${siteConfig.contactEmail}`}
                        className="mt-0.5 block text-[#0E8F81] underline underline-offset-2 hover:text-[#101828]"
                      >
                        {siteConfig.contactEmail}
                      </a>
                    ) : (
                      <div className="mt-0.5 space-y-1">
                        <p className="font-medium text-[#475467]">
                          {siteConfig.contactEmail}
                        </p>
                        <p className="text-xs leading-relaxed text-[#667085]">
                          Configurable placeholder address. Activate via{" "}
                          <code className="rounded bg-[#F5F7FA] px-1 py-0.5 text-[11px]">
                            NEXT_PUBLIC_CONTACT_EMAIL_ACTIVE=true
                          </code>{" "}
                          once this inbox is confirmed live.
                        </p>
                      </div>
                    )}
                  </div>
                </div>

                <div className="flex items-start gap-3 border-t border-[#DCE3EB] pt-4">
                  <Globe
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#0E8F81]"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-semibold text-[#101828]">
                      Location &amp; Availability
                    </p>
                    <p className="mt-0.5 text-[#667085]">
                      Based in {siteConfig.location} · Available for
                      international projects worldwide.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {!isDeliveryConfigured ? (
              <div className="rounded-2xl border border-amber-200 bg-amber-50/70 p-6">
                <div className="flex items-start gap-3">
                  <Info
                    className="mt-0.5 h-5 w-5 shrink-0 text-amber-700"
                    aria-hidden="true"
                  />
                  <div className="text-xs leading-relaxed text-[#475467]">
                    <p className="font-heading text-sm font-bold text-[#101828]">
                      Form backend in validation mode
                    </p>
                    <p className="mt-1.5">
                      Client/server validation and spam checks are active, while
                      live email delivery awaits{" "}
                      <code className="rounded bg-white px-1 py-0.5">
                        RESEND_API_KEY
                      </code>
                      ,{" "}
                      <code className="rounded bg-white px-1 py-0.5">
                        CONTACT_TO_EMAIL
                      </code>
                      , and{" "}
                      <code className="rounded bg-white px-1 py-0.5">
                        CONTACT_FROM_EMAIL
                      </code>
                      . Until configured, the form will clearly report demo
                      validation mode rather than falsely claiming delivery.
                    </p>
                  </div>
                </div>
              </div>
            ) : null}

            <div className="rounded-2xl border border-[#DCE3EB] bg-white p-6">
              <div className="flex items-start gap-3">
                <ShieldCheck
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#0E8F81]"
                  aria-hidden="true"
                />
                <div className="text-xs leading-relaxed text-[#667085]">
                  <p className="font-heading text-sm font-bold text-[#101828]">
                    What happens next
                  </p>
                  <p className="mt-1.5">
                    I review every enquiry personally, checking fit, technical
                    requirements, and scope before suggesting a practical next
                    step or introductory call.
                  </p>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
