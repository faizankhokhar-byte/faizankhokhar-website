"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import {
  AlertTriangle,
  CheckCircle2,
  ChevronDown,
  Info,
  Linkedin,
  Loader2,
  Send,
} from "lucide-react";
import { services } from "@/data/services";
import { siteConfig } from "@/lib/site-config";
import { trackFormStart, trackGenerateLead } from "@/lib/analytics";

const SERVICE_OPTIONS = [
  ...services.map((service) => ({
    value: service.slug,
    label: service.title,
  })),
  { value: "multiple-services", label: "Multiple Services" },
  { value: "other", label: "Other" },
];

/**
 * Editable indicative USD budget ranges (non-binding planning ranges, not fixed pricing).
 */
const BUDGET_OPTIONS = [
  "Not sure yet / Let’s scope first",
  "Under $1,000 USD (focused audit or small task)",
  "$1,000 – $2,500 USD",
  "$2,500 – $5,000 USD",
  "$5,000 – $10,000 USD",
  "$10,000+ USD",
];

const TIMELINE_OPTIONS = [
  "Flexible / Exploring options",
  "As soon as possible (within 2 weeks)",
  "Within 1 month",
  "1 – 3 months",
  "Ongoing support / retainer",
];

interface SubmissionState {
  status: "idle" | "submitting" | "delivered" | "demo_unconfigured" | "error";
  message?: string;
  missingEnv?: string[];
  validatedSummary?: Record<string, string>;
}

