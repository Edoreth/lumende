export type Loc = { es: string; en: string };

export const site = {
  name: "LUMENDE",
  tagline: { es: "Fotografía / Luz / Movimiento", en: "Photography / Light / Motion" },
  location: "Querétaro, México",
  email: "lumende.studio@gmail.com",
  phone: { display: "667 506 3117", e164: "+526675063117" },
  /** WhatsApp (wa.me) — mismo número que el teléfono */
  whatsapp: "526675063117",
  /** Perfil de Empresa en Google (Maps) */
  googleProfile: "https://maps.google.com/?cid=2795415320194229196",
  googleReview: "https://g.page/r/Ccyj3EdsT8smEAI/review",
  instagram: {
    handle: "@lumende.studio",
    url: "https://instagram.com/lumende.studio",
  },
  domain: "lumende.studio",
  url: "https://www.lumende.studio",
  agenda: "https://claude.ai/code/artifact/7280c26d-e663-48a0-8fbb-3f9d5166b07e",
};

export const nav: { label: Loc; href: string }[] = [
  { label: { es: "Trabajo", en: "Selected Work" }, href: "/work" },
  { label: { es: "Experimentos", en: "Experiments" }, href: "/experiments" },
  { label: { es: "Encargos", en: "Commissions" }, href: "/commissions" },
  { label: { es: "Estudio", en: "About" }, href: "/about" },
];

/** Discreetly shown inside About / Commissions, never a Services page. */
export const services: Loc[] = [
  { es: "Fotografía Editorial", en: "Editorial Photography" },
  { es: "Retratos Creativos", en: "Creative Portraits" },
  { es: "Moda", en: "Fashion" },
  { es: "Retrato de Artistas", en: "Artist Portraits" },
  { es: "Campañas Visuales", en: "Visual Campaigns" },
  { es: "Desarrollo de Concepto", en: "Concept Development" },
  { es: "Light Painting", en: "Light Painting" },
  { es: "Fotografía Experimental", en: "Experimental Photography" },
];

/** Municipios que se atienden (coincide con el Perfil de Empresa en Google). */
export const areasServed = [
  "Santiago de Querétaro",
  "Corregidora",
  "El Marqués",
  "Juriquilla",
  "San Miguel de Allende",
];

export type Package = {
  id: string;
  name: string;
  price: number; // MXN, precio "desde" (igual que en Google)
  featured?: boolean;
  includes: Loc[];
  when: Loc;
};

/** Tarifas — mismas que en el Perfil de Empresa en Google ("Desde"). */
export const packages: Package[] = [
  {
    id: "esencial",
    name: "Esencial",
    price: 4000,
    includes: [
      { es: "1 vestuario", en: "1 outfit" },
      { es: "1.5 horas de sesión", en: "1.5-hour session" },
      { es: "Mínimo 20 fotografías editadas", en: "At least 20 edited photographs" },
    ],
    when: { es: "Lunes a viernes", en: "Monday to Friday" },
  },
  {
    id: "conceptual",
    name: "Conceptual",
    price: 6000,
    featured: true,
    includes: [
      { es: "2 vestuarios", en: "2 outfits" },
      { es: "3 horas de sesión", en: "3-hour session" },
      { es: "40 fotografías editadas", en: "40 edited photographs" },
    ],
    when: { es: "Sábado y domingo", en: "Saturday & Sunday" },
  },
  {
    id: "editorial",
    name: "Editorial",
    price: 8000,
    includes: [
      { es: "3 vestuarios", en: "3 outfits" },
      { es: "Día completo", en: "Full day" },
      { es: "50 fotografías editadas", en: "50 edited photographs" },
      { es: "Video behind the scenes", en: "Behind-the-scenes video" },
      { es: "Dirección de concepto", en: "Concept direction" },
    ],
    when: { es: "Sábado y domingo, ambos bloques", en: "Saturday & Sunday, both blocks" },
  },
];

export const packagesNote: Loc = {
  es: "Precios en pesos mexicanos. Incluyen renta de estudio y edición. Vestuario, fotos extra o locación fuera del estudio se cotizan aparte.",
  en: "Prices in Mexican pesos. Studio rental and editing included. Wardrobe, extra photos or off-studio locations are quoted separately.",
};

export const mxn = (n: number) => "$" + n.toLocaleString("es-MX");

export const waLink = (text?: string) =>
  "https://wa.me/" + site.whatsapp + (text ? "?text=" + encodeURIComponent(text) : "");

/** Preguntas frecuentes — visibles en /commissions y marcadas como FAQPage. */
export const faqs: { q: Loc; a: Loc }[] = [
  {
    q: {
      es: "¿Cuánto cuesta una sesión de fotos en Querétaro?",
      en: "How much does a photo session in Querétaro cost?",
    },
    a: {
      es: "Las sesiones empiezan desde $4,000 MXN (paquete Esencial). El paquete Conceptual es desde $6,000 MXN y el Editorial desde $8,000 MXN. Incluyen renta de estudio y edición.",
      en: "Sessions start at $4,000 MXN (Essential package). Conceptual starts at $6,000 MXN and Editorial at $8,000 MXN. Studio rental and editing are included.",
    },
  },
  {
    q: {
      es: "¿En qué zonas de Querétaro trabajas?",
      en: "Which areas of Querétaro do you cover?",
    },
    a: {
      es: "Santiago de Querétaro, Corregidora, El Marqués, Juriquilla y San Miguel de Allende. Sesiones en estudio, locación o exteriores; también viajo a otras ciudades.",
      en: "Santiago de Querétaro, Corregidora, El Marqués, Juriquilla and San Miguel de Allende. Studio, location or outdoor sessions; travel to other cities is available.",
    },
  },
  {
    q: {
      es: "¿Cómo aparto una fecha?",
      en: "How do I book a date?",
    },
    a: {
      es: "Escríbeme por WhatsApp o por el formulario de contacto con la fecha y el paquete que te interesa. La fecha queda apartada cuando la confirmo.",
      en: "Message me on WhatsApp or through the contact form with your date and package. The date is reserved once I confirm it.",
    },
  },
  {
    q: {
      es: "¿Haces light painting y retrato creativo?",
      en: "Do you do light painting and creative portraits?",
    },
    a: {
      es: "Sí. Además de editorial y moda, hago retratos con light painting y larga exposición, construidos en cámara, ideales para músicos, portadas y proyectos de autor.",
      en: "Yes. Besides editorial and fashion, I make light-painting and long-exposure portraits built in camera — ideal for musicians, covers and author projects.",
    },
  },
];
