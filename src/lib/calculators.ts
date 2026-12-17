/**
 * Pure calculation functions behind the construction tools. No React here, so they can be tested directly.
 * Every constant is an assumption that is also explained on the tool's page. Change both together.
 */

export const round = (n: number, dp = 2) => Math.round(n * 10 ** dp) / 10 ** dp;

/** A finite number greater than zero (or zero when allowed). */
export const isPositive = (n: number, allowZero = false) => Number.isFinite(n) && (allowZero ? n >= 0 : n > 0);

/* ------------------------------------------------------------------ Blocks */

export type WallType = "9-inch" | "6-inch";

export interface BlockWall {
  type: WallType;
  /** Metres. */
  length: number;
  /** Metres. */
  height: number;
}

export interface BlockOpening {
  type: WallType;
  /** Metres. */
  width: number;
  /** Metres. */
  height: number;
  count: number;
}

export interface BlockInput {
  walls: BlockWall[];
  openings: BlockOpening[];
  /** Block face length, mm. Standard Nigerian sandcrete block: 450. */
  blockLength: number;
  /** Block face height, mm. Standard Nigerian sandcrete block: 225. */
  blockHeight: number;
  /** Mortar joint, mm. 10 is the usual allowance. */
  joint: number;
  /** Percent added for breakage and cutting. */
  wastage: number;
}

export interface BlockResultRow {
  type: WallType;
  grossArea: number;
  openingArea: number;
  netArea: number;
  blocksBeforeWastage: number;
  blocks: number;
}

export interface BlockResult {
  /** Wall area one block covers, including its share of the joints, m². */
  areaPerBlock: number;
  blocksPerSquareMetre: number;
  rows: BlockResultRow[];
  totalBlocks: number;
}

/** Validation messages for the block calculator. Empty when the input can be calculated. */
export function validateBlocks(input: BlockInput): string[] {
  const errors: string[] = [];
  if (!input.walls.length) errors.push("Add at least one wall.");
  input.walls.forEach((w, i) => {
    if (!isPositive(w.length) || w.length > 1000) errors.push(`Wall ${i + 1}: enter a length between 0 and 1,000 m.`);
    if (!isPositive(w.height) || w.height > 30) errors.push(`Wall ${i + 1}: enter a height between 0 and 30 m.`);
  });
  input.openings.forEach((o, i) => {
    if (!isPositive(o.width) || o.width > 20) errors.push(`Opening ${i + 1}: enter a width between 0 and 20 m.`);
    if (!isPositive(o.height) || o.height > 10) errors.push(`Opening ${i + 1}: enter a height between 0 and 10 m.`);
    if (!Number.isInteger(o.count) || o.count < 1 || o.count > 500) errors.push(`Opening ${i + 1}: enter a whole number of openings, 1 to 500.`);
  });
  if (!isPositive(input.blockLength) || input.blockLength < 100 || input.blockLength > 1000) errors.push("Block length must be between 100 and 1,000 mm.");
  if (!isPositive(input.blockHeight) || input.blockHeight < 50 || input.blockHeight > 500) errors.push("Block height must be between 50 and 500 mm.");
  if (!isPositive(input.joint, true) || input.joint > 30) errors.push("Mortar joint must be between 0 and 30 mm.");
  if (!isPositive(input.wastage, true) || input.wastage > 30) errors.push("Wastage must be between 0 and 30%.");
  if (!errors.length) {
    for (const type of ["9-inch", "6-inch"] as const) {
      const gross = input.walls.filter((w) => w.type === type).reduce((s, w) => s + w.length * w.height, 0);
      const open = input.openings.filter((o) => o.type === type).reduce((s, o) => s + o.width * o.height * o.count, 0);
      if (open > gross) errors.push(`The ${type} openings (${round(open)} m²) are larger than the ${type} walls (${round(gross)} m²).`);
    }
  }
  return errors;
}

export function calculateBlocks(input: BlockInput): BlockResult {
  const areaPerBlock = ((input.blockLength + input.joint) / 1000) * ((input.blockHeight + input.joint) / 1000);
  const rows: BlockResultRow[] = [];
  for (const type of ["9-inch", "6-inch"] as const) {
    const walls = input.walls.filter((w) => w.type === type);
    if (!walls.length) continue;
    const grossArea = walls.reduce((s, w) => s + w.length * w.height, 0);
    const openingArea = input.openings.filter((o) => o.type === type).reduce((s, o) => s + o.width * o.height * o.count, 0);
    const netArea = Math.max(0, grossArea - openingArea);
    const blocksBeforeWastage = netArea / areaPerBlock;
    rows.push({
      type,
      grossArea: round(grossArea),
      openingArea: round(openingArea),
      netArea: round(netArea),
      blocksBeforeWastage: Math.ceil(blocksBeforeWastage),
      blocks: Math.ceil(blocksBeforeWastage * (1 + input.wastage / 100)),
    });
  }
  return {
    areaPerBlock: round(areaPerBlock, 4),
    blocksPerSquareMetre: round(1 / areaPerBlock, 2),
    rows,
    totalBlocks: rows.reduce((s, r) => s + r.blocks, 0),
  };
}

