import Link from "next/link";
import { ArrowLeft, Compass } from "lucide-react";

export default function NotFound() {
  return (
    <section className="py-24 md:py-32">
      <div className="container-site max-w-2xl text-center">
        <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-[#DCE3EB] bg-[#F5F7FA] text-[#0E8F81]">
          <Compass className="h-6 w-6" aria-hidden="true" />
        </span>
        <p className="mt-6 text-xs font-semibold tracking-[0.14em] text-[#0E8F81] uppercase">
          Error 404
        </p>
        <h1 className="mt-2 font-heading text-3xl font-bold text-[#101828] md:text-4xl">
          This page could not be found.
        </h1>
        <p className="mt-4 text-base text-[#667085]">
          The link may have moved or the URL might be misspelled. You can return
          to the homepage or explore services directly below.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-lg bg-[#101828] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#1D2939]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to Home
          </Link>
          <Link
            href="/services/"
            className="inline-flex items-center rounded-lg border border-[#DCE3EB] bg-white px-5 py-2.5 text-sm font-medium text-[#101828] transition-colors hover:bg-[#F5F7FA]"
          >
            Explore Services
          </Link>
          <Link
            href="/contact/"
            className="inline-flex items-center rounded-lg border border-[#DCE3EB] bg-white px-5 py-2.5 text-sm font-medium text-[#101828] transition-colors hover:bg-[#F5F7FA]"
          >
            Contact
          </Link>
        </div>
      </div>
    </section>
  );
}
