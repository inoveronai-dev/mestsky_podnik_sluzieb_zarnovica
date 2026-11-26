import type { MetadataRoute } from "next";
import { announcements } from "@/lib/announcements";

const paths = [
  "",
  "/sluzby",
  "/o-nas",
  "/odpady",
  "/zberny-dvor",
  "/cennik",
  "/dokumenty",
  "/kontakt",
  "/oznamy",
  "/objednat-sluzbu",
  "/nahlasit-podnet",
  "/ochrana-osobnych-udajov",
  "/pristupnost",
  "/cookies",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const base = process.env.NEXT_PUBLIC_SITE_URL;
  if (!base) return [];
  return [
    ...paths.map((path) => ({ url: `${base}${path || "/"}` })),
    ...announcements.map((item) => ({ url: `${base}/oznamy/${item.slug}` })),
  ];
}
