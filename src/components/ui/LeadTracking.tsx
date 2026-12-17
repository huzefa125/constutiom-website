"use client";

import * as React from "react";
import { trackEvent } from "@/lib/track";

/**
 * One listener for the whole site: every tel: link fires phone_click and every wa.me link fires whatsapp_click,
 * so new buttons are tracked without extra code. The link's `data-cta` (if any) says which button it was.
 */
export function LeadTracking() {
  React.useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const link = (e.target as Element | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!link) return;
      const href = link.getAttribute("href") ?? "";
      const cta = link.dataset.cta;
      if (href.startsWith("tel:")) trackEvent("phone_click", { cta, link_url: href });
      else if (href.includes("wa.me/")) trackEvent("whatsapp_click", { cta });
    };
    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, []);
  return null;
}
