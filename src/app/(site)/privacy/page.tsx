import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Privacy Policy",
  description: "Privacy policy for Apex Drive School enquiries, admin authentication, and website contact forms.",
  path: "/privacy",
});
export const dynamic = "force-static";

export default function PrivacyPage() {
  return (
    <main className="mx-auto max-w-4xl flex-1 px-4 py-14 sm:px-6 lg:px-8">
      <h1 className="text-4xl font-black">Privacy policy</h1>
      <p className="mt-5 leading-8 text-slate-700">
        Contact enquiries are stored so the driving school can respond. Admin-only article and gallery tools are protected by a secure HTTP-only session cookie. Replace this placeholder with a solicitor-reviewed UK privacy policy before launch.
      </p>
    </main>
  );
}
