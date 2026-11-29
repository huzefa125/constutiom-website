import type { GuideItem } from "./guide-types";
import { COST_GUIDE } from "./guides/cost-of-building-a-house-in-nigeria";
import { BUDGET_GUIDE } from "./guides/build-a-house-under-20-million-naira";
import { BLOCK_PRICE_GUIDE } from "./guides/price-of-blocks-in-nigeria";
import { BRICKS_GUIDE } from "./guides/earth-bricks-vs-sandcrete-vs-burnt-bricks";
import { BUILD_GUIDE } from "./guides/how-to-build-with-interlocking-earth-bricks";
import { OLUWOLE_AFRICA_HOUSING_GUIDE } from "./guides/making-affordable-housing-possible-in-africa";
import { MOFI_DEAL_GUIDE } from "./guides/mofi-shelter-afrique-100bn-housing-deal";
import { PLANNING_GUIDE } from "./guides/how-to-plan-a-house-in-nigeria";
import { LAND_GUIDE } from "./guides/land-documents-in-nigeria";
import { APPROVAL_GUIDE } from "./guides/building-approval-in-nigeria";
import { CONTRACTOR_GUIDE } from "./guides/how-to-choose-a-building-contractor-in-nigeria";

export const GUIDES_DATA: GuideItem[] = [
  COST_GUIDE,
  BLOCK_PRICE_GUIDE,
  BUDGET_GUIDE,
  PLANNING_GUIDE,
  LAND_GUIDE,
  APPROVAL_GUIDE,
  CONTRACTOR_GUIDE,
  BRICKS_GUIDE,
  BUILD_GUIDE,
  OLUWOLE_AFRICA_HOUSING_GUIDE,
  MOFI_DEAL_GUIDE,
];

export function getGuideBySlug(slug: string) {
  return GUIDES_DATA.find((guide) => guide.slug === slug);
}
