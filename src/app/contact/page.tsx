import { ContactForm } from "@/components/public/ContactForm";

export const metadata = { title: "Contact" };

export default function ContactPage() {
  return (
    <main className="mx-auto grid max-w-7xl flex-1 gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[0.85fr_1.15fr] lg:px-8">
      <div>
        <h1 className="text-4xl font-black text-slate-950">Book a driving lesson in Northampton</h1>
        <p className="mt-5 text-lg leading-8 text-slate-700">Send an enquiry and an admin team member will reply. Public visitors cannot create accounts, upload content, or post articles.</p>
        <div className="mt-8 rounded-lg bg-slate-950 p-6 text-white">
          <p className="font-black">Prefer to call?</p>
          <p className="mt-2 text-slate-300">01604 000000</p>
          <p className="mt-4 font-black">Email</p>
          <p className="mt-2 text-slate-300">hello@apexdriveschool.co.uk</p>
        </div>
      </div>
      <ContactForm />
    </main>
  );
}
