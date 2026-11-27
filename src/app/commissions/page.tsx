import type { Metadata } from "next";
import Link from "next/link";
import Media from "@/components/Media";
import { group } from "@/lib/media";
import { services } from "@/data/site";
import { T } from "@/i18n/T";
import Packages from "@/components/Packages";
import Faq from "@/components/Faq";

export const metadata: Metadata = {
  title: "Fotografía editorial y retratos creativos en Querétaro",
  description:
    "Sesiones de fotos en Querétaro desde $4,000 MXN: editorial, retrato creativo, moda, artistas, músicos y light painting. Tarifas y reservas con LUMENDE.",
  alternates: { canonical: "/commissions" },
};

const items = group("commissions");
const fields: { es: string; en: string }[] = [
  { es: "Moda", en: "Fashion" },
  { es: "Artistas", en: "Artists" },
  { es: "Músicos", en: "Musicians" },
  { es: "Retratos", en: "Portraits" },
  { es: "Editorial", en: "Editorial" },
  { es: "Campañas Creativas", en: "Creative Campaigns" },
  { es: "Marcas", en: "Brands" },
];

export default function CommissionsPage() {
  return (
    <section className="pb-[clamp(3rem,8vh,6rem)] pt-[clamp(5.5rem,11vh,7.5rem)]">
      <header className="px-[var(--pad)] mb-[clamp(1.75rem,4vh,3rem)]">
        <h1 className="label mb-5">
          <T es="Encargos" en="Commissions" />
        </h1>
        <p className="display max-w-[20ch] text-[clamp(2rem,5vw,3.5rem)] text-ink">
          <T
            es="Disponible para encargos, colaboraciones y proyectos creativos seleccionados."
            en="Available for selected commissions, collaborations and creative projects."
          />
        </p>
        <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-2">
          {fields.map((f) => (
            <li key={f.en} className="label">
              <T es={f.es} en={f.en} />
            </li>
          ))}
        </ul>
      </header>

      {/* Selected commercial work — editorial two-column rhythm */}
      <div className="grid grid-cols-1 gap-[clamp(1rem,2.5vw,2.5rem)] px-[var(--pad)] md:grid-cols-2">
        {items.map((item, i) => (
          <div
            key={item.id}
            className={`break-inside-avoid ${
              i % 3 === 0 ? "md:mt-[clamp(2rem,8vh,6rem)]" : ""
            }`}
          >
            <Media
              item={item}
              alt={`Encargo de fotografía editorial y retrato creativo en Querétaro — LUMENDE ${i + 1}`}
              sizes="(max-width:768px) 100vw, 48vw"
              reveal="mask"
            />
          </div>
        ))}
      </div>

      <div className="mt-[clamp(4rem,12vh,9rem)]">
        <Packages />
      </div>

      {/* Services, discreetly */}
      <div className="border-t border-line px-[var(--pad)] pt-[clamp(2.5rem,7vh,5rem)] pb-[clamp(2.5rem,7vh,5rem)]">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          <p className="label max-w-[16ch]">
            <T es="Lo que hace el estudio" en="What the studio makes" />
          </p>
          <ul className="grid max-w-2xl grid-cols-1 gap-x-10 gap-y-2 sm:grid-cols-2">
            {services.map((s) => (
              <li
                key={s.en}
                className="font-serif text-[clamp(1.1rem,2vw,1.5rem)] text-ink"
              >
                <T es={s.es} en={s.en} />
              </li>
            ))}
          </ul>
        </div>
        <Link
          href="/contact"
          className="label mt-12 inline-block border-b border-line pb-1 transition-colors hover:!text-ink hover:border-ink"
        >
          <T es="Iniciar un proyecto →" en="Start a project →" />
        </Link>
      </div>

      <Faq />
    </section>
  );
}
