import Image from "next/image";
import { AdminShell } from "@/components/admin/AdminShell";
import { ImageManager } from "@/components/admin/ImageManager";
import { collections, getDb } from "@/lib/mongodb";
import type { GalleryImage } from "@/lib/types";

export const dynamic = "force-dynamic";

type AdminGalleryListItem = Pick<GalleryImage, "title" | "alt" | "imageUrl" | "createdAt">;

export default async function AdminGalleryPage() {
  const db = await getDb();
  const images = await db
    .collection<GalleryImage>(collections.gallery)
    .find()
    .project<AdminGalleryListItem>({ title: 1, alt: 1, imageUrl: 1, createdAt: 1 })
    .sort({ createdAt: -1 })
    .limit(96)
    .toArray();

  return (
    <AdminShell>
      <h1 className="mb-6 text-3xl font-black">Gallery management</h1>
      <ImageManager />
      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {images.map((image) => (
          <figure key={image.imageUrl} className="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm">
            <Image
              src={image.imageUrl}
              alt={image.alt}
              width={500}
              height={375}
              sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
              className="aspect-[4/3] w-full object-cover"
            />
            <figcaption className="p-3 text-sm font-bold">{image.title}</figcaption>
          </figure>
        ))}
      </div>
    </AdminShell>
  );
}
