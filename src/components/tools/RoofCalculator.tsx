"use client";

import * as React from "react";
import { calculateRoof, isPositive, pitchFromRiseRun, validateRoof } from "@/lib/calculators";
import { Errors, Field, Panel, Results, Select, Stat, fmt, num } from "./ToolUi";

export function RoofCalculator() {
  const [length, setLength] = React.useState("12");
  const [width, setWidth] = React.useState("9");
  const [overhang, setOverhang] = React.useState("0.6");
  const [pitchMode, setPitchMode] = React.useState<"deg" | "ratio">("deg");
  const [pitch, setPitch] = React.useState("25");
  const [rise, setRise] = React.useState("1");
  const [run, setRun] = React.useState("2");
  const [wastage, setWastage] = React.useState("10");
  const [cover, setCover] = React.useState("");

  const ratioOk = isPositive(num(rise)) && isPositive(num(run));
  const pitchDeg = pitchMode === "deg" ? num(pitch) : ratioOk ? pitchFromRiseRun(num(rise), num(run)) : NaN;
  const input = {
    length: num(length),
    width: num(width),
    overhang: num(overhang),
    pitch: pitchDeg,
    wastage: num(wastage),
    coverPerSheet: cover.trim() === "" ? 0 : num(cover),
  };
  const errors = pitchMode === "ratio" && !ratioOk ? ["Enter a rise and run above 0."] : validateRoof(input);
  const result = errors.length ? null : calculateRoof(input);

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-8">
      <div className="flex flex-col gap-6 lg:col-span-7">
        <Panel title="Building footprint">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            <Field id="r-l" label="Length" unit="m" value={length} onChange={setLength} hint="Outside of walls" />
            <Field id="r-w" label="Width (span)" unit="m" value={width} onChange={setWidth} hint="Outside of walls" />
            <Field id="r-o" label="Overhang" unit="m" value={overhang} onChange={setOverhang} hint="Each side" />
          </div>
        </Panel>
        <Panel title="Roof pitch">
          <Select
            id="pitch-mode"
            label="Pitch given as"
            value={pitchMode}
            onChange={(v) => setPitchMode(v as "deg" | "ratio")}
            options={[
              { value: "deg", label: "Degrees" },
              { value: "ratio", label: "Rise and run (e.g. 1 in 2)" },
            ]}
          />
          {pitchMode === "deg" ? (
            <div className="mt-4 max-w-[240px]">
              <Field id="pitch" label="Pitch" unit="°" value={pitch} onChange={setPitch} />
            </div>
          ) : (
            <div className="mt-4 grid max-w-[400px] grid-cols-2 gap-3">
              <Field id="rise" label="Rise" value={rise} onChange={setRise} />
              <Field id="run" label="Run" value={run} onChange={setRun} />
            </div>
          )}
          {pitchMode === "ratio" && Number.isFinite(pitchDeg) && (
            <p className="mt-3 font-[Urbanist] text-sm font-semibold text-black/70">That is a pitch of {fmt(pitchDeg, 1)}°.</p>
          )}
        </Panel>
        <Panel title="Covering">
          <div className="grid grid-cols-2 gap-3">
            <Field id="r-waste" label="Laps and wastage" unit="%" value={wastage} onChange={setWastage} hint="Depends on the covering" />
            <Field
              id="r-cover"
              label="Cover per sheet"
              unit="m²"
              value={cover}
              onChange={setCover}
              placeholder="Optional"
              hint="Effective cover width × length, from your supplier"
            />
          </div>
        </Panel>
      </div>
      <div className="lg:col-span-5">
        <div className="flex flex-col gap-4 lg:sticky lg:top-28">
          <Errors errors={errors} />
          {result && (
            <Results note="Assumes a rectangular plan with every roof plane at the same pitch, where gable and hipped roofs have the same sloped area. Valleys, dormers and different pitches need a measured take-off. Rafter sizes and spacing are for your structural engineer.">
              <Stat label="Roof area to cover" value={`${fmt(result.slopedArea)} m²`} big />
              <Stat label={`Order area incl. ${fmt(input.wastage, 0)}%`} value={`${fmt(result.orderArea)} m²`} />
              {result.sheets !== null && <Stat label="Sheets at your cover" value={fmt(result.sheets, 0)} />}
              <Stat label="Plan area incl. overhang" value={`${fmt(result.planArea)} m²`} />
              <Stat label="Ridge height above wall plate" value={`${fmt(result.rise)} m`} />
              <Stat label="Rafter length (gable), eaves to ridge" value={`${fmt(result.rafterLength)} m`} />
            </Results>
          )}
        </div>
      </div>
    </div>
  );
}
