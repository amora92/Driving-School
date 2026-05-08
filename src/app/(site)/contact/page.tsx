import { CheckCircle2, Clock3, MapPin, Phone } from "@/components/public/Icons";
import { ContactForm } from "@/components/public/ContactForm";
import { FadeIn } from "@/components/public/Motion";
import { breadcrumbSchema, JsonLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Contact Apex Drive School",
  description: "Book a driving lesson or request availability for manual, automatic, refresher, nervous driver, and intensive lessons in Northamptonshire.",
  path: "/contact",
});
export const dynamic = "force-static";

const contactDetails = [
  { Icon: Phone, label: "Phone", value: "01604 123 456" },
  { Icon: Clock3, label: "Reply times", value: "Usually within one working day" },
  { Icon: MapPin, label: "Coverage", value: "Northampton, NN postcodes, and selected Northamptonshire areas" },
  { Icon: CheckCircle2, label: "Public access", value: "Visitors can send enquiries only. No public accounts or uploads." },
];

export default function ContactPage() {
  return (
    <main className="road-grid flex-1 bg-slate-50">
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Contact", path: "/contact" }])} />
      <section className="mx-auto grid max-w-7xl gap-12 px-4 py-20 sm:px-6 lg:grid-cols-[0.85fr_1.15fr] lg:px-8">
        <FadeIn>
          <p className="font-display text-sm font-black uppercase tracking-[0.26em] text-teal-700">Contact Apex Drive School</p>
          <h1 className="font-display mt-5 text-balance text-5xl font-black tracking-[-0.04em] text-slate-950 sm:text-6xl">
            Book a driving lesson in Northampton.
          </h1>
          <p className="mt-7 text-lg leading-8 text-slate-700">
            Send a few details and we will reply with availability, lesson type recommendations, and whether your preferred pick-up location works for current routes.
          </p>
          <div className="mt-10 grid gap-4">
            {contactDetails.map(({ Icon, label, value }) => (
              <div key={label} className="flex items-start gap-4 rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
                <Icon className="mt-1 size-5 text-teal-700" aria-hidden />
                <div>
                  <p className="text-sm font-black text-slate-950">{label}</p>
                  <p className="mt-1 text-sm leading-6 text-slate-600">{value}</p>
                </div>
              </div>
            ))}
          </div>
        </FadeIn>
        <FadeIn delay={0.08}>
          <ContactForm />
        </FadeIn>
      </section>
    </main>
  );
}
