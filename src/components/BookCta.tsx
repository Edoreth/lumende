"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { waLink } from "@/data/site";
import { T } from "@/i18n/T";

/**
 * Discreet "Agendar" pill for phones/tablets: appears once the visitor has
 * scrolled past the first screen, hidden on /contact (already the CTA).
 */
export default function BookCta() {
  const pathname = usePathname();
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const onScroll = () => setShown(window.scrollY > window.innerHeight * 0.8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  if (pathname === "/contact") return null;

  return (
    <a
      href={waLink("Hola LUMENDE, quiero agendar una sesión.")}
      target="_blank"
      rel="noopener noreferrer"
      aria-hidden={!shown}
      tabIndex={shown ? 0 : -1}
      className={`label fixed right-[var(--pad)] z-40 inline-flex min-h-11 items-center gap-2 border border-ink/30 bg-ground/85 px-5 !text-ink backdrop-blur-md transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] lg:hidden ${
        shown ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-3 opacity-0"
      }`}
      style={{ bottom: "calc(1rem + env(safe-area-inset-bottom, 0px))" }}
    >
      <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-ink" />
      <T es="Agendar" en="Book" />
    </a>
  );
}
