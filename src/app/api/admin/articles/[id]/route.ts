import { NextResponse } from "next/server";
import { ObjectId } from "mongodb";
import { getAdminSession } from "@/lib/auth";
import { markdownToSafeHtml } from "@/lib/content";
import { collections, getDb } from "@/lib/mongodb";
import { articleSchema } from "@/lib/schemas";
import type { Article } from "@/lib/types";

export async function PUT(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const admin = await getAdminSession();
  if (!admin) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { id } = await params;
  const parsed = articleSchema.safeParse(await request.json());
  if (!parsed.success) return NextResponse.json({ error: parsed.error.issues[0]?.message || "Invalid article" }, { status: 400 });

  const html = await markdownToSafeHtml(parsed.data.body);
  const db = await getDb();
  await db.collection<Article>(collections.articles).updateOne(
    { _id: new ObjectId(id) },
    {
      $set: {
        ...parsed.data,
        featuredImage: parsed.data.featuredImage || undefined,
        html,
        publishedAt: parsed.data.publishedAt ? new Date(parsed.data.publishedAt) : parsed.data.published ? new Date() : undefined,
        updatedAt: new Date(),
      },
    },
  );

  return NextResponse.json({ ok: true });
}

export async function DELETE(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  const admin = await getAdminSession();
  if (!admin) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { id } = await params;
  const db = await getDb();
  await db.collection<Article>(collections.articles).deleteOne({ _id: new ObjectId(id) });
  return NextResponse.json({ ok: true });
}

export async function POST(request: Request, context: { params: Promise<{ id: string }> }) {
  const form = await request.formData();
  if (form.get("_method") === "DELETE") {
    await DELETE(request, context);
  }

  return Response.redirect(new URL("/admin/articles", request.url), 303);
}
