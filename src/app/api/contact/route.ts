import crypto from "node:crypto";
import { NextResponse } from "next/server";
import { collections, getDb } from "@/lib/mongodb";
import { contactSchema } from "@/lib/schemas";
import type { ContactMessage } from "@/lib/types";

const hits = new Map<string, number[]>();

function rateLimited(key: string) {
  const now = Date.now();
  const recent = (hits.get(key) || []).filter((time) => now - time < 60 * 60 * 1000);
  recent.push(now);
  hits.set(key, recent);
  return recent.length > 5;
}

function hash(value: string) {
  return crypto.createHash("sha256").update(value).digest("hex");
}

export async function POST(request: Request) {
  const ip = request.headers.get("x-nf-client-connection-ip") || request.headers.get("x-forwarded-for") || "unknown";
  if (rateLimited(ip)) return NextResponse.json({ error: "Too many enquiries. Please try again later." }, { status: 429 });

  const parsed = contactSchema.safeParse(await request.json());
  if (!parsed.success || parsed.data.company) {
    return NextResponse.json({ error: parsed.error?.issues[0]?.message || "Invalid enquiry" }, { status: 400 });
  }

  const message: ContactMessage = {
    name: parsed.data.name,
    email: parsed.data.email,
    phone: parsed.data.phone || undefined,
    postcode: parsed.data.postcode || undefined,
    lessonType: parsed.data.lessonType || undefined,
    message: parsed.data.message,
    ipHash: hash(ip),
    createdAt: new Date(),
    status: "new",
  };

  const db = await getDb();
  await db.collection<ContactMessage>(collections.contactMessages).insertOne(message);
  return NextResponse.json({ ok: true });
}
