"use client";

import { useState } from "react";

export function ImageManager() {
  const [uploading, setUploading] = useState(false);
  const [imageUrl, setImageUrl] = useState("");
  const [message, setMessage] = useState("");

  async function upload(formData: FormData) {
    setUploading(true);
    setMessage("");
    const response = await fetch("/api/admin/upload", { method: "POST", body: formData });
    const payload = await response.json().catch(() => null);
    setUploading(false);

    if (response.ok) {
      setImageUrl(payload.secureUrl);
      setMessage("Image uploaded and ready to save.");
    } else {
      setMessage(payload?.error || "Upload failed.");
    }
  }

  async function save(formData: FormData) {
    const response = await fetch("/api/admin/gallery", {
      method: "POST",
      body: JSON.stringify(Object.fromEntries(formData)),
      headers: { "content-type": "application/json" },
    });
    setMessage(response.ok ? "Gallery image saved." : "Could not save gallery image.");
  }

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <form action={upload} className="grid gap-4 rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
        <label className="grid gap-2 text-sm font-semibold">
          Upload image
          <input type="file" name="file" accept="image/jpeg,image/png,image/webp,image/avif" required className="rounded-md border px-3 py-2" />
        </label>
        <p className="text-sm text-slate-600">Allowed: JPG, PNG, WebP, AVIF. Maximum file size: 4MB.</p>
        <button disabled={uploading} className="rounded-md bg-slate-950 px-5 py-3 text-sm font-black text-white disabled:opacity-60">
          {uploading ? "Uploading..." : "Upload to Cloudinary"}
        </button>
      </form>
      <form action={save} className="grid gap-4 rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
        <label className="grid gap-2 text-sm font-semibold">Title<input name="title" required className="rounded-md border px-3 py-2" /></label>
        <label className="grid gap-2 text-sm font-semibold">Alt text<input name="alt" required className="rounded-md border px-3 py-2" /></label>
        <label className="grid gap-2 text-sm font-semibold">Image URL<input name="imageUrl" required value={imageUrl} onChange={(e) => setImageUrl(e.target.value)} className="rounded-md border px-3 py-2" /></label>
        <label className="grid gap-2 text-sm font-semibold">Category<input name="category" required defaultValue="Learner success" className="rounded-md border px-3 py-2" /></label>
        <label className="flex items-center gap-2 text-sm font-semibold"><input name="published" type="checkbox" defaultChecked /> Published</label>
        <button className="rounded-md bg-yellow-400 px-5 py-3 text-sm font-black text-slate-950">Save gallery image</button>
        {message && <p className="text-sm font-semibold text-teal-800">{message}</p>}
      </form>
    </div>
  );
}
