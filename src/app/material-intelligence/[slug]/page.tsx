import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArticleView } from "@/components/sections/guides/ArticleView";
import { MATERIAL_ARTICLES, getMaterialArticle } from "@/data/material-intelligence";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export const instant = false;

export function generateStaticParams() {
  return MATERIAL_ARTICLES.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = getMaterialArticle(slug);
  if (!article) return { title: "Article not found" };
  return pageMetadata({
    title: article.seoTitle,
    description: article.seoDescription,
    path: `/material-intelligence/${article.slug}`,
    image: article.image,
    article: { published: article.published, modified: article.updated },
    absoluteTitle: true,
  });
}

export default async function MaterialArticlePage({ params }: Props) {
  const { slug } = await params;
  const article = getMaterialArticle(slug);
  if (!article) notFound();
  return (
    <ArticleView
      guide={article}
      path={`/material-intelligence/${article.slug}`}
      section={{ name: "Material Intelligence", href: "/material-intelligence" }}
    />
  );
}
