"use client";

import * as React from "react";
import Image from "next/image";
import { OpenPopupButton } from "@/components/ui/TimedPopupForm";
import { trackEvent } from "@/lib/track";

/** Values for `?enquiry=` set by EnquiryCta links. The label is sent as the project type. */
const ENQUIRY_OPTIONS: { value: string; label: string }[] = [
  { value: "quote", label: "Construction quotation" },
  { value: "boq", label: "Bill of quantities" },
  { value: "ceb", label: "Compressed Earth Bricks" },
  { value: "project", label: "Discuss a building project" },
  { value: "maintenance", label: "Building maintenance or renovation" },
  { value: "other", label: "Something else" },
];

const noopSubscribe = () => () => {};

/** What the visitor wants to build. Short list so the form stays quick on a phone. */
const HOUSE_TYPES = [
  "2-bedroom flat or bungalow",
  "3-bedroom bungalow",
  "4-bedroom bungalow",
  "Duplex",
  "Several units or an estate",
  "School, church or other institution",
  "Renovation or maintenance",
  "Compressed Earth Bricks only",
  "Something else",
];

/** Budget bands the visitor picks from. These are ranges for sorting enquiries, not prices. */
const BUDGETS = ["Under ₦10 million", "₦10–20 million", "₦20–40 million", "₦40–80 million", "Over ₦80 million", "Not sure yet"];

