import Link from "next/link";
import { packages, packagesNote, mxn, waLink } from "@/data/site";
import { T } from "@/i18n/T";

/** Tarifas visibles (mismas que en el Perfil de Empresa en Google). */
export default function Packages({ id = "tarifas" }: { id?: string }) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-h`}
      className="scroll-mt-24 border-t border-line px-[var(--pad)] py-[clamp(3.5rem,10vh,7rem)]"
    >
      <div className="mb-[clamp(2rem,5vh,3.5rem)] flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <h2 id={`${id}-h`} className="display text-ink text-[clamp(2rem,5vw,3.75rem)]">
          <T es="Tarifas" en="Rates" />
        </h2>
        <p className="label">
          <T es="Sesiones en Querétaro · MXN" en="Sessions in Querétaro · MXN" />
        </p>
      </div>

      <ul className="grid grid-cols-1 gap-px overflow-hidden border border-line bg-line md:grid-cols-2 lg:grid-cols-3">
        {packages.map((p, i) => (
          <li
            key={p.id}
            className={`flex flex-col gap-6 p-[clamp(1.5rem,3vw,2.5rem)] ${
              p.featured ? "bg-ground-raise" : "bg-ground"
            } ${
              // odd one out on the 2-col tablet grid spans the full row
              i === packages.length - 1 && packages.length % 2 === 1
                ? "md:col-span-2 lg:col-span-1"
                : ""
            }`}
          >
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
              <h3 className="font-serif text-[clamp(1.5rem,2.6vw,2rem)] text-ink">
                {p.name}
              </h3>
              {p.featured && (
                <span className="label !text-ink">
                  <T es="Recomendado" en="Recommended" />
                </span>
              )}
            </div>
            <p className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
              <span className="label">
                <T es="Desde" en="From" />
              </span>
              <span className="font-serif text-[clamp(2.25rem,4.5vw,3.25rem)] leading-none text-ink tabular-nums">
                {mxn(p.price)}
              </span>
              <span className="label">MXN</span>
            </p>
            <ul className="flex flex-col gap-2 text-[0.98rem] text-ink-dim">
              {p.includes.map((inc) => (
                <li key={inc.en} className="flex gap-3">
                  <span aria-hidden className="mt-[0.7em] h-px w-3 shrink-0 bg-ink-faint" />
                  <T es={inc.es} en={inc.en} />
                </li>
              ))}
            </ul>
            <div className="mt-auto flex flex-col gap-4 border-t border-line pt-5">
              <span className="label !text-ink-faint">
                <T es={p.when.es} en={p.when.en} />
              </span>
              <a
                href={waLink(
                  `Hola LUMENDE, me interesa el paquete ${p.name} (desde ${mxn(p.price)} MXN). ¿Qué fechas tienes disponibles?`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="label inline-flex min-h-11 items-center justify-center border border-line px-6 !text-ink transition-colors hover:border-ink hover:bg-ink hover:!text-ground"
              >
                <T es="Apartar por WhatsApp" en="Book on WhatsApp" />
              </a>
            </div>
          </li>
        ))}
      </ul>

      <p className="measure mt-6 text-sm leading-relaxed text-ink-dim">
        <T es={packagesNote.es} en={packagesNote.en} />{" "}
        <Link href="/contact" className="underline decoration-line underline-offset-4 hover:text-ink">
          <T es="¿Proyecto especial? Cotízalo aquí." en="Special project? Get a quote." />
        </Link>
      </p>
    </section>
  );
}
