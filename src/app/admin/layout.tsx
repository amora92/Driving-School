import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Admin",
  description: "Private admin area for Apex Drive School.",
  path: "/admin",
  noIndex: true,
});

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return children;
}
