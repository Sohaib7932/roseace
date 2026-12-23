import type { MetadataRoute } from "next";
import { origin, partners } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "our-partners/", ...partners.map((p) => p.slug + "/"), "contact-us/"].map((path) => ({
    url: origin + "/" + path,
  }));
}
