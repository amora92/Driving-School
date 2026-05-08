import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  CalendarDays,
  CarFront,
  CheckCircle2,
  MapPin,
  Route,
  ShieldCheck,
  Star,
} from "@/components/public/Icons";
import { ContactForm } from "@/components/public/ContactForm";
import { FAQAccordion } from "@/components/public/FAQAccordion";
import { FadeIn, HeroReveal } from "@/components/public/Motion";
import { fallbackArticles } from "@/lib/article-data";
import { shouldReadPublicDb } from "@/lib/dev-flags";
import { faqs } from "@/lib/faq-data";
import { packages } from "@/lib/lesson-data";
import { serviceAreas } from "@/lib/location-data";
import { instructorCards, testimonials } from "@/lib/team-data";
import { breadcrumbSchema, faqSchema, JsonLd, pageMetadata } from "@/lib/seo";
import type { Article } from "@/lib/types";

export const revalidate = 300;
export const dynamic = "force-static";
export const metadata = pageMetadata({
  title: "Driving Lessons Northampton | Manual, Automatic and Intensive Courses",
  description:
    "Premium driving lessons in Northampton and Northamptonshire for beginners, nervous drivers, refresher learners, manual, automatic, and intensive courses.",
  path: "/",
});

const stats = [
  { value: "91%", label: "first-time pass rate", note: "above the latest UK average" },
  { value: "1,000+", label: "students coached", note: "across Northamptonshire" },
  { value: "4.9/5", label: "student rating", note: "calm, patient instruction" },
  { value: "NN1-NN12", label: "local coverage", note: "home, work, or college pick-up" },
];

const proofPoints = [
  {
    icon: ShieldCheck,
    title: "Lessons that feel calm, not vague",
    copy: "You always know what skill we are working on, why it matters, and what needs to improve before the next drive.",
  },
  {
    icon: Route,
    title: "Northampton roads, taught properly",
    copy: "Roundabouts, busier town routes, residential judgement, and faster A-road planning are built into the lesson plan.",
  },
  {
    icon: CalendarDays,
    title: "Flexible around real life",
    copy: "Weekly lessons, evening slots, semi-intensive plans, and pick-up options around home, college, or work.",
  },
];

type ArticlePreview = Pick<Article, "title" | "slug" | "excerpt" | "category" | "publishedAt" | "createdAt">;

async function getLatestArticles() {
  if (!shouldReadPublicDb()) return [];

  try {
    const { collections, getDb, PUBLIC_LIST_TIMEOUT_MS, withTimeout } = await import("@/lib/mongodb");
    const articles = await withTimeout(
      getDb().then((db) =>
        db
          .collection<Article>(collections.articles)
          .find({ published: true })
          .project<ArticlePreview>({ title: 1, slug: 1, excerpt: 1, category: 1, publishedAt: 1, createdAt: 1 })
          .sort({ publishedAt: -1, createdAt: -1 })
          .limit(3)
          .toArray(),
      ),
      PUBLIC_LIST_TIMEOUT_MS,
    );

    return articles.map((article) => ({
      title: article.title,
      slug: article.slug,
      excerpt: article.excerpt,
      category: article.category,
      date: article.publishedAt?.toLocaleDateString("en-GB", { month: "long", year: "numeric" }) || "Latest",
    }));
  } catch {
    return [];
  }
}

