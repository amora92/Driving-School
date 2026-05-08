import type { MetadataRoute } from "next";
import { fallbackArticles } from "@/lib/article-data";
import { shouldReadPublicDb } from "@/lib/dev-flags";
import { serviceLandingPages } from "@/lib/lesson-data";
import { locationPages } from "@/lib/location-data";
import { absoluteUrl } from "@/lib/seo";
import type { Article } from "@/lib/types";

const staticRoutes = [
  "/",
  "/about",
  "/lessons",
  "/pricing",
  "/instructors",
  "/articles",
  "/gallery",
  "/locations",
  "/contact",
  "/privacy",
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  let articleRoutes = fallbackArticles.map((article) => ({
    url: absoluteUrl(`/articles/${article.slug}`),
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.62,
  }));

  try {
    if (!shouldReadPublicDb()) throw new Error("Skipping public DB reads in local development.");

    const { collections, getDb, PUBLIC_LIST_TIMEOUT_MS, withTimeout } = await import("@/lib/mongodb");
    const articles = await withTimeout(
      getDb().then((db) =>
        db
          .collection<Article>(collections.articles)
          .find({ published: true })
          .project({ slug: 1, updatedAt: 1, publishedAt: 1 })
          .limit(100)
          .toArray(),
      ),
      PUBLIC_LIST_TIMEOUT_MS,
    );

    if (articles.length) {
      articleRoutes = articles.map((article) => ({
        url: absoluteUrl(`/articles/${article.slug}`),
        lastModified: article.updatedAt || article.publishedAt || new Date(),
        changeFrequency: "monthly" as const,
        priority: 0.62,
      }));
    }
  } catch {
    // Use fallback topical articles when MongoDB is not available during local or preview builds.
  }

  return [
    ...staticRoutes.map((path) => ({
      url: absoluteUrl(path),
      lastModified: new Date(),
      changeFrequency: path === "/" ? ("weekly" as const) : ("monthly" as const),
      priority: path === "/" ? 1 : 0.75,
    })),
    ...locationPages.map((location) => ({
      url: absoluteUrl(`/locations/${location.slug}`),
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.82,
    })),
    ...serviceLandingPages.map((service) => ({
      url: absoluteUrl(`/lessons/${service.slug}`),
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.84,
    })),
    ...articleRoutes,
  ];
}
