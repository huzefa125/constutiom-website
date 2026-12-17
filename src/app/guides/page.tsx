import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Cta } from "@/components/sections/Cta";
import { SectionHeading } from "@/components/sections/services/SectionHeading";
import { ServiceHero } from "@/components/sections/services/ServiceHero";
import { JsonLd } from "@/components/ui/JsonLd";
import { GUIDES_DATA } from "@/data/guides";
import { breadcrumbSchema, itemListSchema, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Building Guides for Nigeria",
  description:
    "Free building guides for Nigeria: what a house costs, how earth bricks compare with sandcrete and burnt bricks, and how to build with interlocking blocks.",
  path: "/guides",
  image: "/images/service-photos/construction-hero.webp",
});

/** Guides grouped by what the reader is doing. A guide not listed here will not appear on the hub, so add new ones. */
const GUIDE_GROUPS = [
  {
    id: "costs",
    title: "Costs and prices",
    text: "What a house, a block and a budget get you in 2026, with dated sources.",
    slugs: ["cost-of-building-a-house-in-nigeria", "price-of-blocks-in-nigeria", "build-a-house-under-20-million-naira-nigeria"],
  },
  {
    id: "planning",
    title: "Planning and approvals",
    text: "Land documents, building approval, planning a house and choosing who builds it.",
    slugs: ["how-to-plan-a-house-in-nigeria", "land-documents-in-nigeria", "building-approval-in-nigeria", "how-to-choose-a-building-contractor-in-nigeria"],
  },
  {
    id: "earth-bricks",
    title: "Earth bricks",
    text: "How Compressed Earth Bricks compare with sandcrete and burnt bricks, and how to build with them.",
    slugs: ["compressed-earth-bricks-vs-sandcrete-vs-burnt-bricks", "how-to-build-with-interlocking-earth-bricks"],
  },
  {
    id: "housing",
    title: "Housing in Nigeria and Africa",
    text: "News and views on affordable housing.",
    slugs: ["making-affordable-housing-possible-in-africa", "mofi-shelter-afrique-100bn-housing-deal"],
  },
];

export default function GuidesIndexPage() {
  return (
    <div className="flex w-full flex-col bg-[#f7f7f7]">
      <JsonLd
        data={[
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Guides", path: "/guides" },
          ]),
          itemListSchema(GUIDES_DATA.map((g) => ({ name: g.title, path: `/guides/${g.slug}` }))),
        ]}
      />
      <ServiceHero
        compact="small"
        lines={["BUILDING GUIDES", "FOR NIGERIA"]}
        description="Plain answers on what a house costs, how earth bricks compare with other blocks, and how to build with them."
        image="/images/service-photos/construction-hero.webp"
        imageAlt="Ipile crew laying Compressed Earth Brick walls on site"
        ctaLabel="REQUEST A QUOTE"
        ctaHref="/contact#contact-form"
        crumbs={[{ name: "Home", href: "/" }, { name: "Guides" }]}
      />
      <section className="w-full px-5 py-20 sm:px-8 sm:py-28 lg:px-12">
        <div className="mx-auto w-full max-w-[1300px]">
          <SectionHeading eyebrow="Guides">
            Read before you <span className="text-[#800020]">build</span>
          </SectionHeading>
          {GUIDE_GROUPS.map((group) => {
            const guides = group.slugs.flatMap((slug) => GUIDES_DATA.filter((g) => g.slug === slug));
            return (
              <div key={group.id} id={group.id} className="mt-14 scroll-mt-28 first-of-type:mt-10">
                <h2 className="font-heading text-[26px] font-bold uppercase leading-none text-black sm:text-[32px]">{group.title}</h2>
                <p className="mt-2 max-w-[640px] font-[Urbanist] text-base font-medium text-black/65">{group.text}</p>
                <ul className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3 lg:gap-6">
                  {guides.map((guide) => (
                    <li key={guide.slug}>
                      <Link
                        href={`/guides/${guide.slug}`}
                        className="group flex h-full flex-col justify-between gap-6 rounded-[14px] border border-black/10 p-6 transition-colors hover:border-[#800020] lg:p-8"
                      >
                        <span>
                          <span className="block font-heading text-[22px] font-bold uppercase leading-[1.05] text-black sm:text-[26px]">
                            {guide.title}
                          </span>
                          <span className="mt-3 block font-[Urbanist] text-base font-medium leading-[150%] text-black/70">
                            {guide.seoDescription}
                          </span>
                        </span>
                        <span className="inline-flex items-center gap-2 font-[Urbanist] text-sm font-bold uppercase tracking-wider text-[#800020]">
                          Read the guide
                          <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
          <p className="mt-14 font-[Urbanist] text-base font-semibold text-black/75">
            Working out quantities? Try our free{" "}
            <Link href="/construction-tools" className="text-[#800020] underline underline-offset-4">
              construction calculators
            </Link>
            , including the{" "}
            <Link href="/construction-tools/block-calculator" className="text-[#800020] underline underline-offset-4">
              block calculator
            </Link>
            .
          </p>
        </div>
      </section>
      <Cta />
    </div>
  );
}
