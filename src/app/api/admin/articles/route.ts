import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import { markdownToSafeHtml } from "@/lib/content";
import { collections, getDb } from "@/lib/mongodb";
import { articleSchema } from "@/lib/schemas";
import type { Article } from "@/lib/types";

export async function POST(request: Request) {
  const admin = await getAdminSession();
  if (!admin) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const parsed = articleSchema.safeParse(await request.json());
  if (!parsed.success) return NextResponse.json({ error: parsed.error.issues[0]?.message || "Invalid article" }, { status: 400 });

  const now = new Date();
  const html = await markdownToSafeHtml(parsed.data.body);
  const article: Article = {
    ...parsed.data,
    featuredImage: parsed.data.featuredImage || undefined,
    html,
    publishedAt: parsed.data.publishedAt ? new Date(parsed.data.publishedAt) : parsed.data.published ? now : undefined,
    createdAt: now,
    updatedAt: now,
  };

  const db = await getDb();
  await db.collection<Article>(collections.articles).insertOne(article);
  return NextResponse.json({ ok: true });
}
