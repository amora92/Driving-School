import Link from "next/link";
import { collections, getDb } from "@/lib/mongodb";
import type { Article } from "@/lib/types";

export const metadata = { title: "Articles and News" };
export const dynamic = "force-dynamic";

async function getArticles() {
  try {
    const db = await getDb();
    return db
      .collection<Article>(collections.articles)
      .find({ published: true })
      .sort({ publishedAt: -1, createdAt: -1 })
      .limit(24)
      .toArray();
  } catch {
    return [];
  }
}

export default async function ArticlesPage() {
  const articles = await getArticles();

  return (
    <main className="mx-auto max-w-7xl flex-1 px-4 py-14 sm:px-6 lg:px-8">
      <h1 className="text-4xl font-black text-slate-950">Articles and Northampton driving news</h1>
      <p className="mt-4 max-w-3xl text-lg leading-8 text-slate-700">Advice and updates written by the driving school team. Reading is public; publishing is admin-only.</p>
      <div className="mt-10 grid gap-5 md:grid-cols-3">
        {articles.length ? articles.map((article) => (
          <article key={article.slug} className="rounded-lg border border-slate-200 p-6 shadow-sm">
            <p className="text-xs font-black uppercase tracking-wide text-teal-700">{article.category}</p>
            <h2 className="mt-3 text-xl font-black"><Link href={`/articles/${article.slug}`}>{article.title}</Link></h2>
            <p className="mt-3 text-sm leading-6 text-slate-600">{article.excerpt}</p>
          </article>
        )) : (
          <article className="rounded-lg border border-slate-200 p-6 shadow-sm">
            <p className="text-xs font-black uppercase tracking-wide text-teal-700">Learner advice</p>
            <h2 className="mt-3 text-xl font-black">Admin articles will appear here</h2>
            <p className="mt-3 text-sm leading-6 text-slate-600">Seed the first admin user, sign in, and publish your first Northampton driving article.</p>
          </article>
        )}
      </div>
    </main>
  );
}
