import Link from "next/link";
import { ArrowRight, Star } from "@/components/public/Icons";
import { FadeIn } from "@/components/public/Motion";
import { instructorCards } from "@/lib/team-data";
import { breadcrumbSchema, JsonLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Driving Instructors Northampton",
  description: "Meet patient DVSA-approved driving instructors covering Northampton, Kettering, Wellingborough, Corby, Rushden, and nearby Northamptonshire areas.",
  path: "/instructors",
});
export const dynamic = "force-static";

export default function InstructorsPage() {
  return (
    <main className="flex-1 bg-white">
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Instructors", path: "/instructors" }])} />
      <section className="road-grid bg-slate-50 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <p className="font-display text-sm font-black uppercase tracking-[0.26em] text-teal-700">Meet the instructors</p>
            <h1 className="font-display mt-5 max-w-4xl text-balance text-5xl font-black tracking-[-0.04em] text-slate-950 sm:text-6xl">
              Patient coaching from instructors who know Northampton learners.
            </h1>
            <p className="mt-7 max-w-3xl text-lg leading-8 text-slate-700">
              The right instructor makes learning feel clearer. Our team keeps lessons calm, specific, and honest, with route choices that match your current stage.
            </p>
          </FadeIn>
        </div>
      </section>
      <section className="py-20">
        <div className="mx-auto grid max-w-7xl gap-5 px-4 sm:px-6 lg:grid-cols-3 lg:px-8">
          {instructorCards.map((instructor, index) => (
            <FadeIn key={instructor.name} delay={index * 0.06} className="rounded-lg border border-slate-200 bg-white p-7 shadow-[0_20px_70px_rgba(15,23,42,0.06)]">
              <div className="grid size-16 place-items-center rounded-lg bg-slate-950 text-xl font-black text-yellow-300">{instructor.initials}</div>
              <h2 className="mt-6 font-display text-2xl font-black tracking-[-0.03em] text-slate-950">{instructor.name}</h2>
              <p className="mt-1 text-sm font-black text-teal-700">{instructor.role}</p>
              <div className="mt-4 flex gap-1 text-yellow-400" role="img" aria-label="Five star student rating">
                {Array.from({ length: 5 }).map((_, star) => (
                  <Star key={star} className="size-4 fill-current" />
                ))}
              </div>
              <p className="mt-5 text-sm leading-7 text-slate-600">{instructor.detail}</p>
            </FadeIn>
          ))}
        </div>
      </section>
      <section className="bg-slate-950 py-16 text-white">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 px-4 sm:px-6 lg:flex-row lg:items-center lg:px-8">
          <div>
            <h2 className="font-display text-3xl font-black tracking-[-0.03em]">Want the right instructor match?</h2>
            <p className="mt-3 max-w-2xl text-slate-300">Tell us whether you prefer manual or automatic, your postcode, and what makes you nervous about driving.</p>
          </div>
          <Link href="/contact" className="inline-flex items-center justify-center gap-3 rounded-full bg-yellow-400 px-6 py-4 text-sm font-black text-slate-950">
            Get matched <ArrowRight className="size-4" />
          </Link>
        </div>
      </section>
    </main>
  );
}
