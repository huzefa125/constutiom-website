import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";
import { SERVICES_DATA } from "@/data/services";
import { LOCATIONS_DATA } from "@/data/locations";
import { GUIDES_DATA } from "@/data/guides";
import { PROJECTS_DATA, projectPath } from "@/data/projects";

/**
 * Dates of real content changes. Update the matching entry when a page changes.
 * Guides use the later of their own `updated` date (when the figures were last checked) and any
 * editorial change listed here. Pages not listed use DEFAULT_UPDATED.
 */
const DEFAULT_UPDATED = "2026-11-12";
const PROJECTS_UPDATED = "2026-12-02";
/** Every project page gained a link to the cost guide. */
const PROJECT_PAGES_UPDATED = "2026-12-05";
const GUIDE_EDITS: Record<string, string> = {
  "/guides/price-of-blocks-in-nigeria": "2026-12-05",
  "/guides/cost-of-building-a-house-in-nigeria": "2026-12-05",
  "/guides/build-a-house-under-20-million-naira-nigeria": "2026-12-05",
};
const latest = (...dates: (string | undefined)[]) =>
  dates.filter((d): d is string => Boolean(d)).sort().at(-1) ?? DEFAULT_UPDATED;
const UPDATED: Record<string, string> = {
  "/": "2026-11-22",
  "/services": "2026-11-22",
  "/services/construction": "2026-12-05",
  "/services/structural-design": "2026-12-05",
  "/services/general-contracts-procurement": "2026-12-05",
  "/projects": PROJECTS_UPDATED,
  "/locations/ogun": PROJECTS_UPDATED,
  "/guides": latest(...GUIDES_DATA.map((g) => g.updated), ...Object.values(GUIDE_EDITS)),
};

const page = (path: string, priority: number, images?: string[], updated?: string): MetadataRoute.Sitemap[number] => ({
  url: `${SITE_URL}${path}`,
  lastModified: new Date(updated ?? UPDATED[path] ?? DEFAULT_UPDATED),
  priority,
  images: images?.map((image) => `${SITE_URL}${image}`),
});

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    page("/", 1),
    page("/affordable-housing-nigeria", 0.9, ["/images/service-photos/property-facility-management-1.webp"]),
    page("/compressed-earth-bricks", 0.9, ["/images/service-photos/general-contracts-procurement-1.webp"]),
    page("/services", 0.9),
    ...SERVICES_DATA.map((s) => page(s.link, 0.8, [s.image, ...s.gallery.map((photo) => photo.src)])),
    page("/guides", 0.8),
    ...GUIDES_DATA.map((g) => page(`/guides/${g.slug}`, 0.9, [g.image], latest(g.updated, GUIDE_EDITS[`/guides/${g.slug}`]))),
    ...LOCATIONS_DATA.map((l) => page(`/locations/${l.slug}`, 0.8, [l.image])),
    page("/projects", 0.8),
    ...PROJECTS_DATA.map((p) => page(projectPath(p), 0.7, p.photos, PROJECT_PAGES_UPDATED)),
    page("/about", 0.7),
    page("/press", 0.5),
    page("/contact", 0.7),
  ];
}
