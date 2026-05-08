import Image from "next/image";
import { Camera, CheckCircle2 } from "@/components/public/Icons";
import { FadeIn } from "@/components/public/Motion";
import { shouldReadPublicDb } from "@/lib/dev-flags";
import { breadcrumbSchema, JsonLd, pageMetadata } from "@/lib/seo";
import type { GalleryImage } from "@/lib/types";

export const metadata = pageMetadata({
  title: "Driving School Gallery",
  description: "Apex Drive School gallery for learner success, local driving lessons, and Northamptonshire driving school updates.",
  path: "/gallery",
});
export const revalidate = 300;
export const dynamic = "force-static";

type GalleryImagePreview = Pick<GalleryImage, "title" | "alt" | "imageUrl">;

async function getImages() {
  if (!shouldReadPublicDb()) return [];

  try {
    const { collections, getDb, PUBLIC_LIST_TIMEOUT_MS, withTimeout } = await import("@/lib/mongodb");
    return await withTimeout(
      getDb().then((db) =>
        db
          .collection<GalleryImage>(collections.gallery)
          .find({ published: true })
          .project<GalleryImagePreview>({ title: 1, alt: 1, imageUrl: 1 })
          .sort({ createdAt: -1 })
          .limit(36)
          .toArray(),
      ),
      PUBLIC_LIST_TIMEOUT_MS,
    );
  } catch {
    return [];
  }
}

export default async function GalleryPage() {
  const images = await getImages();

  return (
    <main className="flex-1 bg-white">
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Gallery", path: "/gallery" }])} />
      <section className="road-grid bg-slate-50 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <p className="font-display text-sm font-black uppercase tracking-[0.26em] text-teal-700">Gallery</p>
            <h1 className="font-display mt-5 max-w-4xl text-balance text-5xl font-black tracking-[-0.04em] text-slate-950 sm:text-6xl">
              Learner wins, lesson moments, and life on Northampton roads.
            </h1>
            <p className="mt-7 max-w-3xl text-lg leading-8 text-slate-700">
              Gallery images are published by the admin team only, so this section stays focused on real school updates rather than public uploads.
            </p>
          </FadeIn>
        </div>
      </section>
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {images.length ? (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {images.map((image, index) => (
                <FadeIn key={image.imageUrl} delay={index * 0.04}>
                  <figure className="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-[0_20px_70px_rgba(15,23,42,0.06)]">
                    <Image
                      src={image.imageUrl}
                      alt={image.alt}
                      width={900}
                      height={650}
                      sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                      className="aspect-[4/3] w-full object-cover transition duration-500 hover:scale-[1.03]"
                    />
                    <figcaption className="p-4 text-sm font-black text-slate-800">{image.title}</figcaption>
                  </figure>
                </FadeIn>
              ))}
            </div>
          ) : (
            <FadeIn className="grid gap-8 rounded-lg border border-dashed border-slate-300 bg-slate-50 p-8 md:grid-cols-[auto_1fr] md:items-center">
              <div className="grid size-16 place-items-center rounded-lg bg-slate-950 text-yellow-300">
                <Camera className="size-8" />
              </div>
              <div>
                <h2 className="font-display text-2xl font-black tracking-[-0.03em] text-slate-950">Admin-published gallery images will appear here.</h2>
                <p className="mt-3 text-sm leading-7 text-slate-600">
                  Once Cloudinary is configured, admins can upload learner success images, car photos, and local school updates from the dashboard.
                </p>
                <p className="mt-4 flex items-center gap-2 text-sm font-bold text-teal-800"><CheckCircle2 className="size-4" /> Public users cannot upload gallery images.</p>
              </div>
            </FadeIn>
          )}
        </div>
      </section>
    </main>
  );
}
