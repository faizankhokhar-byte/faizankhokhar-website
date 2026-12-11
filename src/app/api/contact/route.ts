import { NextRequest, NextResponse } from "next/server";
import { services } from "@/data/services";

const ALLOWED_SERVICE_VALUES = new Set([
  ...services.map((s) => s.slug),
  "multiple-services",
  "other",
]);

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Lightweight per-instance sliding window rate limit (5 requests per 10 minutes per IP)
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX = 5;
const requestLog = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const timestamps = (requestLog.get(ip) || []).filter(
    (time) => now - time < RATE_LIMIT_WINDOW_MS
  );
  if (timestamps.length >= RATE_LIMIT_MAX) {
    requestLog.set(ip, timestamps);
    return true;
  }
  timestamps.push(now);
  requestLog.set(ip, timestamps);
  return false;
}

interface ContactPayload {
  fullName?: unknown;
  workEmail?: unknown;
  company?: unknown;
  websiteUrl?: unknown;
  serviceRequired?: unknown;
  projectBudget?: unknown;
  projectTimeline?: unknown;
  projectDetails?: unknown;
  consentAccepted?: unknown;
  honeypot?: unknown;
  formOpenedAt?: unknown;
}

function cleanString(value: unknown, maxLength: number): string {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, maxLength);
}

export async function POST(request: NextRequest) {
  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip") ||
    "unknown";

  if (isRateLimited(ip)) {
    return NextResponse.json(
      {
        ok: false,
        error:
          "Too many enquiry attempts in a short period. Please wait a few minutes and try again.",
      },
      { status: 429 }
    );
  }

  let body: ContactPayload;
  try {
    body = (await request.json()) as ContactPayload;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request payload." },
      { status: 400 }
    );
  }

  // Honeypot spam trap
  const honeypot = cleanString(body.honeypot, 100);
  if (honeypot.length > 0) {
    return NextResponse.json(
      { ok: false, error: "Submission rejected by spam protection." },
      { status: 400 }
    );
  }

  // Minimum dwell time check (prevents instant automated bot posts)
  if (typeof body.formOpenedAt === "number") {
    const elapsedMs = Date.now() - body.formOpenedAt;
    if (elapsedMs >= 0 && elapsedMs < 1200) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "Submission was sent too quickly. Please review your details and submit again.",
        },
        { status: 400 }
      );
    }
  }

  const fullName = cleanString(body.fullName, 120);
  const workEmail = cleanString(body.workEmail, 160);
  const company = cleanString(body.company, 140);
  const websiteUrl = cleanString(body.websiteUrl, 240);
  const serviceRequired = cleanString(body.serviceRequired, 80);
  const projectBudget = cleanString(body.projectBudget, 80);
  const projectTimeline = cleanString(body.projectTimeline, 80);
  const projectDetails = cleanString(body.projectDetails, 3000);
  const consentAccepted = body.consentAccepted === true;

  const fieldErrors: Record<string, string> = {};

  if (fullName.length < 2) {
    fieldErrors.fullName = "Please enter your full name.";
  }

  if (!EMAIL_REGEX.test(workEmail)) {
    fieldErrors.workEmail = "Please enter a valid work email address.";
  }

  if (websiteUrl) {
    try {
      const normalized = websiteUrl.startsWith("http")
        ? websiteUrl
        : `https://${websiteUrl}`;
      const parsed = new URL(normalized);
      if (!parsed.hostname.includes(".")) {
        fieldErrors.websiteUrl = "Please enter a valid website URL.";
      }
    } catch {
      fieldErrors.websiteUrl = "Please enter a valid website URL.";
    }
  }

  if (!ALLOWED_SERVICE_VALUES.has(serviceRequired)) {
    fieldErrors.serviceRequired = "Please select a valid service option.";
  }

  if (projectDetails.length < 20) {
    fieldErrors.projectDetails =
      "Please share at least 20 characters describing your goals or requirements.";
  }

  if (!consentAccepted) {
    fieldErrors.consentAccepted =
      "Please confirm you agree to the Privacy Policy before submitting.";
  }

  if (Object.keys(fieldErrors).length > 0) {
    return NextResponse.json(
      {
        ok: false,
        error: "Please correct the highlighted fields and try again.",
        fieldErrors,
      },
      { status: 422 }
    );
  }

  const serviceLabel =
    services.find((s) => s.slug === serviceRequired)?.title ||
    (serviceRequired === "multiple-services" ? "Multiple Services" : "Other");

  // Check whether real email backend credentials are configured
  const resendApiKey = process.env.RESEND_API_KEY?.trim() || "";
  const contactToEmail = process.env.CONTACT_TO_EMAIL?.trim() || "";
  const contactFromEmail = process.env.CONTACT_FROM_EMAIL?.trim() || "";

  const missingEnv: string[] = [];
  if (!resendApiKey) missingEnv.push("RESEND_API_KEY");
  if (!contactToEmail) missingEnv.push("CONTACT_TO_EMAIL");
  if (!contactFromEmail) missingEnv.push("CONTACT_FROM_EMAIL");

  // Honest demo/unconfigured state: never claim delivery when no email backend is active
  if (missingEnv.length > 0) {
    return NextResponse.json(
      {
        ok: true,
        mode: "demo_unconfigured",
        message:
          "Sorry, the form couldn’t send your message right now, so nothing was delivered. Please book a free call instead, or message me on LinkedIn, and I’ll get back to you quickly.",
        missingEnv,
        validatedSummary: {
          fullName,
          workEmail,
          company: company || "Not provided",
          websiteUrl: websiteUrl || "Not provided",
          serviceLabel,
          projectBudget: projectBudget || "Not specified",
          projectTimeline: projectTimeline || "Not specified",
        },
      },
      { status: 200 }
    );
  }

  // Real delivery via Resend when all credentials are configured
  const emailBodyText = [
    `New project enquiry from faizankhokhar.com`,
    ``,
    `Full Name: ${fullName}`,
    `Work Email: ${workEmail}`,
    `Company: ${company || "Not provided"}`,
    `Website: ${websiteUrl || "Not provided"}`,
    `Service Required: ${serviceLabel}`,
    `Indicative Budget (USD): ${projectBudget || "Not specified"}`,
    `Project Timeline: ${projectTimeline || "Not specified"}`,
    ``,
    `Project Details:`,
    projectDetails,
  ].join("\n");

  try {
    const resendResponse = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${resendApiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: contactFromEmail,
        to: [contactToEmail],
        reply_to: workEmail,
        subject: `[Project Enquiry] ${serviceLabel} | ${fullName}`,
        text: emailBodyText,
      }),
    });

    if (!resendResponse.ok) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "The email delivery service returned an error. Your message could not be sent. Please try again or reach out via LinkedIn.",
        },
        { status: 502 }
      );
    }

    return NextResponse.json(
      {
        ok: true,
        mode: "delivered",
        message:
          "Thank you. Your project enquiry has been delivered, and I will review your details and follow up shortly.",
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      {
        ok: false,
        error:
          "Unable to reach the email delivery service right now. Please try again later or connect via LinkedIn.",
      },
      { status: 502 }
    );
  }
}
