import Link from "next/link";
import { Phone } from "./Icons";
import { MobileNav } from "./MobileNav";
import { MobileStickyCta } from "./MobileStickyCta";

export const navItems = [
  ["Lessons", "/lessons"],
  ["Pricing", "/pricing"],
  ["Instructors", "/instructors"],
  ["Articles", "/articles"],
  ["Areas", "/locations"],
  ["Gallery", "/gallery"],
  ["About", "/about"],
  ["Contact", "/contact"],
];

export function Header() {
  return (
    <>
      <header className="sticky top-0 z-50 border-b border-white/10 bg-slate-950/92 text-white shadow-[0_20px_70px_rgba(2,6,23,0.22)] backdrop-blur-xl">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-5 px-4 sm:px-6 lg:px-8">
          <Link href="/" className="group flex items-center gap-3">
            <span className="relative grid size-11 place-items-center overflow-hidden rounded-[0.9rem] bg-yellow-400 text-xl font-black text-slate-950 shadow-[0_14px_35px_rgba(250,204,21,0.24)]">
              <span className="absolute inset-x-2 bottom-2 h-1 rounded-full bg-slate-950" />
              <span className="relative">A</span>
            </span>
            <span className="leading-tight">
              <span className="block text-[0.98rem] font-black tracking-[0.14em]">APEX</span>
              <span className="block text-[0.66rem] font-bold uppercase tracking-[0.28em] text-slate-300">Drive School</span>
            </span>
          </Link>

          <nav className="hidden items-center gap-7 text-[0.82rem] font-bold text-slate-200 lg:flex" aria-label="Main navigation">
            {navItems.map(([label, href]) => (
              <Link key={href} href={href} className="relative py-2 transition hover:text-white">
                {label}
              </Link>
            ))}
          </nav>

          <div className="hidden items-center gap-4 lg:flex">
            <a href="tel:+441604123456" className="flex items-center gap-2 text-sm font-black text-white">
              <Phone className="size-4 text-yellow-300" aria-hidden />
              01604 123 456
            </a>
            <Link
              href="/contact"
              className="group inline-flex items-center justify-center rounded-full bg-yellow-400 px-5 py-3 text-sm font-black text-slate-950 shadow-[0_18px_45px_rgba(250,204,21,0.22)] transition hover:-translate-y-0.5 hover:bg-yellow-300"
            >
              Book a Lesson
            </Link>
          </div>

          <MobileNav items={navItems} />
        </div>
      </header>
      <MobileStickyCta />
    </>
  );
}
