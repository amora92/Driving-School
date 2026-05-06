import Link from "next/link";

export const metadata = { title: "Pricing" };

const prices = [
  ["Standard lesson", "60 minutes", "GBP 38"],
  ["Extended lesson", "90 minutes", "GBP 55"],
  ["Block of 10 hours", "Pre-paid", "GBP 365"],
  ["Intensive course", "Assessment required", "From GBP 720"],
];

export default function PricingPage() {
  return (
    <main className="mx-auto max-w-5xl flex-1 px-4 py-14 sm:px-6 lg:px-8">
      <h1 className="text-4xl font-black text-slate-950">Simple Northampton lesson pricing</h1>
      <p className="mt-4 text-lg leading-8 text-slate-700">Transparent prices with no public account, subscription, or booking platform required.</p>
      <div className="mt-10 overflow-hidden rounded-lg border border-slate-200">
        {prices.map(([name, detail, price]) => (
          <div key={name} className="grid gap-2 border-b border-slate-200 p-5 last:border-b-0 sm:grid-cols-[1fr_1fr_auto] sm:items-center">
            <p className="font-black">{name}</p>
            <p className="text-sm text-slate-600">{detail}</p>
            <p className="text-lg font-black text-teal-800">{price}</p>
          </div>
        ))}
      </div>
      <Link href="/contact" className="mt-8 inline-flex rounded-md bg-slate-950 px-6 py-3 text-sm font-black text-white">Ask about availability</Link>
    </main>
  );
}
