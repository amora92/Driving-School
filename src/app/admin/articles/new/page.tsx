import { AdminShell } from "@/components/admin/AdminShell";
import { ArticleEditor } from "@/components/admin/ArticleEditor";

export default function NewArticlePage() {
  return (
    <AdminShell>
      <h1 className="mb-6 text-3xl font-black">Create article</h1>
      <ArticleEditor />
    </AdminShell>
  );
}