export function ContactFormSection() {
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [isSubmitted, setIsSubmitted] = React.useState(false);
  const [formData, setFormData] = React.useState({
    name: "",
    phone: "",
    location: "",
    houseType: "",
    budget: "",
    abroad: false,
    comment: "",
  });

  // The enquiry type comes from the link the visitor followed (`?enquiry=boq`). The server snapshot is
  // null, so the prerendered page stays static and the value appears after hydration.
  const urlEnquiry = React.useSyncExternalStore(
    noopSubscribe,
    () => new URLSearchParams(window.location.search).get("enquiry"),
    () => null,
  );
  const enquiry = urlEnquiry && ENQUIRY_OPTIONS.some((o) => o.value === urlEnquiry) ? urlEnquiry : "quote";
  const enquiryLabel = ENQUIRY_OPTIONS.find((o) => o.value === enquiry)?.label;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    setFormData((prev) => ({ ...prev, [name]: type === "checkbox" ? (e.target as HTMLInputElement).checked : value }));
  };

  const [error, setError] = React.useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.name,
          phone: formData.phone,
          location: formData.location,
          houseType: formData.houseType,
          budget: formData.budget,
          abroad: formData.abroad ? "Yes, lives outside Nigeria" : "",
          comment: formData.comment,
          projectType: enquiryLabel,
          source: "Contact page form",
        }),
      });
      if (!res.ok) throw new Error();
      trackEvent("quote_form_submit", { form: "contact", enquiry, budget: formData.budget, abroad: formData.abroad });
      setIsSubmitted(true);
    } catch {
      setError("Sorry, your message could not be sent. Please try again or contact us on WhatsApp.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="relative w-full bg-[#f7f7f7]">
      {/* 1. Full-bleed Sunset Curved Villa with Circular Glass Pool (Natural Aspect Ratio) */}
      <div className="w-full relative">
        <Image
          src="/images/contact/contact-form-villa.webp"
          alt="Modern curved luxury architectural villa with circular glass swimming pool at sunset"
          width={2880}
          height={1564}
          sizes="100vw"
          className="w-full h-auto block"
        />
      </div>

      {/* 2. Overlaid Floating Form Card with Negative Top Margin (Matches Images 2 & 3) */}
      <div
        id="contact-form"
        className="relative z-10 w-full max-w-[1300px] mx-auto px-5 sm:px-8 -mt-20 sm:-mt-28 md:-mt-36 lg:-mt-44 pb-20 sm:pb-28 lg:pb-36 scroll-mt-24 sm:scroll-mt-28"
      >
        <div className="w-full max-w-[856px] mx-auto bg-white rounded-[8px] sm:rounded-[12px] p-8 sm:p-12 lg:p-16 shadow-[0_16px_40px_rgba(0,0,0,0.08)]">
          {/* Header Tag */}
          <div className="flex items-center gap-2 mb-3">
            <div className="h-2 w-2 rounded-full bg-[#800020]" />
            <span className="font-heading font-semibold text-xs sm:text-[13px] uppercase tracking-[2px] text-black">
              CONTACT FORM
            </span>
          </div>

          {/* Form Title */}
          <h2 className="font-heading font-bold uppercase tracking-tight text-[36px] sm:text-[48px] md:text-[54px] text-black leading-none mb-10 sm:mb-12">
            SEND US A MESSAGE
          </h2>

          {isSubmitted ? (
            <div className="bg-black text-[#FCC995] rounded-[8px] p-8 flex flex-col items-center text-center">
              <div className="w-12 h-12 rounded-full bg-[#800020] text-white flex items-center justify-center mb-4">
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <polyline points="20 6 9 17 4 12" />
                </svg>
              </div>
              <h3 className="font-heading font-bold text-2xl uppercase tracking-tight text-white mb-2">
                Thank you!
              </h3>
              <p className="font-[Urbanist] text-[15px] sm:text-[16px] text-[#FCC995]/80 max-w-[420px] leading-[150%]">
                Your message has been received. Our team will review your project requirements and get back to you shortly.
              </p>
              <button
                type="button"
                onClick={() => {
                  setIsSubmitted(false);
                  setFormData((prev) => ({ ...prev, name: "", phone: "", location: "", comment: "" }));
                }}
                className="mt-6 font-[Urbanist] text-xs uppercase tracking-widest text-[#FCC995] underline hover:text-white transition-colors cursor-pointer"
              >
                Send another message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-8 sm:gap-9 w-full">
              {enquiryLabel && enquiry !== "quote" && (
                <p className="-mb-4 font-[Urbanist] text-sm font-semibold text-[#800020]">Request: {enquiryLabel}</p>
              )}

              {/* Field 1: Full name */}
              <input
                type="text"
                name="name"
                aria-label="Full name"
                autoComplete="name"
                required
                value={formData.name}
                onChange={handleChange}
                placeholder="Full name *"
                className="w-full bg-transparent border-b border-black text-black placeholder:text-black focus:outline-none pb-2.5 font-[Urbanist] text-[15px] sm:text-[16px]"
              />

              {/* Field 2: WhatsApp number. Nigerian clients reply faster on WhatsApp than by email. */}
              <input
                type="tel"
                name="phone"
                aria-label="WhatsApp or phone number"
                autoComplete="tel"
                required
                value={formData.phone}
                onChange={handleChange}
                placeholder="WhatsApp number *"
                className="w-full bg-transparent border-b border-black text-black placeholder:text-black focus:outline-none pb-2.5 font-[Urbanist] text-[15px] sm:text-[16px]"
              />

              {/* Field 3: Location of the land */}
              <input
                type="text"
                name="location"
                aria-label="Where is your land?"
                required
                value={formData.location}
                onChange={handleChange}
                placeholder="Where is your land? e.g. Kuje, Abuja *"
                className="w-full bg-transparent border-b border-black text-black placeholder:text-black focus:outline-none pb-2.5 font-[Urbanist] text-[15px] sm:text-[16px]"
              />

              <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 sm:gap-6">
                {/* Field 4: What they want to build */}
                <div className="flex flex-col">
                  <label htmlFor="houseType" className="mb-1 font-[Urbanist] text-xs font-semibold uppercase tracking-wider text-black/60">
                    What do you want to build?
                  </label>
                  <select
                    name="houseType"
                    id="houseType"
                    required
                    value={formData.houseType}
                    onChange={handleChange}
                    className="w-full cursor-pointer w-full bg-transparent border-b border-black text-black placeholder:text-black focus:outline-none pb-2.5 font-[Urbanist] text-[15px] sm:text-[16px]"
                  >
                    <option value="" disabled>
                      Choose one
                    </option>
                    {HOUSE_TYPES.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Field 5: Budget range */}
                <div className="flex flex-col">
                  <label htmlFor="budget" className="mb-1 font-[Urbanist] text-xs font-semibold uppercase tracking-wider text-black/60">
                    Your budget
                  </label>
                  <select
                    name="budget"
                    id="budget"
                    required
                    value={formData.budget}
                    onChange={handleChange}
                    className="w-full cursor-pointer w-full bg-transparent border-b border-black text-black placeholder:text-black focus:outline-none pb-2.5 font-[Urbanist] text-[15px] sm:text-[16px]"
                  >
                    <option value="" disabled>
                      Choose a range
                    </option>
                    {BUDGETS.map((b) => (
                      <option key={b} value={b}>
                        {b}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <label className="flex cursor-pointer items-center gap-3 font-[Urbanist] text-[15px] font-semibold text-black sm:text-[16px]">
                <input
                  type="checkbox"
                  name="abroad"
                  checked={formData.abroad}
                  onChange={handleChange}
                  className="h-5 w-5 accent-[#800020]"
                />
                I live outside Nigeria
              </label>

              {/* Optional: plan details */}
              <textarea
                name="comment"
                aria-label="Anything else about your project (optional)"
                rows={2}
                value={formData.comment}
                onChange={handleChange}
                placeholder="Anything else? Plot size, plan, timing (optional)"
                className="w-full bg-transparent border-b border-black text-black placeholder:text-black focus:outline-none pb-2.5 font-[Urbanist] text-[15px] sm:text-[16px] resize-y min-h-[64px]"
              />

              {error && (
                <p role="alert" className="font-[Urbanist] text-sm text-[#800020]">
                  {error}
                </p>
              )}

              {/* Submit Button & Quick Popup Option */}
              <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex items-center justify-center bg-black hover:bg-[#800020] text-white rounded-[8px] px-8 py-3.5 font-heading font-bold text-sm tracking-[1.5px] uppercase transition-all duration-300 shadow-md hover:-translate-y-0.5 cursor-pointer disabled:opacity-60"
                >
                  {isSubmitting ? "SENDING..." : "SEND MY MESSAGE"}
                </button>
                <OpenPopupButton className="font-[Urbanist] text-xs uppercase tracking-wider text-black/60 hover:text-[#800020] underline transition-colors text-left sm:text-right">
                  Or open quick consultation popup →
                </OpenPopupButton>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
