import type { Metadata } from "next";
import { JsonLd } from "@/components/ui/JsonLd";
import { PROJECTS_DATA, projectPath } from "@/data/projects";
import { breadcrumbSchema, itemListSchema, pageMetadata } from "@/lib/seo";
import { ProjectsHero } from "@/components/sections/projects/ProjectsHero";
import { ProjectsIntro } from "@/components/sections/projects/ProjectsIntro";
import { ProjectsWorks } from "@/components/sections/projects/ProjectsWorks";
import { ProjectsFeatured } from "@/components/sections/projects/ProjectsFeatured";
import { Cta } from "@/components/sections/Cta";
import { EnquiryCta } from "@/components/sections/EnquiryCta";
import { RelatedLinks } from "@/components/sections/services/RelatedLinks";

export const metadata: Metadata = pageMetadata({
  title: "Construction Projects in Nigeria",
  description:
    "Projects by Ipile Earth: 100 Navy housing units at Kuje, Abuja, Navy barracks and a school in Cross River, and homes at Redemption Camp. With site photos.",
  path: "/projects",
  image: "/images/projects/navy-barracks-atimbo/navy-barracks-atimbo-01.webp",
  keywords: [
    "Low cost construction in Nigeria",
    "African construction company",
    "low cost housing",
    "House under 20 million naira",
    "construction projects across Nigeria",
    "CEB building projects",
    "sustainable housing Nigeria",
  ],
});

export default function ProjectsPage() {
  return (
    <div className="flex w-full flex-col bg-[#f7f7f7]">
      <JsonLd
        data={[
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Projects", path: "/projects" },
          ]),
          itemListSchema(PROJECTS_DATA.map((p) => ({ name: p.name, path: projectPath(p) }))),
        ]}
      />
      <ProjectsHero />
      <ProjectsIntro />
      <ProjectsWorks />
      <ProjectsFeatured />
      <EnquiryCta type="project" context="Projects" />
      <RelatedLinks
        heading="Plan a project like these"
        links={[
          { href: "/affordable-housing-nigeria", title: "Affordable housing in Nigeria", text: "How we bring the cost of a quality home down." },
          { href: "/compressed-earth-bricks", title: "Compressed Earth Bricks", text: "The product behind these builds, and why it costs less." },
          { href: "/services/construction", title: "Building construction", text: "How our crews take a project from foundation to handover." },
          { href: "/guides/cost-of-building-a-house-in-nigeria", title: "Cost of building a house", text: "Published 2026 price ranges, cost per square metre and where the money goes." },
          { href: "/guides/how-to-choose-a-building-contractor-in-nigeria", title: "Choosing a contractor", text: "How to check a builder, compare quotes and pay by stage." },
          { href: "/locations/abuja", title: "Construction in Abuja", text: "Our work at Kuje and Karu in the Federal Capital Territory." },
        ]}
      />
      <Cta />
    </div>
  );
}
