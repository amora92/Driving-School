import bcrypt from "bcryptjs";
import { collections, getDb } from "../lib/mongodb";
import type { AdminUser } from "../lib/types";

async function main() {
  const email = process.env.ADMIN_EMAIL?.toLowerCase();
  const name = process.env.ADMIN_NAME || "Apex Admin";
  const password = process.env.ADMIN_PASSWORD;

  if (!email || !password || password.length < 12) {
    throw new Error("Set ADMIN_EMAIL and an ADMIN_PASSWORD of at least 12 characters.");
  }

  const db = await getDb();
  const existing = await db.collection<AdminUser>(collections.admins).findOne({ email });
  if (existing) {
    console.log(`Admin already exists: ${email}`);
    return;
  }

  const now = new Date();
  await db.collection<AdminUser>(collections.admins).insertOne({
    email,
    name,
    passwordHash: await bcrypt.hash(password, 12),
    role: "admin",
    createdAt: now,
    updatedAt: now,
  });

  await Promise.all([
    db.collection(collections.admins).createIndex({ email: 1 }, { unique: true }),
    db.collection(collections.articles).createIndex({ slug: 1 }, { unique: true }),
    db.collection(collections.articles).createIndex({ published: 1, publishedAt: -1 }),
    db.collection(collections.gallery).createIndex({ published: 1, createdAt: -1 }),
    db.collection(collections.contactMessages).createIndex({ createdAt: -1 }),
  ]);

  console.log(`Seeded admin: ${email}`);
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(() => {
    setTimeout(() => process.exit(0), 100);
  });
