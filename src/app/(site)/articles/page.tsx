import Link from "next/link";
import { ArrowRight } from "@/components/public/Icons";
import { FadeIn } from "@/components/public/Motion";
import { fallbackArticles } from "@/lib/article-data";
import { shouldReadPublicDb } from "@/lib/dev-flags";
import { breadcrumbSchema, JsonLd, pageMetadata } from "@/lib/seo";
import type { Article } from "@/lib/types";

export const metadata = pageMetadata({
  title: "Driving Advice Northamptonshire",
  description: "Helpful Northamptonshire driving lesson articles, learner advice, test preparation, roundabout guidance, and road confidence tips from Apex Drive School.",
  path: "/articles",
});
export const revalidate = 300;
export const dynamic = "force-static";

type ArticlePreview = Pick<Article, "title" | "slug" | "excerpt" | "category" | "publishedAt" | "createdAt">;

async function getArticles() {
  if (!shouldReadPublicDb()) return [];

  try {
    const { collections, getDb, PUBLIC_LIST_TIMEOUT_MS, withTimeout } = await import("@/lib/mongodb");
    return await withTimeout(
      getDb().then((db) =>
        db
          .collection<Article>(collections.articles)
          .find({ published: true })
          .project<ArticlePreview>({ title: 1, slug: 1, excerpt: 1, category: 1, publishedAt: 1, createdAt: 1 })
          .sort({ publishedAt: -1, createdAt: -1 })
          .limit(24)
          .toArray(),
      ),
      PUBLIC_LIST_TIMEOUT_MS,
    );
  } catch {
    return [];
  }
}

export default async function ArticlesPage() {
  const dbArticles = await getArticles();
  const articles = dbArticles.length
    ? dbArticles.map((article) => ({
        title: article.title,
        slug: article.slug,
        excerpt: article.excerpt,
        category: article.category,
        date: article.publishedAt?.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" }) || "Latest",
      }))
    : fallbackArticles;

  return (
    <main className="flex-1 bg-white">
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Articles", path: "/articles" }])} />
      <section className="road-grid bg-slate-50 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <p className="font-display text-sm font-black uppercase tracking-[0.26em] text-teal-700">Driving advice</p>
            <h1 className="font-display mt-5 max-w-4xl text-balance text-5xl font-black tracking-[-0.04em] text-slate-950 sm:text-6xl">
              Practical guidance for learning to drive around Northampton.
            </h1>
            <p className="mt-7 max-w-3xl text-lg leading-8 text-slate-700">
              Useful articles from the driving school team, written for real learner questions: first lessons, roundabouts, route confidence, test preparation, and choosing between manual and automatic.
            </p>
          </FadeIn>
        </div>
      </section>
      <section className="py-20">
        <div className="mx-auto grid max-w-7xl gap-5 px-4 sm:px-6 lg:grid-cols-3 lg:px-8">
          {articles.map((article, index) => (
            <FadeIn key={article.slug} delay={index * 0.05} className="rounded-lg border border-slate-200 bg-white p-6 shadow-[0_20px_70px_rgba(15,23,42,0.06)] transition hover:-translate-y-1">
              <p className="text-xs font-black uppercase tracking-[0.22em] text-teal-700">{article.category}</p>
              <h2 className="mt-4 text-xl font-black leading-7 text-slate-950">
                <Link href={`/articles/${article.slug}`}>{article.title}</Link>
              </h2>
              <p className="mt-3 text-sm leading-7 text-slate-600">{article.excerpt}</p>
              <div className="mt-6 flex items-center justify-between gap-4">
                <p className="text-xs font-black uppercase tracking-[0.18em] text-slate-600">{article.date}</p>
                <ArrowRight className="size-4 text-teal-700" aria-hidden />
              </div>
            </FadeIn>
          ))}
        </div>
      </section>
    </main>
  );
}
