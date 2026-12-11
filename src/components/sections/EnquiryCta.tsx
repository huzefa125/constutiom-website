import * as React from "react";
import Link from "next/link";
import { ArrowRight, FileSpreadsheet, MessageSquareText, Phone } from "lucide-react";
import { COMPANY_DATA } from "@/data/company";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { telHref, whatsappHref } from "@/components/ui/PhoneActions";

/** Enquiry types. Each one pre-selects the matching option in the contact form (`?enquiry=`). */
export type EnquiryType = "quote" | "boq" | "ceb" | "project";

export const ENQUIRY_LABELS: Record<EnquiryType, string> = {
  quote: "Construction quotation",
  boq: "Bill of quantities",
  ceb: "Compressed Earth Bricks",
  project: "Discuss a building project",
};

export const enquiryHref = (type: EnquiryType) => `/contact?enquiry=${type}#contact-form`;

/** WhatsApp link with a short opening message, so the team knows where the enquiry came from. */
export function whatsappEnquiryHref(message: string) {
  return `${whatsappHref(COMPANY_DATA.contact.whatsappPhone)}?text=${encodeURIComponent(message)}`;
}

const COPY: Record<EnquiryType, { eyebrow: string; heading: [string, string]; text: string; whatsapp: string }> = {
  quote: {
    eyebrow: "Request a quotation",
    heading: ["Get a price for", "your building"],
    text: "Send us your plan, plot location and budget. We will come back with a construction quotation, and tell you plainly what an earth-brick build would and would not save against sandcrete.",
    whatsapp: "Hello Ipile Earth, I would like a construction quotation for my building project.",
  },
  boq: {
    eyebrow: "Request a bill of quantities",
    heading: ["Turn your plan into", "a priced budget"],
    text: "A bill of quantities lists every item in your drawings with a quantity and a price, including blocks, cement and labour. It is the only reliable number for your own house. Send us your drawings to request one.",
    whatsapp: "Hello Ipile Earth, I would like a bill of quantities for my building plan.",
  },
  ceb: {
    eyebrow: "Compressed Earth Bricks",
    heading: ["Ask about earth", "bricks for your build"],
    text: "Tell us about your project and we will explain whether Compressed Earth Bricks suit your site, what the walls would cost per square metre, and how we would build them.",
    whatsapp: "Hello Ipile Earth, I would like to enquire about Compressed Earth Bricks for my project.",
  },
  project: {
    eyebrow: "Discuss your project",
    heading: ["Planning a building", "like this one?"],
    text: "Homes, estates, schools and institutional buildings. Tell us what you want to build and where, and our project team will talk you through scope, programme and cost.",
    whatsapp: "Hello Ipile Earth, I would like to discuss a building project.",
  },
};

type Props = {
  type?: EnquiryType;
  /** Short note for the WhatsApp message, e.g. the page the visitor was reading. */
  context?: string;
  className?: string;
};

/**
 * Conversion block for guides, service, location and project pages. Plain links only, so it renders on the
 * server and works without JavaScript. The `data-cta` attributes let Tag Manager count clicks by type.
 */
export function EnquiryCta({ type = "quote", context, className = "" }: Props) {
  const copy = COPY[type];
  const secondary: EnquiryType = type === "boq" ? "quote" : "boq";
  const message = context ? `${copy.whatsapp} (From: ${context})` : copy.whatsapp;
  const { phone } = COMPANY_DATA.contact;

  return (
    <section aria-labelledby={`enquiry-${type}`} className={`w-full px-5 pb-20 sm:px-8 sm:pb-28 lg:px-12 ${className}`}>
      <div className="mx-auto w-full max-w-[1300px] overflow-hidden rounded-[18px] bg-[#800020] text-white">
        <div className="grid grid-cols-1 gap-10 p-7 sm:p-10 lg:grid-cols-12 lg:gap-12 lg:p-14">
          <div className="lg:col-span-7">
            <p className="flex items-center gap-2 font-[Urbanist] text-xs font-semibold uppercase tracking-[2px] text-[#FCC995]">
              <span className="h-2 w-2 rounded-full bg-[#FCC995]" />
              {copy.eyebrow}
            </p>
            <h2 id={`enquiry-${type}`} className="mt-4 font-heading text-[34px] font-bold uppercase leading-[0.95] tracking-tight sm:text-[48px] lg:text-[56px]">
              {copy.heading[0]} <span className="block text-[#FCC995]">{copy.heading[1]}</span>
            </h2>
            <p className="mt-5 max-w-[560px] font-[Urbanist] text-[17px] font-medium leading-[155%] text-white/85">{copy.text}</p>
          </div>

          <div className="flex flex-col justify-center gap-3 lg:col-span-5">
            <Link
              href={enquiryHref(type)}
              data-cta={`enquiry-${type}`}
              className="group flex min-h-[56px] items-center justify-between gap-4 rounded-[12px] bg-[#FCC995] px-5 py-4 font-[Urbanist] text-[16px] font-bold text-black transition-colors hover:bg-[#FFD700]"
            >
              <span className="flex items-center gap-3">
                <MessageSquareText className="h-5 w-5 shrink-0" />
                {type === "boq" ? "Request a bill of quantities" : type === "ceb" ? "Enquire about earth bricks" : type === "project" ? "Discuss your project" : "Request a quotation"}
              </span>
              <ArrowRight className="h-5 w-5 shrink-0 transition-transform group-hover:translate-x-1" />
            </Link>
            <a
              href={whatsappEnquiryHref(message)}
              target="_blank"
              rel="noopener noreferrer"
              data-cta={`whatsapp-${type}`}
              className="flex min-h-[56px] items-center gap-3 rounded-[12px] bg-[#25D366] px-5 py-4 font-[Urbanist] text-[16px] font-bold text-white transition-colors hover:bg-[#1ebe57]"
            >
              <WhatsAppIcon className="h-5 w-5 shrink-0" />
              Chat with the team on WhatsApp
            </a>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <Link
                href={enquiryHref(secondary)}
                data-cta={`enquiry-${secondary}`}
                className="flex min-h-[48px] items-center gap-2 rounded-[12px] border border-white/30 px-4 py-3 font-[Urbanist] text-[15px] font-semibold text-white transition-colors hover:border-[#FCC995] hover:text-[#FCC995]"
              >
                <FileSpreadsheet className="h-4 w-4 shrink-0" />
                {secondary === "boq" ? "Bill of quantities" : "Quotation"}
              </Link>
              <a
                href={telHref(phone)}
                data-cta="call"
                className="flex min-h-[48px] items-center gap-2 rounded-[12px] border border-white/30 px-4 py-3 font-[Urbanist] text-[15px] font-semibold text-white transition-colors hover:border-[#FCC995] hover:text-[#FCC995]"
              >
                <Phone className="h-4 w-4 shrink-0" />
                {phone}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