export function ContactForm() {
  const searchParams = useSearchParams();
  const requestedService = searchParams.get("service") || "";

  const validPreselected = SERVICE_OPTIONS.some(
    (option) => option.value === requestedService
  )
    ? requestedService
    : "";

  const [fullName, setFullName] = useState("");
  const [workEmail, setWorkEmail] = useState("");
  const [company, setCompany] = useState("");
  const [websiteUrl, setWebsiteUrl] = useState("");
  const [serviceRequired, setServiceRequired] = useState(validPreselected);
  const [projectBudget, setProjectBudget] = useState("");
  const [projectTimeline, setProjectTimeline] = useState("");
  const [projectDetails, setProjectDetails] = useState("");
  const [consentAccepted, setConsentAccepted] = useState(false);
  const [honeypot, setHoneypot] = useState("");

  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [submission, setSubmission] = useState<SubmissionState>({
    status: "idle",
  });

  const formOpenedAtRef = useRef<number>(Date.now());
  const hasTrackedFormStartRef = useRef<boolean>(false);

  useEffect(() => {
    if (validPreselected) {
      setServiceRequired(validPreselected);
    }
  }, [validPreselected]);

  const handleFirstInteraction = () => {
    if (!hasTrackedFormStartRef.current) {
      hasTrackedFormStartRef.current = true;
      trackFormStart("project_enquiry", validPreselected || undefined);
    }
  };

  const validateClient = (): Record<string, string> => {
    const errors: Record<string, string> = {};
    if (fullName.trim().length < 2) {
      errors.fullName = "Please enter your full name.";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(workEmail.trim())) {
      errors.workEmail = "Please enter a valid work email address.";
    }
    if (websiteUrl.trim()) {
      try {
        const normalized = websiteUrl.trim().startsWith("http")
          ? websiteUrl.trim()
          : `https://${websiteUrl.trim()}`;
        const parsed = new URL(normalized);
        if (!parsed.hostname.includes(".")) {
          errors.websiteUrl = "Please enter a valid website URL.";
        }
      } catch {
        errors.websiteUrl = "Please enter a valid website URL.";
      }
    }
    if (!serviceRequired) {
      errors.serviceRequired = "Please select the service you need.";
    }
    if (projectDetails.trim().length < 20) {
      errors.projectDetails =
        "Please share at least 20 characters about your project or goals.";
    }
    if (!consentAccepted) {
      errors.consentAccepted =
        "Please confirm you agree to the Privacy Policy before submitting.";
    }
    return errors;
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    handleFirstInteraction();

    const errors = validateClient();
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      setSubmission({
        status: "error",
        message: "Please review the highlighted fields before submitting.",
      });
      return;
    }

    setFieldErrors({});
    setSubmission({ status: "submitting" });

    try {
      const response = await fetch("/api/contact/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName,
          workEmail,
          company,
          websiteUrl,
          serviceRequired,
          projectBudget,
          projectTimeline,
          projectDetails,
          consentAccepted,
          honeypot,
          formOpenedAt: formOpenedAtRef.current,
        }),
      });

      const data = await response.json();

      if (!response.ok || !data.ok) {
        if (data.fieldErrors && typeof data.fieldErrors === "object") {
          setFieldErrors(data.fieldErrors);
        }
        setSubmission({
          status: "error",
          message:
            data.error || "Unable to process your enquiry. Please try again.",
        });
        return;
      }

      if (data.mode === "delivered") {
        // Only fire generate_lead after real server-confirmed delivery
        trackGenerateLead({
          service_selected: serviceRequired,
          budget_range: projectBudget || undefined,
          timeline: projectTimeline || undefined,
        });

        setSubmission({
          status: "delivered",
          message: data.message,
        });

        setFullName("");
        setWorkEmail("");
        setCompany("");
        setWebsiteUrl("");
        setProjectBudget("");
        setProjectTimeline("");
        setProjectDetails("");
        setConsentAccepted(false);
        return;
      }

      // Honest unconfigured/demo mode: does NOT fire generate_lead or claim delivery
      setSubmission({
        status: "demo_unconfigured",
        message: data.message,
        missingEnv: data.missingEnv,
        validatedSummary: data.validatedSummary,
      });
    } catch {
      setSubmission({
        status: "error",
        message:
          "A network error occurred while submitting the form. Please try again or reach out via LinkedIn.",
      });
    }
  };

  const preselectedLabel = validPreselected
    ? SERVICE_OPTIONS.find((o) => o.value === validPreselected)?.label
    : null;

  return (
    <div className="rounded-2xl border border-[#DCE3EB] bg-white p-6 shadow-xs md:p-9">
      {preselectedLabel ? (
        <div className="mb-6 flex items-center gap-2.5 rounded-xl border border-[#B8EFE6] bg-[#ECFDFA] px-4 py-3 text-sm text-[#101828]">
          <Info className="h-4 w-4 shrink-0 text-[#0E8F81]" aria-hidden="true" />
          <span>
            Preselected service: <strong>{preselectedLabel}</strong> (you can
            change this below at any time).
          </span>
        </div>
      ) : null}

      {submission.status === "delivered" ? (
        <div
          role="status"
          className="rounded-2xl border border-[#B8EFE6] bg-[#ECFDFA] p-6"
        >
          <div className="flex items-start gap-3">
            <CheckCircle2
              className="mt-0.5 h-6 w-6 shrink-0 text-[#0E8F81]"
              aria-hidden="true"
            />
            <div>
              <h2 className="font-heading text-xl font-bold text-[#101828]">
                Enquiry delivered
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#475467]">
                {submission.message}
              </p>
              <button
                type="button"
                onClick={() => setSubmission({ status: "idle" })}
                className="mt-4 inline-flex items-center rounded-lg border border-[#DCE3EB] bg-white px-4 py-2 text-xs font-semibold text-[#101828] hover:bg-[#F5F7FA]"
              >
                Send another enquiry
              </button>
            </div>
          </div>
        </div>
      ) : null}

      {submission.status === "demo_unconfigured" ? (
        <div
          role="status"
          className="mb-6 rounded-2xl border border-amber-300 bg-amber-50/80 p-6"
        >
          <div className="flex items-start gap-3">
            <AlertTriangle
              className="mt-0.5 h-6 w-6 shrink-0 text-amber-700"
              aria-hidden="true"
            />
            <div className="min-w-0 flex-1">
              <h2 className="font-heading text-lg font-bold text-[#101828]">
                Your message wasn’t sent. Please book a call instead
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#475467]">
                {submission.message}
              </p>
              <a
                href={siteConfig.bookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center rounded-lg bg-[#101828] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#1D2939]"
              >
                {siteConfig.bookingLabel}
              </a>

              {submission.validatedSummary ? (
                <dl className="mt-4 grid grid-cols-1 gap-2 rounded-xl border border-amber-200 bg-white p-4 text-xs sm:grid-cols-2">
                  <div>
                    <dt className="font-semibold text-[#667085]">Name</dt>
                    <dd className="text-[#101828]">
                      {submission.validatedSummary.fullName}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-[#667085]">Email</dt>
                    <dd className="text-[#101828]">
                      {submission.validatedSummary.workEmail}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-[#667085]">Service</dt>
                    <dd className="text-[#101828]">
                      {submission.validatedSummary.serviceLabel}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-[#667085]">Budget</dt>
                    <dd className="text-[#101828]">
                      {submission.validatedSummary.projectBudget}
                    </dd>
                  </div>
                </dl>
              ) : null}

              {submission.missingEnv && submission.missingEnv.length > 0 ? (
                <p className="mt-3 text-xs text-[#475467]">
                  <strong>Owner setup required:</strong> Configure{" "}
                  {submission.missingEnv.map((envVar, idx) => (
                    <span key={envVar}>
                      <code className="rounded bg-white px-1.5 py-0.5 font-mono text-[11px] text-[#101828]">
                        {envVar}
                      </code>
                      {idx < submission.missingEnv!.length - 1 ? ", " : ""}
                    </span>
                  ))}{" "}
                  in your deployment environment to enable real email delivery.
                </p>
              ) : null}

              <div className="mt-4 flex flex-wrap items-center gap-3">
                <a
                  href={siteConfig.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#101828] px-4 py-2 text-xs font-semibold text-white hover:bg-[#1D2939]"
                >
                  <Linkedin className="h-3.5 w-3.5" aria-hidden="true" />
                  Message on LinkedIn Instead
                </a>
                <button
                  type="button"
                  onClick={() => setSubmission({ status: "idle" })}
                  className="inline-flex items-center rounded-lg border border-[#DCE3EB] bg-white px-4 py-2 text-xs font-semibold text-[#101828] hover:bg-[#F5F7FA]"
                >
                  Edit enquiry
                </button>
              </div>
            </div>
          </div>
        </div>
      ) : null}

      {submission.status === "error" && submission.message ? (
        <div
          role="alert"
          className="mb-6 flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 px-4 py-3.5 text-sm text-red-800"
        >
          <AlertTriangle
            className="mt-0.5 h-4 w-4 shrink-0 text-red-600"
            aria-hidden="true"
          />
          <span>{submission.message}</span>
        </div>
      ) : null}

      {submission.status !== "delivered" ? (
        <form onSubmit={handleSubmit} noValidate className="space-y-6">
          {/* Honeypot anti-spam field */}
          <div className="hidden" aria-hidden="true">
            <label htmlFor="company_fax">Leave this field empty</label>
            <input
              id="company_fax"
              name="company_fax"
              type="text"
              tabIndex={-1}
              autoComplete="off"
              value={honeypot}
              onChange={(e) => setHoneypot(e.target.value)}
            />
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <label
                htmlFor="fullName"
                className="block text-sm font-semibold text-[#101828]"
              >
                Full name <span className="text-[#0E8F81]">*</span>
              </label>
              <input
                id="fullName"
                name="fullName"
                type="text"
                required
                autoComplete="name"
                value={fullName}
                onFocus={handleFirstInteraction}
                onChange={(e) => setFullName(e.target.value)}
                aria-invalid={Boolean(fieldErrors.fullName)}
                aria-describedby={
                  fieldErrors.fullName ? "fullName-error" : undefined
                }
                placeholder="Your full name"
                className="mt-2 block w-full rounded-xl border border-[#DCE3EB] bg-white px-4 py-3 text-sm text-[#101828] placeholder:text-[#98A2B3] focus:border-[#16B8A6]"
              />
              {fieldErrors.fullName ? (
                <p id="fullName-error" className="mt-1.5 text-xs text-red-600">
                  {fieldErrors.fullName}
                </p>
              ) : null}
            </div>

            <div>
              <label
                htmlFor="workEmail"
                className="block text-sm font-semibold text-[#101828]"
              >
                Work email <span className="text-[#0E8F81]">*</span>
              </label>
              <input
                id="workEmail"
                name="workEmail"
                type="email"
                required
                autoComplete="email"
                value={workEmail}
                onFocus={handleFirstInteraction}
                onChange={(e) => setWorkEmail(e.target.value)}
                aria-invalid={Boolean(fieldErrors.workEmail)}
                aria-describedby={
                  fieldErrors.workEmail ? "workEmail-error" : undefined
                }
                placeholder="name@company.com"
                className="mt-2 block w-full rounded-xl border border-[#DCE3EB] bg-white px-4 py-3 text-sm text-[#101828] placeholder:text-[#98A2B3] focus:border-[#16B8A6]"
              />
              {fieldErrors.workEmail ? (
                <p id="workEmail-error" className="mt-1.5 text-xs text-red-600">
                  {fieldErrors.workEmail}
                </p>
              ) : null}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <label
                htmlFor="company"
                className="block text-sm font-semibold text-[#101828]"
              >
                Company / business{" "}
                <span className="font-normal text-[#667085]">(optional)</span>
              </label>
              <input
                id="company"
                name="company"
                type="text"
                autoComplete="organization"
                value={company}
                onFocus={handleFirstInteraction}
                onChange={(e) => setCompany(e.target.value)}
                placeholder="Your company name"
                className="mt-2 block w-full rounded-xl border border-[#DCE3EB] bg-white px-4 py-3 text-sm text-[#101828] placeholder:text-[#98A2B3] focus:border-[#16B8A6]"
              />
            </div>

            <div>
              <label
                htmlFor="websiteUrl"
                className="block text-sm font-semibold text-[#101828]"
              >
                Website URL{" "}
                <span className="font-normal text-[#667085]">(optional)</span>
              </label>
              <input
                id="websiteUrl"
                name="websiteUrl"
                type="url"
                autoComplete="url"
                value={websiteUrl}
                onFocus={handleFirstInteraction}
                onChange={(e) => setWebsiteUrl(e.target.value)}
                aria-invalid={Boolean(fieldErrors.websiteUrl)}
                aria-describedby={
                  fieldErrors.websiteUrl ? "websiteUrl-error" : undefined
                }
                placeholder="https://yourcompany.com"
                className="mt-2 block w-full rounded-xl border border-[#DCE3EB] bg-white px-4 py-3 text-sm text-[#101828] placeholder:text-[#98A2B3] focus:border-[#16B8A6]"
              />
              {fieldErrors.websiteUrl ? (
                <p
                  id="websiteUrl-error"
                  className="mt-1.5 text-xs text-red-600"
                >
                  {fieldErrors.websiteUrl}
                </p>
              ) : null}
            </div>
          </div>

          <div>
            <label
              htmlFor="serviceRequired"
              className="block text-sm font-semibold text-[#101828]"
            >
              Service required <span className="text-[#0E8F81]">*</span>
            </label>
            <div className="relative mt-2">
              <select
                id="serviceRequired"
                name="serviceRequired"
                required
                value={serviceRequired}
                onFocus={handleFirstInteraction}
                onChange={(e) => setServiceRequired(e.target.value)}
                aria-invalid={Boolean(fieldErrors.serviceRequired)}
                aria-describedby={
                  fieldErrors.serviceRequired
                    ? "serviceRequired-error"
                    : undefined
                }
                className="block w-full appearance-none rounded-xl border border-[#DCE3EB] bg-white py-3 pr-10 pl-4 text-sm text-[#101828] focus:border-[#16B8A6]"
              >
                <option value="">Select a service...</option>
                {SERVICE_OPTIONS.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
              <ChevronDown
                className="pointer-events-none absolute top-1/2 right-3.5 h-4 w-4 -translate-y-1/2 text-[#667085]"
                aria-hidden="true"
              />
            </div>
            {fieldErrors.serviceRequired ? (
              <p
                id="serviceRequired-error"
                className="mt-1.5 text-xs text-red-600"
              >
                {fieldErrors.serviceRequired}
              </p>
            ) : null}
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <label
                htmlFor="projectBudget"
                className="block text-sm font-semibold text-[#101828]"
              >
                Indicative budget (USD){" "}
                <span className="font-normal text-[#667085]">(optional)</span>
              </label>
              <div className="relative mt-2">
                <select
                  id="projectBudget"
                  name="projectBudget"
                  value={projectBudget}
                  onFocus={handleFirstInteraction}
                  onChange={(e) => setProjectBudget(e.target.value)}
                  className="block w-full appearance-none rounded-xl border border-[#DCE3EB] bg-white py-3 pr-10 pl-4 text-sm text-[#101828] focus:border-[#16B8A6]"
                >
                  <option value="">Select an indicative range...</option>
                  {BUDGET_OPTIONS.map((budget) => (
                    <option key={budget} value={budget}>
                      {budget}
                    </option>
                  ))}
                </select>
                <ChevronDown
                  className="pointer-events-none absolute top-1/2 right-3.5 h-4 w-4 -translate-y-1/2 text-[#667085]"
                  aria-hidden="true"
                />
              </div>
              <p className="mt-1.5 text-xs text-[#667085]">
                Indicative planning ranges only. Scope and pricing are agreed
                individually.
              </p>
            </div>

            <div>
              <label
                htmlFor="projectTimeline"
                className="block text-sm font-semibold text-[#101828]"
              >
                Project timeline{" "}
                <span className="font-normal text-[#667085]">(optional)</span>
              </label>
              <div className="relative mt-2">
                <select
                  id="projectTimeline"
                  name="projectTimeline"
                  value={projectTimeline}
                  onFocus={handleFirstInteraction}
                  onChange={(e) => setProjectTimeline(e.target.value)}
                  className="block w-full appearance-none rounded-xl border border-[#DCE3EB] bg-white py-3 pr-10 pl-4 text-sm text-[#101828] focus:border-[#16B8A6]"
                >
                  <option value="">Select target timeline...</option>
                  {TIMELINE_OPTIONS.map((timeline) => (
                    <option key={timeline} value={timeline}>
                      {timeline}
                    </option>
                  ))}
                </select>
                <ChevronDown
                  className="pointer-events-none absolute top-1/2 right-3.5 h-4 w-4 -translate-y-1/2 text-[#667085]"
                  aria-hidden="true"
                />
              </div>
            </div>
          </div>

          <div>
            <label
              htmlFor="projectDetails"
              className="block text-sm font-semibold text-[#101828]"
            >
              Project details <span className="text-[#0E8F81]">*</span>
            </label>
            <textarea
              id="projectDetails"
              name="projectDetails"
              required
              rows={5}
              value={projectDetails}
              onFocus={handleFirstInteraction}
              onChange={(e) => setProjectDetails(e.target.value)}
              aria-invalid={Boolean(fieldErrors.projectDetails)}
              aria-describedby={
                fieldErrors.projectDetails ? "projectDetails-error" : undefined
              }
              placeholder="Share a short overview of your business, current setup or tools, what you’d like to achieve, and any key constraints."
              className="mt-2 block w-full rounded-xl border border-[#DCE3EB] bg-white px-4 py-3 text-sm leading-relaxed text-[#101828] placeholder:text-[#98A2B3] focus:border-[#16B8A6]"
            />
            {fieldErrors.projectDetails ? (
              <p
                id="projectDetails-error"
                className="mt-1.5 text-xs text-red-600"
              >
                {fieldErrors.projectDetails}
              </p>
            ) : null}
          </div>

          <div>
            <label className="flex items-start gap-3 text-sm text-[#475467]">
              <input
                id="consentAccepted"
                name="consentAccepted"
                type="checkbox"
                checked={consentAccepted}
                onFocus={handleFirstInteraction}
                onChange={(e) => setConsentAccepted(e.target.checked)}
                aria-invalid={Boolean(fieldErrors.consentAccepted)}
                aria-describedby={
                  fieldErrors.consentAccepted
                    ? "consentAccepted-error"
                    : undefined
                }
                className="mt-1 h-4 w-4 rounded border-[#DCE3EB] text-[#16B8A6] accent-[#16B8A6]"
              />
              <span>
                I understand my details will be used solely to review and
                respond to this enquiry in accordance with the{" "}
                <Link
                  href="/privacy-policy/"
                  className="font-medium text-[#0E8F81] underline underline-offset-2 hover:text-[#101828]"
                >
                  Privacy Policy
                </Link>
                . <span className="text-[#0E8F81]">*</span>
              </span>
            </label>
            {fieldErrors.consentAccepted ? (
              <p
                id="consentAccepted-error"
                className="mt-1.5 text-xs text-red-600"
              >
                {fieldErrors.consentAccepted}
              </p>
            ) : null}
          </div>

          <div className="pt-2">
            <button
              type="submit"
              disabled={submission.status === "submitting"}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#101828] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#1D2939] disabled:cursor-not-allowed disabled:opacity-65 sm:w-auto"
            >
              {submission.status === "submitting" ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                  Validating &amp; Submitting...
                </>
              ) : (
                <>
                  <Send className="h-4 w-4" aria-hidden="true" />
                  Submit Project Enquiry
                </>
              )}
            </button>
          </div>
        </form>
      ) : null}
    </div>
  );
}
