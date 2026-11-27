import type { Metadata } from "next";
import ServiceLanding from "@/components/ServiceLanding";
import { landingMap } from "@/data/landings";
import { group } from "@/lib/media";

const data = landingMap["fotografia-para-artistas-y-musicos"];
const hero = group(data.heroGroup)[0];

export const metadata: Metadata = {
  title: data.metaTitle,
  description: data.metaDescription,
  alternates: { canonical: "/fotografia-para-artistas-y-musicos" },
  openGraph: {
    title: `${data.metaTitle} — LUMENDE`,
    description: data.metaDescription,
    url: `/${data.slug}`,
    locale: "es_MX",
    images: hero ? [{ url: hero.src, width: hero.w, height: hero.h }] : [],
  },
};

export default function Page() {
  return <ServiceLanding data={data} />;
}
