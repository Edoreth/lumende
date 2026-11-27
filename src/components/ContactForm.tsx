"use client";

import { useState } from "react";
import { site, packages, mxn, waLink } from "@/data/site";
import { T } from "@/i18n/T";

const fields = [
  { name: "name", label: { es: "Nombre", en: "Name" }, type: "text", autoComplete: "name", max: 80 },
  { name: "email", label: { es: "Correo", en: "Email" }, type: "email", autoComplete: "email", max: 120 },
  { name: "project", label: { es: "Proyecto o fecha", en: "Project or date" }, type: "text", autoComplete: "off", max: 120 },
] as const;

const inputCls =
  "w-full border-b border-line bg-transparent pb-3 font-serif text-[clamp(1.25rem,3vw,2rem)] text-ink outline-none transition-colors placeholder:text-ink-faint focus:border-ink";

// Strip control characters so pasted text can't break the composed message.
const clean = (v: string) => v.replace(/[\u0000-\u0008\u000B-\u001F\u007F]/g, "").trim();

export default function ContactForm() {
  const [values, setValues] = useState({
    name: "",
    email: "",
    project: "",
    pkg: "",
    message: "",
  });

  function compose() {
    const v = Object.fromEntries(
      Object.entries(values).map(([k, x]) => [k, clean(x)])
    ) as typeof values;
    const pkg = packages.find((p) => p.id === v.pkg);
    const lines = [
      `Nombre: ${v.name}`,
      `Correo: ${v.email}`,
      v.project && `Proyecto / fecha: ${v.project}`,
      pkg && `Paquete: ${pkg.name} (desde ${mxn(pkg.price)} MXN)`,
      "",
      v.message,
    ].filter((l): l is string => typeof l === "string");
    return { v, body: lines.join("\n") };
  }

  // Default submit = WhatsApp (most reliable on phones in México).
  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const via = (e.nativeEvent as SubmitEvent).submitter?.getAttribute("value");
    const { v, body } = compose();
    if (via === "mail") {
      const subject = `Solicitud — ${v.project || "Nuevo proyecto"}`;
      window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(
        subject
      )}&body=${encodeURIComponent(body)}`;
      return;
    }
    window.open(waLink(`Hola LUMENDE.\n${body}`), "_blank", "noopener,noreferrer");
  }

  const set =
    (k: keyof typeof values) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
      setValues((v) => ({ ...v, [k]: e.target.value }));

  return (
    <form onSubmit={submit} className="flex flex-col gap-8">
      {fields.map((f) => (
        <label key={f.name} className="group flex flex-col gap-2">
          <span className="label">
            <T es={f.label.es} en={f.label.en} />
          </span>
          <input
            type={f.type}
            name={f.name}
            autoComplete={f.autoComplete}
            required={f.name !== "project"}
            maxLength={f.max}
            value={values[f.name]}
            onChange={set(f.name)}
            className={inputCls}
          />
        </label>
      ))}
      <label className="flex flex-col gap-2">
        <span className="label">
          <T es="Paquete (opcional)" en="Package (optional)" />
        </span>
        <select
          name="pkg"
          value={values.pkg}
          onChange={set("pkg")}
          className={`${inputCls} cursor-pointer appearance-none bg-ground`}
        >
          <option value="">—</option>
          {packages.map((p) => (
            <option key={p.id} value={p.id}>
              {p.name} · {mxn(p.price)} MXN
            </option>
          ))}
        </select>
      </label>
      <label className="flex flex-col gap-2">
        <span className="label">
          <T es="Mensaje" en="Message" />
        </span>
        <textarea
          name="message"
          rows={3}
          required
          maxLength={1500}
          value={values.message}
          onChange={set("message")}
          className={`${inputCls} resize-none`}
        />
      </label>
      <div className="mt-4 flex flex-col gap-3 sm:flex-row">
        <button
          type="submit"
          value="wa"
          className="label min-h-12 border border-ink bg-ink px-8 py-4 !text-ground transition-opacity hover:opacity-85"
        >
          <T es="Enviar por WhatsApp" en="Send via WhatsApp" />
        </button>
        <button
          type="submit"
          value="mail"
          className="label min-h-12 border border-line px-8 py-4 !text-ink transition-colors hover:border-ink"
        >
          <T es="Enviar por correo" en="Send by email" />
        </button>
      </div>
    </form>
  );
}
