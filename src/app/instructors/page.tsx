import { instructorCards } from "@/lib/sample-data";

export const metadata = { title: "Instructors" };

export default function InstructorsPage() {
  return (
    <main className="mx-auto max-w-6xl flex-1 px-4 py-14 sm:px-6 lg:px-8">
      <h1 className="text-4xl font-black text-slate-950">Meet the instructors</h1>
      <p className="mt-4 max-w-3xl text-lg leading-8 text-slate-700">Patient, DVSA-approved instructors with practical Northampton route knowledge.</p>
      <div className="mt-10 grid gap-5 md:grid-cols-3">
        {instructorCards.map((instructor) => (
          <article key={instructor.name} className="rounded-lg border border-slate-200 p-6 shadow-sm">
            <div className="grid size-16 place-items-center rounded-md bg-teal-900 text-xl font-black text-white">{instructor.name[0]}</div>
            <h2 className="mt-5 text-xl font-black">{instructor.name}</h2>
            <p className="mt-3 text-sm leading-6 text-slate-600">{instructor.detail}</p>
          </article>
        ))}
      </div>
    </main>
  );
}
