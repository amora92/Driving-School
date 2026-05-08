import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CheckCircle2 } from "@/components/public/Icons";
import { FadeIn } from "@/components/public/Motion";
import { serviceLandingPages } from "@/lib/lesson-data";
import { locationPages } from "@/lib/location-data";
import { breadcrumbSchema, faqSchema, JsonLd, pageMetadata, serviceSchema } from "@/lib/seo";

const serviceFaqs = [
  {
    question: "Can I start with one assessment lesson?",
    answer:
      "Yes. An assessment lesson is often the simplest way to understand your current level, likely lesson plan, and whether your target test date is realistic.",
  },
  {
    question: "Do you help with test nerves?",
    answer:
      "Yes. We use mock-test style drives, clear feedback, and repeated practice on the skills that usually trigger nerves, such as roundabouts, independent driving, and manoeuvres.",
  },
  {
    question: "Can lessons include Northamptonshire test-centre preparation?",
    answer:
      "Yes. We can plan sessions around Northampton, Kettering, Wellingborough, and nearby route styles while keeping the focus on safe driving rather than route memorisation.",
  },
];

export function generateStaticParams() {
  return serviceLandingPages.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = serviceLandingPages.find((item) => item.slug === slug);
  if (!service) return {};

  return pageMetadata({
    title: service.title,
    description: service.description,
    path: `/lessons/${service.slug}`,
  });
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = serviceLandingPages.find((item) => item.slug === slug);
  if (!service) notFound();

  return (
    <main className="flex-1 bg-white">
      <JsonLd
        data={[
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Lessons", path: "/lessons" },
            { name: service.title, path: `/lessons/${service.slug}` },
          ]),
          serviceSchema({
            name: service.title,
            description: service.description,
            path: `/lessons/${service.slug}`,
          }),
          faqSchema(serviceFaqs),
        ]}
      />
      <section className="road-grid bg-slate-50 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <p className="font-display text-sm font-black uppercase tracking-[0.26em] text-teal-700">Driving lesson service</p>
            <h1 className="font-display mt-5 max-w-4xl text-balance text-5xl font-black tracking-[-0.04em] text-slate-950 sm:text-6xl">
              {service.title}
            </h1>
            <p className="mt-7 max-w-3xl text-lg leading-8 text-slate-700">{service.intro}</p>
          </FadeIn>
        </div>
      </section>
      <section className="py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[1fr_0.9fr] lg:px-8">
          <FadeIn className="rounded-lg border border-slate-200 bg-white p-7 shadow-[0_20px_70px_rgba(15,23,42,0.06)]">
            <h2 className="font-display text-3xl font-black tracking-[-0.03em] text-slate-950">Common learner concerns we work on</h2>
            <div className="mt-6 grid gap-3">
              {service.concerns.map((concern) => (
                <p key={concern} className="flex items-start gap-3 text-sm font-bold text-slate-700">
                  <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-teal-700" />
                  {concern}
                </p>
              ))}
            </div>
          </FadeIn>
          <FadeIn delay={0.08} className="rounded-lg bg-slate-950 p-7 text-white shadow-[0_24px_80px_rgba(2,6,23,0.22)]">
            <h2 className="font-display text-3xl font-black tracking-[-0.03em]">Available across Northamptonshire</h2>
            <p className="mt-4 text-sm leading-7 text-slate-300">
              Lessons can be planned around Northampton, Kettering, Corby, Wellingborough, Rushden, and nearby NN postcodes depending on diary availability.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {locationPages.slice(0, 6).map((location) => (
                <Link key={location.slug} href={`/locations/${location.slug}`} className="rounded-full border border-white/15 px-3 py-2 text-xs font-black text-slate-200 hover:border-yellow-300 hover:text-yellow-300">
                  {location.area}
                </Link>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>
      <section className="road-grid bg-slate-50 py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <h2 className="font-display text-4xl font-black tracking-[-0.03em] text-slate-950">Questions about {service.title.toLowerCase()}</h2>
          </FadeIn>
          <div className="mt-8 grid gap-4">
            {serviceFaqs.map((item) => (
              <FadeIn key={item.question} className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
                <h3 className="text-lg font-black text-slate-950">{item.question}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-600">{item.answer}</p>
              </FadeIn>
            ))}
          </div>
          <Link href="/contact" className="mt-10 inline-flex items-center justify-center gap-3 rounded-full bg-yellow-400 px-6 py-4 text-sm font-black text-slate-950">
            Ask about availability <ArrowRight className="size-4" />
          </Link>
        </div>
      </section>
    </main>
  );
}
