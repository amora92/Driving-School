import { ObjectId } from "mongodb";
import { notFound } from "next/navigation";
import { AdminShell } from "@/components/admin/AdminShell";
import { ArticleEditor } from "@/components/admin/ArticleEditor";
import { collections, getDb } from "@/lib/mongodb";
import type { Article } from "@/lib/types";

export const dynamic = "force-dynamic";

export default async function EditArticlePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const db = await getDb();
  const article = await db.collection<Article>(collections.articles).findOne({ _id: new ObjectId(id) });
  if (!article || !article._id) notFound();

  return (
    <AdminShell>
      <h1 className="mb-6 text-3xl font-black">Edit article</h1>
      <ArticleEditor
        initial={{
          _id: article._id.toString(),
          title: article.title,
          slug: article.slug,
          excerpt: article.excerpt,
          body: article.body,
          category: article.category,
          tags: article.tags,
          featuredImage: article.featuredImage,
          published: article.published,
          publishedAt: article.publishedAt?.toISOString(),
        }}
      />
    </AdminShell>
  );
}
