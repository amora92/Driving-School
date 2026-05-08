"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "./Icons";

export function MobileNav({ items }: { items: string[][] }) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        className="grid size-11 place-items-center rounded-full border border-white/15 text-white lg:hidden"
        aria-expanded={open}
        aria-label="Toggle navigation"
      >
        {open ? <X className="size-5" /> : <Menu className="size-5" />}
      </button>

      {open && (
        <div className="absolute inset-x-0 top-20 border-t border-white/10 bg-slate-950 px-4 py-5 shadow-2xl lg:hidden">
          <nav className="mx-auto grid max-w-7xl gap-1" aria-label="Mobile navigation">
            {items.map(([label, href]) => (
              <Link
                key={href}
                href={href}
                onClick={() => setOpen(false)}
                className="rounded-2xl px-4 py-3 text-base font-bold text-slate-100 hover:bg-white/10"
              >
                {label}
              </Link>
            ))}
            <Link href="/contact" onClick={() => setOpen(false)} className="mt-3 rounded-full bg-yellow-400 px-4 py-3 text-center text-sm font-black text-slate-950">
              Book a Lesson
            </Link>
          </nav>
        </div>
      )}
    </>
  );
}
