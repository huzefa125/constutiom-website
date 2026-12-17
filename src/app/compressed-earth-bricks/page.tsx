import type { Metadata } from "next";
import Link from "next/link";
import { Cta } from "@/components/sections/Cta";
import { EnquiryCta } from "@/components/sections/EnquiryCta";
import { RelatedLinks } from "@/components/sections/services/RelatedLinks";
import { SectionHeading } from "@/components/sections/services/SectionHeading";
import { ServiceFaq } from "@/components/sections/services/ServiceFaq";
import { ServiceHero } from "@/components/sections/services/ServiceHero";
import { ServicesCeb } from "@/components/sections/services/ServicesCeb";
import { JsonLd } from "@/components/ui/JsonLd";
import { articleSchema, breadcrumbSchema, pageMetadata } from "@/lib/seo";

const PATH = "/compressed-earth-bricks";
/** Change only when the page content changes. */
const UPDATED = "2026-12-17";
const IMAGE = "/images/service-photos/general-contracts-procurement-1.webp";

export const metadata: Metadata = pageMetadata({
  title: "Compressed Earth Bricks in Nigeria: Strength, Cost & Uses",
  description:
    "Are interlocking earth bricks good or bad? Strength, cost saving and limits of Compressed Earth Bricks in Nigeria, and where we have built with them.",
  path: PATH,
  image: IMAGE,
  article: { published: "2026-11-07", modified: UPDATED },
  absoluteTitle: true,
});

const BENEFITS = [
  { title: "Affordability", text: "CEB saves between 30 and 40% of the total walling unit cost." },
  { title: "Local jobs", text: "Building with local materials employs local people." },
  { title: "Fire resistance", text: "Bricks are fire resistant. Earthen walls do not burn." },
  {
    title: "Uniform blocks",
    text: "The uniformity of the blocks simplifies construction and minimises or eliminates the need for mortar, reducing labour and materials costs.",
  },
  {
    title: "Speed and availability",
    text: "CEB supports high-speed delivery of a building, usually within 6 weeks, and materials are easily sourced, which minimises shipping costs.",
  },
  {
    title: "Moisture control",
    text: "Earth absorbs and releases moisture from indoor air, stabilising humidity inside rooms and helping to prevent mould.",
  },
];

const FAQS = [
  {
    q: "What are Compressed Earth Bricks?",
    a: "Compressed Earth Bricks (CEB) are building bricks made from laterite soil, stabilised with a small percentage of cement and water, then manually compressed at high pressure.",
  },
  {
    q: "Are Compressed Earth Bricks the same as interlocking bricks?",
    a: "Our CEB are interlocking earth bricks. Their uniform shape simplifies construction and minimises or eliminates the need for mortar.",
  },
  {
    q: "How much can I save with interlocking bricks in Nigeria?",
    a: "Using CEB reduces the cost of housing by 30–40% of the total walling cost per unit, which is Ipile’s own figure. Walls are about 15–23% of a typical budget, so on a ₦25 million house that is roughly ₦1.1–2.3 million. Independent Nigerian studies report smaller wall savings of about 4–12%.",
  },
  {
    q: "Are earth bricks strong enough for a house?",
    a: "Yes. We have used them for completed Navy barracks, a school campus and residential homes across Nigeria. Our quality system follows Federal Ministry of Works standards.",
  },
];

