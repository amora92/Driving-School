import type { Db } from "mongodb";
import { collections } from "./mongodb";

export async function ensureIndexes(db: Db) {
  await Promise.all([
    db.collection(collections.admins).createIndex({ email: 1 }, { unique: true }),
    db.collection(collections.articles).createIndex({ slug: 1 }, { unique: true }),
    db.collection(collections.articles).createIndex({ published: 1 }),
    db.collection(collections.articles).createIndex({ publishedAt: -1 }),
    db.collection(collections.articles).createIndex({ published: 1, publishedAt: -1, createdAt: -1 }),
    db.collection(collections.articles).createIndex({ updatedAt: -1 }),
    db.collection(collections.gallery).createIndex({ published: 1 }),
    db.collection(collections.gallery).createIndex({ createdAt: -1 }),
    db.collection(collections.gallery).createIndex({ published: 1, createdAt: -1 }),
    db.collection(collections.contactMessages).createIndex({ createdAt: -1 }),
  ]);
}
