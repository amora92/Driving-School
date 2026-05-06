import { AdminShell } from "@/components/admin/AdminShell";
import { collections, getDb } from "@/lib/mongodb";
import type { ContactMessage } from "@/lib/types";

export const dynamic = "force-dynamic";

export default async function MessagesPage() {
  const db = await getDb();
  const messages = await db.collection<ContactMessage>(collections.contactMessages).find().sort({ createdAt: -1 }).limit(50).toArray();

  return (
    <AdminShell>
      <h1 className="text-3xl font-black">Contact enquiries</h1>
      <div className="mt-6 grid gap-4">
        {messages.map((message) => (
          <article key={message.email + message.createdAt.toISOString()} className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex flex-col justify-between gap-2 sm:flex-row">
              <h2 className="font-black">{message.name}</h2>
              <p className="text-sm text-slate-500">{message.createdAt.toLocaleString("en-GB")}</p>
            </div>
            <p className="mt-2 text-sm text-slate-600">{message.email} {message.phone ? `· ${message.phone}` : ""} {message.postcode ? `· ${message.postcode}` : ""}</p>
            <p className="mt-4 leading-7 text-slate-700">{message.message}</p>
          </article>
        ))}
      </div>
    </AdminShell>
  );
}
