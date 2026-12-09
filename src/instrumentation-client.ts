import posthog from "posthog-js";

const key = process.env.NEXT_PUBLIC_POSTHOG_KEY;

if (key) {
  try {
    posthog.init(key, {
      // Proxied through /ingest (see next.config.ts) so ad blockers don't drop events
      api_host: "/ingest",
      ui_host: "https://us.posthog.com",
      // Captures pageviews on App Router navigations and pageleave events
      defaults: "2025-05-24",
      capture_exceptions: true,
      debug: process.env.NODE_ENV === "development",
    });
  } catch (error) {
    console.error("PostHog failed to initialise", error);
  }
}
