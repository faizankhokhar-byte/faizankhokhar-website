"use client";

declare global {
  interface Window {
    dataLayer?: Array<Record<string, unknown>>;
    gtag?: (...args: unknown[]) => void;
  }
}

export const GA4_ID = process.env.NEXT_PUBLIC_GA4_MEASUREMENT_ID?.trim() || "";
export const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID?.trim() || "";

export function isAnalyticsConfigured(): boolean {
  return Boolean(GA4_ID || GTM_ID);
}

function pushAnalyticsEvent(
  eventName: string,
  params: Record<string, string | number | boolean | undefined>
) {
  if (typeof window === "undefined" || !isAnalyticsConfigured()) {
    return;
  }

  const cleanedParams = Object.fromEntries(
    Object.entries(params).filter(([, value]) => value !== undefined)
  );

  if (GTM_ID && Array.isArray(window.dataLayer)) {
    window.dataLayer.push({
      event: eventName,
      ...cleanedParams,
    });
  }

  if (GA4_ID && typeof window.gtag === "function") {
    window.gtag("event", eventName, cleanedParams);
  }
}

export function trackCtaClick(params: {
  cta_label: string;
  cta_location: string;
  destination: string;
}) {
  pushAnalyticsEvent("cta_click", params);
}

export function trackEmailClick(location: string) {
  pushAnalyticsEvent("email_click", {
    click_location: location,
  });
}

export function trackFormStart(formName: string, preselectedService?: string) {
  pushAnalyticsEvent("form_start", {
    form_name: formName,
    service_preselected: preselectedService || "none",
  });
}

/**
 * Only called after a server-confirmed real submission (mode === "delivered").
 * Never called in demo/unconfigured mode or client-side validation failure.
 */
export function trackGenerateLead(params: {
  service_selected: string;
  budget_range?: string;
  timeline?: string;
}) {
  pushAnalyticsEvent("generate_lead", params);
}

export function trackProjectView(params: {
  project_slug: string;
  project_title: string;
  project_category: string;
}) {
  pushAnalyticsEvent("project_view", params);
}
