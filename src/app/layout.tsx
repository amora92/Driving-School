import type { Metadata } from "next";
import { Archivo, Manrope } from "next/font/google";
import "./globals.css";
import { defaultShareImage, JsonLd, localBusinessSchema, site, websiteSchema } from "@/lib/seo";

const manrope = Manrope({ variable: "--font-manrope", subsets: ["latin"] });
const archivo = Archivo({ variable: "--font-archivo", subsets: ["latin"] });
const rootJsonLd = [localBusinessSchema(), websiteSchema()];

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Apex Drive School Northampton | Driving Lessons Northamptonshire",
    template: "%s | Apex Drive School",
  },
  description: site.defaultDescription,
  alternates: { canonical: site.url },
  openGraph: {
    title: "Apex Drive School Northampton",
    description: site.defaultDescription,
    type: "website",
    locale: "en_GB",
    siteName: site.name,
    url: site.url,
    images: [
      {
        url: defaultShareImage,
        width: 1200,
        height: 630,
        alt: "Apex Drive School driving lesson in Northampton",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Apex Drive School Northampton",
    description: site.defaultDescription,
    images: [defaultShareImage],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${manrope.variable} ${archivo.variable} h-full`}>
      <body className="flex min-h-full flex-col antialiased">
        <JsonLd data={rootJsonLd} />
        {children}
      </body>
    </html>
  );
}
