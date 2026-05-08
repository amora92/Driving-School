import { env } from "./env";

export const site = {
  name: "Apex Drive School",
  legalName: "Apex Drive School Northampton",
  phone: "+44 1604 123456",
  displayPhone: "01604 123 456",
  email: "hello@apexdriveschool.co.uk",
  url: env.siteUrl.replace(/\/$/, ""),
  defaultTitle: "Apex Drive School Northampton",
  defaultDescription:
    "Premium manual, automatic, refresher, and intensive driving lessons across Northampton and Northamptonshire.",
  address: {
    locality: "Northampton",
    region: "Northamptonshire",
    postalCode: "NN1",
    country: "GB",
  },
  socialLinks: {
    youtube: "#",
    facebook: "#",
    tiktok: "#",
    instagram: "#",
  },
};

export function absoluteUrl(path = "/") {
  return `${site.url}${path.startsWith("/") ? path : `/${path}`}`;
}
