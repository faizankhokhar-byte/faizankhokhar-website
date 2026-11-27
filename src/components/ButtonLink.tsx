"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { trackCtaClick } from "@/lib/analytics";
import type { ReactNode } from "react";

interface ButtonLinkProps {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "teal" | "ghost";
  size?: "sm" | "md" | "lg";
  className?: string;
  showArrow?: boolean;
  trackingLocation?: string;
  trackingLabel?: string;
  external?: boolean;
}

const variantClasses: Record<NonNullable<ButtonLinkProps["variant"]>, string> = {
  primary:
    "bg-[#101828] text-white hover:bg-[#1D2939] border border-[#101828] shadow-xs",
  secondary:
    "bg-white text-[#101828] hover:bg-[#F5F7FA] border border-[#DCE3EB] hover:border-[#101828]/30",
  teal: "bg-[#16B8A6] text-[#101828] font-semibold hover:bg-[#13A494] border border-[#16B8A6] shadow-xs",
  ghost:
    "bg-transparent text-[#101828] hover:text-[#0E8F81] border border-transparent px-0",
};

const sizeClasses: Record<NonNullable<ButtonLinkProps["size"]>, string> = {
  sm: "px-4 py-2 text-sm rounded-lg",
  md: "px-5 py-2.5 text-sm rounded-lg",
  lg: "px-6 py-3.5 text-[15px] rounded-xl",
};

export function ButtonLink({
  href,
  children,
  variant = "primary",
  size = "md",
  className = "",
  showArrow = false,
  trackingLocation,
  trackingLabel,
  external = false,
}: ButtonLinkProps) {
  const classes = `inline-flex items-center justify-center gap-2 font-medium transition-colors duration-150 ${variantClasses[variant]} ${sizeClasses[size]} ${className}`;

  const handleClick = () => {
    if (trackingLocation) {
      trackCtaClick({
        cta_label: trackingLabel || (typeof children === "string" ? children : href),
        cta_location: trackingLocation,
        destination: href,
      });
    }
  };

  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        onClick={handleClick}
        className={classes}
      >
        {children}
        {showArrow ? <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" /> : null}
      </a>
    );
  }

  return (
    <Link href={href} onClick={handleClick} className={classes}>
      {children}
      {showArrow ? <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" /> : null}
    </Link>
  );
}
