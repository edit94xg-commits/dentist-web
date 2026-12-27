import type { MetadataRoute } from "next";
import { CLINIC_TYPES } from "@/lib/clinics";
import { config } from "@/lib/config";
import { TREATMENTS } from "@/lib/treatments";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["", ...CLINIC_TYPES.map((c) => `/${c}`), ...TREATMENTS.map((t) => `/advanced-dental/treatments/${t.slug}`)];
  return paths.map((p) => ({ url: `${config.siteUrl}${p}` }));
}
