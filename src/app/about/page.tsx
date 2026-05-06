export const metadata = { title: "About" };

export default function AboutPage() {
  return (
    <main className="mx-auto max-w-5xl flex-1 px-4 py-14 sm:px-6 lg:px-8">
      <h1 className="text-4xl font-black text-slate-950">Northampton driving tuition with patient, local instructors.</h1>
      <p className="mt-6 text-lg leading-8 text-slate-700">
        Apex Drive School helps learners become safe, independent drivers on the roads they actually use: Northampton town centre, Kingsthorpe, Duston, Abington, Wootton, and nearby villages.
      </p>
      <div className="mt-10 grid gap-5 md:grid-cols-3">
        {["DVSA-approved coaching", "Manual and automatic options", "Clear lesson notes after every session"].map((item) => (
          <article key={item} className="rounded-lg border border-slate-200 p-5 shadow-sm">
            <h2 className="text-lg font-black">{item}</h2>
            <p className="mt-3 text-sm leading-6 text-slate-600">Structured lessons, honest feedback, and steady progress without pressure.</p>
          </article>
        ))}
      </div>
    </main>
  );
}
