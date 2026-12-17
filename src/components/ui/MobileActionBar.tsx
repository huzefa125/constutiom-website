"use client";

import Link from "next/link";
import { FileText, Phone } from "lucide-react";
import { COMPANY_DATA } from "@/data/company";
import { WhatsAppIcon } from "./WhatsAppIcon";
import { telHref } from "./PhoneActions";
import { enquiryHref, whatsappEnquiryHref } from "@/components/sections/EnquiryCta";

/**
 * Fixed bottom bar on phones only (most search traffic is mobile). Gives one-tap call, WhatsApp and quote
 * actions without covering content. The WhatsApp message names the page the visitor is on. The layout adds matching bottom padding below md.
 */
export function MobileActionBar() {
  const { phone } = COMPANY_DATA.contact;
  const item = "flex min-h-[56px] flex-1 flex-col items-center justify-center gap-1 font-[Urbanist] text-[12px] font-bold uppercase tracking-wide";
  return (
    <nav
      aria-label="Quick contact"
      className="fixed inset-x-0 bottom-0 z-40 flex border-t border-black/10 bg-white/95 pb-[env(safe-area-inset-bottom)] shadow-[0_-6px_20px_rgba(0,0,0,0.08)] backdrop-blur md:hidden"
    >
      <a href={telHref(phone)} data-cta="mobile-call" className={`${item} text-black`}>
        <Phone className="h-5 w-5" />
        Call
      </a>
      <a
        href={whatsappEnquiryHref("Hello Ipile Earth, I would like to discuss a building project.")}
        onClick={(e) => {
          // Name the page in the opening message so the team knows what the visitor was reading.
          const page = document.title.split(" | ")[0];
          e.currentTarget.href = whatsappEnquiryHref(`Hello Ipile Earth, I was reading "${page}" on your website and would like a quote for my project.`);
        }}
        target="_blank"
        rel="noopener noreferrer"
        data-cta="mobile-whatsapp"
        className={`${item} text-[#128C7E]`}
      >
        <WhatsAppIcon className="h-5 w-5" />
        WhatsApp
      </a>
      <Link href={enquiryHref("quote")} data-cta="mobile-quote" className={`${item} bg-[#800020] text-white`}>
        <FileText className="h-5 w-5" />
        Get a quote
      </Link>
    </nav>
  );
}
