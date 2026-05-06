import { cookies } from "next/headers";
import { SignJWT, jwtVerify } from "jose";
import { ObjectId } from "mongodb";
import { getEnv } from "./env";
import { collections, getDb } from "./mongodb";
import type { AdminUser } from "./types";

const cookieName = "apex_admin_session";

function key() {
  return new TextEncoder().encode(getEnv("AUTH_SECRET"));
}

export async function createAdminSession(admin: AdminUser & { _id: ObjectId }) {
  const token = await new SignJWT({
    sub: admin._id.toString(),
    email: admin.email,
    role: admin.role,
  })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("8h")
    .sign(key());

  const store = await cookies();
  store.set(cookieName, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 8,
  });
}

export async function clearAdminSession() {
  const store = await cookies();
  store.set(cookieName, "", { httpOnly: true, path: "/", maxAge: 0 });
}

export async function getAdminSession() {
  const store = await cookies();
  const token = store.get(cookieName)?.value;
  if (!token) return null;

  try {
    const { payload } = await jwtVerify(token, key());
    if (payload.role !== "admin" || typeof payload.sub !== "string") return null;

    const db = await getDb();
    const admin = await db
      .collection<AdminUser>(collections.admins)
      .findOne({ _id: new ObjectId(payload.sub), role: "admin" });

    return admin ? { id: payload.sub, email: admin.email, name: admin.name } : null;
  } catch {
    return null;
  }
}