/* ------------------------------------------------------------ Floor area */

export const SQ_FT_PER_SQ_M = 10.7639;
export const M_PER_FT = 0.3048;

export interface Room {
  name: string;
  length: number;
  width: number;
}

export function validateRooms(rooms: Room[], unit: "m" | "ft"): string[] {
  const max = unit === "m" ? 200 : 650;
  const errors: string[] = [];
  if (!rooms.length) errors.push("Add at least one room.");
  rooms.forEach((r, i) => {
    const label = r.name.trim() || `Room ${i + 1}`;
    if (!isPositive(r.length) || r.length > max) errors.push(`${label}: enter a length between 0 and ${max} ${unit}.`);
    if (!isPositive(r.width) || r.width > max) errors.push(`${label}: enter a width between 0 and ${max} ${unit}.`);
  });
  return errors;
}

/** Areas in both units, whatever unit the dimensions were entered in. */
export function calculateFloorArea(rooms: Room[], unit: "m" | "ft") {
  const toM = unit === "m" ? 1 : M_PER_FT;
  const rows = rooms.map((r) => {
    const sqm = r.length * toM * (r.width * toM);
    return { name: r.name, sqm: round(sqm), sqft: round(sqm * SQ_FT_PER_SQ_M) };
  });
  const exact = rooms.reduce((s, r) => s + r.length * toM * (r.width * toM), 0);
  return { rows, totalSqm: round(exact), totalSqft: round(exact * SQ_FT_PER_SQ_M) };
}

/* --------------------------------------------------------------- Concrete */

/** Wet concrete shrinks when mixed: dry materials take about 54% more volume than the finished concrete. */
export const DRY_VOLUME_FACTOR = 1.54;
/** Loose bulk density of cement, kg/m³. */
export const CEMENT_DENSITY = 1440;
export const CEMENT_BAG_KG = 50;

export const MIX_PRESETS = [
  { id: "1:1.5:3", label: "1 : 1.5 : 3", parts: [1, 1.5, 3] as const, use: "Often specified for columns, beams and suspended slabs." },
  { id: "1:2:4", label: "1 : 2 : 4", parts: [1, 2, 4] as const, use: "Often specified for foundations, ground-floor slabs and general structural work." },
  { id: "1:3:6", label: "1 : 3 : 6", parts: [1, 3, 6] as const, use: "Often specified for blinding and mass concrete that carries little load." },
];

export interface ConcreteInput {
  /** Wet (finished) concrete volume, m³. */
  volume: number;
  cement: number;
  sand: number;
  aggregate: number;
  /** Percent added for spillage and over-dig. */
  wastage: number;
}

export function validateConcrete(input: ConcreteInput): string[] {
  const errors: string[] = [];
  if (!isPositive(input.volume) || input.volume > 10000) errors.push("Enter a concrete volume between 0 and 10,000 m³.");
  if (!isPositive(input.cement) || input.cement > 20) errors.push("The cement part must be between 0 and 20.");
  if (!isPositive(input.sand) || input.sand > 20) errors.push("The sand part must be between 0 and 20.");
  if (!isPositive(input.aggregate) || input.aggregate > 20) errors.push("The aggregate part must be between 0 and 20.");
  if (!isPositive(input.wastage, true) || input.wastage > 30) errors.push("Wastage must be between 0 and 30%.");
  return errors;
}

export function calculateConcrete(input: ConcreteInput) {
  const dryVolume = input.volume * DRY_VOLUME_FACTOR * (1 + input.wastage / 100);
  const parts = input.cement + input.sand + input.aggregate;
  const cementM3 = (dryVolume * input.cement) / parts;
  const cementKg = cementM3 * CEMENT_DENSITY;
  return {
    dryVolume: round(dryVolume, 3),
    cementKg: round(cementKg, 1),
    cementBags: round(cementKg / CEMENT_BAG_KG, 1),
    cementBagsRoundedUp: Math.ceil(cementKg / CEMENT_BAG_KG),
    sandM3: round((dryVolume * input.sand) / parts, 3),
    aggregateM3: round((dryVolume * input.aggregate) / parts, 3),
  };
}

/** Volume of a rectangular element (slab, footing, beam), m³, from dimensions in metres. */
export const boxVolume = (length: number, width: number, depth: number, count = 1) => length * width * depth * count;

/* ------------------------------------------------------------------ Roof */

export interface RoofInput {
  /** Building length, m (outside face of walls). */
  length: number;
  /** Building width, m (the span the roof crosses). */
  width: number;
  /** Eaves overhang on every side, m. */
  overhang: number;
  /** Roof pitch, degrees. */
  pitch: number;
  /** Percent added for laps, cutting and waste. */
  wastage: number;
  /** Optional: effective cover of one sheet or one unit, m². Zero to skip. */
  coverPerSheet: number;
}

