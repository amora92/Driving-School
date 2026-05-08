import bcrypt from "bcryptjs";
import { ensureIndexes } from "../lib/indexes";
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
  await ensureIndexes(db);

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
