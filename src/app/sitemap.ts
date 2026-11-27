import type { MetadataRoute } from "next";
import { projects } from "@/data/projects";
import { site } from "@/data/site";
import { landings as landingData } from "@/data/landings";
import { group } from "@/lib/media";

const abs = (path: string) => `${site.url}${path}`;
const imagesOf = (slug: string) => group(slug).map((i) => abs(i.src));

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const staticPages: MetadataRoute.Sitemap = [
    { url: abs(""), lastModified: now, priority: 1, images: imagesOf("hero") },
    { url: abs("/work"), lastModified: now },
    {
      url: abs("/experiments"),
      lastModified: now,
      images: imagesOf("experiments"),
    },
    {
      url: abs("/commissions"),
      lastModified: now,
      priority: 0.9,
      images: imagesOf("commissions"),
    },
    { url: abs("/about"), lastModified: now },
    { url: abs("/contact"), lastModified: now },
  ];

  // Local-SEO landing pages
  const landings: MetadataRoute.Sitemap = landingData.map((l) => ({
    url: abs(`/${l.slug}`),
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.9,
    images: imagesOf(l.heroGroup).slice(0, 1),
  }));

  const work: MetadataRoute.Sitemap = projects.map((p) => ({
    url: abs(`/work/${p.slug}`),
    lastModified: now,
    images: imagesOf(p.group),
  }));

  return [...staticPages, ...landings, ...work];
}
