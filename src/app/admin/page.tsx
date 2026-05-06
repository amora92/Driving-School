import Link from "next/link";
import { AdminShell } from "@/components/admin/AdminShell";
import { collections, getDb } from "@/lib/mongodb";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const db = await getDb();
  const [articles, images, messages] = await Promise.all([
    db.collection(collections.articles).countDocuments(),
    db.collection(collections.gallery).countDocuments(),
    db.collection(collections.contactMessages).countDocuments({ status: "new" }),
  ]);

  return (
    <AdminShell>
      <h1 className="text-3xl font-black text-slate-950">Dashboard</h1>
      <div className="mt-8 grid gap-5 md:grid-cols-3">
        {[
          ["Articles", articles, "/admin/articles"],
          ["Gallery images", images, "/admin/gallery"],
          ["New enquiries", messages, "/admin/messages"],
        ].map(([label, value, href]) => (
          <Link key={String(label)} href={String(href)} className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
            <p className="text-sm font-black uppercase tracking-wide text-slate-500">{label}</p>
            <p className="mt-3 text-4xl font-black text-slate-950">{String(value)}</p>
          </Link>
        ))}
      </div>
    </AdminShell>
  );
}
