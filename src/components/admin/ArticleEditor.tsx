"use client";

import { useMemo, useState } from "react";

type InitialArticle = {
  _id?: string;
  title?: string;
  slug?: string;
  excerpt?: string;
  body?: string;
  category?: string;
  tags?: string[];
  featuredImage?: string;
  published?: boolean;
  publishedAt?: string;
};

export function ArticleEditor({ initial }: { initial?: InitialArticle }) {
  const [body, setBody] = useState(initial?.body || "## Northampton driving advice\n\nWrite practical guidance for local learners.");
  const [status, setStatus] = useState("");

  const preview = useMemo(
    () => body.replace(/^### (.*$)/gim, "<h3>$1</h3>").replace(/^## (.*$)/gim, "<h2>$1</h2>").replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>").replace(/\n\n/g, "</p><p>"),
    [body],
  );

  async function submit(formData: FormData) {
    setStatus("Saving...");
    const payload = {
      title: formData.get("title"),
      slug: formData.get("slug"),
      excerpt: formData.get("excerpt"),
      body,
      category: formData.get("category"),
      tags: String(formData.get("tags") || "").split(",").map((tag) => tag.trim()).filter(Boolean),
      featuredImage: formData.get("featuredImage"),
      published: formData.get("published") === "on",
      publishedAt: formData.get("publishedAt"),
    };

    const url = initial?._id ? `/api/admin/articles/${initial._id}` : "/api/admin/articles";
    const response = await fetch(url, {
      method: initial?._id ? "PUT" : "POST",
      body: JSON.stringify(payload),
      headers: { "content-type": "application/json" },
    });

    setStatus(response.ok ? "Saved. You can preview the public article after publishing." : "Could not save. Check required fields.");
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
      <form action={submit} className="grid gap-4 rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
        <label className="grid gap-2 text-sm font-semibold">Title<input name="title" required defaultValue={initial?.title} className="rounded-md border px-3 py-2" /></label>
        <label className="grid gap-2 text-sm font-semibold">Slug<input name="slug" required defaultValue={initial?.slug} placeholder="learning-to-drive-in-northampton" className="rounded-md border px-3 py-2" /></label>
        <label className="grid gap-2 text-sm font-semibold">Excerpt<textarea name="excerpt" required rows={3} defaultValue={initial?.excerpt} className="rounded-md border px-3 py-2" /></label>
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="grid gap-2 text-sm font-semibold">Category<input name="category" required defaultValue={initial?.category || "Learner advice"} className="rounded-md border px-3 py-2" /></label>
          <label className="grid gap-2 text-sm font-semibold">Tags<input name="tags" defaultValue={initial?.tags?.join(", ")} className="rounded-md border px-3 py-2" /></label>
        </div>
        <label className="grid gap-2 text-sm font-semibold">Featured image URL<input name="featuredImage" defaultValue={initial?.featuredImage} className="rounded-md border px-3 py-2" /></label>
        <label className="grid gap-2 text-sm font-semibold">Markdown body<textarea value={body} onChange={(event) => setBody(event.target.value)} rows={14} className="rounded-md border px-3 py-2 font-mono text-sm" /></label>
        <div className="flex flex-wrap items-center justify-between gap-4">
          <label className="flex items-center gap-2 text-sm font-semibold"><input type="checkbox" name="published" defaultChecked={initial?.published} /> Published</label>
          <label className="grid gap-1 text-sm font-semibold">Publish date<input type="datetime-local" name="publishedAt" defaultValue={initial?.publishedAt?.slice(0, 16)} className="rounded-md border px-3 py-2" /></label>
        </div>
        <button className="rounded-md bg-slate-950 px-5 py-3 text-sm font-black text-white">Save article</button>
        {status && <p className="text-sm font-semibold text-teal-800">{status}</p>}
      </form>
      <aside className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
        <p className="mb-4 text-sm font-black uppercase tracking-wide text-slate-500">Preview</p>
        <article className="prose prose-slate max-w-none" dangerouslySetInnerHTML={{ __html: `<p>${preview}</p>` }} />
      </aside>
    </div>
  );
}
