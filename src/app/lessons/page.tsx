import Link from "next/link";
import { lessonCards } from "@/lib/sample-data";

export const metadata = { title: "Lessons and Services" };

export default function LessonsPage() {
  return (
    <main className="mx-auto max-w-7xl flex-1 px-4 py-14 sm:px-6 lg:px-8">
      <h1 className="text-4xl font-black text-slate-950">Lessons and services</h1>
      <p className="mt-4 max-w-3xl text-lg leading-8 text-slate-700">Manual, automatic, refresher, Pass Plus, and intensive lesson plans for Northampton learners.</p>
      <div className="mt-10 grid gap-5 md:grid-cols-3">
        {lessonCards.concat([
          { title: "Pass Plus", summary: "Extra confidence for newly qualified drivers covering dual carriageways, night driving, and weather.", price: "From GBP 260" },
          { title: "Mock tests", summary: "Realistic test-standard assessments with detailed feedback before your DVSA test.", price: "From GBP 45" },
          { title: "Motorway confidence", summary: "Practical motorway and A-road sessions for drivers who want safer independent travel.", price: "From GBP 45/hour" },
        ]).map((lesson) => (
          <article key={lesson.title} className="rounded-lg border border-slate-200 p-6 shadow-sm">
            <h2 className="text-xl font-black">{lesson.title}</h2>
            <p className="mt-3 text-sm leading-6 text-slate-600">{lesson.summary}</p>
            <p className="mt-5 text-sm font-black">{lesson.price}</p>
          </article>
        ))}
      </div>
      <Link href="/contact" className="mt-10 inline-flex rounded-md bg-yellow-400 px-6 py-3 text-sm font-black text-slate-950">Book a Lesson</Link>
    </main>
  );
}
