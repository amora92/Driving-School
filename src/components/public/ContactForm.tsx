"use client";

import { useState } from "react";

export function ContactForm() {
  const [state, setState] = useState<"idle" | "loading" | "sent" | "error">("idle");
  const [error, setError] = useState("");

  async function submit(formData: FormData) {
    setState("loading");
    setError("");

    const response = await fetch("/api/contact", {
      method: "POST",
      body: JSON.stringify(Object.fromEntries(formData)),
      headers: { "content-type": "application/json" },
    });

    if (response.ok) {
      setState("sent");
    } else {
      const payload = await response.json().catch(() => null);
      setError(payload?.error || "Could not send your enquiry. Please call us instead.");
      setState("error");
    }
  }

  return (
    <form action={submit} className="grid gap-4 rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
      <input className="hidden" name="company" tabIndex={-1} autoComplete="off" />
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="grid gap-2 text-sm font-semibold text-slate-800">
          Name
          <input required name="name" className="rounded-md border border-slate-300 px-3 py-2" />
        </label>
        <label className="grid gap-2 text-sm font-semibold text-slate-800">
          Email
          <input required type="email" name="email" className="rounded-md border border-slate-300 px-3 py-2" />
        </label>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="grid gap-2 text-sm font-semibold text-slate-800">
          Phone
          <input name="phone" className="rounded-md border border-slate-300 px-3 py-2" />
        </label>
        <label className="grid gap-2 text-sm font-semibold text-slate-800">
          Postcode
          <input name="postcode" className="rounded-md border border-slate-300 px-3 py-2" placeholder="NN1" />
        </label>
      </div>
      <label className="grid gap-2 text-sm font-semibold text-slate-800">
        Lesson type
        <select name="lessonType" className="rounded-md border border-slate-300 px-3 py-2">
          <option>Beginner lessons</option>
          <option>Automatic lessons</option>
          <option>Manual lessons</option>
          <option>Refresher lessons</option>
          <option>Intensive course</option>
        </select>
      </label>
      <label className="grid gap-2 text-sm font-semibold text-slate-800">
        Message
        <textarea required name="message" rows={5} className="rounded-md border border-slate-300 px-3 py-2" />
      </label>
      <button
        disabled={state === "loading" || state === "sent"}
        className="rounded-md bg-yellow-400 px-5 py-3 text-sm font-black text-slate-950 transition hover:bg-yellow-300 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {state === "loading" ? "Sending..." : state === "sent" ? "Enquiry sent" : "Send enquiry"}
      </button>
      {state === "error" && <p className="text-sm font-semibold text-red-700">{error}</p>}
      {state === "sent" && <p className="text-sm font-semibold text-teal-800">Thanks. The team will reply shortly.</p>}
    </form>
  );
}
