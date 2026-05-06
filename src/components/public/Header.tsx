"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const nav = [
  ["About", "/about"],
  ["Lessons", "/lessons"],
  ["Pricing", "/pricing"],
  ["Instructors", "/instructors"],
  ["Articles", "/articles"],
  ["Gallery", "/gallery"],
  ["Contact", "/contact"],
];

export function Header() {
  const pathname = usePathname();
  if (pathname.startsWith("/admin")) return null;

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-5 px-4 py-3 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-3" aria-label="Apex Drive School home">
          <span className="grid size-10 place-items-center rounded-md bg-yellow-400 text-lg font-black text-slate-950">
            A
          </span>
          <span className="leading-tight">
            <span className="block text-base font-black text-slate-950">Apex Drive School</span>
            <span className="block text-xs font-semibold uppercase tracking-wide text-slate-600">Northampton</span>
          </span>
        </Link>
        <nav className="hidden items-center gap-6 text-sm font-semibold text-slate-700 lg:flex" aria-label="Main navigation">
          {nav.map(([label, href]) => (
            <Link key={href} href={href} className="hover:text-teal-700">
              {label}
            </Link>
          ))}
        </nav>
        <Link
          href="/contact"
          className="rounded-md bg-slate-950 px-4 py-2 text-sm font-bold text-white shadow-sm transition hover:bg-teal-800 focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:ring-offset-2"
        >
          Book a Lesson
        </Link>
      </div>
    </header>
  );
}
