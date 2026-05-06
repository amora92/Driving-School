import { MongoClient } from "mongodb";
import { getEnv } from "./env";

let clientPromise: Promise<MongoClient> | undefined;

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

export const collections = {
  admins: "AdminUsers",
  articles: "Articles",
  gallery: "GalleryImages",
  contactMessages: "ContactMessages",
  lessons: "DrivingLessons",
} as const;