export default async function Home() {
  const latestArticles = await getLatestArticles();
  const articles = latestArticles.length ? latestArticles : fallbackArticles;

  return (
    <main className="flex-1 overflow-hidden bg-white">
      <JsonLd
        data={[
          faqSchema(faqs),
          breadcrumbSchema([{ name: "Home", path: "/" }]),
        ]}
      />
      <section
        className="hero-bg premium-noise relative isolate min-h-[calc(100svh-5rem)] overflow-hidden bg-slate-950 bg-cover bg-center"
      >
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(2,6,23,0.94)_0%,rgba(2,6,23,0.84)_34%,rgba(2,6,23,0.44)_64%,rgba(2,6,23,0.16)_100%)]" />
        <div className="absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-slate-950 to-transparent" />
        <div className="absolute left-[8%] top-24 hidden h-[72%] w-px rotate-[24deg] bg-yellow-300/35 lg:block" />

        <div className="relative mx-auto flex min-h-[calc(100svh-5rem)] max-w-7xl items-center px-4 py-16 sm:px-6 lg:px-8">
          <HeroReveal className="max-w-3xl pt-6 text-white">
            <p className="font-display text-sm font-black uppercase tracking-[0.34em] text-yellow-300">Apex Drive School Northampton</p>
            <h1 className="font-display mt-6 max-w-4xl text-balance text-5xl font-black leading-[0.92] tracking-[-0.03em] sm:text-7xl lg:text-8xl">
              Drive with confidence. Pass for life.
            </h1>
            <p className="mt-7 max-w-2xl text-lg leading-8 text-slate-100 sm:text-xl">
              Patient manual and automatic driving lessons for Northampton learners who want clear coaching, local road confidence, and honest progress from week one.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/contact"
                className="group inline-flex items-center justify-center gap-3 rounded-full bg-yellow-400 px-6 py-4 text-sm font-black text-slate-950 shadow-[0_22px_65px_rgba(250,204,21,0.3)] transition hover:-translate-y-1 hover:bg-yellow-300"
              >
                Book a Lesson
                <ArrowRight className="size-4 transition group-hover:translate-x-1" aria-hidden />
              </Link>
              <Link
                href="/pricing"
              className="inline-flex items-center justify-center rounded-full border border-white/35 bg-white/10 px-6 py-4 text-sm font-black text-white backdrop-blur transition hover:-translate-y-1 hover:bg-white/20"
              >
                View Lesson Packages
              </Link>
            </div>
            <div className="mt-8 flex flex-wrap items-center gap-4 text-sm font-bold text-slate-200">
              <span className="flex items-center gap-2"><BadgeCheck className="size-5 text-yellow-300" /> DVSA-approved instructors</span>
              <span className="flex items-center gap-2"><MapPin className="size-5 text-yellow-300" /> Northampton and nearby areas</span>
            </div>
          </HeroReveal>
        </div>
      </section>

      <section className="relative z-10 -mt-12 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl overflow-hidden rounded-lg border border-white/10 bg-slate-950 text-white shadow-[0_28px_90px_rgba(2,6,23,0.28)] md:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label} className="border-b border-white/10 p-6 last:border-b-0 md:border-b-0 md:border-r md:last:border-r-0">
              <p className="font-display text-4xl font-black tracking-[-0.04em] text-yellow-300">{stat.value}</p>
              <p className="mt-2 text-sm font-black capitalize">{stat.label}</p>
              <p className="mt-1 text-xs leading-5 text-slate-400">{stat.note}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="road-grid bg-slate-50 py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeIn className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
            <div>
              <p className="font-display text-sm font-black uppercase tracking-[0.26em] text-teal-700">Why learners choose Apex</p>
              <h2 className="font-display mt-4 text-balance text-4xl font-black tracking-[-0.03em] text-slate-950 sm:text-5xl">
                Less guesswork. More useful miles.
              </h2>
            </div>
            <p className="max-w-3xl text-lg leading-8 text-slate-600">
              Good lessons should feel practical, not mysterious. We break Northampton driving into small, repeatable habits, then build them into confident decisions under real traffic pressure.
            </p>
          </FadeIn>
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {proofPoints.map((point, index) => {
              const Icon = point.icon;
              return (
                <FadeIn key={point.title} delay={index * 0.08} className="group rounded-lg border border-slate-200 bg-white p-6 shadow-[0_20px_70px_rgba(15,23,42,0.06)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_24px_85px_rgba(15,23,42,0.1)]">
                  <div className="grid size-12 place-items-center rounded-lg bg-slate-950 text-yellow-300">
                    <Icon className="size-6" aria-hidden />
                  </div>
                  <h3 className="mt-6 text-xl font-black tracking-[-0.01em] text-slate-950">{point.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-slate-600">{point.copy}</p>
                </FadeIn>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-white py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeIn className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div>
              <p className="font-display text-sm font-black uppercase tracking-[0.26em] text-amber-700">Student stories</p>
              <h2 className="font-display mt-4 text-4xl font-black tracking-[-0.03em] text-slate-950 sm:text-5xl">Real students. Real results.</h2>
            </div>
            <Link href="/contact" className="group inline-flex items-center gap-2 text-sm font-black text-teal-800">
              Start your own plan <ArrowRight className="size-4 transition group-hover:translate-x-1" />
            </Link>
          </FadeIn>
          <div className="mt-12 grid gap-5 lg:grid-cols-3">
            {testimonials.map((testimonial, index) => (
              <FadeIn key={testimonial.name} delay={index * 0.08} className="flex h-full flex-col rounded-lg border border-slate-200 bg-white p-7 shadow-[0_20px_70px_rgba(15,23,42,0.06)]">
                <div className="flex gap-1 text-yellow-400" role="img" aria-label="Five star review">
                  {Array.from({ length: 5 }).map((_, star) => (
                    <Star key={star} className="size-4 fill-current" />
                  ))}
                </div>
                <blockquote className="mt-5 text-lg font-bold leading-8 text-slate-900">&quot;{testimonial.quote}&quot;</blockquote>
                <div className="mt-auto flex items-center gap-3 pt-7">
                  <div className="grid size-11 place-items-center rounded-full bg-slate-950 text-sm font-black text-yellow-300">{testimonial.name.slice(0, 1)}</div>
                  <div>
                    <p className="text-sm font-black text-slate-950">{testimonial.name}</p>
                    <p className="text-xs font-bold text-slate-500">{testimonial.area}</p>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-slate-950 py-24 text-white">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_10%,rgba(20,184,166,0.22),transparent_34%),linear-gradient(135deg,rgba(250,204,21,0.11),transparent_32%)]" />
        <div className="relative mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[0.85fr_1.15fr] lg:px-8">
          <FadeIn>
            <p className="font-display text-sm font-black uppercase tracking-[0.26em] text-yellow-300">Instructor highlights</p>
            <h2 className="font-display mt-4 text-balance text-4xl font-black tracking-[-0.03em] sm:text-5xl">
              Calm coaching from people who know these roads.
            </h2>
            <p className="mt-6 text-lg leading-8 text-slate-300">
              Your instructor will adapt the pace without lowering the standard. That matters when you are learning to handle real Northampton junctions, not just quiet practice roads.
            </p>
          </FadeIn>
          <div className="grid gap-5 md:grid-cols-3">
            {instructorCards.map((instructor, index) => (
              <FadeIn key={instructor.name} delay={index * 0.08} className="rounded-lg border border-white/10 bg-white/[0.06] p-5 backdrop-blur transition hover:-translate-y-1 hover:bg-white/[0.09]">
                <div className="grid size-14 place-items-center rounded-lg bg-yellow-400 text-lg font-black text-slate-950">{instructor.initials}</div>
                <h3 className="mt-5 text-xl font-black">{instructor.name}</h3>
                <p className="mt-1 text-sm font-black text-yellow-300">{instructor.role}</p>
                <p className="mt-4 text-sm leading-7 text-slate-300">{instructor.detail}</p>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeIn className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-end">
            <div>
              <p className="font-display text-sm font-black uppercase tracking-[0.26em] text-teal-700">Lesson packages</p>
              <h2 className="font-display mt-4 text-balance text-4xl font-black tracking-[-0.03em] text-slate-950 sm:text-5xl">
                Choose the pace that fits your week.
              </h2>
            </div>
            <p className="text-lg leading-8 text-slate-600">
              Pricing is transparent, and every package starts with a practical conversation about your experience, postcode, preferred gearbox, and test goals.
            </p>
          </FadeIn>
          <div className="mt-12 grid gap-5 lg:grid-cols-3">
            {packages.map((plan, index) => (
              <FadeIn
                key={plan.name}
                delay={index * 0.08}
                className={`relative rounded-lg border p-7 shadow-[0_20px_70px_rgba(15,23,42,0.06)] transition hover:-translate-y-1 ${
                  plan.featured ? "border-yellow-300 bg-slate-950 text-white" : "border-slate-200 bg-white text-slate-950"
                }`}
              >
                {plan.featured && <p className="absolute right-5 top-5 rounded-full bg-yellow-400 px-3 py-1 text-xs font-black text-slate-950">Most booked</p>}
                <h3 className="text-xl font-black">{plan.name}</h3>
                <p className={`mt-4 font-display text-5xl font-black tracking-[-0.04em] ${plan.featured ? "text-yellow-300" : "text-slate-950"}`}>{plan.price}</p>
                <p className={`mt-1 text-sm font-bold ${plan.featured ? "text-slate-300" : "text-slate-500"}`}>{plan.note}</p>
                <p className={`mt-6 text-sm leading-7 ${plan.featured ? "text-slate-300" : "text-slate-600"}`}>{plan.description}</p>
                <Link
                  href="/contact"
                  className={`mt-8 inline-flex w-full items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-black transition ${
                    plan.featured ? "bg-yellow-400 text-slate-950 hover:bg-yellow-300" : "bg-slate-950 text-white hover:bg-teal-800"
                  }`}
                >
                  {plan.cta}
                  <ArrowRight className="size-4" />
                </Link>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section className="road-grid bg-slate-50 py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[0.75fr_1.25fr] lg:px-8">
          <FadeIn>
            <p className="font-display text-sm font-black uppercase tracking-[0.26em] text-amber-700">Questions</p>
            <h2 className="font-display mt-4 text-balance text-4xl font-black tracking-[-0.03em] text-slate-950 sm:text-5xl">
              The things learners ask before they book.
            </h2>
            <p className="mt-5 text-lg leading-8 text-slate-600">
              A few straight answers before you commit. If your situation is unusual, send a message and we will give you a practical answer.
            </p>
          </FadeIn>
          <FadeIn delay={0.08}>
            <FAQAccordion />
          </FadeIn>
        </div>
      </section>

      <section className="bg-white py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeIn className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
            <div>
              <p className="font-display text-sm font-black uppercase tracking-[0.26em] text-teal-700">Northamptonshire coverage</p>
              <h2 className="font-display mt-4 text-balance text-4xl font-black tracking-[-0.03em] text-slate-950 sm:text-5xl">
                Local lessons, planned around real local roads.
              </h2>
            </div>
            <p className="text-lg leading-8 text-slate-600">
              From quieter first drives in residential areas to busier test-standard sessions, routes are chosen around your stage, not a fixed script.
            </p>
          </FadeIn>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {serviceAreas.map((area, index) => (
              <FadeIn key={area.area} delay={index * 0.035} className="rounded-lg border border-slate-200 bg-white p-5 shadow-[0_18px_60px_rgba(15,23,42,0.05)]">
                <div className="flex items-center justify-between gap-3">
                  <h3 className="text-lg font-black text-slate-950">{area.area}</h3>
                  <span className="rounded-full bg-yellow-100 px-2.5 py-1 text-xs font-black text-slate-900">{area.postcodes}</span>
                </div>
                <p className="mt-4 text-sm leading-7 text-slate-600">{area.detail}</p>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-slate-950 py-16 text-white">
        <div className="absolute inset-0 bg-[linear-gradient(105deg,rgba(250,204,21,0.24)_0%,transparent_34%),radial-gradient(circle_at_80%_30%,rgba(20,184,166,0.18),transparent_34%)]" />
        <div className="relative mx-auto flex max-w-7xl flex-col justify-between gap-8 px-4 sm:px-6 lg:flex-row lg:items-center lg:px-8">
          <FadeIn>
            <div className="flex items-center gap-4">
              <div className="grid size-16 place-items-center rounded-full bg-yellow-400 text-slate-950"><CarFront className="size-8" /></div>
              <div>
                <h2 className="font-display text-3xl font-black tracking-[-0.03em] sm:text-4xl">Ready to start your driving journey?</h2>
                <p className="mt-2 max-w-2xl text-slate-300">Tell us your postcode, gearbox preference, and availability. We will reply with the clearest next step.</p>
              </div>
            </div>
          </FadeIn>
          <Link href="/contact" className="inline-flex items-center justify-center gap-3 rounded-full bg-yellow-400 px-6 py-4 text-sm font-black text-slate-950 transition hover:-translate-y-1 hover:bg-yellow-300">
            Book a Lesson Today <ArrowRight className="size-4" />
          </Link>
        </div>
      </section>

      <section className="bg-white py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeIn className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div>
              <p className="font-display text-sm font-black uppercase tracking-[0.26em] text-amber-700">Driving advice</p>
              <h2 className="font-display mt-4 text-4xl font-black tracking-[-0.03em] text-slate-950 sm:text-5xl">Latest articles and local tips.</h2>
            </div>
            <Link href="/articles" className="group inline-flex items-center gap-2 text-sm font-black text-teal-800">
              View all articles <ArrowRight className="size-4 transition group-hover:translate-x-1" />
            </Link>
          </FadeIn>
          <div className="mt-12 grid gap-5 lg:grid-cols-3">
            {articles.map((article, index) => (
              <FadeIn key={article.slug} delay={index * 0.08} className="rounded-lg border border-slate-200 bg-white p-6 shadow-[0_20px_70px_rgba(15,23,42,0.06)] transition hover:-translate-y-1">
                <p className="text-xs font-black uppercase tracking-[0.22em] text-teal-700">{article.category}</p>
                <h3 className="mt-4 text-xl font-black leading-7 text-slate-950">
                  <Link href={`/articles/${article.slug}`}>{article.title}</Link>
                </h3>
                <p className="mt-3 text-sm leading-7 text-slate-600">{article.excerpt}</p>
                <p className="mt-6 text-xs font-black uppercase tracking-[0.18em] text-slate-600">{article.date}</p>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section className="road-grid bg-slate-50 py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[0.8fr_1.2fr] lg:px-8">
          <FadeIn>
            <p className="font-display text-sm font-black uppercase tracking-[0.26em] text-teal-700">Get in touch</p>
            <h2 className="font-display mt-4 text-balance text-4xl font-black tracking-[-0.03em] text-slate-950 sm:text-5xl">
              Start with one message. We will make the next step simple.
            </h2>
            <div className="mt-8 grid gap-4 text-sm font-bold text-slate-700">
              {[
                ["Reply times", "Usually within one working day"],
                ["Pick-up", "Home, college, or work where possible"],
                ["Availability", "Manual, automatic, refresher, and intensive options"],
              ].map(([label, value]) => (
                <div key={label} className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 size-5 text-teal-700" />
                  <p><span className="text-slate-950">{label}:</span> {value}</p>
                </div>
              ))}
            </div>
          </FadeIn>
          <FadeIn delay={0.08}>
            <div>
              <ContactForm />
            </div>
          </FadeIn>
        </div>
      </section>
    </main>
  );
}
