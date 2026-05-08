import { faqs } from "@/lib/faq-data";

export function FAQAccordion() {
  return (
    <div className="divide-y divide-slate-200 rounded-lg border border-slate-200 bg-white/90 shadow-[0_24px_80px_rgba(15,23,42,0.08)] backdrop-blur">
      {faqs.map((item, index) => (
        <details key={item.question} className="group" open={index === 0}>
          <summary className="flex cursor-pointer list-none items-center justify-between gap-5 px-5 py-5 text-left sm:px-7">
            <span className="text-base font-black text-slate-950 sm:text-lg">{item.question}</span>
            <span className="relative size-5 shrink-0 text-slate-500" aria-hidden>
              <span className="absolute left-1/2 top-1/2 h-0.5 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full bg-current" />
              <span className="absolute left-1/2 top-1/2 h-4 w-0.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-current transition group-open:rotate-90 group-open:opacity-0" />
            </span>
          </summary>
          <p className="px-5 pb-6 text-sm leading-7 text-slate-600 sm:px-7 sm:text-base">{item.answer}</p>
        </details>
      ))}
    </div>
  );
}
