import Link from "next/link";
import { Facebook, Instagram, Youtube } from "./Icons";
import { serviceAreas } from "@/lib/location-data";
import { site } from "@/lib/site";

function TikTokIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className} fill="none">
      <path
        d="M14.25 3.25v10.1a4.65 4.65 0 1 1-4.65-4.65c.36 0 .7.04 1.03.12v2.85a1.88 1.88 0 1 0 .84 1.56V3.25h2.78Z"
        fill="currentColor"
      />
      <path
        d="M14.2 3.25c.5 2.85 2.12 4.62 4.8 5.22v2.88c-1.87-.17-3.46-.88-4.8-2.14V3.25Z"
        fill="currentColor"
      />
    </svg>
  );
}

const socialLinks = [
  { label: "YouTube", href: site.socialLinks.youtube, Icon: Youtube },
  { label: "Facebook", href: site.socialLinks.facebook, Icon: Facebook },
  { label: "TikTok", href: site.socialLinks.tiktok, Icon: TikTokIcon },
  { label: "Instagram", href: site.socialLinks.instagram, Icon: Instagram },
];

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-slate-950 pb-20 text-white md:pb-0">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-yellow-300/70 to-transparent" />
      <div className="absolute -right-32 top-20 size-80 rounded-full bg-teal-500/10 blur-3xl" />
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[1.2fr_1fr_0.9fr] lg:px-8">
        <div>
          <div className="flex items-center gap-3">
            <span className="grid size-11 place-items-center rounded-[0.9rem] bg-yellow-400 text-xl font-black text-slate-950">A</span>
            <div>
              <p className="text-lg font-black tracking-[0.14em]">APEX</p>
              <p className="text-xs font-bold uppercase tracking-[0.28em] text-slate-400">Drive School</p>
            </div>
          </div>
          <p className="mt-5 max-w-md text-sm leading-7 text-slate-300">
            Premium manual, automatic, refresher, and intensive driving lessons across Northampton and selected Northamptonshire areas.
          </p>
          <p className="mt-6 text-sm text-slate-300">
            <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="font-black text-white">{site.displayPhone}</a>
            <span className="mx-2 text-slate-600">|</span>
            <a href={`mailto:${site.email}`} className="font-black text-white">{site.email}</a>
          </p>
        </div>

        <div>
          <p className="text-xs font-black uppercase tracking-[0.24em] text-yellow-300">Service areas</p>
          <ul className="mt-5 grid grid-cols-2 gap-2 text-sm text-slate-300">
            {serviceAreas.slice(0, 8).map((area) => (
              <li key={area.area}>{area.area}</li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-xs font-black uppercase tracking-[0.24em] text-yellow-300">Useful links</p>
          <ul className="mt-5 space-y-3 text-sm text-slate-300">
            <li><Link href="/pricing" className="hover:text-white">Pricing</Link></li>
            <li><Link href="/locations" className="hover:text-white">Service areas</Link></li>
            <li><Link href="/articles" className="hover:text-white">Driving advice</Link></li>
            <li><Link href="/contact" className="hover:text-white">Contact</Link></li>
            <li><Link href="/privacy" className="hover:text-white">Privacy policy</Link></li>
          </ul>
          <div className="mt-8">
            <p className="text-xs font-black uppercase tracking-[0.24em] text-yellow-300">Follow us</p>
            <div className="mt-4 flex flex-wrap gap-3">
              {socialLinks.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel={href.startsWith("http") ? "noreferrer" : undefined}
                  aria-label={`${label} social profile`}
                  className="grid size-10 place-items-center rounded-full border border-white/15 bg-white/[0.06] text-slate-200 transition hover:-translate-y-0.5 hover:border-yellow-300/60 hover:text-yellow-300"
                >
                  <Icon className="size-5" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10 px-4 py-5 text-center text-xs text-slate-400">
        &copy; {new Date().getFullYear()} Apex Drive School. All rights reserved.
      </div>
    </footer>
  );
}
