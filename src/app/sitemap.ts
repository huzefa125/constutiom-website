import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";
import { SERVICES_DATA } from "@/data/services";
import { LOCATIONS_DATA } from "@/data/locations";
import { GUIDES_DATA } from "@/data/guides";
import { PROJECTS_DATA, projectPath } from "@/data/projects";

/**
 * Dates of real content changes. Update the matching entry when a page changes.
 * Guides use their own `updated` date. Pages not listed use DEFAULT_UPDATED.
 */
const DEFAULT_UPDATED = "2026-11-12";
const PROJECTS_UPDATED = "2026-12-02";
const UPDATED: Record<string, string> = {
  "/": "2026-11-22",
  "/services": "2026-11-22",
  "/projects": PROJECTS_UPDATED,
  "/locations/ogun": PROJECTS_UPDATED,
  "/guides": GUIDES_DATA.map((g) => g.updated).sort().at(-1) ?? DEFAULT_UPDATED,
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
    ...GUIDES_DATA.map((g) => page(`/guides/${g.slug}`, 0.9, [g.image], g.updated)),
    ...LOCATIONS_DATA.map((l) => page(`/locations/${l.slug}`, 0.8, [l.image])),
    page("/projects", 0.8),
    ...PROJECTS_DATA.map((p) => page(projectPath(p), 0.7, p.photos, PROJECTS_UPDATED)),
    page("/about", 0.7),
    page("/press", 0.5),
    page("/contact", 0.7),
  ];
}
