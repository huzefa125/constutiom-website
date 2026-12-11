import * as React from "react";

/** Parses a field value. Empty or invalid text becomes NaN, which the validators reject. */
export const num = (value: string) => (value.trim() === "" ? NaN : Number(value.replace(/,/g, "")));

export const fmt = (n: number, dp = 2) => n.toLocaleString("en-NG", { maximumFractionDigits: dp });

const inputCls =
  "w-full min-h-[48px] rounded-[10px] border border-black/20 bg-white px-3.5 py-2.5 font-[Urbanist] text-base font-semibold text-black placeholder:text-black/35 focus:border-[#800020] focus:outline-none focus:ring-2 focus:ring-[#800020]/20";

export function Field({
  id,
  label,
  value,
  onChange,
  unit,
  hint,
  placeholder,
  step,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  unit?: string;
  hint?: string;
  placeholder?: string;
  step?: string;
}) {
  return (
    <div className="flex flex-col">
      <label htmlFor={id} className="mb-1.5 font-[Urbanist] text-xs font-bold uppercase tracking-wider text-black/65">
        {label}
        {unit && <span className="ml-1 normal-case tracking-normal text-black/45">({unit})</span>}
      </label>
      <input
        id={id}
        type="number"
        inputMode="decimal"
        min="0"
        step={step ?? "any"}
        value={value}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        className={inputCls}
        aria-describedby={hint ? `${id}-hint` : undefined}
      />
      {hint && (
        <p id={`${id}-hint`} className="mt-1 font-[Urbanist] text-xs font-medium text-black/50">
          {hint}
        </p>
      )}
    </div>
  );
}

export function Select({
  id,
  label,
  value,
  onChange,
  options,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: { value: string; label: string }[];
}) {
  return (
    <div className="flex flex-col">
      <label htmlFor={id} className="mb-1.5 font-[Urbanist] text-xs font-bold uppercase tracking-wider text-black/65">
        {label}
      </label>
      <select id={id} value={value} onChange={(e) => onChange(e.target.value)} className={`${inputCls} cursor-pointer`}>
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
    </div>
  );
}

export function Panel({ title, children, action }: { title: string; children: React.ReactNode; action?: React.ReactNode }) {
  return (
    <fieldset className="min-w-0 rounded-[14px] border border-black/10 bg-white p-5 sm:p-6">
      <legend className="sr-only">{title}</legend>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <h3 aria-hidden="true" className="font-heading text-[20px] font-bold uppercase leading-none text-black">{title}</h3>
        {action}
      </div>
      {children}
    </fieldset>
  );
}

export function SmallButton({ children, onClick, label, variant = "add" }: { children: React.ReactNode; onClick: () => void; label?: string; variant?: "add" | "remove" }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className={
        variant === "add"
          ? "inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-full border border-[#800020] px-4 font-[Urbanist] text-sm font-bold text-[#800020] transition-colors hover:bg-[#800020] hover:text-white"
          : "inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full text-black/50 transition-colors hover:bg-black/5 hover:text-[#800020]"
      }
    >
      {children}
    </button>
  );
}

export function Errors({ errors }: { errors: string[] }) {
  if (!errors.length) return null;
  return (
    <div role="alert" className="rounded-[12px] border border-[#800020]/30 bg-[#800020]/5 p-4">
      <p className="font-[Urbanist] text-sm font-bold text-[#800020]">Check these before we can calculate:</p>
      <ul className="mt-2 list-disc space-y-1 pl-5 font-[Urbanist] text-sm font-medium text-black/80">
        {errors.map((e) => (
          <li key={e}>{e}</li>
        ))}
      </ul>
    </div>
  );
}

/** Results panel. aria-live so screen readers hear the updated figures. */
export function Results({ children, note }: { children: React.ReactNode; note?: string }) {
  return (
    <section aria-live="polite" aria-label="Results" className="rounded-[14px] bg-black p-5 text-white sm:p-6">
      <p className="font-[Urbanist] text-xs font-semibold uppercase tracking-[2px] text-[#FCC995]">Your estimate</p>
      <div className="mt-4">{children}</div>
      {note && <p className="mt-5 border-t border-white/15 pt-4 font-[Urbanist] text-sm font-medium leading-[150%] text-white/70">{note}</p>}
    </section>
  );
}

export function Stat({ label, value, big }: { label: string; value: string; big?: boolean }) {
  return (
    <div className="flex items-baseline justify-between gap-4 border-b border-white/10 py-2.5 last:border-0">
      <span className="font-[Urbanist] text-sm font-medium text-white/75">{label}</span>
      <span className={`text-right font-heading font-bold ${big ? "text-[32px] text-[#FCC995] sm:text-[40px]" : "text-[20px]"}`}>{value}</span>
    </div>
  );
}
