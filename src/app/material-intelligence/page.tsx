import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Cta } from "@/components/sections/Cta";
import { EnquiryCta } from "@/components/sections/EnquiryCta";
import { GuideBlocks } from "@/components/sections/guides/GuideBody";
import { SectionHeading } from "@/components/sections/services/SectionHeading";
import { ServiceHero } from "@/components/sections/services/ServiceHero";
import { JsonLd } from "@/components/ui/JsonLd";
import { getGuideBySlug } from "@/data/guides";
import { MATERIAL_ARTICLES, MATERIAL_GUIDES } from "@/data/material-intelligence";
import { breadcrumbSchema, itemListSchema, pageMetadata } from "@/lib/seo";

const PATH = "/material-intelligence";

export const metadata: Metadata = pageMetadata({
  title: "Material Intelligence: Blocks & Earth Bricks",
  description:
    "How walling materials behave in Nigeria: block strength and testing, soil for earth blocks, and earth bricks against sandcrete. Sourced, with methods shown.",
  path: PATH,
  image: "/images/service-photos/general-contracts-procurement-1.webp",
});

type Card = { href: string; title: string; text: string; image: string; imageAlt: string; label: string };

export default function MaterialIntelligencePage() {
  const cards: Card[] = [
    ...MATERIAL_ARTICLES.map((a) => ({
      href: `${PATH}/${a.slug}`,
      title: a.title,
      text: a.heroText,
      image: a.image,
      imageAlt: a.imageAlt,
      label: "Research review",
    })),
    ...MATERIAL_GUIDES.flatMap((slug) => {
      const g = getGuideBySlug(slug);
      return g ? [{ href: `/guides/${g.slug}`, title: g.title, text: g.heroText, image: g.image, imageAlt: g.imageAlt, label: "Guide" }] : [];
    }),
  ];

  return (
    <div className="flex w-full flex-col bg-[#f7f7f7]">
      <JsonLd
        data={[
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Material Intelligence", path: PATH },
          ]),
          itemListSchema(cards.map((c) => ({ name: c.title, path: c.href }))),
        ]}
      />

      <ServiceHero
        compact
        lines={["MATERIAL", "INTELLIGENCE"]}
        description="How walling materials actually perform: strength, soil, cost and durability, from published research and standards, with every source named."
        image="/images/service-photos/general-contracts-procurement-1.webp"
        imageAlt="Workers watering rows of freshly pressed earth bricks laid out on plastic sheeting to cure"
        ctaLabel="READ THE ARTICLES"
        ctaHref="#articles"
        crumbs={[{ name: "Home", href: "/" }, { name: "Material Intelligence" }]}
      />

      <section id="articles" className="w-full scroll-mt-24 px-5 py-16 sm:px-8 sm:py-24 lg:px-12">
        <div className="mx-auto w-full max-w-[1300px]">
          <SectionHeading
            eyebrow="Walling materials"
            answer="We build with Compressed Earth Bricks, so walling is where we start: how strong blocks should be and how to test them, which soils make good earth blocks, and how earth bricks compare with sandcrete and burnt bricks. Each article separates published research from our own experience and names its sources."
          >
            Building materials, <span className="text-[#800020]">explained with evidence</span>
          </SectionHeading>
          <ul className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {cards.map((c) => (
              <li key={c.href}>
                <Link href={c.href} className="group flex h-full flex-col overflow-hidden rounded-[14px] border border-black/10 bg-white transition-colors hover:border-[#800020]">
                  <span className="relative block aspect-[16/10] bg-[#e9e9e9]">
                    <Image src={c.image} alt={c.imageAlt} fill sizes="(max-width: 768px) 100vw, 420px" className="object-cover" />
                  </span>
                  <span className="flex flex-1 flex-col gap-3 p-6">
                    <span className="font-[Urbanist] text-xs font-bold uppercase tracking-[2px] text-[#800020]">{c.label}</span>
                    <span className="font-heading text-[22px] font-bold uppercase leading-[1.05] text-black">{c.title}</span>
                    <span className="font-[Urbanist] text-[15px] font-medium leading-[150%] text-black/70">{c.text}</span>
                    <span className="mt-auto inline-flex items-center gap-2 pt-2 font-[Urbanist] text-sm font-bold uppercase tracking-wider text-[#800020]">
                      Read
                      <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="w-full px-5 pb-16 sm:px-8 sm:pb-24 lg:px-12">
        <div className="mx-auto grid w-full max-w-[1300px] grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <SectionHeading eyebrow="Editorial method">
              How we <span className="text-[#800020]">handle evidence</span>
            </SectionHeading>
          </div>
          <div className="lg:col-span-7">
            <GuideBlocks
              blocks={[
                {
                  type: "ul",
                  items: [
                    "**Named sources.** Every figure is quoted from a named standard, paper or institution, linked at the end of the article with its date.",
                    "**Research review, not our tests.** Articles marked “Research review” summarise published work. We have not yet published laboratory results from our own blocks. When we do, they will be labelled as measured, with the method, date and limitations.",
                    "**Our arithmetic is labelled.** Where we combine figures, such as a worked example, the article says so.",
                    "**Context matters.** Most studies here are from Nigeria. Results from one soil, city or factory do not automatically apply elsewhere, and we say when a source is from another country.",
                    "**Corrections.** If you spot an error or a newer source, [tell us](/contact#contact-form) and we will update the article and its date.",
                  ],
                },
              ]}
            />
            <p className="mt-6 font-[Urbanist] text-[15px] font-medium leading-[155%] text-black/65">
              Planning quantities? Use the free <Link href="/construction-tools/block-calculator" className="text-[#800020] underline underline-offset-4">block calculator</Link>{" "}
              and <Link href="/construction-tools/concrete-estimator" className="text-[#800020] underline underline-offset-4">concrete estimator</Link>.
            </p>
          </div>
        </div>
      </section>

      <EnquiryCta type="ceb" context="Material Intelligence" />
      <Cta />
    </div>
  );
}
