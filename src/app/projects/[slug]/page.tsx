import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Cta } from "@/components/sections/Cta";
import { EnquiryCta } from "@/components/sections/EnquiryCta";
import { RelatedLinks } from "@/components/sections/services/RelatedLinks";
import { SectionHeading } from "@/components/sections/services/SectionHeading";
import { ServiceHero } from "@/components/sections/services/ServiceHero";
import { JsonLd } from "@/components/ui/JsonLd";
import { getLocationBySlug } from "@/data/locations";
import { PROJECTS_DATA, getProjectBySlug, projectPath } from "@/data/projects";
import { SERVICES_DATA } from "@/data/services";
import { breadcrumbSchema, pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export const instant = false;

export function generateStaticParams() {
  return PROJECTS_DATA.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return { title: "Project not found" };
  return pageMetadata({
    title: project.seoTitle,
    description: project.seoDescription,
    path: projectPath(project),
    image: project.image,
  });
}

/** "Brickville Court" -> ["Brickville", "Court"]: the last word goes on the maroon line. */
function titleLines(title: string): [string, string] {
  const i = title.lastIndexOf(" ");
  return [title.slice(0, i), title.slice(i + 1)];
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const location = getLocationBySlug(project.locationSlug);
  const service = SERVICES_DATA.find((s) => s.projects.includes(project.id)) ?? SERVICES_DATA[0];
  const next = PROJECTS_DATA[(PROJECTS_DATA.indexOf(project) + 1) % PROJECTS_DATA.length];
  const specs = [
    ["Location", project.location],
    ["Category", project.category],
    ["Feature", project.highlight],
    ...(project.client ? [["Client", project.client]] : []),
  ];

  return (
    <div className="flex w-full flex-col bg-[#f7f7f7]">
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Projects", path: "/projects" },
          { name: project.name, path: projectPath(project) },
        ])}
      />

      <ServiceHero
        compact="small"
        lines={titleLines(project.name)}
        description={project.location}
        image={project.image}
        imageAlt={`${project.name}, ${project.location}`}
        ctaLabel="DISCUSS A PROJECT"
        ctaHref="/contact?enquiry=project#contact-form"
        crumbs={[{ name: "Home", href: "/" }, { name: "Projects", href: "/projects" }, { name: project.name }]}
      />

      <section className="w-full px-5 py-20 sm:px-8 sm:py-28 lg:px-12">
        <div className="mx-auto grid w-full max-w-[1300px] grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <SectionHeading eyebrow="About the project">
              What did Ipile <span className="text-[#800020]">build</span>?
            </SectionHeading>
            <p className="mt-6 font-[Urbanist] text-[20px] font-medium leading-[1.4] text-black/80 sm:text-[24px]">
              {project.description}
            </p>
            {project.facts && (
              <ul className="mt-8 list-disc space-y-3 pl-5 font-[Urbanist] text-[17px] font-medium leading-[150%] text-black/80">
                {project.facts.map((fact) => (
                  <li key={fact}>{fact}</li>
                ))}
              </ul>
            )}
          </div>
          <dl className="lg:col-span-5">
            {specs.map(([label, value]) => (
              <div key={label} className="border-t border-black/10 py-4 font-[Urbanist] last:border-b">
                <dt className="text-sm font-semibold text-[#800020]">{label}</dt>
                <dd className="mt-1 text-[17px] font-medium text-black">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="w-full px-5 pb-20 sm:px-8 sm:pb-28 lg:px-12">
        <div className="mx-auto w-full max-w-[1300px]">
          <SectionHeading eyebrow="Project photos">
            {project.name} <span className="text-[#800020]">in photos</span>
          </SectionHeading>
          <ul className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
            {project.photos.map((src, i) => (
              <li key={src} className="relative aspect-[4/3] overflow-hidden rounded-[14px] bg-[#e9e9e9]">
                <Image
                  src={src}
                  alt={`${project.name}, ${project.location}, site photo ${i + 1}`}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 420px"
                  className="object-cover"
                />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <EnquiryCta type="project" context={project.name} />

      <RelatedLinks
        heading="Services, locations and projects"
        links={[
          { href: service.link, title: service.title, text: service.description },
          ...(location
            ? [{ href: `/locations/${location.slug}`, title: location.seoTitle, text: location.heroText }]
            : []),
          { href: projectPath(next), title: next.name, text: next.description },
          {
            href: "/guides/cost-of-building-a-house-in-nigeria",
            title: "Cost of building a house in Nigeria",
            text: "Published 2026 price ranges, cost per square metre and where the money goes.",
          },
        ]}
      />

      <Cta />
    </div>
  );
}
