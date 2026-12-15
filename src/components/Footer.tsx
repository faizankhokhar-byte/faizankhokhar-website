"use client";

import Image from "next/image";
import Link from "next/link";
import {
  CalendarCheck,
  Facebook,
  Globe,
  Linkedin,
  Mail,
  MessageCircle,
} from "lucide-react";
import { XLogo } from "@/components/XLogo";
import { siteConfig } from "@/lib/site-config";
import { services } from "@/data/services";
import { trackEmailClick } from "@/lib/analytics";

const profileIcons = {
  LinkedIn: Linkedin,
  Facebook: Facebook,
  X: XLogo,
} as const;

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-[#2E3540] bg-[#1C2128] text-white/80">
      <div className="container-site py-16">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand column */}
          <div className="lg:col-span-4">
            <Link
              href="/"
              aria-label="Faizan Khokhar Home"
              className="inline-flex items-center rounded-lg py-1 focus-visible:outline-2"
            >
              <Image
                src={siteConfig.logo.footerSrc}
                alt={siteConfig.logo.alt}
                width={siteConfig.logo.width}
                height={siteConfig.logo.height}
                className="h-12 w-auto"
              />
            </Link>

            <p className="mt-4 text-sm font-semibold text-[#16B8A6]">
              {siteConfig.title}
            </p>

            <p className="mt-2.5 max-w-sm text-sm leading-relaxed text-white/80">
              {siteConfig.tagline}
            </p>

            <div className="mt-6 space-y-2.5 text-sm">
              <div className="flex items-center gap-2.5 text-white/85">
                <Globe
                  className="h-4 w-4 shrink-0 text-[#16B8A6]"
                  aria-hidden="true"
                />
                <span>
                  Based in {siteConfig.location} · {siteConfig.availability}
                </span>
              </div>

              {siteConfig.socialProfiles.map((profile) => {
                const Icon = profileIcons[profile.label];
                return (
                  <div key={profile.url} className="flex items-center gap-2.5">
                    <Icon
                      className="h-4 w-4 shrink-0 text-[#16B8A6]"
                      aria-hidden="true"
                    />
                    <a
                      href={profile.url}
                      target="_blank"
                      rel="noopener noreferrer me"
                      className="font-medium text-white underline-offset-4 transition-colors hover:text-[#16B8A6] hover:underline"
                    >
                      {profile.label}
                    </a>
                  </div>
                );
              })}

              {siteConfig.contactEmailActive ? (
                <div className="flex items-center gap-2.5">
                  <Mail
                    className="h-4 w-4 shrink-0 text-[#16B8A6]"
                    aria-hidden="true"
                  />
                  <a
                    href={`mailto:${siteConfig.contactEmail}`}
                    onClick={() => trackEmailClick("footer")}
                    className="font-medium text-white underline-offset-4 transition-colors hover:text-[#16B8A6] hover:underline"
                  >
                    {siteConfig.contactEmail}
                  </a>
                </div>
              ) : null}

              {siteConfig.whatsappNumber ? (
                <div className="flex items-center gap-2.5">
                  <MessageCircle
                    className="h-4 w-4 shrink-0 text-[#16B8A6]"
                    aria-hidden="true"
                  />
                  <a
                    href={`https://wa.me/${siteConfig.whatsappNumber}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-white underline-offset-4 transition-colors hover:text-[#16B8A6] hover:underline"
                  >
                    WhatsApp
                  </a>
                </div>
              ) : null}

              <div className="flex items-center gap-2.5">
                <CalendarCheck
                  className="h-4 w-4 shrink-0 text-[#16B8A6]"
                  aria-hidden="true"
                />
                <a
                  href={siteConfig.bookingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-white underline-offset-4 transition-colors hover:text-[#16B8A6] hover:underline"
                >
                  {siteConfig.bookingLabel}
                </a>
              </div>
            </div>
          </div>

          {/* Quick links */}
          <div className="lg:col-span-2">
            <h2 className="font-heading text-xs font-semibold tracking-wider text-[#16B8A6] uppercase">
              Navigation
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {siteConfig.navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-white/85 transition-colors hover:text-[#16B8A6]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Service links */}
          <div className="md:col-span-2 lg:col-span-6">
            <h2 className="font-heading text-xs font-semibold tracking-wider text-[#16B8A6] uppercase">
              Services
            </h2>
            <ul className="mt-4 grid grid-cols-1 gap-x-6 gap-y-2.5 text-sm sm:grid-cols-2">
              {services.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/services/${service.slug}/`}
                    className="text-white/85 transition-colors hover:text-[#16B8A6]"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/15 pt-8 text-xs text-white/70 sm:flex-row sm:items-center">
          <p>
            © {currentYear} {siteConfig.name}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-6">
            <Link
              href="/privacy-policy/"
              className="text-white/80 transition-colors hover:text-[#16B8A6]"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms/"
              className="text-white/80 transition-colors hover:text-[#16B8A6]"
            >
              Terms of Use
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
