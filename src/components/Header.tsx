"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import { trackCtaClick } from "@/lib/analytics";

export function Header() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [mobileMenuOpen]);

  const isActiveRoute = (href: string) => {
    if (href === "/") {
      return pathname === "/";
    }
    return pathname === href || pathname.startsWith(href);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-[#DCE3EB] bg-white/95 backdrop-blur-md">
      <div className="container-site flex h-20 items-center justify-between gap-4">
        <Link
          href="/"
          className="inline-flex items-center rounded-lg py-1 focus-visible:outline-2"
          aria-label="Faizan Khokhar Home"
        >
          <Image
            src={siteConfig.logo.src}
            alt={siteConfig.logo.alt}
            width={siteConfig.logo.width}
            height={siteConfig.logo.height}
            priority
            className="h-10 w-auto sm:h-11"
          />
        </Link>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-1 lg:flex"
        >
          {siteConfig.navLinks.map((item) => {
            const active = isActiveRoute(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                  active
                    ? "bg-[#F5F7FA] text-[#101828]"
                    : "text-[#475467] hover:bg-[#F5F7FA]/70 hover:text-[#101828]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={siteConfig.bookingUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() =>
              trackCtaClick({
                cta_label: "Book a Call",
                cta_location: "header",
                destination: siteConfig.bookingUrl,
              })
            }
            className="inline-flex items-center justify-center rounded-lg bg-[#101828] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#1D2939]"
          >
            Book a Call
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-navigation-menu"
          aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#DCE3EB] bg-white text-[#101828] transition-colors hover:bg-[#F5F7FA] lg:hidden"
        >
          {mobileMenuOpen ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </div>

      {mobileMenuOpen ? (
        <div
          id="mobile-navigation-menu"
          className="border-t border-[#DCE3EB] bg-white lg:hidden"
        >
          <nav
            aria-label="Mobile navigation"
            className="container-site flex flex-col gap-1 py-4"
          >
            {siteConfig.navLinks.map((item) => {
              const active = isActiveRoute(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`rounded-lg px-3.5 py-2.5 text-[15px] font-medium transition-colors ${
                    active
                      ? "bg-[#F5F7FA] text-[#101828]"
                      : "text-[#475467] hover:bg-[#F5F7FA] hover:text-[#101828]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <div className="mt-3 border-t border-[#DCE3EB] pt-3">
              <a
                href={siteConfig.bookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackCtaClick({
                    cta_label: "Book a Call",
                    cta_location: "mobile_menu",
                    destination: siteConfig.bookingUrl,
                  })
                }
                className="flex w-full items-center justify-center rounded-lg bg-[#101828] px-4 py-3 text-sm font-medium text-white transition-colors hover:bg-[#1D2939]"
              >
                Book a Call
              </a>
            </div>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
