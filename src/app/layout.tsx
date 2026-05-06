import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Footer } from "@/components/public/Footer";
import { Header } from "@/components/public/Header";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
  title: {
    default: "Apex Drive School Northampton",
    template: "%s | Apex Drive School",
  },
  description:
    "Trusted driving lessons in Northampton for manual, automatic, refresher, and intensive learner drivers.",
  openGraph: {
    title: "Apex Drive School Northampton",
    description: "DVSA-approved driving lessons across Northampton and nearby villages.",
    type: "website",
    locale: "en_GB",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} h-full`}>
      <body className="flex min-h-full flex-col antialiased">
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
