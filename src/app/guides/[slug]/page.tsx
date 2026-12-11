import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArticleView } from "@/components/sections/guides/ArticleView";
import { GUIDES_DATA, getGuideBySlug } from "@/data/guides";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export const instant = false;

export function generateStaticParams() {
  return GUIDES_DATA.map((guide) => ({ slug: guide.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const guide = getGuideBySlug(slug);
  if (!guide) return { title: "Guide not found" };
  return pageMetadata({
    title: guide.seoTitle,
    description: guide.seoDescription,
    path: `/guides/${guide.slug}`,
    image: guide.image,
    article: { published: guide.published, modified: guide.updated },
    absoluteTitle: true,
  });
}

export default async function GuidePage({ params }: Props) {
  const { slug } = await params;
  const guide = getGuideBySlug(slug);
  if (!guide) notFound();
  return <ArticleView guide={guide} path={`/guides/${guide.slug}`} section={{ name: "Guides", href: "/guides" }} />;
}
