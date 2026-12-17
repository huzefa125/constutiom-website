import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, BrickWall, House, Layers, Ruler, TriangleRight } from "lucide-react";
import { Cta } from "@/components/sections/Cta";
import { EnquiryCta } from "@/components/sections/EnquiryCta";
import { RelatedLinks } from "@/components/sections/services/RelatedLinks";
import { SectionHeading } from "@/components/sections/services/SectionHeading";
import { ServiceHero } from "@/components/sections/services/ServiceHero";
import { JsonLd } from "@/components/ui/JsonLd";
import { TOOLS_DATA } from "@/data/tools";
import { breadcrumbSchema, itemListSchema, pageMetadata } from "@/lib/seo";

const PATH = "/construction-tools";

export const metadata: Metadata = pageMetadata({
  title: "Free Construction Calculators for Nigeria",
  description:
    "Free construction calculators: blocks for your walls, cement, sand and granite for concrete, roof area and roofing sheets, and floor area. Methods shown.",
  path: PATH,
});

const ICONS: Record<string, typeof BrickWall> = {
  "block-calculator": BrickWall,
  "concrete-estimator": Layers,
  "roof-calculator": TriangleRight,
  "floor-area-calculator": Ruler,
  "house-cost-calculator": House,
};

export default function ToolsPage() {
  return (
    <div className="flex w-full flex-col bg-[#f7f7f7]">
      <JsonLd
        data={[
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Construction tools", path: PATH },
          ]),
          itemListSchema(TOOLS_DATA.map((t) => ({ name: t.short, path: `${PATH}/${t.slug}` }))),
        ]}
      />

      <ServiceHero
        compact
        lines={["CONSTRUCTION", "TOOLS"]}
        description="Free calculators for the numbers you need before you talk to a builder: blocks, concrete, roof and floor area. Every formula and assumption is shown."
        image="/images/service-photos/structural-design-overview.webp"
        imageAlt="Structural drawings on a drafting board"
        ctaLabel="SEE THE TOOLS"
        ctaHref="#tools"
        crumbs={[{ name: "Home", href: "/" }, { name: "Tools" }]}
      />

      <section id="tools" className="w-full scroll-mt-24 px-5 py-16 sm:px-8 sm:py-24 lg:px-12">
        <div className="mx-auto w-full max-w-[1300px]">
          <SectionHeading
            eyebrow="Calculators"
            answer="Each tool works in your browser, needs no sign-up and shows its method. None of them fills in market prices: where cost matters, you enter the prices your own suppliers quote. Results are preliminary estimates to plan with, not a replacement for a bill of quantities or an engineer's design."
          >
            Free construction <span className="text-[#800020]">calculators</span>
          </SectionHeading>
          <ul className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-2 lg:gap-6">
            {TOOLS_DATA.map((tool) => {
              const Icon = ICONS[tool.slug] ?? Ruler;
              return (
                <li key={tool.slug}>
                  <Link
                    href={`${PATH}/${tool.slug}`}
                    className="group flex h-full flex-col gap-5 rounded-[14px] border border-black/10 bg-white p-6 transition-colors hover:border-[#800020] lg:p-8"
                  >
                    <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#FCC995] text-[#800020]">
                      <Icon className="h-6 w-6" />
                    </span>
                    <span>
                      <span className="block font-heading text-[24px] font-bold uppercase leading-[1.05] text-black sm:text-[28px]">{tool.short}</span>
                      <span className="mt-3 block font-[Urbanist] text-base font-medium leading-[150%] text-black/70">{tool.summary}</span>
                    </span>
                    <span className="mt-auto inline-flex items-center gap-2 font-[Urbanist] text-sm font-bold uppercase tracking-wider text-[#800020]">
                      Open calculator
                      <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <EnquiryCta type="boq" context="Construction tools" />
      <RelatedLinks
        heading="Guides to use alongside"
        links={[
          { href: "/guides/price-of-blocks-in-nigeria", title: "Price of blocks in Nigeria", text: "Dated 2026 prices for 6-inch and 9-inch blocks, with sources." },
          { href: "/guides/cost-of-building-a-house-in-nigeria", title: "Cost of building a house", text: "Published 2026 ranges, cost per square metre and where the money goes." },
          { href: "/guides/how-to-plan-a-house-in-nigeria", title: "How to plan a house", text: "Budget, drawings, approval and build stages in order." },
        ]}
      />
      <Cta />
    </div>
  );
}
