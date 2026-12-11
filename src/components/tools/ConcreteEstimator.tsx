"use client";

import * as React from "react";
import { MIX_PRESETS, boxVolume, calculateConcrete, isPositive, validateConcrete } from "@/lib/calculators";
import { Errors, Field, Panel, Results, Select, Stat, fmt, num } from "./ToolUi";

export function ConcreteEstimator() {
  const [mode, setMode] = React.useState<"dims" | "volume">("dims");
  const [length, setLength] = React.useState("10");
  const [width, setWidth] = React.useState("0.6");
  const [depth, setDepth] = React.useState("0.225");
  const [count, setCount] = React.useState("1");
  const [volume, setVolume] = React.useState("1");
  const [mix, setMix] = React.useState("1:2:4");
  const [parts, setParts] = React.useState({ cement: "1", sand: "2", aggregate: "4" });
  const [wastage, setWastage] = React.useState("5");

  const dims = { l: num(length), w: num(width), d: num(depth), n: num(count) };
  const dimErrors =
    mode === "dims"
      ? [
          !isPositive(dims.l) || dims.l > 500 ? "Enter a length between 0 and 500 m." : "",
          !isPositive(dims.w) || dims.w > 100 ? "Enter a width between 0 and 100 m." : "",
          !isPositive(dims.d) || dims.d > 5 ? "Enter a depth between 0 and 5 m." : "",
          !Number.isInteger(dims.n) || dims.n < 1 || dims.n > 1000 ? "Enter a whole number of elements, 1 to 1,000." : "",
        ].filter(Boolean)
      : [];
  const wetVolume = mode === "dims" ? boxVolume(dims.l, dims.w, dims.d, dims.n) : num(volume);
  const preset = MIX_PRESETS.find((p) => p.id === mix);
  const ratio = preset
    ? { cement: preset.parts[0], sand: preset.parts[1], aggregate: preset.parts[2] }
    : { cement: num(parts.cement), sand: num(parts.sand), aggregate: num(parts.aggregate) };
  const input = { volume: wetVolume, ...ratio, wastage: num(wastage) };
  const errors = dimErrors.length ? dimErrors : validateConcrete(input);
  const result = errors.length ? null : calculateConcrete(input);

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-8">
      <div className="flex flex-col gap-6 lg:col-span-7">
        <Panel title="How much concrete?">
          <Select
            id="mode"
            label="I know"
            value={mode}
            onChange={(v) => setMode(v as "dims" | "volume")}
            options={[
              { value: "dims", label: "The dimensions (slab, footing or beam)" },
              { value: "volume", label: "The volume in cubic metres" },
            ]}
          />
          {mode === "dims" ? (
            <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
              <Field id="c-l" label="Length" unit="m" value={length} onChange={setLength} />
              <Field id="c-w" label="Width" unit="m" value={width} onChange={setWidth} />
              <Field id="c-d" label="Depth" unit="m" value={depth} onChange={setDepth} hint="150mm = 0.15" />
              <Field id="c-n" label="How many" value={count} onChange={setCount} step="1" />
            </div>
          ) : (
            <div className="mt-4 max-w-[240px]">
              <Field id="c-v" label="Concrete volume" unit="m³" value={volume} onChange={setVolume} />
            </div>
          )}
          {isPositive(wetVolume) && <p className="mt-3 font-[Urbanist] text-sm font-semibold text-black/70">Finished concrete: {fmt(wetVolume, 3)} m³</p>}
        </Panel>

        <Panel title="Mix ratio">
          <Select
            id="mix"
            label="Cement : sand : aggregate"
            value={mix}
            onChange={setMix}
            options={[...MIX_PRESETS.map((p) => ({ value: p.id, label: p.label })), { value: "custom", label: "Custom ratio" }]}
          />
          {preset ? (
            <p className="mt-3 font-[Urbanist] text-sm font-medium text-black/60">
              {preset.use} Use the mix on your structural drawings: this list is not a specification.
            </p>
          ) : (
            <div className="mt-4 grid grid-cols-3 gap-3">
              <Field id="p-c" label="Cement" value={parts.cement} onChange={(v) => setParts((p) => ({ ...p, cement: v }))} />
              <Field id="p-s" label="Sand" value={parts.sand} onChange={(v) => setParts((p) => ({ ...p, sand: v }))} />
              <Field id="p-a" label="Aggregate" value={parts.aggregate} onChange={(v) => setParts((p) => ({ ...p, aggregate: v }))} />
            </div>
          )}
          <div className="mt-4 max-w-[240px]">
            <Field id="c-waste" label="Wastage" unit="%" value={wastage} onChange={setWastage} hint="Usual: 5 to 10" />
          </div>
        </Panel>
      </div>

      <div className="lg:col-span-5">
        <div className="flex flex-col gap-4 lg:sticky lg:top-28">
          <Errors errors={errors} />
          {result && (
            <Results note="Volume batching with a 1.54 dry-volume factor and cement at 1,440 kg/m³. Real quantities depend on how damp the sand is, the aggregate grading and site practice. Not a substitute for a structural engineer's design.">
              <Stat label="Cement, 50kg bags" value={fmt(result.cementBagsRoundedUp, 0)} big />
              <Stat label="Cement (exact)" value={`${fmt(result.cementBags, 1)} bags · ${fmt(result.cementKg, 0)} kg`} />
              <Stat label="Sand" value={`${fmt(result.sandM3, 2)} m³`} />
              <Stat label="Coarse aggregate (granite)" value={`${fmt(result.aggregateM3, 2)} m³`} />
              <Stat label="Dry volume incl. wastage" value={`${fmt(result.dryVolume, 2)} m³`} />
            </Results>
          )}
        </div>
      </div>
    </div>
  );
}
