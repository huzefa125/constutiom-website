"use client";

import * as React from "react";
import Image from "next/image";
import { OpenPopupButton } from "@/components/ui/TimedPopupForm";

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

export function ContactFormSection() {
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [isSubmitted, setIsSubmitted] = React.useState(false);
  const [formData, setFormData] = React.useState({
    name: "",
    email: "",
    phone: "",
    enquiry: "",
    comment: "",
  });

  // Pre-select the enquiry type from the link the visitor followed (`?enquiry=boq`). The server snapshot is
  // null, so the prerendered page stays static and the value appears after hydration.
  const urlEnquiry = React.useSyncExternalStore(
    noopSubscribe,
    () => new URLSearchParams(window.location.search).get("enquiry"),
    () => null,
  );
  const enquiry =
    formData.enquiry || (urlEnquiry && ENQUIRY_OPTIONS.some((o) => o.value === urlEnquiry) ? urlEnquiry : "quote");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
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
          email: formData.email,
          phone: formData.phone,
          comment: formData.comment,
          projectType: ENQUIRY_OPTIONS.find((o) => o.value === enquiry)?.label,
          source: "Contact page form",
        }),
      });
      if (!res.ok) throw new Error();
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
                  setFormData((prev) => ({ ...prev, name: "", email: "", phone: "", comment: "" }));
                }}
                className="mt-6 font-[Urbanist] text-xs uppercase tracking-widest text-[#FCC995] underline hover:text-white transition-colors cursor-pointer"
              >
                Send another message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-8 sm:gap-9 w-full">
              {/* Field 1: Full name */}
              <div className="flex flex-col">
                <input
                  type="text"
                  name="name"
                  id="name"
                  aria-label="Full name"
                  autoComplete="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Full name *"
                  className="w-full bg-transparent border-b border-black text-black placeholder:text-black focus:outline-none pb-2.5 font-[Urbanist] text-[15px] sm:text-[16px]"
                />
              </div>

              {/* Field 2: Email */}
              <div className="flex flex-col">
                <input
                  type="email"
                  name="email"
                  id="email"
                  aria-label="Email"
                  autoComplete="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Email *"
                  className="w-full bg-transparent border-b border-black text-black placeholder:text-black focus:outline-none pb-2.5 font-[Urbanist] text-[15px] sm:text-[16px]"
                />
              </div>

              {/* Field 3: Phone number */}
              <div className="flex flex-col">
                <input
                  type="tel"
                  name="phone"
                  id="phone"
                  aria-label="Phone number"
                  autoComplete="tel"
                  required
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="Phone number *"
                  className="w-full bg-transparent border-b border-black text-black placeholder:text-black focus:outline-none pb-2.5 font-[Urbanist] text-[15px] sm:text-[16px]"
                />
              </div>

              {/* Field 4: Enquiry type */}
              <div className="flex flex-col">
                <label htmlFor="enquiry" className="mb-1 font-[Urbanist] text-xs font-semibold uppercase tracking-wider text-black/60">
                  What do you need?
                </label>
                <select
                  name="enquiry"
                  id="enquiry"
                  value={enquiry}
                  onChange={handleChange}
                  className="w-full cursor-pointer bg-transparent border-b border-black text-black focus:outline-none pb-2.5 font-[Urbanist] text-[15px] sm:text-[16px]"
                >
                  {ENQUIRY_OPTIONS.map((o) => (
                    <option key={o.value} value={o.value}>
                      {o.label}
                    </option>
                  ))}
                </select>
              </div>

              {/* Field 5: Your comment */}
              <div className="flex flex-col">
                <textarea
                  name="comment"
                  id="comment"
                  aria-label="Your project"
                  required
                  rows={3}
                  value={formData.comment}
                  onChange={handleChange}
                  placeholder="Your project: location, size, budget or plan *"
                  className="w-full bg-transparent border-b border-black text-black placeholder:text-black focus:outline-none pb-2.5 font-[Urbanist] text-[15px] sm:text-[16px] resize-y min-h-[80px]"
                />
              </div>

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