export function validateRoof(input: RoofInput): string[] {
  const errors: string[] = [];
  if (!isPositive(input.length) || input.length > 200) errors.push("Enter a building length between 0 and 200 m.");
  if (!isPositive(input.width) || input.width > 100) errors.push("Enter a building width between 0 and 100 m.");
  if (!isPositive(input.overhang, true) || input.overhang > 2) errors.push("Overhang must be between 0 and 2 m.");
  if (!isPositive(input.pitch) || input.pitch >= 60) errors.push("Enter a pitch above 0° and below 60°.");
  if (!isPositive(input.wastage, true) || input.wastage > 30) errors.push("Wastage must be between 0 and 30%.");
  if (!isPositive(input.coverPerSheet, true) || input.coverPerSheet > 50) errors.push("Cover per sheet must be between 0 and 50 m² (0 to skip).");
  return errors;
}

/**
 * For a rectangular plan where every roof plane has the same pitch, gable and hipped roofs have the same
 * sloped area: plan area (including overhangs) divided by the cosine of the pitch.
 */
export function calculateRoof(input: RoofInput) {
  const rad = (input.pitch * Math.PI) / 180;
  const planLength = input.length + 2 * input.overhang;
  const planWidth = input.width + 2 * input.overhang;
  const planArea = planLength * planWidth;
  const slopedArea = planArea / Math.cos(rad);
  const withWastage = slopedArea * (1 + input.wastage / 100);
  const rise = (input.width / 2) * Math.tan(rad);
  const rafter = (input.width / 2 + input.overhang) / Math.cos(rad);
  return {
    planArea: round(planArea),
    slopedArea: round(slopedArea),
    orderArea: round(withWastage),
    rise: round(rise),
    rafterLength: round(rafter),
    sheets: input.coverPerSheet > 0 ? Math.ceil(withWastage / input.coverPerSheet) : null,
  };
}

/** Pitch in degrees from a rise and run, e.g. 1 in 4. */
export const pitchFromRiseRun = (rise: number, run: number) => round((Math.atan(rise / run) * 180) / Math.PI, 1);

/* ---------- House cost ---------- */

export type FinishLevel = "basic" | "standard" | "premium";

/**
 * Structure and finishes per square metre, Lagos, Q2 2026 (Ownkey, 30 July 2026), as quoted in the cost guide.
 * Premium has no published top, so `max` is the lowest figure the source gives for "and above".
 * Re-check these with the cost guide and change `HOUSE_RATES_SOURCE` when they are updated.
 */
export const HOUSE_RATES: Record<FinishLevel, { min: number; max: number; openTop?: boolean }> = {
  basic: { min: 65_000, max: 90_000 },
  standard: { min: 95_000, max: 140_000 },
  premium: { min: 160_000, max: 220_000, openTop: true },
};
export const HOUSE_RATES_SOURCE = "Ownkey, Lagos, Q2 2026 (published 30 July 2026)";

/**
 * Shares of a whole-house budget by stage, from Legit.ng's August 2026 two-bedroom breakdown
 * (our arithmetic from the midpoints of its ranges, as shown in the cost guide). They add up to 100%.
 */
export const STAGE_SHARES: { stage: string; share: number }[] = [
  { stage: "Foundation and substructure", share: 0.15 },
  { stage: "Blockwork and structure", share: 0.2 },
  { stage: "Roofing", share: 0.125 },
  { stage: "Doors and windows", share: 0.08 },
  { stage: "Electrical and plumbing", share: 0.1 },
  { stage: "Tiling and ceilings", share: 0.1 },
  { stage: "Painting", share: 0.075 },
  { stage: "Kitchen, sanitary and other", share: 0.17 },
];

export interface HouseCostInput {
  area: number;
  finish: FinishLevel;
}

export function validateHouseCost(input: HouseCostInput): string[] {
  const errors: string[] = [];
  if (!isPositive(input.area)) errors.push("Enter the floor area in square metres.");
  else if (input.area > 5000) errors.push("Floor area looks too large for one house. Check the figure is in square metres.");
  return errors;
}

/**
 * Structure and finishes = area × published rate. Everything outside those rates (roofing, services, kitchens,
 * external works, contingency, the builder's margin) is taken as roughly the same again, which is the rule of thumb
 * stated in the 20-million guide, so the whole house is about twice structure and finishes, excluding land.
 */
export function calculateHouseCost({ area, finish }: HouseCostInput) {
  const rate = HOUSE_RATES[finish];
  const structure = { min: area * rate.min, max: area * rate.max };
  const whole = { min: structure.min * 2, max: structure.max * 2 };
  const stages = STAGE_SHARES.map((s) => ({ stage: s.stage, share: s.share, min: whole.min * s.share, max: whole.max * s.share }));
  return { rate, structure, whole, stages, openTop: Boolean(rate.openTop) };
}
