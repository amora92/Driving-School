import { redirect } from "next/navigation";
import { getAdminSession } from "@/lib/auth";

export const metadata = { title: "Admin Login" };

export default async function AdminLoginPage() {
  const admin = await getAdminSession();
  if (admin) redirect("/admin");

  return (
    <main className="grid min-h-[70vh] flex-1 place-items-center bg-slate-100 px-4 py-12">
      <form action="/api/admin/login" method="post" className="grid w-full max-w-md gap-4 rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
        <div>
          <h1 className="text-3xl font-black text-slate-950">Admin login</h1>
          <p className="mt-2 text-sm text-slate-600">For the driving school team only. There is no public account creation.</p>
        </div>
        <label className="grid gap-2 text-sm font-semibold">Email<input name="email" type="email" required className="rounded-md border px-3 py-2" /></label>
        <label className="grid gap-2 text-sm font-semibold">Password<input name="password" type="password" required className="rounded-md border px-3 py-2" /></label>
        <button className="rounded-md bg-slate-950 px-5 py-3 text-sm font-black text-white">Sign in</button>
      </form>
    </main>
  );
}
