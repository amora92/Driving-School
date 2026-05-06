import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import { collections, getDb } from "@/lib/mongodb";
import { galleryImageSchema } from "@/lib/schemas";
import type { GalleryImage } from "@/lib/types";

export async function POST(request: Request) {
  const admin = await getAdminSession();
  if (!admin) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const parsed = galleryImageSchema.safeParse(await request.json());
  if (!parsed.success) return NextResponse.json({ error: parsed.error.issues[0]?.message || "Invalid image" }, { status: 400 });

  const now = new Date();
  const image: GalleryImage = {
    ...parsed.data,
    publicId: parsed.data.publicId || undefined,
    createdAt: now,
    updatedAt: now,
  };

  const db = await getDb();
  await db.collection<GalleryImage>(collections.gallery).insertOne(image);
  return NextResponse.json({ ok: true });
}
