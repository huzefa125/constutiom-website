import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import { Phone } from "lucide-react";
import { COMPANY_DATA } from "@/data/company";
import { enquiryHref, whatsappEnquiryHref } from "@/components/sections/EnquiryCta";
import { telHref } from "@/components/ui/PhoneActions";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";

const TITLE_LINES = [
  { text: "IPILE", className: "optik-title-ipile" },
  { text: "EARTH", className: "optik-title-earth" },
];

export function Hero() {
  const { phone } = COMPANY_DATA.contact;
  return (
    <section className="optik-hero">
      <div className="optik-container">
        <div className="optik-hero-row">
          <div className="optik-hero-middle my-auto flex flex-col items-start gap-7">
            <h1 className="optik-hero-text hero-rise">
              Building contractor in Abuja and across Nigeria. Affordable homes built with Compressed Earth Brick to cost less.
            </h1>

            <div className="optik-hero-btn-wrap hero-rise" style={{ "--d": "0.5s" } as React.CSSProperties}>
              <div className="optik-theme-button-wrap">
                <Link href={enquiryHref("quote")} data-cta="hero-quote" className="optik-btn-link-wrap group">
                  <div className="optik-btn-text-wrap-02">
                    <div className="optik-btn-text-box">
                      <span className="optik-button-text">GET A QUOTE</span>
                      <span className="optik-button-text">GET A QUOTE</span>
                    </div>

                    <div className="w-7 h-7 rounded-full bg-[#FCC995] group-hover:bg-[#FFD700] transition-colors flex items-center justify-center shrink-0">
                      <svg
                        width="13"
                        height="13"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="#000000"
                        strokeWidth="2.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      >
                        <line x1="5" y1="12" x2="19" y2="12"></line>
                        <polyline points="12 5 19 12 12 19"></polyline>
                      </svg>
                    </div>
                  </div>
                </Link>
              </div>

              {/* Direct contact above the fold: most visitors are on phones and prefer WhatsApp */}
              <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 font-[Urbanist] text-[15px] font-bold">
                <a
                  href={whatsappEnquiryHref("Hello Ipile Earth, I would like a quote for my building project.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cta="hero-whatsapp"
                  className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-4 py-2 text-white transition-colors hover:bg-[#1ebe57]"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  WhatsApp
                </a>
                <a href={telHref(phone)} data-cta="hero-call" className="inline-flex items-center gap-2 text-black transition-colors hover:text-[#800020]">
                  <Phone className="h-4 w-4" />
                  {phone}
                </a>
              </div>
            </div>
          </div>

          <div className="optik-hero-title-wrap pb-8 sm:pb-12 lg:pb-16">
            <div className="optik-hero-title" aria-hidden="true" style={{ perspective: 900 }}>
              {TITLE_LINES.map((word, w) => (
                <span key={word.text} className={word.className}>
                  {word.text.split("").map((ch, i) => (
                    <span
                      key={i}
                      className="inline-block overflow-visible hero-char"
                      style={{ "--i": w * 5 + i } as React.CSSProperties}
                    >
                      {ch}
                    </span>
                  ))}
                  {w === 0 ? "\u00A0" : null}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      <Image
        src="/images/hero/hero-villa.webp"
        alt="Modern home designed and built by Ipile Earth Synergy Construction Limited"
        width={1000}
        height={830}
        preload
        sizes="(max-width: 767px) 100vw, (max-width: 1023px) 66vw, 52vw"
        className="optik-hero-img hero-slide"
      />
    </section>
  );
}
