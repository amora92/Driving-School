import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "@/components/public/Icons";
import { FadeIn } from "@/components/public/Motion";
import { lessonCards, serviceLandingPages } from "@/lib/lesson-data";
import { breadcrumbSchema, JsonLd, pageMetadata, serviceSchema } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Driving Lessons Northampton | Services",
  description: "Manual, automatic, refresher, test preparation, nervous driver support, and intensive driving lessons in Northampton and Northamptonshire.",
  path: "/lessons",
});
export const dynamic = "force-static";

export default function LessonsPage() {
  return (
    <main className="flex-1 bg-white">
      <JsonLd
        data={[
          breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Lessons", path: "/lessons" }]),
          serviceSchema({
            name: "Driving lessons in Northampton",
            description: "Manual, automatic, refresher, nervous driver, and intensive driving lessons across Northamptonshire.",
            path: "/lessons",
          }),
        ]}
      />
      <section className="road-grid bg-slate-50 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <p className="font-display text-sm font-black uppercase tracking-[0.26em] text-teal-700">Driving lessons Northampton</p>
            <h1 className="font-display mt-5 max-w-4xl text-balance text-5xl font-black tracking-[-0.04em] text-slate-950 sm:text-6xl">
              Lesson plans that match your confidence, not a template.
            </h1>
            <p className="mt-7 max-w-3xl text-lg leading-8 text-slate-700">
              Whether you are starting from zero, switching instructor, preparing for a test, or returning to driving after a break, we build the route around your current ability and the roads you actually use.
            </p>
          </FadeIn>
        </div>
      </section>
      <section className="py-20">
        <div className="mx-auto grid max-w-7xl gap-5 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          {lessonCards.map((lesson, index) => (
            <FadeIn key={lesson.title} delay={index * 0.06} className="rounded-lg border border-slate-200 bg-white p-7 shadow-[0_20px_70px_rgba(15,23,42,0.06)]">
              <div className="flex flex-col justify-between gap-5 sm:flex-row">
                <div>
                  <h2 className="font-display text-2xl font-black tracking-[-0.03em] text-slate-950">{lesson.title}</h2>
                  <p className="mt-4 text-sm leading-7 text-slate-600">{lesson.summary}</p>
                </div>
                <div className="shrink-0">
                  <p className="rounded-full bg-yellow-100 px-4 py-2 text-sm font-black text-slate-950">{lesson.price}</p>
                </div>
              </div>
              <div className="mt-6 grid gap-3 sm:grid-cols-3">
                {lesson.features.map((feature) => (
                  <p key={feature} className="flex items-center gap-2 text-sm font-bold text-slate-700"><CheckCircle2 className="size-4 text-teal-700" /> {feature}</p>
                ))}
              </div>
            </FadeIn>
          ))}
        </div>
      </section>
      <section className="road-grid bg-slate-50 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <h2 className="font-display text-4xl font-black tracking-[-0.03em] text-slate-950">Service-specific lesson pages</h2>
            <p className="mt-4 max-w-3xl text-lg leading-8 text-slate-600">
              Explore the lesson route that best matches your current concern, from manual control to intensive test preparation.
            </p>
          </FadeIn>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {serviceLandingPages.map((service) => (
              <Link key={service.slug} href={`/lessons/${service.slug}`} className="group rounded-lg border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-[0_20px_70px_rgba(15,23,42,0.08)]">
                <h3 className="text-lg font-black text-slate-950">{service.title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-600">{service.description}</p>
                <span className="mt-5 inline-flex items-center gap-2 text-sm font-black text-teal-800">Read more <ArrowRight className="size-4 transition group-hover:translate-x-1" /></span>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <section className="bg-slate-950 py-16 text-white">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 px-4 sm:px-6 lg:flex-row lg:items-center lg:px-8">
          <div>
            <h2 className="font-display text-3xl font-black tracking-[-0.03em]">Not sure which lesson type fits?</h2>
            <p className="mt-3 max-w-2xl text-slate-300">Tell us your experience and availability. We will recommend the simplest starting point.</p>
          </div>
          <Link href="/contact" className="inline-flex items-center justify-center gap-3 rounded-full bg-yellow-400 px-6 py-4 text-sm font-black text-slate-950">
            Ask about lessons <ArrowRight className="size-4" />
          </Link>
        </div>
      </section>
    </main>
  );
}
