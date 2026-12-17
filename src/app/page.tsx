import * as React from "react";
import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { Hero } from "@/components/sections/Hero";
import { ProofStrip } from "@/components/sections/ProofStrip";
import { Introduction } from "@/components/sections/Introduction";
import { Services } from "@/components/sections/Services";
import { Projects } from "@/components/sections/Projects";
import { Showcase } from "@/components/sections/Showcase";
import { Cta } from "@/components/sections/Cta";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

const homeMeta = pageMetadata({
  title: "Construction Company in Abuja & Nigeria",
  description:
    "Building contractor in Abuja and across Nigeria since 2017: homes, estates and Navy barracks in Compressed Earth Brick. Call or WhatsApp for a quote.",
  path: "/",
});

/** The root page does not inherit the layout title template, so the brand is added here. */
export const metadata: Metadata = { ...homeMeta, title: { absolute: "Ipile Earth | Construction Company in Abuja & Nigeria" } };

export default function HomePage() {
  return (
    <div className="flex flex-col w-full">
      {/* SECTION 1: HERO */}
      <ScrollReveal />
      <Hero />
      <ProofStrip />

      {/* SECTION 2: COMPANY INTRODUCTION */}
      <Introduction />

      {/* SECTION 3: SERVICES */}
      <Services />

      {/* SECTION 4: SHOWCASE */}
      <Showcase />

      {/* SECTION 5: FEATURED PROJECTS */}
      <Projects />

      {/* SECTION 6: CALL TO ACTION */}
      <Cta />
    </div>
  );
}

