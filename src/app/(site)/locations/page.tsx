import Link from "next/link";
import { ArrowRight, MapPin } from "@/components/public/Icons";
import { FadeIn } from "@/components/public/Motion";
import { breadcrumbSchema, JsonLd, pageMetadata } from "@/lib/seo";
import { locationPages } from "@/lib/location-data";

export const metadata = pageMetadata({
  title: "Driving Lessons Across Northamptonshire",
  description:
    "Local driving lessons across Northampton, Kettering, Corby, Wellingborough, Rushden, and wider Northamptonshire.",
  path: "/locations",
});
export const dynamic = "force-static";

export default function LocationsPage() {
  return (
    <main className="flex-1 bg-white">
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Locations", path: "/locations" }])} />
      <section className="road-grid bg-slate-50 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <p className="font-display text-sm font-black uppercase tracking-[0.26em] text-teal-700">Northamptonshire service areas</p>
            <h1 className="font-display mt-5 max-w-4xl text-balance text-5xl font-black tracking-[-0.04em] text-slate-950 sm:text-6xl">
              Local driving lessons planned around the roads near you.
            </h1>
            <p className="mt-7 max-w-3xl text-lg leading-8 text-slate-700">
              Every town has its own learner-driver pinch points. We plan lessons around your confidence, your pick-up location, and the type of roads you need to handle.
            </p>
          </FadeIn>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {locationPages.map((location, index) => (
              <FadeIn key={location.slug} delay={index * 0.04}>
                <Link href={`/locations/${location.slug}`} className="group block rounded-lg border border-slate-200 bg-white p-6 shadow-[0_20px_70px_rgba(15,23,42,0.06)] transition hover:-translate-y-1">
                  <MapPin className="size-7 text-teal-700" aria-hidden />
                  <h2 className="mt-5 text-xl font-black text-slate-950">{location.title}</h2>
                  <p className="mt-3 text-sm leading-7 text-slate-600">{location.description}</p>
                  <span className="mt-5 inline-flex items-center gap-2 text-sm font-black text-teal-800">
                    View area guide <ArrowRight className="size-4 transition group-hover:translate-x-1" />
                  </span>
                </Link>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
