import Link from "next/link";
import { ArrowRight, BadgeCheck, MapPin, ShieldCheck } from "@/components/public/Icons";
import { FadeIn } from "@/components/public/Motion";
import { breadcrumbSchema, JsonLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "About Our Northampton Driving School",
  description: "Meet Apex Drive School, a premium Northampton driving school for calm, structured learner driver coaching across Northamptonshire.",
  path: "/about",
});
export const dynamic = "force-static";

const values = [
  {
    Icon: ShieldCheck,
    title: "Safety before shortcuts",
    copy: "We teach the judgement behind the manoeuvre, not just the steps that get you through one test route.",
  },
  {
    Icon: MapPin,
    title: "Local road confidence",
    copy: "Northampton town traffic, residential roads, A45 links, and roundabouts are introduced at the right stage.",
  },
  {
    Icon: BadgeCheck,
    title: "Honest progress",
    copy: "You will know what is improving, what still needs work, and whether a test date is realistic.",
  },
];

export default function AboutPage() {
  return (
    <main className="flex-1 bg-white">
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "About", path: "/about" }])} />
      <section className="road-grid bg-slate-50 py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <p className="font-display text-sm font-black uppercase tracking-[0.26em] text-teal-700">About Apex Drive School</p>
            <h1 className="font-display mt-5 max-w-4xl text-balance text-5xl font-black tracking-[-0.04em] text-slate-950 sm:text-6xl">
              Driving lessons for learners who want to feel properly prepared.
            </h1>
            <p className="mt-7 max-w-3xl text-lg leading-8 text-slate-700">
              Apex Drive School was built for Northampton learners who want patient instruction without woolly feedback. Every lesson has a purpose, every route is chosen for a reason, and every learner gets a clear view of what comes next.
            </p>
          </FadeIn>
        </div>
      </section>
      <section className="py-20">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 sm:px-6 lg:grid-cols-3 lg:px-8">
          {values.map(({ Icon, title, copy }) => (
            <FadeIn key={title} className="rounded-lg border border-slate-200 bg-white p-6 shadow-[0_20px_70px_rgba(15,23,42,0.06)]">
              <Icon className="size-8 text-teal-700" aria-hidden />
              <h2 className="mt-5 text-xl font-black text-slate-950">{title}</h2>
              <p className="mt-3 text-sm leading-7 text-slate-600">{copy}</p>
            </FadeIn>
          ))}
        </div>
      </section>
      <section className="bg-slate-950 py-16 text-white">
        <div className="mx-auto flex max-w-6xl flex-col justify-between gap-6 px-4 sm:px-6 lg:flex-row lg:items-center lg:px-8">
          <div>
            <h2 className="font-display text-3xl font-black tracking-[-0.03em]">Ready for a calmer first lesson?</h2>
            <p className="mt-3 max-w-2xl text-slate-300">Send your postcode, experience level, and preferred lesson times. We will reply with a practical plan.</p>
          </div>
          <Link href="/contact" className="inline-flex items-center justify-center gap-3 rounded-full bg-yellow-400 px-6 py-4 text-sm font-black text-slate-950">
            Book a Lesson <ArrowRight className="size-4" />
          </Link>
        </div>
      </section>
    </main>
  );
}