export default function CompressedEarthBricksPage() {
  return (
    <div className="flex w-full flex-col bg-[#f7f7f7]">
      <JsonLd
        data={[
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Compressed Earth Bricks", path: PATH },
          ]),
          articleSchema({
            headline: "Compressed Earth Bricks in Nigeria: Strength, Cost & Uses",
            description: "How Compressed Earth Bricks are made, why they save 30-40% of walling cost, and where Ipile has built with them.",
            path: PATH,
            image: IMAGE,
            datePublished: "2026-11-07",
            dateModified: UPDATED,
          }),
        ]}
      />

      <ServiceHero
        compact
        lines={["Compressed Earth", "Bricks in Nigeria"]}
        description="Our signature product: interlocking earth bricks made from local laterite soil, which cut walling cost by 30–40% per unit."
        image={IMAGE}
        imageAlt="Compressed Earth Bricks being cured on site by the Ipile Earth Synergy crew"
        ctaLabel="ENQUIRE ABOUT EARTH BRICKS"
        ctaHref="/contact?enquiry=ceb#contact-form"
        crumbs={[{ name: "Home", href: "/" }, { name: "Compressed Earth Bricks" }]}
      />

      <ServicesCeb />

      <section className="w-full px-5 pb-20 sm:px-8 sm:pb-28 lg:px-12 lg:pb-36">
        <div className="mx-auto w-full max-w-[1300px]">
          <SectionHeading eyebrow="Why build with CEB">
            What are the benefits of building with <span className="text-[#800020]">CEB</span>?
          </SectionHeading>
          <p className="mt-6 max-w-[760px] font-[Urbanist] text-[20px] font-medium leading-[1.4] text-black/80 sm:text-[24px]">
            Compressed Earth Bricks lower walling cost by 30–40%, are fire resistant, reduce or remove the need for mortar, and
            help regulate indoor humidity. Because they use local materials, they also create local jobs and keep shipping costs
            down. Materials are also easily sourced, which speeds up delivery.
          </p>
          <p className="mt-5 font-[Urbanist] text-sm font-semibold text-black/60">
            Published <time dateTime="2026-11-07">7 November 2026</time> · Last updated{" "}
            <time dateTime={UPDATED}>17 December 2026</time>
          </p>
          <ul className="mt-12 grid grid-cols-1 gap-10 sm:grid-cols-2 lg:mt-14 lg:grid-cols-3 lg:gap-8">
            {BENEFITS.map((benefit) => (
              <li key={benefit.title} className="flex flex-col gap-3 border-t border-black/10 pt-5">
                <h3 className="font-heading text-[20px] font-bold uppercase leading-none text-black sm:text-[22px]">
                  {benefit.title}
                </h3>
                <p className="font-[Urbanist] text-base font-medium leading-[150%] text-black/70">{benefit.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="good-or-bad" className="w-full scroll-mt-28 px-5 pb-20 sm:px-8 sm:pb-28 lg:px-12 lg:pb-36">
        <div className="mx-auto w-full max-w-[1300px]">
          <SectionHeading eyebrow="An honest answer">
            Are interlocking earth bricks <span className="text-[#800020]">good or bad?</span>
          </SectionHeading>
          <p className="mt-6 max-w-[760px] font-[Urbanist] text-[20px] font-medium leading-[1.4] text-black/80 sm:text-[24px]">
            Good, when the soil is right and the work is controlled. Stabilised earth blocks reach about 1.6 to 3.1 N/mm²
            depending on the cement dose, either side of the 2.5 N/mm² the Nigerian standard sets for non-load-bearing
            sandcrete. They are a poor choice where suitable soil, curing or supervision is missing.
          </p>
          <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-14">
            <div>
              <h3 className="font-heading text-[22px] font-bold uppercase leading-none text-black">Where they work well</h3>
              <ul className="mt-5 flex flex-col gap-4 font-[Urbanist] text-[17px] font-medium leading-[155%] text-black/75">
                <li>
                  <strong className="text-black">Cost.</strong> Walls need little or no bedding mortar and less plaster. Independent
                  Nigerian studies put the wall saving at about 4–12%. Our own figure is 30–40% of walling cost, which no
                  independent study has yet confirmed.
                </li>
                <li>
                  <strong className="text-black">Single-storey homes and estates.</strong> We have built Navy barracks, a school
                  campus and homes with them.
                </li>
                <li>
                  <strong className="text-black">Lower carbon.</strong> Pressed, not fired: one study found about 75–78% less CO₂
                  per kilogram than fired clay brick.
                </li>
              </ul>
            </div>
            <div>
              <h3 className="font-heading text-[22px] font-bold uppercase leading-none text-black">Limits, and when not to use them</h3>
              <ul className="mt-5 flex flex-col gap-4 font-[Urbanist] text-[17px] font-medium leading-[155%] text-black/75">
                <li>
                  <strong className="text-black">Soil.</strong> They need suitable laterite near the site. Test it first: see{" "}
                  <Link href="/material-intelligence/soil-suitability" className="text-[#800020] underline underline-offset-4">
                    soil for earth blocks
                  </Link>
                  .
                </li>
                <li>
                  <strong className="text-black">Water.</strong> Wet strength is lower than dry, so walls need protection from
                  rain and rising damp.
                </li>
                <li>
                  <strong className="text-black">Tall or wide buildings.</strong> Researchers warn that very wide spans and tall
                  buildings are hard to build, and one shaking-table test found a plain dry-stacked house failed earlier than
                  conventional masonry.
                </li>
                <li>
                  <strong className="text-black">Quality control.</strong> Strength depends on the cement dose and curing. Ask for
                  test results:{" "}
                  <Link href="/material-intelligence/block-strength-testing" className="text-[#800020] underline underline-offset-4">
                    how block strength is tested
                  </Link>
                  .
                </li>
              </ul>
            </div>
          </div>
          <p className="mt-8 font-[Urbanist] text-sm font-semibold text-black/60">
            Sources for every figure are in our comparison of{" "}
            <Link href="/guides/compressed-earth-bricks-vs-sandcrete-vs-burnt-bricks" className="text-[#800020] underline underline-offset-4">
              earth bricks, sandcrete and burnt bricks
            </Link>
            .
          </p>
        </div>
      </section>

      <section className="w-full px-5 pb-20 sm:px-8 sm:pb-28 lg:px-12 lg:pb-36">
        <div className="mx-auto w-full max-w-[1300px]">
          <SectionHeading eyebrow="Tested and trusted">
            Where has Ipile <span className="text-[#800020]">built with CEB</span>?
          </SectionHeading>
          <p className="mt-6 max-w-[760px] font-[Urbanist] text-[20px] font-medium leading-[1.4] text-black/80 sm:text-[24px]">
            Our bricks are a registered trademark. We have used them for{" "}
            <Link href="/locations/abuja" className="text-[#800020] underline underline-offset-4">
              100 housing units at Nigerian Navy Barracks, Kuje
            </Link>
            , the{" "}
            <Link href="/locations/cross-river" className="text-[#800020] underline underline-offset-4">
              Navy Barracks at Atimbo
            </Link>{" "}
            and the{" "}
            <Link href="/projects/navy-school-akpabuyo" className="text-[#800020] underline underline-offset-4">
              Navy School at Akpabuyo
            </Link>
            , as well as bungalows at RCCG. These projects show CEB working at barracks, school and residential scale.
          </p>
        </div>
      </section>

      <EnquiryCta type="ceb" context="Compressed Earth Bricks" />
      <ServiceFaq items={FAQS} />

      <RelatedLinks
        heading="Build with earth brick"
        links={[
          { href: "/affordable-housing-nigeria", title: "Affordable housing in Nigeria", text: "How CEB brings the cost of a quality home down." },
          { href: "/services/construction", title: "Building construction", text: "Our crews build with CEB from foundation to handover." },
          { href: "/guides/compressed-earth-bricks-vs-sandcrete-vs-burnt-bricks", title: "Earth bricks vs sandcrete vs burnt bricks", text: "Strength, cost, speed and thermal performance compared, with sources." },
          { href: "/guides/how-to-build-with-interlocking-earth-bricks", title: "How to build with interlocking bricks", text: "A step-by-step guide from soil test to finished wall." },
          { href: "/material-intelligence/soil-suitability", title: "Soil for earth blocks", text: "Which soils make good compressed earth blocks, and how to test yours." },
          { href: "/material-intelligence/block-strength-testing", title: "Testing block strength", text: "What strength a block should have and how it is tested." },
        ]}
      />

      <Cta />
    </div>
  );
}
