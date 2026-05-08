import Link from "next/link";
import { ObjectId } from "mongodb";
import { AdminShell } from "@/components/admin/AdminShell";
import { collections, getDb } from "@/lib/mongodb";
import type { Article } from "@/lib/types";

export const dynamic = "force-dynamic";

type AdminArticleListItem = Pick<Article, "_id" | "title" | "slug" | "published" | "updatedAt">;

export default async function AdminArticlesPage() {
  const db = await getDb();
  const articles = await db
    .collection<Article>(collections.articles)
    .find()
    .project<AdminArticleListItem>({ title: 1, slug: 1, published: 1, updatedAt: 1 })
    .sort({ updatedAt: -1 })
    .limit(100)
    .toArray();

  return (
    <AdminShell>
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <h1 className="text-3xl font-black">Articles</h1>
        <Link href="/admin/articles/new" className="rounded-md bg-yellow-400 px-4 py-2 text-sm font-black text-slate-950">New article</Link>
      </div>
      <div className="mt-6 overflow-hidden rounded-lg border border-slate-200 bg-white">
        {articles.map((article) => (
          <div key={(article._id as ObjectId).toString()} className="grid gap-3 border-b border-slate-200 p-4 last:border-b-0 sm:grid-cols-[1fr_auto_auto] sm:items-center">
            <div>
              <p className="font-black">{article.title}</p>
              <p className="text-sm text-slate-600">/{article.slug} · {article.published ? "Published" : "Draft"}</p>
            </div>
            <Link className="text-sm font-black text-teal-800" href={`/admin/articles/${(article._id as ObjectId).toString()}`}>Edit</Link>
            <form action={`/api/admin/articles/${(article._id as ObjectId).toString()}`} method="post">
              <input type="hidden" name="_method" value="DELETE" />
              <button className="text-sm font-black text-red-700">Delete</button>
            </form>
          </div>
        ))}
      </div>
    </AdminShell>
  );
}
