import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CheckCircle2, MapPin } from "@/components/public/Icons";
import { FadeIn } from "@/components/public/Motion";
import { serviceLandingPages } from "@/lib/lesson-data";
import { locationPages } from "@/lib/location-data";
import { breadcrumbSchema, JsonLd, pageMetadata, serviceSchema } from "@/lib/seo";

export function generateStaticParams() {
  return locationPages.map((location) => ({ slug: location.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const location = locationPages.find((item) => item.slug === slug);
  if (!location) return {};

  return pageMetadata({
    title: location.title,
    description: location.description,
    path: `/locations/${location.slug}`,
  });
}

export default async function LocationPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const location = locationPages.find((item) => item.slug === slug);
  if (!location) notFound();

  return (
    <main className="flex-1 bg-white">
      <JsonLd
        data={[
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Locations", path: "/locations" },
            { name: location.area, path: `/locations/${location.slug}` },
          ]),
          serviceSchema({
            name: location.title,
            description: location.description,
            path: `/locations/${location.slug}`,
            areaServed: location.area,
          }),
        ]}
      />
      <section className="road-grid bg-slate-50 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <p className="font-display text-sm font-black uppercase tracking-[0.26em] text-teal-700">Driving lessons in {location.area}</p>
            <h1 className="font-display mt-5 max-w-4xl text-balance text-5xl font-black tracking-[-0.04em] text-slate-950 sm:text-6xl">
              {location.title}
            </h1>
            <p className="mt-7 max-w-3xl text-lg leading-8 text-slate-700">{location.intro}</p>
          </FadeIn>
        </div>
      </section>
      <section className="py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
          <FadeIn className="rounded-lg border border-slate-200 bg-white p-7 shadow-[0_20px_70px_rgba(15,23,42,0.06)]">
            <MapPin className="size-8 text-teal-700" aria-hidden />
            <h2 className="mt-5 font-display text-3xl font-black tracking-[-0.03em] text-slate-950">Local test-centre context</h2>
            <p className="mt-4 text-sm leading-7 text-slate-600">{location.testCentre}</p>
            <p className="mt-4 text-sm leading-7 text-slate-600">
              We do not teach learners to memorise routes. We use local roads to build the judgement examiners expect: safe observations, lane discipline, speed choice, and calm decisions when traffic changes.
            </p>
          </FadeIn>
          <FadeIn delay={0.08} className="rounded-lg bg-slate-950 p-7 text-white shadow-[0_24px_80px_rgba(2,6,23,0.22)]">
            <h2 className="font-display text-3xl font-black tracking-[-0.03em]">What we practise around {location.area}</h2>
            <div className="mt-6 grid gap-3">
              {location.roads.map((road) => (
                <p key={road} className="flex items-start gap-3 text-sm font-bold text-slate-200">
                  <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-yellow-300" />
                  {road}
                </p>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>
      <section className="road-grid bg-slate-50 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <h2 className="font-display text-4xl font-black tracking-[-0.03em] text-slate-950">Lesson options in {location.area}</h2>
            <p className="mt-4 max-w-3xl text-lg leading-8 text-slate-600">Pick the route that fits your current stage, then send your postcode so we can confirm availability.</p>
          </FadeIn>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {serviceLandingPages.slice(0, 5).map((service) => (
              <Link key={service.slug} href={`/lessons/${service.slug}`} className="group rounded-lg border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1">
                <h3 className="text-lg font-black text-slate-950">{service.title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-600">{service.description}</p>
                <span className="mt-5 inline-flex items-center gap-2 text-sm font-black text-teal-800">Explore lesson type <ArrowRight className="size-4 transition group-hover:translate-x-1" /></span>
              </Link>
            ))}
          </div>
          <Link href="/contact" className="mt-10 inline-flex items-center justify-center gap-3 rounded-full bg-yellow-400 px-6 py-4 text-sm font-black text-slate-950">
            Check {location.area} availability <ArrowRight className="size-4" />
          </Link>
        </div>
      </section>
    </main>
  );
}
