"use client";

import * as React from "react";
import Link from "next/link";
import { HOUSE_RATES_SOURCE, calculateHouseCost, validateHouseCost, type FinishLevel } from "@/lib/calculators";
import { enquiryHref, whatsappEnquiryHref } from "@/components/sections/EnquiryCta";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { trackEvent } from "@/lib/track";
import { Errors, Field, Panel, Results, Select, Stat, fmt, num } from "./ToolUi";

const FINISHES: { value: FinishLevel; label: string }[] = [
  { value: "basic", label: "Basic finish" },
  { value: "standard", label: "Standard finish" },
  { value: "premium", label: "Premium finish" },
];

/** Naira in millions with one decimal, e.g. ₦18.4m. */
const millions = (n: number) => `₦${fmt(n / 1_000_000, 1)}m`;
const usd = (n: number, rate: number) => `$${fmt(n / rate, 0)}`;

export function HouseCostCalculator() {
  const [area, setArea] = React.useState("");
  const [finish, setFinish] = React.useState<FinishLevel>("standard");
  const [rate, setRate] = React.useState("");

  const input = { area: num(area), finish };
  const touched = area.trim() !== "";
  const errors = touched ? validateHouseCost(input) : [];
  const result = touched && !errors.length ? calculateHouseCost(input) : null;
  const fx = num(rate);
  const showUsd = Number.isFinite(fx) && fx > 0;
  const plus = result?.openTop ? "+" : "";

  // Count a completed estimate once, after the visitor pauses typing.
  const wholeMin = result?.whole.min ?? 0;
  const tracked = React.useRef(false);
  React.useEffect(() => {
    if (tracked.current || wholeMin <= 0) return;
    const t = setTimeout(() => {
      tracked.current = true;
      trackEvent("calculator_complete", { tool: "house-cost-calculator", finish });
    }, 1500);
    return () => clearTimeout(t);
  }, [wholeMin, finish]);

  const message = result
    ? `Hello Ipile Earth, I used your house cost calculator: about ${fmt(input.area, 0)} m² at ${finish} finish, roughly ${millions(result.whole.min)} to ${millions(result.whole.max)}${plus}. I would like a proper quote.`
    : "";

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
      <div className="flex flex-col gap-6 lg:col-span-7">
        <Panel title="Your house">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Field
              id="house-area"
              label="Floor area"
              unit="m²"
              value={area}
              onChange={setArea}
              placeholder="e.g. 100"
              hint="Not sure? Add up your rooms with the floor area calculator."
            />
            <Select id="house-finish" label="Finish level" value={finish} onChange={(v) => setFinish(v as FinishLevel)} options={FINISHES} />
          </div>
          <p className="mt-4 font-[Urbanist] text-sm font-medium text-black/60">
            Need the floor area? Use the{" "}
            <Link href="/construction-tools/floor-area-calculator" className="text-[#800020] underline underline-offset-4">
              floor area calculator
            </Link>
            . A compact three-bedroom bungalow is often around 100 m², but your plan is what counts.
          </p>
        </Panel>
        <Panel title="Show in US dollars (optional)">
          <Field
            id="house-fx"
            label="Exchange rate"
            unit="₦ per $1"
            value={rate}
            onChange={setRate}
            placeholder="Today's rate"
            hint="Enter the rate you will actually change money at. We do not assume one."
          />
        </Panel>
      </div>

      <div className="lg:col-span-5">
        <div className="flex flex-col gap-4 lg:sticky lg:top-28">
          <Errors errors={errors} />
          {!result && !errors.length && (
            <p className="rounded-[14px] border border-black/10 bg-white p-5 font-[Urbanist] text-[15px] font-medium text-black/65">
              Enter your floor area to see an estimate.
            </p>
          )}
          {result && (
            <Results
              note={`Rates for structure and finishes: ${HOUSE_RATES_SOURCE}. Everything else is taken as about the same again, which published 2026 figures suggest is a minimum. Excludes land, documents and approvals. A bill of quantities from your drawings should replace this before you commit money.`}
            >
              <Stat label="Whole house, rough guide" value={`${millions(result.whole.min)} – ${millions(result.whole.max)}${plus}`} big />
              {showUsd && <Stat label="In US dollars" value={`${usd(result.whole.min, fx)} – ${usd(result.whole.max, fx)}${plus}`} />}
              <Stat label="Structure and finishes only" value={`${millions(result.structure.min)} – ${millions(result.structure.max)}${plus}`} />
              <Stat label="Rate used" value={`₦${fmt(result.rate.min, 0)} – ₦${fmt(result.rate.max, 0)}${plus} per m²`} />

              <p className="mt-4 font-[Urbanist] text-xs font-bold uppercase tracking-[2px] text-[#FCC995]">By stage</p>
              {result.stages.map((s) => (
                <Stat key={s.stage} label={`${s.stage} (${fmt(s.share * 100, 1)}%)`} value={`${millions(s.min)} – ${millions(s.max)}${plus}`} />
              ))}

              <div className="mt-5 flex flex-col gap-3">
                <Link
                  href={enquiryHref("boq")}
                  data-cta="house-calculator-quote"
                  className="flex min-h-[48px] items-center justify-center rounded-[10px] bg-[#FCC995] px-4 py-3 font-[Urbanist] text-[15px] font-bold text-black transition-colors hover:bg-[#FFD700]"
                >
                  Get a priced estimate for your plan
                </Link>
                <a
                  href={whatsappEnquiryHref(message)}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cta="house-calculator-whatsapp"
                  className="flex min-h-[48px] items-center justify-center gap-2 rounded-[10px] bg-[#25D366] px-4 py-3 font-[Urbanist] text-[15px] font-bold text-white transition-colors hover:bg-[#1ebe57]"
                >
                  <WhatsAppIcon className="h-5 w-5" />
                  Send this estimate on WhatsApp
                </a>
              </div>
            </Results>
          )}
        </div>
      </div>
    </div>
  );
}
