"use client";

import * as React from "react";
import Link from "next/link";
import { Plus, Trash2 } from "lucide-react";
import { enquiryHref, whatsappEnquiryHref } from "@/components/sections/EnquiryCta";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { trackEvent } from "@/lib/track";
import { calculateBlocks, validateBlocks, type WallType } from "@/lib/calculators";
import { Errors, Field, Panel, Results, Select, SmallButton, Stat, fmt, num } from "./ToolUi";

type WallRow = { id: number; type: WallType; length: string; height: string };
type OpeningRow = { id: number; type: WallType; width: string; height: string; count: string };

const TYPES = [
  { value: "9-inch", label: "9-inch (225mm)" },
  { value: "6-inch", label: "6-inch (150mm)" },
];

let nextId = 100;

export function BlockCalculator() {
  const [walls, setWalls] = React.useState<WallRow[]>([
    { id: 1, type: "9-inch", length: "40", height: "3" },
    { id: 2, type: "6-inch", length: "18", height: "3" },
  ]);
  const [openings, setOpenings] = React.useState<OpeningRow[]>([
    { id: 1, type: "9-inch", width: "1.2", height: "1.2", count: "6" },
    { id: 2, type: "9-inch", width: "0.9", height: "2.1", count: "2" },
    { id: 3, type: "6-inch", width: "0.9", height: "2.1", count: "4" },
  ]);
  const [blockLength, setBlockLength] = React.useState("450");
  const [blockHeight, setBlockHeight] = React.useState("225");
  const [joint, setJoint] = React.useState("10");
  const [wastage, setWastage] = React.useState("5");
  const [price9, setPrice9] = React.useState("");
  const [price6, setPrice6] = React.useState("");

  const input = {
    walls: walls.map((w) => ({ type: w.type, length: num(w.length), height: num(w.height) })),
    openings: openings.map((o) => ({ type: o.type, width: num(o.width), height: num(o.height), count: num(o.count) })),
    blockLength: num(blockLength),
    blockHeight: num(blockHeight),
    joint: num(joint),
    wastage: num(wastage),
  };
  const errors = validateBlocks(input);
  const result = errors.length ? null : calculateBlocks(input);
  const prices: Record<WallType, number> = { "9-inch": num(price9), "6-inch": num(price6) };
  const cost = result?.rows.reduce((s, r) => (prices[r.type] > 0 ? s + r.blocks * prices[r.type] : s), 0) ?? 0;

  // Count a completed calculation once, after the visitor has changed an input and paused for a moment.
  const totalBlocks = result?.totalBlocks ?? 0;
  const firstRun = React.useRef(true);
  const tracked = React.useRef(false);
  React.useEffect(() => {
    if (firstRun.current) {
      firstRun.current = false;
      return;
    }
    if (tracked.current || totalBlocks <= 0) return;
    const t = setTimeout(() => {
      tracked.current = true;
      trackEvent("calculator_complete", { tool: "block-calculator", total_blocks: totalBlocks });
    }, 1500);
    return () => clearTimeout(t);
  }, [totalBlocks]);

  const estimateMessage = result
    ? `Hello Ipile Earth, I used your block calculator: ${result.rows
        .map((r) => `${fmt(r.blocks, 0)} ${r.type} blocks for ${fmt(r.netArea)} m² of wall`)
        .join(", ")}. I would like an exact quote for my building.`
    : "";

  const setWall = (id: number, patch: Partial<WallRow>) => setWalls((ws) => ws.map((w) => (w.id === id ? { ...w, ...patch } : w)));
  const setOpening = (id: number, patch: Partial<OpeningRow>) => setOpenings((os) => os.map((o) => (o.id === id ? { ...o, ...patch } : o)));

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-8">
      <div className="flex flex-col gap-6 lg:col-span-7">
        <Panel
          title="Walls"
          action={
            <SmallButton onClick={() => setWalls((ws) => [...ws, { id: nextId++, type: "9-inch", length: "", height: "3" }])}>
              <Plus className="h-4 w-4" /> Add wall
            </SmallButton>
          }
        >
          <p className="mb-4 font-[Urbanist] text-sm font-medium text-black/60">
            Enter each run of wall, or add up all walls of one thickness and enter the total length.
          </p>
          <div className="flex flex-col gap-4">
            {walls.map((w, i) => (
              <div key={w.id} className="grid grid-cols-2 items-end gap-3 border-t border-black/10 pt-4 first:border-0 first:pt-0 sm:grid-cols-[1.3fr_1fr_1fr_auto]">
                <div className="col-span-2 sm:col-span-1">
                  <Select id={`wall-type-${w.id}`} label={`Wall ${i + 1} block`} value={w.type} onChange={(v) => setWall(w.id, { type: v as WallType })} options={TYPES} />
                </div>
                <Field id={`wall-len-${w.id}`} label="Length" unit="m" value={w.length} onChange={(v) => setWall(w.id, { length: v })} />
                <Field id={`wall-h-${w.id}`} label="Height" unit="m" value={w.height} onChange={(v) => setWall(w.id, { height: v })} />
                <div className="col-span-2 flex justify-end sm:col-span-1">
                  {walls.length > 1 && (
                    <SmallButton variant="remove" label={`Remove wall ${i + 1}`} onClick={() => setWalls((ws) => ws.filter((x) => x.id !== w.id))}>
                      <Trash2 className="h-4 w-4" />
                    </SmallButton>
                  )}
                </div>
              </div>
            ))}
          </div>
        </Panel>

        <Panel
          title="Doors and windows"
          action={
            <SmallButton onClick={() => setOpenings((os) => [...os, { id: nextId++, type: "9-inch", width: "", height: "", count: "1" }])}>
              <Plus className="h-4 w-4" /> Add opening
            </SmallButton>
          }
        >
          {openings.length === 0 && <p className="font-[Urbanist] text-sm font-medium text-black/60">No openings. Add doors and windows to subtract them from the wall area.</p>}
          <div className="flex flex-col gap-4">
            {openings.map((o, i) => (
              <div key={o.id} className="grid grid-cols-3 items-end gap-3 border-t border-black/10 pt-4 first:border-0 first:pt-0 sm:grid-cols-[1.3fr_1fr_1fr_0.8fr_auto]">
                <div className="col-span-3 sm:col-span-1">
                  <Select id={`op-type-${o.id}`} label={`Opening ${i + 1} in`} value={o.type} onChange={(v) => setOpening(o.id, { type: v as WallType })} options={TYPES} />
                </div>
                <Field id={`op-w-${o.id}`} label="Width" unit="m" value={o.width} onChange={(v) => setOpening(o.id, { width: v })} />
                <Field id={`op-h-${o.id}`} label="Height" unit="m" value={o.height} onChange={(v) => setOpening(o.id, { height: v })} />
                <Field id={`op-n-${o.id}`} label="How many" value={o.count} step="1" onChange={(v) => setOpening(o.id, { count: v })} />
                <div className="col-span-3 flex justify-end sm:col-span-1">
                  <SmallButton variant="remove" label={`Remove opening ${i + 1}`} onClick={() => setOpenings((os) => os.filter((x) => x.id !== o.id))}>
                    <Trash2 className="h-4 w-4" />
                  </SmallButton>
                </div>
              </div>
            ))}
          </div>
        </Panel>

        <Panel title="Block size and allowances">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            <Field id="block-l" label="Block length" unit="mm" value={blockLength} onChange={setBlockLength} hint="Standard: 450" />
            <Field id="block-h" label="Block height" unit="mm" value={blockHeight} onChange={setBlockHeight} hint="Standard: 225" />
            <Field id="joint" label="Mortar joint" unit="mm" value={joint} onChange={setJoint} hint="Usual: 10" />
            <Field id="wastage" label="Wastage" unit="%" value={wastage} onChange={setWastage} hint="Usual: 5 to 8" />
          </div>
        </Panel>

        <Panel title="Your block prices (optional)">
          <p className="mb-4 font-[Urbanist] text-sm font-medium text-black/60">
            Enter the prices quoted by your block yard. We do not fill these in for you, because prices change by city and by week.
          </p>
          <div className="grid grid-cols-2 gap-3">
            <Field id="price-9" label="9-inch block" unit="₦ each" value={price9} onChange={setPrice9} placeholder="Your quote" />
            <Field id="price-6" label="6-inch block" unit="₦ each" value={price6} onChange={setPrice6} placeholder="Your quote" />
          </div>
        </Panel>
      </div>

      <div className="lg:col-span-5">
        <div className="flex flex-col gap-4 lg:sticky lg:top-28">
          <Errors errors={errors} />
          {result && (
            <Results note="A preliminary estimate for budgeting. Your quantity surveyor's bill of quantities, taken from the actual drawings, should replace it before you buy.">
              <Stat label="Total blocks to order" value={fmt(result.totalBlocks, 0)} big />
              {result.rows.map((r) => (
                <React.Fragment key={r.type}>
                  <p className="mt-4 font-[Urbanist] text-xs font-bold uppercase tracking-[2px] text-[#FCC995]">{r.type} walls</p>
                  <Stat label="Wall area" value={`${fmt(r.grossArea)} m²`} />
                  <Stat label="Less openings" value={`${fmt(r.openingArea)} m²`} />
                  <Stat label="Net blockwork" value={`${fmt(r.netArea)} m²`} />
                  <Stat label={`Blocks incl. ${fmt(input.wastage, 1)}% wastage`} value={fmt(r.blocks, 0)} />
                  {prices[r.type] > 0 && <Stat label="Block cost at your price" value={`₦${fmt(r.blocks * prices[r.type], 0)}`} />}
                </React.Fragment>
              ))}
              <p className="mt-4 font-[Urbanist] text-sm font-medium text-white/70">
                One block covers {fmt(result.areaPerBlock, 4)} m² with its joints, so you need about {fmt(result.blocksPerSquareMetre)} blocks per square metre.
              </p>
              {cost > 0 && <Stat label="Blocks only, before delivery" value={`₦${fmt(cost, 0)}`} big />}
              <div className="mt-5 flex flex-col gap-3">
                <Link
                  href={enquiryHref("boq")}
                  data-cta="calculator-quote"
                  className="flex min-h-[48px] items-center justify-center rounded-[10px] bg-[#FCC995] px-4 py-3 font-[Urbanist] text-[15px] font-bold text-black transition-colors hover:bg-[#FFD700]"
                >
                  Get an exact quote from your drawings
                </Link>
                <a
                  href={whatsappEnquiryHref(estimateMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cta="calculator-whatsapp"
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
