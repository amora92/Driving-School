import { notFound } from "next/navigation";
import { collections, getDb } from "@/lib/mongodb";
import type { Article } from "@/lib/types";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  try {
    const db = await getDb();
    const article = await db.collection<Article>(collections.articles).findOne({ slug, published: true });
    return { title: article?.title || "Article" };
  } catch {
    return { title: "Article" };
  }
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const db = await getDb();
  const article = await db.collection<Article>(collections.articles).findOne({ slug, published: true });
  if (!article) notFound();

  return (
    <main className="mx-auto max-w-3xl flex-1 px-4 py-14 sm:px-6 lg:px-8">
      <p className="text-sm font-black uppercase tracking-wide text-teal-700">{article.category}</p>
      <h1 className="mt-3 text-4xl font-black text-slate-950">{article.title}</h1>
      <p className="mt-5 text-lg leading-8 text-slate-700">{article.excerpt}</p>
      <article className="content-html mt-10" dangerouslySetInnerHTML={{ __html: article.html }} />
    </main>
  );
}
