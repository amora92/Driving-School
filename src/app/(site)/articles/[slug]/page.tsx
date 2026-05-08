import { notFound } from "next/navigation";
import { cache } from "react";
import { fallbackArticleHtml, fallbackArticles } from "@/lib/article-data";
import { shouldReadPublicDb } from "@/lib/dev-flags";
import { articleSchema, breadcrumbSchema, JsonLd, pageMetadata } from "@/lib/seo";
import type { Article } from "@/lib/types";

export const revalidate = 300;

type ArticlePageRecord = Pick<Article, "title" | "slug" | "excerpt" | "html" | "category" | "publishedAt" | "updatedAt">;

const getPublishedArticle = cache(async (slug: string): Promise<ArticlePageRecord | null> => {
  if (!shouldReadPublicDb()) return null;

  try {
    const { collections, getDb, PUBLIC_DETAIL_TIMEOUT_MS, withTimeout } = await import("@/lib/mongodb");
    return (await withTimeout(
      getDb().then((db) =>
        db
          .collection<Article>(collections.articles)
          .findOne(
            { slug, published: true },
            { projection: { title: 1, slug: 1, excerpt: 1, html: 1, category: 1, publishedAt: 1, updatedAt: 1 } },
          ),
      ),
      PUBLIC_DETAIL_TIMEOUT_MS,
    )) as ArticlePageRecord | null;
  } catch {
    return null;
  }
});

export function generateStaticParams() {
  return fallbackArticles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = await getPublishedArticle(slug);
  const fallback = fallbackArticles.find((item) => item.slug === slug);
  const title = article?.title || fallback?.title || "Driving advice";
  const description = article?.excerpt || fallback?.excerpt || "Helpful driving lesson advice from Apex Drive School.";
  return pageMetadata({ title, description, path: `/articles/${slug}` });
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = await getPublishedArticle(slug);

  const fallback = fallbackArticles.find((item) => item.slug === slug);
  if (!article && !fallback) notFound();

  const html = article?.html || (fallback ? fallbackArticleHtml[fallback.slug] : "");
  const title = article?.title || fallback?.title || "Driving advice";
  const excerpt = article?.excerpt || fallback?.excerpt || "";

  return (
    <main className="mx-auto max-w-3xl flex-1 px-4 py-14 sm:px-6 lg:px-8">
      <JsonLd
        data={[
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Articles", path: "/articles" },
            { name: title, path: `/articles/${slug}` },
          ]),
          articleSchema({
            title,
            description: excerpt,
            path: `/articles/${slug}`,
            datePublished: article?.publishedAt || undefined,
            dateModified: article?.updatedAt || undefined,
          }),
        ]}
      />
      <p className="font-display text-sm font-black uppercase tracking-[0.24em] text-teal-700">{article?.category || fallback?.category}</p>
      <h1 className="font-display mt-4 text-4xl font-black tracking-[-0.03em] text-slate-950 sm:text-5xl">{title}</h1>
      <p className="mt-6 text-lg leading-8 text-slate-700">{excerpt}</p>
      <article className="content-html mt-10" dangerouslySetInnerHTML={{ __html: html }} />
    </main>
  );
}
