import Link from "next/link";
import { clearAdminSession, getAdminSession } from "@/lib/auth";
import { redirect } from "next/navigation";

export async function AdminShell({ children }: { children: React.ReactNode }) {
  const admin = await getAdminSession();
  if (!admin) redirect("/admin/login");

  async function logout() {
    "use server";
    await clearAdminSession();
    redirect("/admin/login");
  }

  return (
    <div className="min-h-screen bg-slate-100">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
          <Link href="/admin" className="text-lg font-black text-slate-950">Apex Admin</Link>
          <nav className="flex flex-wrap items-center gap-3 text-sm font-semibold text-slate-700">
            <Link href="/admin/articles">Articles</Link>
            <Link href="/admin/gallery">Gallery</Link>
            <Link href="/admin/messages">Messages</Link>
            <Link href="/" target="_blank">View site</Link>
            <form action={logout}>
              <button className="rounded-md bg-slate-950 px-3 py-2 text-white">Sign out</button>
            </form>
          </nav>
        </div>
      </header>
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">{children}</main>
    </div>
  );
}
