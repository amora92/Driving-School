import Link from "next/link";
import { ArrowRight } from "@/components/public/Icons";
import { FadeIn } from "@/components/public/Motion";
import { packages } from "@/lib/lesson-data";
import { breadcrumbSchema, JsonLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Driving Lesson Prices Northampton",
  description: "Transparent driving lesson prices for Northampton learners, including hourly lessons, block bookings, refresher lessons, and test-ready plans.",
  path: "/pricing",
});
export const dynamic = "force-static";

export default function PricingPage() {
  return (
    <main className="flex-1 bg-white">
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Pricing", path: "/pricing" }])} />
      <section className="road-grid bg-slate-50 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <p className="font-display text-sm font-black uppercase tracking-[0.26em] text-teal-700">Driving lesson prices</p>
            <h1 className="font-display mt-5 max-w-4xl text-balance text-5xl font-black tracking-[-0.04em] text-slate-950 sm:text-6xl">
              Clear pricing, sensible lesson planning.
            </h1>
            <p className="mt-7 max-w-3xl text-lg leading-8 text-slate-700">
              Prices are simple because learning to drive already has enough moving parts. We will always tell you if a block booking makes sense, and just as importantly, when it does not.
            </p>
          </FadeIn>
          <div className="mt-12 grid gap-5 lg:grid-cols-3">
            {packages.map((plan, index) => (
              <FadeIn key={plan.name} delay={index * 0.06} className={`rounded-lg border p-7 shadow-[0_20px_70px_rgba(15,23,42,0.06)] ${plan.featured ? "border-yellow-300 bg-slate-950 text-white" : "border-slate-200 bg-white text-slate-950"}`}>
                <h2 className="text-xl font-black">{plan.name}</h2>
                <p className={`mt-4 font-display text-5xl font-black tracking-[-0.04em] ${plan.featured ? "text-yellow-300" : "text-slate-950"}`}>{plan.price}</p>
                <p className={`mt-1 text-sm font-bold ${plan.featured ? "text-slate-300" : "text-slate-500"}`}>{plan.note}</p>
                <p className={`mt-6 text-sm leading-7 ${plan.featured ? "text-slate-300" : "text-slate-600"}`}>{plan.description}</p>
                <Link href="/contact" className={`mt-8 inline-flex w-full items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-black ${plan.featured ? "bg-yellow-400 text-slate-950" : "bg-slate-950 text-white"}`}>
                  {plan.cta} <ArrowRight className="size-4" />
                </Link>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
