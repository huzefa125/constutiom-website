import posthog from "posthog-js";

/** Lead events. In GTM, create a GA4 event tag per name and mark the first three as key events in GA4. */
export type LeadEvent = "whatsapp_click" | "phone_click" | "quote_form_submit" | "calculator_complete" | "boq_download";

type DataLayerWindow = Window & { dataLayer?: Record<string, unknown>[] };

/** Sends a lead event to Google Tag Manager (dataLayer) and PostHog. Safe to call before either has loaded. */
export function trackEvent(event: LeadEvent, params: Record<string, string | number | boolean | undefined> = {}) {
  if (typeof window === "undefined") return;
  const payload = { page_path: window.location.pathname, ...params };
  const w = window as DataLayerWindow;
  w.dataLayer = w.dataLayer || [];
  w.dataLayer.push({ event, ...payload });
  try {
    if (posthog.__loaded) posthog.capture(event, payload);
  } catch {
    // Analytics must never break the page.
  }
}
