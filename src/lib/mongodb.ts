import { MongoClient } from "mongodb";
import { getEnv } from "./env";

let clientPromise: Promise<MongoClient> | undefined;

export const PUBLIC_LIST_TIMEOUT_MS = 450;
export const PUBLIC_DETAIL_TIMEOUT_MS = 800;

export function getMongoClient() {
  if (!clientPromise) {
    clientPromise = new MongoClient(getEnv("MONGODB_URI")).connect();
  }

  return clientPromise;
}

export async function getDb() {
  const client = await getMongoClient();
  return client.db(getEnv("MONGODB_DB"));
}

export function withTimeout<T>(promise: Promise<T>, ms = 1500) {
  let timer: ReturnType<typeof setTimeout> | undefined;

  return Promise.race([
    promise.finally(() => {
      if (timer) clearTimeout(timer);
    }),
    new Promise<never>((_, reject) => {
      timer = setTimeout(() => reject(new Error("Timed out")), ms);
    }),
  ]);
}

export const collections = {
  admins: "AdminUsers",
  articles: "Articles",
  gallery: "GalleryImages",
  contactMessages: "ContactMessages",
  lessons: "DrivingLessons",
} as const;
