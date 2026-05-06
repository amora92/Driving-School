import bcrypt from "bcryptjs";
import { redirect } from "next/navigation";
import { ObjectId } from "mongodb";
import { createAdminSession } from "@/lib/auth";
import { collections, getDb } from "@/lib/mongodb";
import { loginSchema } from "@/lib/schemas";
import type { AdminUser } from "@/lib/types";

export async function POST(request: Request) {
  const form = await request.formData();
  const parsed = loginSchema.safeParse(Object.fromEntries(form));
  if (!parsed.success) redirect("/admin/login?error=invalid");

  const db = await getDb();
  const admin = await db.collection<AdminUser>(collections.admins).findOne({ email: parsed.data.email.toLowerCase(), role: "admin" });
  if (!admin?._id) redirect("/admin/login?error=invalid");

  const valid = await bcrypt.compare(parsed.data.password, admin.passwordHash);
  if (!valid) redirect("/admin/login?error=invalid");

  await createAdminSession({ ...admin, _id: admin._id as ObjectId });
  redirect("/admin");
}
