import Image from "next/image";
import { collections, getDb } from "@/lib/mongodb";
import type { GalleryImage } from "@/lib/types";

export const metadata = { title: "Gallery" };
export const dynamic = "force-dynamic";

async function getImages() {
  try {
    const db = await getDb();
    return db.collection<GalleryImage>(collections.gallery).find({ published: true }).sort({ createdAt: -1 }).limit(36).toArray();
  } catch {
    return [];
  }
}

export default async function GalleryPage() {
  const images = await getImages();

  return (
    <main className="mx-auto max-w-7xl flex-1 px-4 py-14 sm:px-6 lg:px-8">
      <h1 className="text-4xl font-black text-slate-950">Gallery</h1>
      <p className="mt-4 max-w-3xl text-lg leading-8 text-slate-700">Learner success images and school updates managed by admins only.</p>
      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {images.length ? images.map((image) => (
          <figure key={image.imageUrl} className="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm">
            <Image src={image.imageUrl} alt={image.alt} width={900} height={650} className="aspect-[4/3] w-full object-cover" />
            <figcaption className="p-4 text-sm font-bold text-slate-700">{image.title}</figcaption>
          </figure>
        )) : (
          <div className="rounded-lg border border-dashed border-slate-300 p-8 text-slate-600">Admin-uploaded images will appear here after Cloudinary is configured.</div>
        )}
      </div>
    </main>
  );
}
