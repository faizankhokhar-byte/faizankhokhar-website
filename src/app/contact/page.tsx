import type { Metadata } from "next";
import { Suspense } from "react";
import {
  ArrowRight,
  CalendarCheck,
  Clock,
  Globe,
  Linkedin,
  Mail,
  MessageCircle,
  ShieldCheck,
} from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ContactForm } from "@/components/ContactForm";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Contact & Project Enquiry | Faizan Khokhar",
  description:
    "Book a free 30-minute audit call or send a project enquiry about paid ads, conversion tracking, GA4/GTM, marketing automation, web development or sourcing.",
  alternates: {
    canonical: "/contact/",
  },
};

export default function ContactPage() {
  return (
    <section className="bg-[#F5F7FA] py-10 md:py-14">
      <div className="container-site">
        <Breadcrumbs
          items={[{ label: "Home", href: "/" }, { label: "Contact" }]}
        />

        <div className="grid gap-x-12 gap-y-4 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold tracking-[0.14em] text-[#0E8F81] uppercase">
              Contact &amp; Enquiry
            </p>
            <h1 className="mt-3 font-heading text-4xl font-bold tracking-tight text-[#101828] md:text-5xl">
              Let’s find what’s holding your ads back.
            </h1>
          </div>
          <p className="mt-1 text-lg lg:col-span-5 lg:mt-0 leading-relaxed text-[#475467]">
            The fastest way to start is a free 30-minute audit call. Prefer
            writing? Send the form below with your goals, current tools and
            timeline. {siteConfig.responseTime}
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          {/* Form Column */}
          <div className="lg:col-span-8">
            <Suspense
              fallback={
                <div
                  aria-hidden="true"
                  className="animate-pulse space-y-5 rounded-2xl border border-[#DCE3EB] bg-white p-8"
                >
                  <div className="h-6 w-1/3 rounded bg-[#F5F7FA]" />
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div className="h-11 rounded-lg bg-[#F5F7FA]" />
                    <div className="h-11 rounded-lg bg-[#F5F7FA]" />
                  </div>
                  <div className="h-11 rounded-lg bg-[#F5F7FA]" />
                  <div className="h-32 rounded-lg bg-[#F5F7FA]" />
                  <div className="h-12 w-40 rounded-xl bg-[#F5F7FA]" />
                </div>
              }
            >
              <ContactForm />
            </Suspense>
          </div>

          {/* Direct Channels & Honesty Notice */}
          <aside className="space-y-6 lg:col-span-4">
            <div className="rounded-2xl border border-[#101828] bg-[#101828] p-6 text-white">
              <CalendarCheck
                className="h-6 w-6 text-[#16B8A6]"
                aria-hidden="true"
              />
              <h2 className="mt-3 font-heading text-lg font-bold text-white">
                Free 30-minute audit call
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#CBD5E1]">
                We review your ad accounts and tracking together on Google Meet.
                You leave with a clear list of what to fix first.
              </p>
              <a
                href={siteConfig.bookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#16B8A6] px-5 py-3 text-sm font-semibold text-[#101828] transition-colors hover:bg-[#13A494]"
              >
                Pick a time
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>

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

                {siteConfig.contactEmailActive ? (
                  <div className="flex items-start gap-3 border-t border-[#DCE3EB] pt-4">
                    <Mail
                      className="mt-0.5 h-5 w-5 shrink-0 text-[#0E8F81]"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-semibold text-[#101828]">Email</p>
                      <a
                        href={`mailto:${siteConfig.contactEmail}`}
                        className="mt-0.5 block text-[#0E8F81] underline underline-offset-2 hover:text-[#101828]"
                      >
                        {siteConfig.contactEmail}
                      </a>
                    </div>
                  </div>
                ) : null}

                {siteConfig.whatsappNumber ? (
                  <div className="flex items-start gap-3 border-t border-[#DCE3EB] pt-4">
                    <MessageCircle
                      className="mt-0.5 h-5 w-5 shrink-0 text-[#0E8F81]"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-semibold text-[#101828]">WhatsApp</p>
                      <a
                        href={`https://wa.me/${siteConfig.whatsappNumber}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-0.5 block text-[#0E8F81] underline underline-offset-2 hover:text-[#101828]"
                      >
                        Send a message
                      </a>
                    </div>
                  </div>
                ) : null}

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
                  <p className="mt-2 flex items-center gap-1.5 font-medium text-[#475467]">
                    <Clock
                      className="h-3.5 w-3.5 text-[#0E8F81]"
                      aria-hidden="true"
                    />
                    {siteConfig.responseTime}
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
