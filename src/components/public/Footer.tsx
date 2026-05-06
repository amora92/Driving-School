"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { serviceAreas } from "@/lib/sample-data";

export function Footer() {
  const pathname = usePathname();
  if (pathname.startsWith("/admin")) return null;

  return (
    <footer className="border-t border-slate-200 bg-slate-950 text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[1.2fr_1fr_1fr] lg:px-8">
        <div>
          <p className="text-xl font-black">Apex Drive School</p>
          <p className="mt-3 max-w-md text-sm leading-6 text-slate-300">
            Independent Northampton driving lessons for manual, automatic, refresher, and intensive learners.
          </p>
          <p className="mt-5 text-sm text-slate-300">
            <a href="tel:+441604000000" className="font-bold text-white">01604 000000</a>
            <span className="mx-2 text-slate-500">|</span>
            <a href="mailto:hello@apexdriveschool.co.uk" className="font-bold text-white">hello@apexdriveschool.co.uk</a>
          </p>
        </div>
        <div>
          <p className="text-sm font-bold uppercase tracking-wide text-yellow-300">Service areas</p>
          <ul className="mt-4 grid grid-cols-2 gap-2 text-sm text-slate-300">
            {serviceAreas.map((area) => (
              <li key={area}>{area}</li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-sm font-bold uppercase tracking-wide text-yellow-300">Useful links</p>
          <ul className="mt-4 space-y-2 text-sm text-slate-300">
            <li><Link href="/pricing">Pricing</Link></li>
            <li><Link href="/articles">Articles and news</Link></li>
            <li><Link href="/contact">Contact</Link></li>
            <li><Link href="/admin/login">Admin login</Link></li>
            <li><Link href="/privacy">Privacy policy</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 px-4 py-5 text-center text-xs text-slate-400">
        © {new Date().getFullYear()} Apex Drive School. Replace placeholder contact details before launch.
      </div>
    </footer>
  );
}
