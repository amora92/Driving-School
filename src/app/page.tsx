import Link from "next/link";
import { CheckCircle2, MapPin, ShieldCheck, Star, Timer } from "lucide-react";
import { instructorCards, lessonCards, serviceAreas } from "@/lib/sample-data";

export default function Home() {
  return (
    <main className="flex-1">
      <section className="bg-white">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:px-8 lg:py-20">
          <div>
            <h1 className="max-w-3xl text-4xl font-black tracking-tight text-slate-950 sm:text-5xl lg:text-6xl">
              Driving lessons in Northampton that build calm, capable drivers.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-700">
              Learn with DVSA-approved instructors who know Northampton roads, test routes, roundabouts, and the confidence gaps that hold learners back.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href="/contact" className="rounded-md bg-yellow-400 px-6 py-3 text-center text-sm font-black text-slate-950 shadow-sm hover:bg-yellow-300">
                Book a Lesson
              </Link>
              <Link href="/pricing" className="rounded-md border border-slate-300 px-6 py-3 text-center text-sm font-black text-slate-950 hover:border-teal-700">
                View Prices
              </Link>
            </div>
            <dl className="mt-10 grid gap-4 sm:grid-cols-3">
              {[
                ["4.9/5", "learner rating"],
                ["NN1-NN7", "local coverage"],
                ["Manual + auto", "lesson options"],
              ].map(([value, label]) => (
                <div key={label} className="border-l-4 border-yellow-400 pl-4">
                  <dt className="text-2xl font-black text-slate-950">{value}</dt>
                  <dd className="text-sm font-semibold text-slate-600">{label}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="relative min-h-[440px] overflow-hidden rounded-lg bg-slate-900 p-6 text-white shadow-2xl">
            <div className="absolute inset-0 bg-[linear-gradient(135deg,#0f172a_0%,#134e4a_58%,#facc15_58%,#facc15_64%,#ffffff_64%)]" />
            <div className="relative grid h-full content-end">
              <div className="rounded-lg bg-white p-5 text-slate-950 shadow-xl">
                <p className="text-sm font-black uppercase tracking-wide text-teal-700">Next available spaces</p>
                <div className="mt-4 grid gap-3">
                  {["Beginner manual - Duston", "Automatic refresher - Abington", "Intensive assessment - Northampton"].map((item) => (
                    <div key={item} className="flex items-center justify-between gap-4 rounded-md border border-slate-200 p-3">
                      <span className="text-sm font-bold">{item}</span>
                      <span className="rounded bg-yellow-100 px-2 py-1 text-xs font-black">This week</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-slate-200 bg-slate-50">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 py-12 sm:px-6 md:grid-cols-3 lg:px-8">
          {[
            [ShieldCheck, "Patient DVSA-approved instructors", "Supportive coaching for nervous learners and test-ready drivers."],
            [MapPin, "Northampton road knowledge", "Practice on real local routes, town-centre traffic, and complex roundabouts."],
            [Timer, "Flexible lesson planning", "Weekly lessons, semi-intensive blocks, and refresher sessions around your schedule."],
          ].map(([Icon, title, copy]) => (
            <article key={String(title)} className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
              <Icon className="size-7 text-teal-700" aria-hidden />
              <h2 className="mt-4 text-lg font-black text-slate-950">{String(title)}</h2>
              <p className="mt-2 text-sm leading-6 text-slate-600">{String(copy)}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h2 className="text-3xl font-black text-slate-950">Lessons for Northampton learners</h2>
            <p className="mt-3 max-w-2xl text-slate-600">Choose a lesson style that fits your driving stage, confidence level, and test goal.</p>
          </div>
          <Link href="/lessons" className="font-black text-teal-800">Explore lessons</Link>
        </div>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {lessonCards.map((lesson) => (
            <article key={lesson.title} className="rounded-lg border border-slate-200 p-6 shadow-sm">
              <h3 className="text-xl font-black">{lesson.title}</h3>
              <p className="mt-3 text-sm leading-6 text-slate-600">{lesson.summary}</p>
              <p className="mt-5 text-sm font-black text-slate-950">{lesson.price}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-teal-900 text-white">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div>
            <h2 className="text-3xl font-black">Local instructors, practical standards.</h2>
            <p className="mt-4 text-teal-50">Every lesson has a clear objective, a short review, and next-step notes so progress is visible.</p>
            <div className="mt-8 grid gap-3">
              {["Mock tests and route planning", "Parking and manoeuvre confidence", "Theory-to-road coaching"].map((item) => (
                <p key={item} className="flex items-center gap-3 text-sm font-bold"><CheckCircle2 className="size-5 text-yellow-300" /> {item}</p>
              ))}
            </div>
          </div>
          <div className="grid gap-4">
            {instructorCards.map((instructor) => (
              <article key={instructor.name} className="rounded-lg bg-white/10 p-5">
                <div className="flex items-center gap-2 text-yellow-300"><Star className="size-5 fill-current" /><Star className="size-5 fill-current" /><Star className="size-5 fill-current" /><Star className="size-5 fill-current" /><Star className="size-5 fill-current" /></div>
                <h3 className="mt-3 text-lg font-black">{instructor.name}</h3>
                <p className="mt-2 text-sm leading-6 text-teal-50">{instructor.detail}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="rounded-lg border border-slate-200 bg-slate-50 p-6 sm:p-8">
          <h2 className="text-3xl font-black">Covering Northampton and nearby areas</h2>
          <div className="mt-6 flex flex-wrap gap-2">
            {serviceAreas.map((area) => (
              <span key={area} className="rounded-md bg-white px-3 py-2 text-sm font-bold text-slate-700 shadow-sm">{area}</span>
            ))}
          </div>
          <Link href="/contact" className="mt-8 inline-flex rounded-md bg-slate-950 px-6 py-3 text-sm font-black text-white">Check availability</Link>
        </div>
      </section>
    </main>
  );
}
