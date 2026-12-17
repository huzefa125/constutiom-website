import type { Metadata } from "next";
import * as React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Cta } from "@/components/sections/Cta";
import { EnquiryCta } from "@/components/sections/EnquiryCta";
import { GuideBlocks } from "@/components/sections/guides/GuideBody";
import { RelatedLinks } from "@/components/sections/services/RelatedLinks";
import { SectionHeading } from "@/components/sections/services/SectionHeading";
import { ServiceFaq } from "@/components/sections/services/ServiceFaq";
import { ServiceHero } from "@/components/sections/services/ServiceHero";
import { BlockCalculator } from "@/components/tools/BlockCalculator";
import { ConcreteEstimator } from "@/components/tools/ConcreteEstimator";
import { FloorAreaCalculator } from "@/components/tools/FloorAreaCalculator";
import { HouseCostCalculator } from "@/components/tools/HouseCostCalculator";
import { RoofCalculator } from "@/components/tools/RoofCalculator";
import { JsonLd } from "@/components/ui/JsonLd";
import { TOOLS_DATA, getToolBySlug } from "@/data/tools";
import { SITE_URL, breadcrumbSchema, pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export const instant = false;

function calculatorFor(slug: string): React.ReactNode {
  switch (slug) {
    case "block-calculator":
      return <BlockCalculator />;
    case "concrete-estimator":
      return <ConcreteEstimator />;
    case "roof-calculator":
      return <RoofCalculator />;
    case "floor-area-calculator":
      return <FloorAreaCalculator />;
    case "house-cost-calculator":
      return <HouseCostCalculator />;
    default:
      return null;
  }
}

export function generateStaticParams() {
  return TOOLS_DATA.map((tool) => ({ slug: tool.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const tool = getToolBySlug(slug);
  if (!tool) return { title: "Tool not found" };
  return pageMetadata({
    title: tool.seoTitle,
    description: tool.seoDescription,
    path: `/construction-tools/${tool.slug}`,
    absoluteTitle: true,
  });
}

export default async function ToolPage({ params }: Props) {
  const { slug } = await params;
  const tool = getToolBySlug(slug);
  const calculator = tool && calculatorFor(tool.slug);
  if (!tool || !calculator) notFound();

  const path = `/construction-tools/${tool.slug}`;
  const others = TOOLS_DATA.filter((t) => t.slug !== tool.slug);

  return (
    <div className="flex w-full flex-col bg-[#f7f7f7]">
      <JsonLd
        data={[
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Construction tools", path: "/construction-tools" },
            { name: tool.short, path },
          ]),
          {
            "@context": "https://schema.org",
            "@type": "WebApplication",
            name: tool.seoTitle,
            description: tool.seoDescription,
            url: `${SITE_URL}${path}`,
            applicationCategory: "UtilitiesApplication",
            operatingSystem: "Any (runs in the browser)",
            isAccessibleForFree: true,
            offers: { "@type": "Offer", price: "0", priceCurrency: "NGN" },
            dateModified: tool.updated,
            publisher: { "@id": `${SITE_URL}/#organization` },
            inLanguage: "en-NG",
          },
        ]}
      />

      <ServiceHero
        compact="small"
        lines={tool.heroLines}
        description={tool.heroText}
        image="/images/service-photos/structural-design-overview.webp"
        imageAlt="Structural drawings on a drafting board"
        ctaLabel="USE THE CALCULATOR"
        ctaHref="#calculator"
        crumbs={[{ name: "Home", href: "/" }, { name: "Tools", href: "/construction-tools" }, { name: tool.short }]}
      />

      <section id="calculator" className="w-full scroll-mt-24 px-5 py-16 sm:px-8 sm:py-24 lg:px-12">
        <div className="mx-auto w-full max-w-[1300px]">
          <SectionHeading eyebrow="Free tool" answer={tool.answer}>
            {tool.question}
          </SectionHeading>
          <p className="mt-6 max-w-[760px] font-[Urbanist] text-[15px] font-medium leading-[155%] text-black/60">
            Results update as you type. Nothing you enter leaves your device. This is a preliminary estimate, not a substitute for
            a bill of quantities or an engineer&apos;s calculations.
          </p>
          <div className="mt-10">
            {calculator}
          </div>
        </div>
      </section>

      <section className="w-full px-5 pb-16 sm:px-8 sm:pb-24 lg:px-12">
        <div className="mx-auto grid w-full max-w-[1300px] grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <SectionHeading eyebrow="Method">
              How the <span className="text-[#800020]">calculation</span> works
            </SectionHeading>
            <div className="mt-8">
              <GuideBlocks blocks={[{ type: "ol", items: tool.method }]} />
            </div>
          </div>
          <div>
            <SectionHeading eyebrow="Assumptions">
              What this tool <span className="text-[#800020]">does not know</span>
            </SectionHeading>
            <div className="mt-8">
              <GuideBlocks blocks={[{ type: "ul", items: tool.assumptions }]} />
            </div>
            <p className="mt-8 font-[Urbanist] text-sm font-semibold text-black/55">
              Method checked and published by Ipile Earth Synergy. Last updated{" "}
              <time dateTime={tool.updated}>
                {new Date(tool.updated).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" })}
              </time>
              . <Link href="/contact#contact-form" className="text-[#800020] underline underline-offset-4">Report a problem</Link>.
            </p>
          </div>
        </div>
      </section>

      <EnquiryCta type={tool.cta} context={tool.short} />
      <ServiceFaq items={tool.faqs} />
      <RelatedLinks
        heading="Related guides and tools"
        links={[...tool.related, ...others.filter((o) => !tool.related.some((r) => r.href.endsWith(o.slug))).slice(0, 2).map((o) => ({ href: `/construction-tools/${o.slug}`, title: o.short, text: o.summary }))]}
      />
      <Cta />
    </div>
  );
}
