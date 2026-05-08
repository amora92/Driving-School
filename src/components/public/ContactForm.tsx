"use client";

import { useState } from "react";
import { ArrowRight } from "./Icons";

const inputClass =
  "rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-950 shadow-sm transition placeholder:text-slate-400 focus:border-teal-700 focus:outline-none focus:ring-4 focus:ring-teal-700/10";

export function ContactForm() {
  const [state, setState] = useState<"idle" | "loading" | "sent" | "error">("idle");
  const [error, setError] = useState("");
  const isLocked = state === "loading" || state === "sent";

  async function submit(formData: FormData) {
    if (isLocked) return;

    setState("loading");
    setError("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        body: JSON.stringify(Object.fromEntries(formData)),
        headers: { "content-type": "application/json" },
      });

      if (response.ok) {
        setState("sent");
        return;
      }

      const payload = await response.json().catch(() => null);
      setError(payload?.error || "Could not send your enquiry. Please call us instead.");
      setState("error");
    } catch {
      setError("Could not send your enquiry. Please call us instead.");
      setState("error");
    }
  }

  return (
    <form action={submit} aria-busy={state === "loading"} className="grid gap-5 rounded-lg border border-slate-200 bg-white p-5 shadow-[0_24px_80px_rgba(15,23,42,0.08)] sm:p-7">
      <input className="hidden" name="company" tabIndex={-1} autoComplete="off" />
      <div>
        <h3 className="font-display text-2xl font-black tracking-[-0.03em] text-slate-950">Tell us what you need.</h3>
        <p className="mt-2 text-sm leading-6 text-slate-600">A real person will reply with availability, lesson options, and the most sensible next step.</p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="grid gap-2 text-xs font-black uppercase tracking-[0.18em] text-slate-500">
          Name
          <input required name="name" className={inputClass} placeholder="Your name" />
        </label>
        <label className="grid gap-2 text-xs font-black uppercase tracking-[0.18em] text-slate-500">
          Email
          <input required type="email" name="email" className={inputClass} placeholder="you@example.com" />
        </label>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="grid gap-2 text-xs font-black uppercase tracking-[0.18em] text-slate-500">
          Phone
          <input name="phone" className={inputClass} placeholder="Best number" />
        </label>
        <label className="grid gap-2 text-xs font-black uppercase tracking-[0.18em] text-slate-500">
          Postcode
          <input name="postcode" className={inputClass} placeholder="NN1" />
        </label>
      </div>
      <label className="grid gap-2 text-xs font-black uppercase tracking-[0.18em] text-slate-500">
        Lesson type
        <select name="lessonType" className={inputClass} defaultValue="Beginner lessons">
          <option>Beginner lessons</option>
          <option>Automatic lessons</option>
          <option>Manual lessons</option>
          <option>Refresher lessons</option>
          <option>Intensive course</option>
          <option>Test preparation</option>
        </select>
      </label>
      <label className="grid gap-2 text-xs font-black uppercase tracking-[0.18em] text-slate-500">
        Message
        <textarea required name="message" rows={5} className={inputClass} placeholder="Tell us your experience, availability, and where you would like to be picked up." />
      </label>
      <button
        disabled={isLocked}
        className="group inline-flex items-center justify-center gap-3 rounded-full bg-slate-950 px-6 py-4 text-sm font-black text-white transition hover:-translate-y-0.5 hover:bg-teal-800 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {state === "loading" ? "Sending..." : state === "sent" ? "Enquiry sent" : "Send enquiry"}
        <ArrowRight className="size-4 transition group-hover:translate-x-1" />
      </button>
      {state === "error" && <p role="alert" className="text-sm font-bold text-red-700">{error}</p>}
      {state === "sent" && <p role="status" className="text-sm font-bold text-teal-800">Thanks. The team will reply shortly.</p>}
      <p className="text-xs leading-5 text-slate-500">No public accounts, comments, or uploads are created from this form. It only sends your enquiry to the admin team.</p>
    </form>
  );
}
