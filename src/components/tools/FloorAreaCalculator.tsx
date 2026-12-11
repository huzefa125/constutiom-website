"use client";

import * as React from "react";
import { Plus, Trash2 } from "lucide-react";
import { calculateFloorArea, validateRooms } from "@/lib/calculators";
import { Errors, Field, Panel, Results, Select, SmallButton, Stat, fmt, num } from "./ToolUi";

type RoomRow = { id: number; name: string; length: string; width: string };
let nextId = 100;

export function FloorAreaCalculator() {
  const [unit, setUnit] = React.useState<"m" | "ft">("m");
  const [rooms, setRooms] = React.useState<RoomRow[]>([
    { id: 1, name: "Living room", length: "5", width: "4" },
    { id: 2, name: "Bedroom 1", length: "4", width: "3.6" },
    { id: 3, name: "Bedroom 2", length: "3.6", width: "3.3" },
    { id: 4, name: "Kitchen", length: "3", width: "2.7" },
  ]);
  const parsed = rooms.map((r) => ({ name: r.name, length: num(r.length), width: num(r.width) }));
  const errors = validateRooms(parsed, unit);
  const result = errors.length ? null : calculateFloorArea(parsed, unit);
  const setRoom = (id: number, patch: Partial<RoomRow>) => setRooms((rs) => rs.map((r) => (r.id === id ? { ...r, ...patch } : r)));

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-8">
      <div className="flex flex-col gap-6 lg:col-span-7">
        <Panel title="Units">
          <Select
            id="unit"
            label="I am measuring in"
            value={unit}
            onChange={(v) => setUnit(v as "m" | "ft")}
            options={[
              { value: "m", label: "Metres (m)" },
              { value: "ft", label: "Feet (ft)" },
            ]}
          />
        </Panel>
        <Panel
          title="Rooms"
          action={
            <SmallButton onClick={() => setRooms((rs) => [...rs, { id: nextId++, name: `Room ${rs.length + 1}`, length: "", width: "" }])}>
              <Plus className="h-4 w-4" /> Add room
            </SmallButton>
          }
        >
          <p className="mb-4 font-[Urbanist] text-sm font-medium text-black/60">
            Measure inside the walls for usable floor area. Split L-shaped rooms into two rectangles.
          </p>
          <div className="flex flex-col gap-4">
            {rooms.map((r, i) => (
              <div key={r.id} className="grid grid-cols-2 items-end gap-3 border-t border-black/10 pt-4 first:border-0 first:pt-0 sm:grid-cols-[1.4fr_1fr_1fr_auto]">
                <div className="col-span-2 flex flex-col sm:col-span-1">
                  <label htmlFor={`room-name-${r.id}`} className="mb-1.5 font-[Urbanist] text-xs font-bold uppercase tracking-wider text-black/65">
                    Room {i + 1}
                  </label>
                  <input
                    id={`room-name-${r.id}`}
                    type="text"
                    value={r.name}
                    maxLength={40}
                    onChange={(e) => setRoom(r.id, { name: e.target.value })}
                    className="min-h-[48px] w-full rounded-[10px] border border-black/20 bg-white px-3.5 py-2.5 font-[Urbanist] text-base font-semibold text-black focus:border-[#800020] focus:outline-none focus:ring-2 focus:ring-[#800020]/20"
                  />
                </div>
                <Field id={`room-l-${r.id}`} label="Length" unit={unit} value={r.length} onChange={(v) => setRoom(r.id, { length: v })} />
                <Field id={`room-w-${r.id}`} label="Width" unit={unit} value={r.width} onChange={(v) => setRoom(r.id, { width: v })} />
                <div className="col-span-2 flex justify-end sm:col-span-1">
                  {rooms.length > 1 && (
                    <SmallButton variant="remove" label={`Remove ${r.name || `room ${i + 1}`}`} onClick={() => setRooms((rs) => rs.filter((x) => x.id !== r.id))}>
                      <Trash2 className="h-4 w-4" />
                    </SmallButton>
                  )}
                </div>
              </div>
            ))}
          </div>
        </Panel>
      </div>
      <div className="lg:col-span-5">
        <div className="flex flex-col gap-4 lg:sticky lg:top-28">
          <Errors errors={errors} />
          {result && (
            <Results note="This is the sum of the rooms you entered. It leaves out wall thickness, corridors and stairs unless you add them, so the gross floor area of the building will be larger.">
              <Stat label="Total floor area" value={`${fmt(result.totalSqm)} m²`} big />
              <Stat label="In square feet" value={`${fmt(result.totalSqft)} ft²`} />
              <div className="mt-3">
                {result.rows.map((r, i) => (
                  <Stat key={i} label={r.name || `Room ${i + 1}`} value={`${fmt(r.sqm)} m² · ${fmt(r.sqft, 0)} ft²`} />
                ))}
              </div>
            </Results>
          )}
        </div>
      </div>
    </div>
  );
}
