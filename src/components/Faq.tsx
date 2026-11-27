import { faqs } from "@/data/site";
import { T } from "@/i18n/T";

/** Preguntas frecuentes con datos estructurados FAQPage (en español). */
export default function Faq() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q.es,
      acceptedAnswer: { "@type": "Answer", text: f.a.es },
    })),
  };

  return (
    <section
      aria-labelledby="faq-h"
      className="border-t border-line px-[var(--pad)] py-[clamp(3.5rem,10vh,7rem)]"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <div className="grid grid-cols-1 gap-[clamp(2rem,5vw,4rem)] md:grid-cols-[1fr_2fr]">
        <h2 id="faq-h" className="display text-ink text-[clamp(2rem,5vw,3.75rem)]">
          <T es="Preguntas frecuentes" en="FAQ" />
        </h2>
        <div className="flex flex-col">
          {faqs.map((f) => (
            <details
              key={f.q.en}
              className="group border-b border-line first:border-t"
            >
              <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-6 py-5 font-serif text-[clamp(1.1rem,2vw,1.45rem)] text-ink [&::-webkit-details-marker]:hidden">
                <T es={f.q.es} en={f.q.en} />
                <span
                  aria-hidden
                  className="label shrink-0 transition-transform duration-300 group-open:rotate-45"
                >
                  +
                </span>
              </summary>
              <p className="measure pb-6 leading-relaxed text-ink-dim">
                <T es={f.a.es} en={f.a.en} />
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
